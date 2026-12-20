/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 3

   Architectural Design. Same section order and the same section count as the
   English lecture: seventeen sections, then the key terms, the oral answers,
   the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[6]) return;

  S.lectures[6].arabic = {
  "bigPicture": "المحاضرة دي عن التركيب العام للنظام: أنهي components موجودة، وإزاي بترتبط ببعض، وليه بنختار تركيب بدل التاني. هتتعلم إيه هو الـ architectural design وليه يستاهل إن يكون عندك architecture مكتوبة صريحة، والخمسة architectural patterns اللي الكورس بيستخدمهم (MVC، وlayered، وrepository، وclient-server، وpipe and filter)، والـ architectures اللي بتتكرر في transaction processing وinformation systems وlanguage processing. وأهميتها إن الـ architecture هي الحلقة بين الـ requirements والـ design: الـ requirements بتقول النظام لازم يعمل إيه، والـ architecture بتقرر هل ده ممكن يتعمل أصلاً ولا لأ.",
  "sections": [
    {
      "heading": "إيه هو الـ architectural design",
      "define": "الـ **architectural design** معنية بفهم إزاي نظام السوفتوير المفروض يتنظم، وتصميم التركيب العام للنظام ده.",
      "explain": "هي الـ **critical link** بين الـ design والـ requirements engineering، لأنها بتحدد الـ main structural components في النظام والعلاقات بينها. ومخرَج عملية الـ architectural design هو **architectural model** بيوصف إزاي النظام متظم كمجموعة components بتتكلم مع بعض.",
      "example": "في نظام مكتبة، الـ architectural model بيسمّي الـ user interface، والـ search service، والـ document store، والـ authentication service، وبيقول أنهي واحد فيهم بيكلم التاني. ومش بيقول أي واحد فيهم مكتوب بإيه، ولا الـ search algorithm بيشتغل إزاي.",
      "connect": "دي أرضية المحاضرة كلها. كل اللي جاي بعد كده قرار في التركيب اللي القسم ده بيحدده: أنهي characteristics نحسّنها، وأنهي pattern نستخدم، والنظام بيتبع أنهي application architecture."
    },
    {
      "heading": "الـ architecture في نظام تحكم روبوت تعبئة",
      "define": "نظام تحكم روبوت التعبئة هو المثال المشروح في المحاضرة لـ architecture: sub-systems منفصلة للـ vision، وobject identification، وpackaging selection، وpacking، وarm control، وgripper control، والـ conveyor، وكلهم بينسقوا مع بعض عشان يعبّوا جسم.",
      "explain": "اقرا الرسمة كمجموعة components والأسهم اللي بينهم. نظام الـ vision ونظام الـ object identification بيحددوا الجسم ده إيه؛ ونظام الـ packaging selection بيختار يحطه في إيه؛ ونظام الـ packing بيحرّكه؛ والـ arm controller والـ gripper controller والـ conveyor controller بينفذوا الأفعال المادية. ومفيش component بيعرف الشغل كله، وكل واحد فيهم ممكن يتستبدل لو الـ interface بتاعه فضل زي ما هو.",
      "example": "لو المصنع اشترى gripper جديد، الـ gripper controller بيتغير ونظام الـ packing بيفضل ماسك ناحيته من الـ interface. ودي القيمة العملية للرسمة: بتوضّح التغيير بيقف فين.",
      "connect": "دي الصورة الملموسة اللي ورا تعريف القسم اللي فات. والقسم اللي جاي بيشرح ليه رسمها بشكل صريح يستاهل المجهود."
    },
    {
      "heading": "مميزات الـ explicit architecture",
      "define": "الـ explicit architecture بتدي تلات مميزات: **stakeholder communication**، و**system analysis**، و**large-scale reuse**.",
      "explain": "الـ stakeholder communication معناها إن الـ architecture ممكن تكون محور النقاش لأصحاب المصلحة في النظام. والـ system analysis معناها إن تحليل هل النظام يقدر يحقق الـ non-functional requirements بتاعته بقى ممكن. والـ large-scale reuse معناها إن الـ architecture ممكن تكون قابلة لإعادة الاستخدام في مجموعة أنظمة، وإن product-line architectures ممكن تتطوّر.",
      "example": "متطلب أداء بـ 200 مستخدم متزامن بيتجاوب عليه بالإشارة للـ architecture: طبقة web واحدة، وapplication server واحد، وdatabase واحدة. هل ده يقدر يستحمل الرقم ده سؤال معماري، ومش ممكن يتسأل غير لما التركيب يبقى مكتوب.",
      "connect": "عشان كده رسمة القسم اللي فات تستاهل إنها تتعمل. والتلات مميزات دول هم كمان تلات استخدامات لباقي المحاضرة: الـ reuse بيوّدي للـ patterns، والـ analysis بيوّدي للقسم اللي جاي عن الـ characteristics.",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Stakeholder communication.** الـ architecture ممكن تكون محور نقاش لأصحاب المصلحة.",
            "**System analysis.** معناها إن تحليل هل النظام يقدر يحقق الـ non-functional requirements بقى ممكن.",
            "**Large-scale reuse.** الـ architecture ممكن تكون قابلة لإعادة الاستخدام في مجموعة أنظمة؛ وproduct-line architectures ممكن تتطوّر."
          ]
        }
      ]
    },
    {
      "heading": "إعادة استخدام الـ architecture",
      "define": "الأنظمة اللي في نفس الـ domain كتير بيكون عندها architectures متشابهة بتعكس مفاهيم الـ domain، والـ **architectural pattern** (أو **style**) بيلتقط جوهر architecture معيّنة عشان تقدر تتبني بأشكال مختلفة.",
      "explain": "الـ application product lines مبنية حول core architecture وعليها variants بتحقق متطلبات عميل معيّن. وarchitecture النظام ممكن تتصمم حول pattern أو أكتر، والـ patterns دي هي اللي بتخلي الـ reuse ممكن من غير ما تنسخ نظام كامل.",
      "example": "نظامين مستشفى من شركتين مختلفتين لسه بينهم نفس التركيب: user interface، ومجموعة record services، وdatabase. الـ pattern هو الجزء اللي بينتقل؛ والكود هو الجزء اللي مابينتقلش.",
      "connect": "ده بيتبع على طول من الـ large-scale reuse في القسم اللي فات، وبيجهّز للـ patterns نفسها، وهم الستة أقسام الجاية من المحاضرة."
    },
    {
      "heading": "الـ architecture والـ system characteristics",
      "define": "الـ architecture هي المكان اللي الـ non-functional requirements بتتكسب فيه أو بتتخسر. والسلايدات بتربط خمس characteristics بالقرارات المعمارية اللي بتدعمهم: **performance**، و**security**، و**safety**، و**availability**، و**maintainability**.",
      "explain": "الـ performance بتيجي من إنك تحصر العمليات الحرجة في مكان واحد وتقلل الاتصالات وتستخدم components كبيرة مش fine-grain. والـ security بتيجي من layered architecture والأصول الحرجة في الطبقات الداخلية. والـ safety بتيجي من حصر الـ safety-critical features في عدد قليل من الـ sub-systems. والـ availability بتيجي من redundant components وآليات fault tolerance. والـ maintainability بتيجي من components صغيرة قابلة للاستبدال.",
      "example": "لاحظ إن الـ performance والـ maintainability بيسحبوا في اتجاهين متعاكسين: الـ components الكبيرة بتقلل الاتصالات وده بيساعد الـ performance، والـ fine-grain components أسهل في الاستبدال وده بيساعد الـ maintainability. والـ architecture هي المكان اللي المقايضة دي بتتحسم فيه، ومش ممكن تتحسم في كل حتة في نفس الوقت.",
      "connect": "ده ميزة الـ system analysis اللي اتكلمنا عنها قبل كده، بشكل ملموس. وبرضه بيفسّر ليه الـ patterns الجاية متوصوفة بمميزاتها وعيوبها مش كإجابات نهائية.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الخاصية",
            "الـ architecture بتدعمها إزاي"
          ],
          "rows": [
            [
              "Performance",
              "احصر العمليات الحرجة وقلل الاتصالات. استخدم components كبيرة مش fine-grain."
            ],
            [
              "Security",
              "استخدم layered architecture والأصول الحرجة في الطبقات الداخلية."
            ],
            [
              "Safety",
              "احصر الـ safety-critical features في عدد قليل من الـ sub-systems."
            ],
            [
              "Availability",
              "ضيف redundant components وآليات fault tolerance."
            ],
            [
              "Maintainability",
              "استخدم fine-grain components قابلة للاستبدال."
            ]
          ],
          "caption": "الـ architecture والـ system characteristics (السلايد 8)"
        }
      ]
    },
    {
      "heading": "الـ architectural patterns",
      "define": "الـ **architectural pattern** وصف منمّق لـ good design practice، اتجرّب واتأكد في بيئات مختلفة.",
      "explain": "الـ patterns وسيلة لتمثيل المعرفة ومشاركتها وإعادة استخدامها. ولازم تحتوي معلومات عن إمتى تكون مفيدة وإمتى لأ، وممكن تتمثل بجداول وبرسمات. وده بالظبط الشكل اللي الأقسام الجاية بتستخدمه: جدول فيه الاسم والوصف والمثال وإمتى يستخدم والمميزات والعيوب، ومعاه رسمة.",
      "example": "الخمسة patterns في المحاضرة دي متوصوفين بنفس شكل الجدول عشان يتقارنوا حقل بحقل. وده هدف الجدول: pattern مش قادر تقارنه هو pattern مش قادر تختاره.",
      "connect": "ده الشكل اللي أقسام الـ patterns بتمشي عليه، وده سبب إنها مكتوبة كجداول مش كنص عادي."
    },
    {
      "heading": "الـ Model-View-Controller (MVC)",
      "define": "الـ **MVC** بيفصل الـ presentation والـ interaction عن بيانات النظام. والنظام بيتنظم في تلات components منطقية بتتفاعل مع بعض: الـ **Model** بيدير بيانات النظام والعمليات المرتبطة بيها، والـ **View** بيحدد ويدير إزاي البيانات بتتعرض للمستخدم، والـ **Controller** بيدير تفاعل المستخدم زي ضغطات الكيبورد والماوس، وبيوصل التفاعلات دي للـ View والـ Model.",
      "explain": "بيتستخدم لما يكون فيه أكتر من طريقة لعرض البيانات والتفاعل معاها، وكمان لما تكون متطلبات التفاعل والعرض في المستقبل غير معروفة. وميزته إنه بيسمح للبيانات تتغير مستقلة عن تمثيلها والعكس. وعيبه إنه ممكن يجيب كود زيادة وتعقيد في الكود لما يكون الـ data model والتفاعلات بسيطة.",
      "example": "مثال الويب اللي في السلايدات هو المثال العادي: view في المتصفح، وcontroller بيستقبل الطلب، وmodel شايل البيانات. ونفس البيانات بعد كده تتعرض كصفحة أو تقرير أو شاشة موبايل من غير ما الـ model يتغير.",
      "connect": "ده أول pattern من الخمسة، وهو اللي بيتعامل مع العرض والتفاعل. والـ pattern اللي بعده، الـ layered، بيتعامل مع تركيب النظام اللي تحت العرض ده."
    },
    {
      "heading": "الـ layered architecture",
      "define": "الـ **layered architecture** بتنظّم النظام في مجموعة layers (أو abstract machines)، وكل layer بتقدّم مجموعة خدمات. وبتستخدم لنمذجة الـ interfacing بين الـ sub-systems.",
      "explain": "الـ pattern بينظّم النظام في layers والوظائف المرتبطة بكل layer جوّاها، والـ layer بتقدّم خدمات للـ layer اللي فوقيها، فالطبقات الأدنى بتمثّل core services اللي غالباً هتستخدم في النظام كله. وبتدعم التطوير التدريجي للـ sub-systems في طبقات مختلفة، ولما interface طبقة يتغير، الطبقة المجاورة بس هي اللي بتتأثر. لكن في نفس الوقت، تركيب الأنظمة بالطريقة دي بيبقى مصطنع كتير من الأوقات.",
      "example": "بتستخدم لما تبني facilities جديدة فوق أنظمة موجودة، ولما التطوير يتوزع على أكتر من team كل واحد مسؤول عن layer، ولما يكون فيه مطلب multi-level security. ومثال السلايدات هو layered model لنظام مشاركة مستندات محمية بحقوق نشر موجودة في مكتبات مختلفة.",
      "connect": "الـ layering هي الـ pattern اللي خاصية الـ security اللي اتكلمنا عنها قبل كده مبنية عليه، لأن الأصول الحرجة بتتحط في الطبقات الداخلية. وهي كمان الـ pattern اللي architectures أنظمة المعلومات في آخر المحاضرة بتطلع عليه."
    },
    {
      "heading": "الـ repository architecture",
      "define": "في الـ **repository architecture**، كل بيانات النظام بتتدار في central repository كل الـ components بتوصله، والـ components مش بتتفاعل مباشرة، بس من خلال الـ repository.",
      "explain": "الـ sub-systems لازم تتبادل بيانات، وفيه طريقتين: إما البيانات المشتركة تتخزن في database أو repository مركزية وكل الـ sub-systems توصلها، أو كل sub-system يكون عنده database بتاعته وبيبعت البيانات صريحة لبقية الـ sub-systems. ولما تكون كمية البيانات الكبيرة محتاجة تتشارك، فالـ repository model هو الأكثر استخداماً، لأنه efficient data sharing mechanism.",
      "example": "مثال السلايدات هو الـ IDE، حيث الـ components بتستخدم repository لمعلومات تصميم النظام، وكل أداة بتولّد معلومات بتبقى متاحة للأدوات التانية. فالـ UML editor والـ code generator والـ design analyzer والـ report generator عمرهم ما بيكلموا بعض؛ كلهم بيقروا ويكتبوا في project repository.",
      "connect": "الـ layering بتنظّم النظام بمستوى الخدمة، أما الـ repository فبتنظّمه حول البيانات المشتركة. وهو الـ pattern اللي تروحله لما تكون البيانات هي الحاجة اللي لازم تفضل متسقة."
    },
    {
      "heading": "الـ client-server architecture",
      "define": "الـ **client-server architecture** distributed system model بيوضّح إزاي البيانات والمعالجة موزّعة على مجموعة components.",
      "explain": "هي مجموعة **servers** مستقلة بتقدّم خدمات محددة زي الطباعة أو إدارة البيانات، ومجموعة **clients** بتنادي الخدمات دي، و**network** بتسمح للـ clients توصل الـ servers. وممكن تتنفذ على جهاز واحد. وبتستخدم لما تكون البيانات في shared database محتاجة تتوصل من أماكن متعددة، ولأن الـ servers ممكن تتكرر، ممكن تستخدم كمان لما يكون الحمل على النظام متغير.",
      "example": "مثال السلايدات هو مكتبة أفلام وفيديو أو DVD متظمة كـ client-server: أربع clients على الإنترنت، وservers منفصلة للكاتالوج، ومخزن الفيديو، ومخزن الصور، ومعلومات الأفلام والصور.",
      "connect": "ده الـ pattern الخاص بتوزيع النظام على أجهزة، وده اللي التلات patterns اللي قبله مش بيقرروه. وهو كمان الـ pattern اللي خاصية الـ availability بتبان فيه أوضح، لأن الـ server ممكن يتكرر."
    },
    {
      "heading": "الـ pipe and filter architecture",
      "define": "في الـ **pipe and filter** architecture، الـ functional transformations بتعالج مدخلاتها وتطلع مخرجات: كل processing component (واسمها **filter**) منفصلة وبتعمل نوع واحد من تحويل البيانات، والبيانات بتجري في **pipe** من component لcomponent عشان تتعالج.",
      "explain": "وممكن يتسمى pipe and filter model، زي ما هو الحال في UNIX shell. والـ variants من الطريقة دي شائعة جداً، ولما تكون التحويلات متتالية يبقى ده **batch sequential** model، وده مستخدم بكثرة في data processing systems. وهو شائع في data processing applications، سواء batch أو transaction، حيث المدخلات بتتعالج على مراحل منفصلة تطلع مخرجات مرتبطة بيها. وهو مش مناسب فعلاً للأنظمة التفاعلية.",
      "example": "مثال السلايدات هو payments system: اقرا الـ invoices الصادرة وحدد المدفوعات، وبعدين إما طلّع receipts أو حدد المدفوعات المستحقة وطلّع payment reminder. كل صندوق بيعمل تحويل واحد، والأسهم بتنقل البيانات.",
      "connect": "ده الـ pattern الخاص بالمعالجة مش بالتخزين ولا بالخدمة. الـ repository بتحتفظ بالبيانات في مكان واحد، والـ client-server بتوزّع الخدمات على شبكة، أما الـ pipe and filter فبتحرّك البيانات في سلسلة خطوات، وعشان كده أنظمة الـ transaction processing في آخر المحاضرة متظمة بالطريقة دي.",
      "codeAr": [
        {
          "purpose": "ده مثال السلايد على أسلوب pipe and filter في سطر واحد: كل أمر هنا filter، والـ pipe بينقل ناتج أمر لللي بعده.",
          "keyPoints": [
            "بيعرض محتويات الفولدر: الفلتر ده هو اللي بيولّد البيانات.",
            "بيشيل السطور اللي بتطابق النمط: الفلتر ده بيعدّل البيانات.",
            "بيعرض النتيجة صفحة صفحة: الفلتر ده بيستهلك البيانات."
          ],
          "caption": "السلايد بيدي كمان مثال أطول: cat access.log | grep 404 | awk ... | sort | uniq -c، وبيوصفه بأنه بيعدّ عدد مرات ظهور خطأ 404 في سجل السيرفر لكل IP address."
        }
      ]
    },
    {
      "heading": "الـ application architectures",
      "define": "الـ **application architectures** هي الـ architectures اللي بتتكرر على فئة كاملة من التطبيقات. والسلايدات بتسمّي نوعين generic application architectures مستخدمين جداً: **transaction processing systems** و**language processing systems**.",
      "explain": "أنظمة الـ transaction processing بتظهر في أنظمة التجارة الإلكترونية وأنظمة الحجز. وأنظمة الـ language processing بتظهر في الـ compilers وcommand interpreters. ومعرفة النظام بيتبع أنهي فئة هو اختصار لـ architecture بتاعته، لأن الفئة دي اتحلّت قبل كده.",
      "example": "نظام حجز لسينما ونظام حجز لعيادة بيبانوا مالهمش علاقة ببعض لحد ما تدرك إن الاتنين transaction processing systems، وساعتها بقى بينهم نفس تركيب الـ input والـ processing والـ output.",
      "connect": "ده ميزة الـ reuse من أول المحاضرة، مطبقة على أكبر مقياس. والتلات أقسام الجاية هي التلات فئات: transaction processing، وinformation systems، وlanguage processing."
    },
    {
      "heading": "أنظمة الـ transaction processing",
      "define": "أنظمة الـ **transaction processing** بتعالج طلبات المستخدم للمعلومات من database، أو طلبات تحديث الـ database.",
      "explain": "من ناحية المستخدم، الـ **transaction** هي أي سلسلة عمليات مترابطة بتحقق هدف، زي معرفة مواعيد رحلات من لندن لباريس. والمستخدمين بيعملوا طلبات خدمة asynchronous، والـ **transaction manager** بيعالجها. وأنظمة الـ transaction processing ممكن تتنظم كـ pipe and filter architecture، والـ components مسؤولة عن الـ input والـ processing والـ output.",
      "example": "التركيب اللي السلايدات بتديه هو I/O processing، وapplication logic، وtransaction manager، وdatabase. والـ ATM هو المثال المشروح: الـ input في الماكينة بيجيب رقم حساب العميل ويتحقق من الكارت ويختار الخدمة؛ والـ processing في الـ database بيستعلم عن الحساب ويحدّثه؛ والـ output في الماكينة بيطبع التفاصيل ويرجّع الكارت ويصرف الكاش.",
      "connect": "ده أول application architecture، وهو مبني من الـ patterns اللي اتغطت قبل كده: pipe and filter لمراحل الـ input والـ processing والـ output، وdatabase في الآخر."
    },
    {
      "heading": "الـ architecture في أنظمة المعلومات",
      "define": "الـ **information system** بيسمح بوصول متحكّم فيه لقاعدة معلومات كبيرة، زي كاتالوج مكتبة، أو جدول رحلات طيران، أو سجلات المرضى في مستشفى.",
      "explain": "كل الأنظمة اللي فيها تفاعل مع shared database ممكن تعتبر transaction-based information systems، وأنظمة المعلومات تقريباً دايماً web-based، والـ user interface بتاعها متنفذ في متصفح. وعندها generic architecture ممكن تتنظم كـ **layered architecture**، وهي transaction-based لأن التفاعل معاها غالباً فيه database transactions. والطبقات هي user interface، وuser communications، وinformation retrieval، وsystem database.",
      "example": "نظام Mentcare مرسوم بأربع طبقات: متصفح في الأعلى، وبعده login وrole checking وform and menu manager وdata validation، وبعده security management وpatient info. manager وdata import and export وreport generation، وفي الآخر transaction management وpatient database.",
      "connect": "هنا الـ layered pattern والتلات transaction processing class بيتقابلوا. الـ layering هو الـ pattern من نص المحاضرة؛ والطابع الـ transaction-based هو القسم اللي فات."
    },
    {
      "heading": "أنظمة الـ language processing",
      "define": "أنظمة الـ **language processing** بتترجم لغة لممثل تاني لنفس اللغة، وفي حالة لغات البرمجة ممكن كمان تنفّذ الكود الناتج.",
      "explain": "الـ compilers بتترجم لغة برمجة لـ machine code. وأنظمة معالجة اللغة الطبيعية ممكن تترجم لغة طبيعية للغة تانية، مثلاً من الفرنسي للنرويجي. والنظام ده بياخد لغة طبيعية أو صناعية كمدخل ويولّد تمثيل تاني ليها، وممكن يشمل **interpreter** ينفّذ التعليمات اللي في اللغة اللي بتتعالج. وبيستخدم في المواقف اللي أسهل طريقة فيها لحل مشكلة هي وصف algorithm أو وصف بيانات النظام، وأدوات الـ meta-case بتعالج وصف الأدوات وقواعد الطريقة وبتولّد أدوات.",
      "example": "التركيب اللي السلايدات بتديه فيه تلات مراحل. تعليمات اللغة المصدر بتحدد البرنامج اللي هيتنفّذ؛ والمترجم بيحوّل التعليمات دي لتعليمات لـ abstract machine؛ والتعليمات دي بتتفسّرها component تانية بتجيب التعليمات للتنفيذ وتنفّذها مستخدمة، لو لازم، بيانات من الـ environment. ومخرَج العملية هو نتيجة تفسير التعليمات على بيانات المدخل.",
      "connect": "ده تاني application architecture. وهو اللي بيظهر فيه الـ repository جوّه الـ compiler، والقسم الأخير من المحاضرة بيوضّح ده."
    },
    {
      "heading": "مكونات الـ compiler",
      "define": "الـ compiler مبني من ست components: **lexical analyzer**، و**symbol table**، و**syntax analyzer**، و**syntax tree**، و**semantic analyzer**، و**code generator**.",
      "explain": "الـ lexical analyzer بياخد tokens اللغة المدخلة ويحوّلها لصيغة داخلية. والـ symbol table بتحتفظ بمعلومات عن أسماء الكيانات (متغيرات، أسماء classes، أسماء objects، إلخ) المستخدمة في النص اللي بيترجم. والـ syntax analyzer بيتحقق من الـ syntax بتاعة اللغة اللي بتترجم. والـ syntax tree تركيب داخلي بيمثّل البرنامج اللي بيتترجم. والـ semantic analyzer بيستخدم معلومات من الـ syntax tree والـ symbol table عشان يتحقق من الصحة الدلالية للنص المدخل. والـ code generator بيمشي على الـ syntax tree ويولّد abstract machine code.",
      "example": "في برنامج من سطر واحد زي a = b + 1، الـ lexical analyzer بيطلّع الـ tokens، والـ syntax analyzer بيتحقق إنهم بيكوّنوا جملة صحيحة، والـ syntax tree بيسجّل إن الجمع هو الجذر، والـ symbol table عارف a وb إيه وأنواعهم، والـ semantic analyzer بيتحقق إن الأنواع تسمح بالجمع، والـ code generator بيمشي على الشجرة ويطلّع التعليمات.",
      "connect": "الـ components دي هي اللي التلات مراحل في القسم اللي فات متكوّنة منها، وهم مرتبين في architectureـين مختلفتين، وده القسم الأخير من المحاضرة.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Component",
            "بتعمل إيه"
          ],
          "rows": [
            [
              "Lexical analyzer",
              "بتاخد tokens اللغة المدخلة وتحوّلها لصيغة داخلية."
            ],
            [
              "Symbol table",
              "بتحتفظ بمعلومات عن أسماء الكيانات (متغيرات، أسماء classes، أسماء objects، إلخ) المستخدمة في النص اللي بيترجم."
            ],
            [
              "Syntax analyzer",
              "بتتحقق من الـ syntax بتاعة اللغة اللي بتترجم."
            ],
            [
              "Syntax tree",
              "تركيب داخلي بيمثّل البرنامج اللي بيتترجم."
            ],
            [
              "Semantic analyzer",
              "بتستخدم الـ syntax tree والـ symbol table للتحقق من الصحة الدلالية للنص المدخل."
            ],
            [
              "Code generator",
              "بتمشي على الـ syntax tree وتولّد abstract machine code."
            ]
          ],
          "caption": "مكونات الـ compiler (السلايدين 49 و50)"
        }
      ]
    },
    {
      "heading": "اتنين architectures للـ compiler: repository و pipe and filter",
      "define": "الـ compiler ممكن يتبني كـ **repository architecture**، والـ symbol table والـ syntax tree بيلعبوا دور central information repository، أو كـ **pipe and filter** architecture بمراحل تحليل متتالية، أو كخليط من الاتنين.",
      "explain": "في نسخة الـ repository، الـ symbol table والـ syntax tree بيعملوا central information repository، وتعريف الـ grammar وتعريف صيغة المخرَج بتاع البرنامج اتشالوا من الأدوات واتحطوا في الـ repository. وفي نسخة الـ pipe and filter، الـ symbol table بتبقى repository للبيانات المشتركة، ومراحل التحليل الـ lexical والـ syntactic والـ semantic متظمة بالتتابع وبتتواصل من خلال الـ symbol table المشتركة. وممكن تستخدم architectural patterns تانية في نظام معالجة اللغة، والـ compilers ممكن تتنفذ بخليط من repository وpipe and filter.",
      "example": "نفس الست components بيظهروا في الرسمتين. والفرق في الأسهم: في نسخة الـ repository كل analyzer بيقرا ويكتب في المركز المشترك، وفي نسخة الـ pipe and filter البيانات بتتنقل من lexical لsyntactic لsemantic لتوليد الكود، والـ symbol table قاعدة فوقهم كلهم.",
      "connect": "ده بيقفل المحاضرة بإنه يحط اتنين من patterns بتاعتها في نظام واحد، وده نهاية صادقة: الـ architecture الحقيقية عادة أكتر من pattern، والاختيار بيدور حول أنهي علاقات عايزها مباشرة."
    }
  ],
  "keyTerms": [
    {
      "term": "Architectural design",
      "definition": "فهم إزاي نظام السوفتوير المفروض يتنظم، وتصميم التركيب العام للنظام ده."
    },
    {
      "term": "Architectural model",
      "definition": "مخرَج الـ architectural design: وصف إزاي النظام متظم كمجموعة components بتتكلم مع بعض."
    },
    {
      "term": "Architectural pattern",
      "definition": "وصف منمّق لـ good design practice، اتجرّب واتأكد في بيئات مختلفة، وممكن يتبني بأشكال مختلفة."
    },
    {
      "term": "Model-View-Controller",
      "definition": "pattern بيفصل الـ presentation والـ interaction عن بيانات النظام، بـ Model وView وController."
    },
    {
      "term": "Layered architecture",
      "definition": "تنظيم في layers، كل واحدة بتقدّم خدمات للـ layer اللي فوقيها، والـ core services في الطبقات الأدنى."
    },
    {
      "term": "Repository architecture",
      "definition": "architecture كل البيانات بتتدار فيها في central repository كل الـ components بتوصله، والـ components مش بتتفاعل مباشرة."
    },
    {
      "term": "Client-server architecture",
      "definition": "distributed model فيه servers مستقلة بتقدّم خدمات، وclients بتناديها، وشبكة بينهم."
    },
    {
      "term": "Pipe and filter",
      "definition": "architecture كل processing component (filter) بتعمل تحويل بيانات واحد، والبيانات بتجري في pipes بينهم."
    },
    {
      "term": "Batch sequential",
      "definition": "variant من pipe and filter التحويلات فيه متتالية، ومستخدم بكثرة في data processing systems."
    },
    {
      "term": "Transaction",
      "definition": "من ناحية المستخدم، أي سلسلة عمليات مترابطة بتحقق هدف."
    },
    {
      "term": "Transaction manager",
      "definition": "الـ component اللي بيعالج طلبات المستخدم الـ asynchronous في نظام transaction processing."
    },
    {
      "term": "Information system",
      "definition": "نظام بيسمح بوصول متحكّم فيه لقاعدة معلومات كبيرة، زي كاتالوج مكتبة أو جدول رحلات أو سجلات مستشفى."
    },
    {
      "term": "Language processing system",
      "definition": "نظام بيترجم لغة لممثل تاني ليها، وفي لغات البرمجة ممكن ينفّذ الناتج."
    },
    {
      "term": "Lexical analyzer",
      "definition": "الـ component في الـ compiler اللي بياخد tokens اللغة المدخلة ويحوّلها لصيغة داخلية."
    },
    {
      "term": "Symbol table",
      "definition": "الـ component في الـ compiler اللي بتحتفظ بمعلومات عن أسماء الكيانات في النص اللي بيترجم."
    },
    {
      "term": "Syntax tree",
      "definition": "تركيب داخلي بيمثّل البرنامج اللي بيتترجم."
    },
    {
      "term": "Semantic analyzer",
      "definition": "الـ component في الـ compiler اللي بتستخدم الـ syntax tree والـ symbol table للتحقق من الصحة الدلالية للنص المدخل."
    }
  ],
  "oral": [
    {
      "concept": "إيه هو الـ architectural design، وليه بيتسمى الـ critical link؟",
      "answer": "الـ architectural design معنية بفهم إزاي نظام السوفتوير المفروض يتنظم وتصميم التركيب العام للنظام ده. وهي الـ critical link بين الـ design والـ requirements engineering لأنها بتحدد الـ main structural components في النظام والعلاقات بينها. ومخرَجها architectural model بيوصف إزاي النظام متظم كمجموعة components بتتكلم مع بعض."
    },
    {
      "concept": "إيه مميزات الـ explicit architecture؟",
      "answer": "تلاتة. الـ stakeholder communication، لأن الـ architecture ممكن تكون محور نقاش لأصحاب المصلحة. والـ system analysis، لأنها بتخلي تحليل هل النظام يقدر يحقق الـ non-functional requirements ممكن. والـ large-scale reuse، لأن الـ architecture ممكن تكون قابلة لإعادة الاستخدام في مجموعة أنظمة، وproduct-line architectures ممكن تتطوّر."
    },
    {
      "concept": "الـ architecture بتدعم الـ non-functional characteristics إزاي؟",
      "answer": "الـ performance بتدعمها بحصر العمليات الحرجة وتقليل الاتصالات واستخدام components كبيرة مش fine-grain. والـ security بـ layered architecture والأصول الحرجة في الطبقات الداخلية. والـ safety بحصر الـ safety-critical features في عدد قليل من الـ sub-systems. والـ availability بـ redundant components وآليات fault tolerance. والـ maintainability بـ fine-grain components قابلة للاستبدال."
    },
    {
      "concept": "إيه هو الـ MVC، وإمتى يستخدم، وإيه عيبه؟",
      "answer": "الـ MVC بيفصل الـ presentation والـ interaction عن بيانات النظام، وبيحط النظام في Model بيدير البيانات والعمليات عليها، وView بيحدد ويدير إزاي البيانات بتتعرض، وController بيدير تفاعل المستخدم ويوصّله للـ View والـ Model. وبيتستخدم لما يكون فيه أكتر من طريقة لعرض البيانات والتفاعل معاها، ولما تكون متطلبات التفاعل والعرض في المستقبل غير معروفة. وميزته إن البيانات تتغير مستقلة عن تمثيلها والعكس؛ وعيبه كود زيادة وتعقيد لما يكون الـ data model والتفاعلات بسيطة."
    },
    {
      "concept": "قارن بين الـ repository والـ client-server.",
      "answer": "في الـ repository architecture كل البيانات بتتدار في central repository كل الـ components بتوصلها، والـ components مش بتتفاعل مباشرة، فبتبقى مستقلة والبيانات ممكن تتدار بشكل متسق، لكن الـ repository نقطة فشل واحدة. وفي الـ client-server architecture الوظائف متظمة في خدمات، كل خدمة بتتقدّم من server منفصل، والـ clients بتوصل الخدمات دي عبر شبكة، فالـ servers ممكن تتوزّع وتتكرر، لكن كل خدمة نقطة فشل واحدة والأداء بيتأثر بالشبكة زي ما بيتأثر بالنظام."
    },
    {
      "concept": "إيه هي الـ pipe and filter architecture، وإمتى مش مناسبة؟",
      "answer": "في الـ pipe and filter architecture كل processing component، وهي filter، منفصلة وبتعمل نوع واحد من تحويل البيانات، والبيانات بتجري في pipes من component لcomponent. وهي سهلة الفهم وبتدعم إعادة استخدام التحويلات وبتطابق تركيب كتير من العمليات التجارية، وسهلة التطوير بإضافة تحويلات، بس صيغة البيانات لازم تتفق عليها التحويلات اللي بتتكلم مع بعض. وهي مش مناسبة فعلاً للأنظمة التفاعلية."
    }
  ],
  "needsChecking": [
    {
      "text": "الملف مفيهوش أسئلة من الدكتور، فالمحاضرة دي مفيهاش قسم Professor's Questions & Answers. ومفيش حاجة اتألّفت تملاه.",
      "where": "الملف كله"
    },
    {
      "text": "الرسمات على السلايدات 5 و14 و15 و19 و20 و24 و28 و34 و38 و40 و43 و44 و47 و51 و53 صور. واللابلات بتاعتها اتقريت من الصفحات المرسومة واتعاد رسمها هنا. ورسمة LIBSYS (السلايد 20) ورسمة الـ web application اللي بتستخدم MVC (السلايد 15) مفيهمش نص مقروء، فمفيش واحدة فيهم اتعاد بناؤها.",
      "where": "السلايدات 15 و20"
    },
    {
      "text": "السلايد 3 بيسرد الموضوعات كـ architectural design decisions وarchitectural views وarchitectural patterns وapplication architectures. والملف مفيهوش قسم منفصل عن الـ architectural views غير الذكر في السرد ده، ولا قسم عن architectural design decisions كموضوع، فمفيش قسم لأي منهم هنا.",
      "where": "السلايد 3"
    },
    {
      "text": "عنوان القسم على السلايد 29 مكتوب Pipe and filter architecture، والسلايد بيوصف functional transformations. وعنوان السلايد 32 بيسمّي نفس الحاجة Architectural Style. الكلمتين مستخدمين على السلايدات لنفس الفكرة، والمحاضرة بتحافظ عليهم زي ما السلايدات بتعمل.",
      "where": "السلايدات 29 إلى 33"
    },
    {
      "text": "الشرح العربي على السلايد 33 بيفسّر مثال الـ pipeline على إنه بيعدّ ظهور خطأ 404 في سجل السيرفر لكل عنوان IP. وده هنا بالعربي لأن ده ملف الشرح العربي، والأمر التقني نفسه ما اتغيرش.",
      "where": "السلايد 33"
    },
    {
      "text": "الترتيب في الملف بيحط Application architectures بعد الـ patterns وقبل التلات أنواع التطبيقات، ومفيش سلايد ختامية منفصلة. والمحاضرة بتمشي على ترتيب الملف وبتخلص بـ الـ architecturتين بتوع الـ compiler، وده آخر الملف.",
      "where": "السلايدات 35 إلى 53"
    },
    {
      "text": "جملة الـ big picture في النسخة الإنجليزية بتقول four architectural patterns وبعدين بتسرد خمسة (MVC، layered، repository، client-server، pipe and filter). الشرح العربي بيقول خمسة لأن ده اللي المحاضرة بتشرحه فعلاً، والسرد الإنجليزي هو اللي فيه الغلطة.",
      "where": "المقدمة الإنجليزية للمحاضرة"
    }
  ],
  "recap": [
    "الـ architectural design بتصمم التركيب العام للنظام؛ ومخرَجها architectural model من components بتتكلم مع بعض.",
    "الـ explicit architecture بتدي stakeholder communication وsystem analysis وlarge-scale reuse.",
    "الـ performance عايزة components كبيرة، والـ maintainability عايزة fine-grain؛ والـ architecture هي مكان المقايضة دي.",
    "MVC بتفصل البيانات عن العرض؛ وlayered بترتب النظام بمستوى الخدمة؛ وrepository بتركّز البيانات؛ وclient-server بتوزّع الخدمات؛ وpipe and filter بتحرّك البيانات في تحويلات.",
    "كل pattern متوصوف بإمتى يستخدم وبعيوبه، لأن مفيش pattern صح دايماً.",
    "أنظمة الـ transaction processing هي input وapplication logic وtransaction manager وdatabase، وممكن تتنظم كـ pipe and filter.",
    "أنظمة المعلومات layered: user interface، وuser communications، وinformation retrieval، وsystem database.",
    "الـ compiler نظام language processing، وممكن يتبني كـ repository أو pipe and filter أو خليط من الاتنين."
  ]
};
})();
