/* ==========================================================================
   SOFTWARE ENGINEERING — the Arabic explanation layer (شرح عربي)

   This file adds nothing to the shelf. It attaches an Arabic explanation to
   the lectures of the Software Engineering book that already exists, so the
   page can offer a switch: Original, or شرح عربي of the same lecture.

   Rules it follows:
     - The site, the book and the default view stay exactly as they are, in
       English. Nothing here renders until the reader picks شرح عربي.
     - Section order and section count match the English lecture one for one,
       so the explanation sits beside the same material.
     - No image is created, replaced or redrawn. The slide figures are taken
       from the English lecture and shown as they are, in both modes.
     - Technical terms stay in English; the prose is Egyptian Arabic.
   ========================================================================== */
(function () {
  var S = window.SUBJECTS && window.SUBJECTS["software-engineering"];
  if (!S || !S.lectures || !S.lectures[0]) return;

  S.lectures[0].arabic = {
      bigPicture:
        "المحاضرة دي عن الجزء اللي بيقرر النظام هيعمل إيه، وبيكتب القرار ده في شكل ناس تانية تقدر تراجعه. هتتعلم الأنشطة الأربعة العامة للـ requirements engineering، والـ notations اللي الـ specification بتتكتب بيها، واللي بيحتويه الـ requirements document ومين بيقراه، وإزاي الـ requirements بتتراجع وتفضل متحكم فيها. وأهميتها إن كل مرحلة بعد كده، سواء design أو architecture أو testing، بتتحاسب على اللي المرحلة دي طلعته، والـ requirement اللي غلط أو الناقص هو أغلى غلطة تتكتشف متأخر.",

      sections: [
        {
          heading: "عملية الـ requirements engineering",
          define:
            "عملية الـ requirements engineering مبنية من أربع **generic activities** مشتركة بين كل العمليات: **requirements elicitation and analysis**، و**requirements specification**، و**requirements validation**، و**requirements management**.",
          explain:
            "اتسموا generic لأن كل عملية requirements فيها الأربعة دول، مهما كانت الطريقة اللي الفريق شغال بيها. وفي الواقع الـ requirements engineering نشاط **iterative**: الأنشطة بتتداخل في بعضها، مش كل واحد بيتنفذ مرة واحدة في خط مستقيم، فاللي الـ validation تلاقيه ممكن يرجّع الفريق للـ elicitation، وطلب تغيير واحد ممكن يرجّعه للـ specification.",
          example:
            "فريق كتب الـ specification لنظام عيادة وراجعها. المراجعة طلعت إن فيه requirementـين بيتناقضوا. الفريق رجع للـ elicitation، سأل العميل هو عايز إيه بالظبط، أعاد كتابة الـ requirementـين، وراجع تاني. الحلقة المغلقة دي، مش الترتيب، هي اللي السلايد بتحكيه.",
          connect:
            "مفيش حاجة قبل دي: دي خريطة المحاضرة كلها. كل نشاط هنا له جزء لوحده تحت، وآخرهم، الـ requirements management، هو اللي بيخلي الخريطة دي صالحة للاستخدام بعد ما المستند يبدأ يتغير.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote:
                "معاد رسمها من السلايد 2: الأنشطة الأربعة، ومعاها إنهم في الواقع بيتداخلوا.",
              svg:
                '<svg viewBox="0 0 660 300" role="img" aria-label="الأنشطة الأربعة للـ requirements engineering في حلقة: elicitation and analysis، specification، validation، management، ومعاها أسهم رجوع">' +
                '<defs><marker id="ar1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--accent)"/></marker></defs>' +
                '<rect x="20" y="18" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="155" y="46" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Elicitation</text>' +
                '<text x="155" y="66" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">and analysis</text>' +
                '<rect x="370" y="18" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="505" y="54" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Specification</text>' +
                '<rect x="370" y="196" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="505" y="232" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Validation</text>' +
                '<rect x="20" y="196" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="155" y="232" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Management</text>' +
                '<line x1="292" y1="56" x2="366" y2="56" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#ar1)"/>' +
                '<line x1="505" y1="98" x2="505" y2="192" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#ar1)"/>' +
                '<line x1="366" y1="234" x2="292" y2="234" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#ar1)"/>' +
                '<line x1="155" y1="192" x2="155" y2="98" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#ar1)"/>' +
                '<path d="M330 250 C 350 285 380 285 400 254" fill="none" style="stroke:var(--ink-3)" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#ar1)"/>' +
                '<text x="330" y="150" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink-3)">interleaved in practice</text>' +
                "</svg>",
              caption:
                "الأنشطة الأربعة العامة. الأسهم بتبيّن الاتجاه المعتاد، والخط المتقطع بيرجّع إن الـ validation أو طلب تغيير ممكن يرجّع الشغل لنشاط سابق.",
            },
          ],
        },
        {
          heading: "الـ requirements specification: user requirements و system requirements",
          define:
            "**Requirements specification** هي عملية كتابة الـ user requirements والـ system requirements في requirements document.",
          explain:
            "النوعين بيتكتبوا لقارئين مختلفين. الـ **user requirements** لازم تكون مفهومة للمستخدم النهائي وللعميل اللي ملوش خلفية تقنية. والـ **system requirements** بتفاصيل أكتر وممكن تحتوي معلومات تقنية أكتر.",
          example:
            "في نظام مستشفى، الـ user requirement بتقول إن موظف الاستقبال لازم يقدر يلاقي ملف المريض والمريض واقف قدامه. الـ system requirement اللي وراها بتتكتب للمطورين: الملف بيتلاقى برقم المريض أو بالاسم وتاريخ الميلاد، والبحث بيرجع في أقل من ثانيتين.",
          connect:
            "دي تاني نشاط من الأربعة اللي في القسم الأول. الـ elicitation بتطلع الاحتياجات الخام، والـ specification هي اللي بتحوّل الاحتياجات دي لـ requirements يقدر المستند يشيلها، والفرق بين user و system requirements هو أول قرار في مين اللي كل جملة بتتكتب له.",
          blocks: [
            {
              type: "note",
              title: "ليه الاكتمال متشدد عليه هنا",
              source: "lecture",
              text:
                "الـ requirements ممكن تكون جزء من **contract** لتطوير النظام. وعشان كده مهم إنها تكون كاملة على قد ما يمكن.",
            },
          ],
        },
        {
          heading: "طرق كتابة system requirements specification",
          define:
            "الـ system requirements specification ممكن تتكتب بأربع notations: **natural language**، و**structured natural language**، و**graphical notations**، و**mathematical specifications**.",
          explain:
            "كل notation بتشتري دقة على حساب حاجة. الـ natural language الكل فاهمها، بس الجملة الواحدة ممكن تتقرأ بأكتر من طريقة. والـ mathematical specification بتشيل الغموض ده، بس أغلب العملاء مش بيفهموا formal specification، فمينفعش تكون هي الطريقة الوحيدة اللي العميل يراجع بيها.",
          example:
            "requirement واحدة، إن المضخة مينفعش توصّل أكتر من أقصى جرعة مفردة مسموحة، ممكن تتكتب جملة مرقّمة، أو فورم قياسي متعبّي، أو UML sequence diagram، أو finite-state machine. الحقيقة واحدة في الأربعة، بس القارئ اللي يقدر يراجعها مش واحد.",
          connect:
            "القسمين اللي جايين بياخدوا أول صفّين من الجدول ده بالترتيب. صف الـ graphical بيرجع تاني في شكل use cases، وصف الـ mathematical هو الطرف الـ formal من نفس السلّم.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Notation", "الوصف"],
              rows: [
                [
                  "Natural language",
                  "الـ requirements بتتكتب بجمل مرقّمة بالـ natural language، وكل جملة تعبّر عن requirement واحدة.",
                ],
                [
                  "Structured natural language",
                  "الـ requirements بتتكتب بالـ natural language على فورم أو template قياسي، وكل field بيدي معلومة عن جانب من الـ requirement.",
                ],
                [
                  "Graphical notations",
                  "موديلات graphical معاها تعليقات نصية، بتستخدم لتعريف الـ functional requirements. وأشهر المستخدم UML use case و sequence diagrams.",
                ],
                [
                  "Mathematical specifications",
                  "مبنية على مفاهيم رياضية زي finite-state machines أو sets. وبرغم إن الـ specification دي unambiguous وبتقلل الغموض في المستند، أغلب العملاء مش بيفهموا formal specification.",
                ],
              ],
              caption: "الـ notations الأربعة زي ما السلايدات وصفاها (السلايدات 4 و5).",
            },
          ],
        },
        {
          heading: "الـ natural language specification",
          define:
            "في الـ natural language specification الـ requirements بتتكتب جمل بـ natural language ومعاها diagrams وجداول.",
          explain:
            "بتتستخدم في كتابة الـ requirements لأنها **expressive** و**universal**: المستخدم والعميل يفهموها، وده بالظبط اللي الـ user requirements محتاجاه. والضعف هو اللي كل قارئ عارفه: نفس الجملة ممكن تعني حاجات مختلفة لناس مختلفة.",
          example:
            "بتتكتب جمل مرقّمة، كل جملة تعبّر عن requirement واحدة، عشان الـ requirement الواحدة تتقتبس وتتراجع وتتغير من غير ما تلمس اللي جانبها. الترقيم هو اللي بيخلي ده ممكن.",
          connect:
            "دي أول صف في جدول الـ notations. وهي الأساس اللي الـ notations التلاتة التانية بتحسّنه، واللي الـ structured specification بتحاول تشدّه من غير ما تخرج من الـ natural language.",
        },
        {
          heading: "الـ structured specifications",
          define:
            "الـ structured specification طريقة في كتابة الـ requirements بتقلّل حرية اللي بيكتب، والـ requirements بتتكتب بطريقة قياسية.",
          explain:
            "تقييد الكاتب هو الهدف نفسه. كل requirement بترد على نفس الـ fields، فمفيش حاجة مهمة بتتسيب، وrequirementـين يتقارنوا field بـ field. ده بيشتغل كويس مع أنواع معينة من الـ requirements، زي requirements نظام **embedded control system**، بس ساعات بيكون **too rigid** لكتابة requirements نظام business.",
          example:
            "requirement التحكم في مضخة بتدخل الفورم طبيعي، لأن وظيفة تحكم فعلاً ليها inputs، وsource، وoutputs، وdestination، وحالة قبل النداء وحالة بعده. لكن requirement زي إن النظام يبقى سهل يتعلمه موظف جديد ملوش إجابة أمينة في الـ fields دي.",
          connect:
            "دي تاني صف في جدول الـ notations. والقسم اللي جاي هو المثال المحلول بتاع السلايدات على الفورم ده، وهو اللي بيوضّح ليه الـ fields شكلها كده.",
        },
        {
          heading: "structured specification لـ requirement في مضخة أنسولين",
          define:
            "في الشكل الـ structured، الـ **pre-condition** بتحدد إيه اللي لازم يكون صح قبل ما الدالة تتنادى، والـ **post-condition** بتحدد إيه اللي بيبقى صح بعد النداء.",
          explain:
            "الفورم هو نفسه اللي وصفناه في القسم اللي قبله: مجموعة fields ثابتة، كل واحد بياخد جانب من الـ requirement. والـ fields مش زينة. الـ inputs والـ source بيقولوا البيانات جاية منين، والـ outputs والـ destination بيقولوا النتيجة رايحة فين، والـ action بيقول بيتحسب إيه، والـ requirements بتقول الدالة محتاجة إيه عشان تشتغل، والـ pre- و post-condition بيقولوا إيه اللي لازم يصح على جنبي النداء.",
          example:
            "اقرأ الـ Action field لحالة سكر بيزيد بمعدل متزايد. الجرعة بتتحسب بقسمة الفرق بين مستوى السكر الحالي واللي قبله على 4، وتقريب الناتج. والـ pre-condition بتفكّر القارئ إن الحساب ده ملوش معنى لو الخزان مش شايل أقصى جرعة مفردة مسموحة على الأقل.",
          connect:
            "ده التطبيق الفعلي على الفورم القياسي من القسم اللي قبله، وكمان بيمهد للـ use cases اللي جاية، لأن requirement مكتوبة بالدقة دي هي اللي الـ use case لازم تتفق معاها.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "المدخل في requirement المضخة"],
              rows: [
                ["Function", "Compute insulin dose: safe sugar level."],
                [
                  "Description",
                  "بيحسب جرعة الأنسولين اللي تتوصّل لما مستوى السكر المقاس الحالي يكون في المنطقة الآمنة بين 3 و7 وحدات.",
                ],
                ["Inputs", "قراءة السكر الحالية (r2)، والقراءتين اللي قبلها (r0 و r1)."],
                ["Source", "القراءة الحالية من الـ sensor، والقراءات التانية من الـ memory."],
                ["Outputs", "CompDose، جرعة الأنسولين اللي تتوصّل."],
                ["Destination", "الـ main control loop."],
                [
                  "Action",
                  "CompDose بتساوي صفر لو مستوى السكر ثابت أو بينزل، أو لو بيزيد بس معدل الزيادة بيقل. أما لو المستوى بيزيد ومعدل الزيادة نفسه بيزيد، فـ CompDose بتتحسب بقسمة الفرق بين المستوى الحالي واللي قبله على 4 وتقريب الناتج، ولو الناتج قرّب لصفر تبقى أقل جرعة ممكن تتوصّل.",
                ],
                [
                  "Requirements",
                  "قراءتين سابقتين عشان معدل تغير مستوى السكر يتحسب.",
                ],
                [
                  "Pre-condition",
                  "خزان الأنسولين فيه على الأقل أقصى جرعة مفردة مسموحة.",
                ],
                ["Post-condition", "r0 بتتبدل بـ r1، وبعدها r1 بتتبدل بـ r2."],
                ["Side effects", "None."],
              ],
              caption:
                "الـ structured specification الكاملة لـ requirement المضخة (السلايدات 8 و9). آخر جملة في الـ Action مكتوبة زي ما هي على السلايد، وشوف قسم تحتاج مراجعة.",
            },
          ],
        },
        {
          heading: "الـ use cases",
          define:
            "الـ **use cases** نوع من الـ **scenario** موجود في الـ UML. بتحدد الـ **actors** في التفاعل، وبتوصف التفاعل نفسه.",
          explain:
            "مجموعة الـ use cases المفروض توصف كل التفاعلات الممكنة مع النظام. والموديل high level وgraphical، وبيتكمّل بوصف جدولي بتفاصيل أكتر، وممكن UML sequence diagrams تتستخدم عشان تضيف تفاصيل للـ use cases بإنها تبيّن تسلسل معالجة الأحداث في النظام.",
          example:
            "في نظام Mentcare، موظف الاستقبال الطبي بيسجّل المريض وبيشوف البيانات الشخصية، والممرض بيشوف السجلات ويعدّلها، والدكتور بيشوف ويعدّل وبيظبط استشارة، والمدير بيطلّع إحصائيات ويولّد تقارير. كل شكل بيضاوي هو تفاعل لازم يتوصف ويتختبر بعد كده.",
          connect:
            "ده صف الـ graphical في جدول الـ notations، وهو النقطة اللي الـ requirements document بتقابل فيها الـ design. الـ use case بتقول التفاعل إيه، وبقصد مش بتقول النظام بينفذه إزاي.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "معاد رسمها من use case diagram نظام Mentcare في السلايد 11.",
              html:
                '<img src="assets/software-engineering/lecture-01/fig-01.png" alt="use case diagram لنظام Mentcare: actors هم medical receptionist و nurse و manager و doctor، موصولين بـ register patient و view personal info و view record و edit record و setup consultation و export statistics و generate report" loading="lazy" style="display:block;width:100%;height:auto">',
              caption:
                "الـ use cases لنظام Mentcare، مع الأربع actors اللي في السلايد: medical receptionist، nurse، manager، doctor.",
            },
          ],
        },
        {
          heading: "الـ software requirements document",
          define:
            "الـ **software requirements document** هو البيان الرسمي باللي مطلوب من مطوري النظام.",
          explain:
            "لازم يشيل تعريف الـ user requirements وspecification الـ system requirements، فبيجمع المستويين اللي في القسم التاني في مستند واحد. وهو **مش** design document: على قد ما يمكن لازم يقول النظام هيعمل **إيه**، مش هيعمله **إزاي**.",
          example:
            "«النظام يسجل كل جرعة اتوصّلت والوقت اللي اتوصّلت فيه» دي requirement. «النظام يخزّن سجل الجرعات في جدول MySQL مفهرس برقم المريض» ده قرار design، ومكانه الـ design مش هنا.",
          connect:
            "ده المستند اللي نشاط الـ specification بيطلعه، وهو السبب إن الـ notations اللي فوق مهمة: المستند على قد الـ notation اللي اتكتبت بيه ومش أكتر.",
        },
        {
          heading: "مين بيقرأ الـ requirements document",
          define:
            "الـ requirements document له خمس أنواع من القرّاء، وكل واحد بيستخدمه في شغلانة مختلفة.",
          explain:
            "المستند بيتكتب مرة وبيتقرأ من ناس احتياجاتهم مختلفة، فلازم يخدم الخمسة في نفس الوقت. العملاء بيحددوا الـ requirements وبيقرأوها عشان يتأكدوا إنها بتغطي احتياجاتهم، وبيحددوا التغييرات فيها. والمديرين بيستخدموه في تخطيط عملية التطوير. ومهندسي النظم بيستخدموه عشان يفهموا النظام اللي هيتطور. ومهندسي اختبار النظم بيستخدموه عشان يطوروا validation tests. ومهندسي الصيانة بيستخدموه عشان يفهموا النظام والعلاقات بين أجزائه.",
          example:
            "جملة واحدة في المستند، إن السجل بيتلاقى برقم المريض، هي وعد للعميل، ومدخل تخطيط للمدير، وspecification لمهندس النظم، ومصدر validation test لمهندس الاختبار، وأول حاجة يقراها مهندس الصيانة لما البحث يحتاج يتغير.",
          connect:
            "القسم اللي قبله قال إن المستند مش design document. والقسم ده بيقول مين بيقراه، وده سبب القاعدة دي: خمس قارئين، ومحدش فيهم يقدر يتصرف على قرار design.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["المستخدم", "بيستخدم المستند إزاي"],
              rows: [
                ["Customers", "بيحددوا الـ requirements ويقرأوها عشان يتأكدوا إنها بتغطي احتياجاتهم، وبيحددوا التغييرات اللي عليها."],
                ["Managers", "في تخطيط عملية تطوير النظام."],
                ["System engineers", "بيستخدموا الـ requirements عشان يفهموا النظام اللي هيتطور."],
                ["System test engineers", "بيستخدموا الـ requirements عشان يطوروا validation tests للنظام."],
                ["System maintenance engineers", "بيستخدموا الـ requirements عشان يفهموا النظام والعلاقات بين أجزائه."],
              ],
              caption: "قرّاء الـ requirements document واستخدام كل واحد ليه (السلايدات 13 و14).",
            },
          ],
        },
        {
          heading: "اختلاف الـ requirements document من نظام لنظام",
          define:
            "المعلومات اللي في الـ requirements document بتعتمد على نوع النظام والطريقة اللي بيتطور بيها.",
          explain:
            "مفيش كمية تفاصيل واحدة صح. الأنظمة اللي بتتطور incrementally بيبقى المستند بتاعها أقل تفصيل، لأن التفاصيل نفسها بتتقرر incrementally. وفيه standards اتعملت للمستندات، زي standard الـ IEEE، بس أغلبها بينطبق على requirements مشاريع systems engineering الكبيرة.",
          example:
            "أداة ويب صغيرة بتتبني كل أسبوعين ممكن تشيل قائمة قصيرة بالـ user requirements وتسيب الـ system requirements لكل increment. أما مشروع systems engineering كبير وراه contract فمحتاج الشكل القياسي الكامل، لأن المستند هو اللي الشغل بيتحاسب عليه.",
          connect:
            "ده بيفسّر ليه بنية القسم اللي جاي template مش قانون: هي شكل المستند في الطرف الأكثر تفصيلاً من المدى.",
        },
        {
          heading: "بنية الـ requirements document",
          define:
            "البنية القياسية للـ requirements document فيها عشرة فصول: preface، وintroduction، وglossary، وuser requirements definition، وsystem architecture، وsystem requirements specification، وsystem models، وsystem evolution، وappendices، وindex.",
          explain:
            "كل فصل بيرد على سؤال مختلف لقارئه. الفصول الأولى بتعرّف القارئ اللي مش عارف حاجة عن المشروع، والفصول الوسطى بتشيل الـ requirements نفسها، والفصول الأخيرة بتشيل التفاصيل اللي كانت هتزحم النص الأساسي وطرق الوصول للحاجات جوه المستند.",
          example:
            "الـ glossary هو الفصل اللي أسهل واحد يتخطى وأكتر واحد بيتحتاج: بيعرّف المصطلحات التقنية المستخدمة في المستند، والسلايدات صريحة إنك متفترضش حاجة عن خبرة القارئ.",
          connect:
            "ده الشكل الكامل اللي القسم اللي قبله وعد بيه، وهو المستند اللي باقي المحاضرة، الـ validation والـ management، بيشتغل عليه.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Chapter", "الوصف"],
              rows: [
                ["Preface", "بيحدد القارئ المتوقع للمستند، ويوصف تاريخ الإصدارات وملخص التغييرات في كل إصدار."],
                ["Introduction", "بيوصف الحاجة للنظام، وبيشرح وظايفه بإيجاز، وإزاي هيشتغل مع أنظمة تانية."],
                ["Glossary", "بيعرّف المصطلحات التقنية المستخدمة في المستند. ومتفترضش حاجة عن خبرة القارئ أو تخصصه."],
                ["User requirements definition", "بيوصف الخدمات المقدمة للمستخدم، ومعاها الـ nonfunctional system requirements. والوصف ده ممكن يكون بـ natural language أو diagrams أو أي notation العميل يفهمها."],
                ["System architecture", "بيعرض نظرة عالية المستوى على الـ architecture المتوقعة، وتوزيع الوظايف على موديولات النظام، مع إبراز المكونات المعاد استخدامها."],
                ["System requirements specification", "بيوصف الـ functional والـ nonfunctional requirements بتفصيل أكتر، ولو لازم يتضاف تفصيل أكبر للـ nonfunctional."],
                ["System models", "موديلات graphical بتبيّن العلاقات بين مكونات النظام، وبين النظام وبيئته. أمثلة: object models، وdata-flow models، وsemantic data models."],
                ["System evolution", "بيوصف التغييرات المتوقعة بسبب تطور الـ hardware وتغير احتياجات المستخدمين وغيرها."],
                ["Appendices", "معلومات تفصيلية محددة مرتبطة بالتطبيق اللي بيتطور، زي وصف الـ hardware وقواعد البيانات."],
                ["Index", "ممكن يشيل كذا فهرس للمستند: فهرس أبجدي عادي، وفهرس diagrams، وفهرس functions، وغيرها."],
              ],
              caption: "بنية الـ requirements document (السلايدات 16 إلى 19).",
            },
          ],
        },
        {
          heading: "الـ requirements validation",
          define:
            "**Requirements validation** بتختص بإثبات إن الـ requirements بتعرّف النظام اللي العميل عايزه فعلاً.",
          explain:
            "دي تالت نشاط من الأربعة، والسلايدات بتدي سبب واحد صريح: تكلفة غلطة الـ requirements عالية، فالـ validation مهم جداً. الـ requirement الغلط لما يوصل للـ design بيبقى كله اتصرف عليه خلاص من كل اللي صمموا على أساسه.",
          example:
            "requirement بتقول إن التقرير لازم يطبع على مكتب الاستقبال. والمراجعة مع العميل طلعت إن التقرير بيتطبع في الصيدلية، في دور تاني. لو اتلقطت دلوقتي، دي جملة تتغير، ولو اتلقطت بعد الإصدار، دي طابعة ونقطة شبكة وواجهة جديدة.",
          connect:
            "الـ validation هي النشاط اللي بيقفل الحلقة في شكل القسم الأول. بتشتغل على اللي الـ specification طلعته، واللي بتلاقيه بيرجع للـ elicitation والـ specification.",
        },
        {
          heading: "فحص الـ requirements: الخمس فحوصات",
          define:
            "الـ validation بتتم بخمس فحوصات على الـ requirements: **validity**، و**consistency**، و**completeness**، و**realism**، و**verifiability**.",
          explain:
            "كل فحص بيسأل سؤال واحد، والمستند ممكن يعدّي فحص ويفشل في تاني. الـ validity بتسأل هل النظام بيقدّم الوظايف اللي بتدعم احتياجات العميل أحسن دعم. والـ consistency بتسأل هل فيه تعارض بين الـ requirements. والـ completeness بتسأل هل كل الوظايف اللي العميل طالبها موجودة. والـ realism بتسأل هل ينفع تتنفذ في حدود الـ budget والتقنية المتاحة. والـ verifiability بتسأل هل ينفع الـ requirements تتراجع.",
          example:
            "مستند ممكن يكون consistent تماماً ويفشل في الـ realism: كل requirement متوافقة مع التانية، ومجتمعين محتاجين شغل خمس سنين وميزانية واحدة. الـ consistency لوحدها مش كفاية.",
          connect:
            "ده بيحوّل تعريف الـ validation لحاجة ينفع تعملها فعلاً. والقسم اللي جاي بيدي التقنيات اللي بتنفّذ الخمس فحوصات دي.",
          blocks: [
            {
              type: "list",
              source: "lecture",
              ordered: true,
              items: [
                "**Validity.** هل النظام بيقدّم الوظايف اللي بتدعم احتياجات العميل أحسن دعم؟",
                "**Consistency.** هل فيه تعارض بين الـ requirements؟",
                "**Completeness.** هل كل الوظايف اللي العميل طالبها موجودة؟",
                "**Realism.** هل ينفع تتنفذ في حدود الـ budget والتقنية المتاحة؟",
                "**Verifiability.** هل ينفع الـ requirements تتراجع؟",
              ],
            },
          ],
        },
        {
          heading: "تقنيات الـ requirements validation",
          define:
            "فيه تلات تقنيات للـ validation: **requirements reviews**، و**prototyping**، و**test-case generation**.",
          explain:
            "الـ requirements reviews تحليل يدوي منظم للـ requirements. والـ prototyping بيستخدم موديل قابل للتنفيذ من النظام عشان يراجع الـ requirements. والـ test-case generation بيطوّر اختبارات للـ requirements عشان يراجع قابليتها للاختبار، وده الطريقة اللي فحص الـ verifiability من القسم اللي قبله بيتنفذ بيها فعلاً.",
          example:
            "فريق بيبني شاشة جدولة عمل prototype فيه زرارين ومن غير قاعدة بيانات. العميل استخدمها عشر دقايق وقال إن الزرار التاني هو اللي محتاجه. الاكتشاف ده كلّف بعد الضهر، وكان هيكلّف إعادة كتابة لو اتلقط في وقت الـ testing.",
          connect:
            "كل تقنية بتضرب فحص مختلف من الخمسة: الـ reviews بتغطي الخمسة بالقراءة، والـ prototyping بتختبر الـ validity والـ realism بموديل شغال، والـ test-case generation بتختبر الـ verifiability مباشرة.",
        },
        {
          heading: "خصائص الـ requirements الممتازة",
          define:
            "الـ requirement الممتازة **correct**، و**unambiguous**، و**complete**، و**consistent**، و**verifiable**.",
          explain:
            "الـ correct يعني الـ requirements بتعكس الاحتياجات الحقيقية لأصحاب المصلحة. والـ unambiguous يعني مينفعش تتفسر بأكتر من طريقة عند ناس مختلفة. والـ complete يعني بتشمل وصف كل الخدمات المطلوبة. والـ consistent يعني مش بتتعارض مع بعضها. والـ verifiable يعني مكتوبة بشكل يسمح بإن النظام بعد ما يخلص يتختبر عليها.",
          example:
            "«النظام يستجيب بسرعة» مش verifiable، لأن مفيش اختبار يعدّي أو يفشل عليها. أما «النظام يرجع ملف المريض في خلال ثانيتين من طلب البحث» فدي verifiable، وكمان unambiguous، وده مش صدفة: الرقم اللي بيخليها قابلة للاختبار هو نفسه اللي بيشيل الخلاف على معنى «بسرعة».",
          connect:
            "الخمسة دول هم الخصائص اللي الخمس فحوصات بتدوّر عليها، فالقسم ده والاتنين اللي قبله بيوصفوا نفس الهدف من تلات جوانب: تدوّر على إيه، وتدوّر إزاي، والمستند شكله إيه لما يكون صح.",
        },
        {
          heading: "الـ requirements management",
          define:
            "**Requirements management** هي عملية إدارة الـ requirements المتغيرة خلال عملية الـ requirements engineering وخلال تطوير النظام.",
          explain:
            "requirements جديدة بتظهر والنظام بيتطور وبعد ما يدخل الاستخدام، فالمستند عمره ما بيخلص. محتاج تتابع كل requirement لوحدها وتحافظ على الروابط بين الـ requirements اللي بتعتمد على بعض، عشان تقدر تقيّم أثر أي تغيير، ومحتاج تعمل عملية رسمية لتقديم مقترحات التغيير وربطها بالـ system requirements.",
          example:
            "requirement إن سجل الجرعات يتصدّر مرتبطة بالـ requirement اللي بتحدد صيغة السجل. لما الصيغة تتغير، الرابط هو اللي بيقول للفريق إن requirement التصدير لازم تتغير معاها، قبل ما حد يبني التصدير على الصيغة القديمة.",
          connect:
            "ده رابع نشاط من القسم الأول، وهو اللي بيخلي التلاتة التانيين أمناء. وهو كمان سبب إن preface المستند بيشيل تاريخ إصدارات: التغيير متوقع، فبيتسجل.",
        },
        {
          heading: "سلايدات الـ business model مكانها فين في الملف ده",
          define:
            "السلايدات من 27 لـ 59 في الملف ده مش عن الـ requirements engineering. هي بتقدّم الـ business model والـ Business Model Canvas.",
          explain:
            "نفس مادة الـ business model بتفتح ملف الأسبوع السادس، اللي هو المحاضرة 2 في المادة دي، فبتتدرّس هناك كاملة بدل ما تتكرر مرتين. المحاضرة دي بتفضل على مادة الـ requirements، من السلايد 2 لـ 26، وعلى بلوك Test Yourself في السلايدين 60 و61.",
          example:
            "لو بتراجع الـ requirements للامتحان، المحاضرة دي كاملة لوحدها. ولو بتراجع الـ business model canvas، المحاضرة 2 فيها الـ nine building blocks واستراتيجيات التسعير وشكل الـ canvas.",
          connect:
            "ده المكان الوحيد في الملف اللي مادته مش في المحاضرة دي، واتسجل هنا بدل ما يتشال.",
          blocks: [
            {
              type: "note",
              title: "إحالة داخلية",
              source: "interpretation",
              text:
                "مادة الـ business model في السلايدات 27 لـ 59 من ملف الأسبوع الخامس هي نفسها السلايدات 2 لـ 34 من ملف الأسبوع السادس. ومغطاة في **المحاضرة 2**، عشان الـ canvas يتدرّس مرة واحدة وفي المحاضرة اللي عنوانها بيسميه.",
            },
          ],
        },
      ],

      keyTerms: [
        { term: "Requirements engineering", definition: "العملية اللي بتحدد النظام لازم يعمل إيه: elicitation and analysis، وspecification، وvalidation، وmanagement للـ requirements." },
        { term: "Requirements specification", definition: "عملية كتابة الـ user requirements والـ system requirements في requirements document." },
        { term: "User requirements", definition: "requirements مكتوبة بشكل يفهمه المستخدم النهائي والعميل اللي ملوش خلفية تقنية." },
        { term: "System requirements", definition: "requirements بتفاصيل أكتر وممكن تشيل معلومات تقنية أكتر." },
        { term: "Structured specification", definition: "طريقة في كتابة الـ requirements بـ natural language على فورم قياسي، فحرية الكاتب محدودة وكل requirement بترد على نفس الـ fields." },
        { term: "Pre-condition", definition: "بيان بإيه اللي لازم يكون صح قبل ما الدالة تتنادى." },
        { term: "Post-condition", definition: "بيان بإيه اللي بيبقى صح بعد ما الدالة تتنادى." },
        { term: "Use case", definition: "نوع من الـ scenario في الـ UML بيحدد الـ actors في التفاعل وبيوصف التفاعل نفسه." },
        { term: "Actor", definition: "شخص أو نظام تاني بيشارك في تفاعل مع النظام." },
        { term: "Software requirements document", definition: "البيان الرسمي باللي مطلوب من مطوري النظام، وبيشيل تعريف الـ user requirements وspecification الـ system requirements." },
        { term: "Requirements validation", definition: "إثبات إن الـ requirements بتعرّف النظام اللي العميل عايزه فعلاً." },
        { term: "Requirements management", definition: "إدارة الـ requirements المتغيرة خلال الـ requirements engineering وتطوير النظام، بمتابعة كل requirement والروابط بينها." },
      ],

      oral: [
        {
          concept: "إيه هي الأنشطة الأربعة العامة للـ requirements engineering، وبتشتغل إزاي؟",
          answer:
            "هي requirements elicitation and analysis، وrequirements specification، وrequirements validation، وrequirements management. واتسموا generic لأنهم مشتركين في كل عمليات الـ requirements. وفي الواقع الـ requirements engineering iterative: الأنشطة بتتداخل، فنتيجة الـ validation أو طلب تغيير ممكن ترجّع الفريق لنشاط سابق.",
        },
        {
          concept: "إيه الفرق بين الـ user requirements والـ system requirements؟",
          answer:
            "الـ user requirements لازم تكون مفهومة للمستخدم النهائي وللعميل اللي ملوش خلفية تقنية. والـ system requirements بتفاصيل أكتر وممكن تشيل معلومات تقنية أكتر. والاتنين بيتكتبوا في نفس الـ requirements document، الـ user requirements كتعريف والـ system requirements كspecification.",
        },
        {
          concept: "إيه هي الـ structured specification، وإمتى تبقى اختيار غلط؟",
          answer:
            "الـ structured specification طريقة في كتابة الـ requirements بتبقى فيها حرية الكاتب محدودة والـ requirements بتتكتب بطريقة قياسية على فورم، كل field فيه بياخد جانب من الـ requirement. بتشتغل كويس مع الـ embedded control systems، بس ساعات بتكون too rigid لـ requirements أنظمة الـ business، اللي فيها معلومات مفيدة مش بتدخل الـ fields.",
        },
        {
          concept: "إيه هي الـ requirements validation، وإيه الفحوصات اللي بتشملها؟",
          answer:
            "الـ requirements validation بتختص بإثبات إن الـ requirements بتعرّف النظام اللي العميل عايزه فعلاً، وأهميتها إن تكلفة غلطة الـ requirements عالية. وبتشمل خمس فحوصات: validity، هل النظام بيقدّم الوظايف اللي بتدعم احتياجات العميل أحسن دعم؛ وconsistency، هل فيه تعارض بين الـ requirements؛ وcompleteness، هل كل الوظايف المطلوبة موجودة؛ وrealism، هل ينفع تتنفذ في حدود الـ budget والتقنية المتاحة؛ وverifiability، هل ينفع تتراجع.",
        },
        {
          concept: "إيه هو الـ requirements management، وليه محتاجينه؟",
          answer:
            "الـ requirements management هي عملية إدارة الـ requirements المتغيرة خلال عملية الـ requirements engineering وتطوير النظام. ومحتاجينه لأن requirements جديدة بتظهر والنظام بيتطور وبعد ما يدخل الاستخدام. بيحافظ على متابعة كل requirement والروابط بين الـ requirements اللي بتعتمد على بعض عشان أثر التغيير يتقيّم، وبيعمل عملية رسمية لمقترحات التغيير.",
        },
      ],

      professorNote:
        "العشرة أسئلة دول هم بلوك Test Yourself في السلايدين 60 و61 من الملف ده. وهم بيراجعوا أسابيع سابقة من الكورس، الـ agile methods والـ RUP والـ scrum والـ process models، مش مادة الـ requirements بتاعة المحاضرة دي، فمفيش سؤال فيهم بيتجاوب من المحاضرة دي والصفحة بتقول كده بدل ما تخمّن. والاختيارات مكتوبة inline هنا لأن الـ field ده بيشيل بلوك نص واحد. ونص السؤال محفوظ زي ما الدكتور كتبه بالإنجليزي.",

      needsChecking: [
        {
          text:
            "آخر جملة في الـ Action field في الـ structured specification بتاعة المضخة مكتوبة كده: If the result, is rounded to zero then the minimum dose that can be delivered. زي ما هي مطبوعة، الجملة مفيهاش فعل رئيسي بعد then. واتنقلت زي ما هي بالظبط واتصلحتش.",
          where: "السلايد 9",
        },
        {
          text:
            "السلايدات من 27 لـ 59 في الملف ده هي الـ business model canvas، ومش requirements engineering. وبما إن نفس السلايدات بتفتح ملف الأسبوع السادس، فهي مغطاة في المحاضرة 2 ومتشار لها هنا بس. ولو الدكتور بيحسبها جزء من المحاضرة دي، فدي المكان الوحيد اللي المحاضرة مش شايلة فيه محتوى الملف.",
          where: "السلايدات 27 لـ 59",
        },
        {
          text:
            "بلوك Test Yourself في السلايدين 60 و61 بيسأل عن الـ agile methods والـ RUP والـ scrum والـ process models. ومفيش سؤال من العشرة بيتجاوب من مادة الملف ده، فعشرة كلهم معروضين بإجابة الصفحة القياسية بدل إجابة مختلقة.",
          where: "السلايدان 60 و61",
        },
        {
          text:
            "السلايد 24 بيعدّد خمس خصائص للـ requirements الممتازة (correct، unambiguous، complete، consistent، verifiable) والسلايد 22 بيعدّد خمس فحوصات (validity، consistency، completeness، realism، verifiability). القائمتين بيتداخلوا بس مش متطابقتين: الـ realism ملهاش خاصية مقابلة. والاتنين معروضين زي ما السلايدات بيديهم.",
          where: "السلايدان 22 و24",
        },
      ],

      recap: [
        "الـ requirements engineering فيه أربع أنشطة عامة: elicitation and analysis، وspecification، وvalidation، وmanagement. وفي الواقع بيتداخلوا.",
        "الـ user requirements لازم تكون مقروءة لعميل غير تقني، والـ system requirements بتفاصيل أكتر وممكن تكون تقنية.",
        "أربع notations: natural language، وstructured natural language، وgraphical notations، وmathematical specifications.",
        "الـ structured specification بتحصر الكاتب في fields ثابتة؛ الـ pre-condition بتقول إيه اللي صح قبل النداء والـ post-condition بعده.",
        "الـ requirements document هو البيان الرسمي باللي مطلوب، وبيقول إيه (WHAT) مش إزاي (HOW).",
        "الـ validation بتسأل: valid، consistent، complete، realistic، verifiable.",
        "تقنيات الـ validation: requirements reviews، prototyping، test-case generation.",
        "الـ requirements management بيتابع الـ requirements المتغيرة والروابط بينها عشان أثر أي تغيير يتقيّم.",
      ],

  };
})();
