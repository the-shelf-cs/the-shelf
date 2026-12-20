/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 4

   Software Testing. Same section order and the same section count as the
   English lecture: twenty-three sections, then the key terms, the oral
   answers, the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[7]) return;

  S.lectures[7].arabic = {
  "bigPicture": "المحاضرة دي عن إزاي تعرف النظام بيعمل اللي المفروض يعمله ولا لأ. بتبدأ من الـ verification والـ validation، وبعدين تفصل الـ static inspection عن الـ dynamic testing، وبعد كده بتمشي في مراحل الـ testing: unit وcomponent وsystem وrelease وuser. وأهميتها إن الـ testing هو المرحلة الوحيدة اللي النظام بيتنفذ فيها فعلاً، وإن الهدف اللي بتختبر بيه هو اللي بيحدد هتلاقي إيه.",
  "sections": [
    {
      "heading": "مكان الـ testing في الـ software process",
      "define": "الـ **software process** هو مجموعة منظمة من الأنشطة اللازمة لتطوير نظام سوفتوير: **specification**، و**design and implementation**، و**validation**، و**evolution**.",
      "explain": "الـ specification هي تعريف النظام المفروض يعمل إيه. والـ design and implementation هي تعريف تنظيم النظام وتنفيذه. والـ validation هي التأكد إنه بيعمل اللي العميل عايزه. والـ evolution هي تغيير النظام استجابة لاحتياجات العميل اللي بتتغير. والـ testing بتنتمي للـ validation، وهي النشاط اللي بيتحاسب عليه باقي العملية.",
      "example": "الـ specification طلّعت الـ requirements document، والـ design طلّع الـ architecture، ودلوقتي الـ validation لازم توري إن النظام المبني بيطابق الاتنين. ولو النظام اتغير بعد كده، الـ evolution بتبدأ الدورة من جديد والـ validation لازم تشتغل على التغيير.",
      "connect": "دي خريطة المحاضرة. كل اللي جاي بعدها تفصيل للنشاط التالت، الـ validation، والقسم الأخير بيرجع للـ evolution، لأن التغيير هو اللي بيخلي الـ regression testing لازمة."
    },
    {
      "heading": "الـ verification والـ validation",
      "define": "الـ **verification and validation** (V&V) الهدف منها إنها توري إن النظام بيطابق الـ specification بتاعته وبيحقق متطلبات عميله.",
      "explain": "وده بيشمل عمليات الفحص والمراجعة والـ system testing. والـ system testing معناها تنفيذ النظام بحالات اختبار مستخرجة من الـ specification للبيانات الحقيقية اللي النظام هيعالجها. والكلمتين مش مترادفين: الـ **verification** بتسأل هل إحنا بنبني المنتج صح، والسوفتوير لازم يطابق الـ specification؛ والـ **validation** بتسأل هل إحنا بنبني المنتج الصح، والسوفتوير لازم يعمل اللي المستخدم محتاجه فعلاً. والـ validation عملية أعم.",
      "example": "نظام مرتبات بيحسب الضريبة بالظبط زي ما الـ specification بتقول هو نظام verified. ولو الـ specification نفسها كانت فيها نسبة ضريبة غلط، يبقى النظام verified ومش validated: بيعمل بالظبط اللي اتقاله، وبيعمل حاجة غلط.",
      "connect": "ده النشاط التالت من العملية اللي في القسم اللي فات، مسمّى بدقة. والفرق بين السؤالين هو اللي باقي المحاضرة مبنية عليه، لأن الـ inspections والـ testing بيجاوبوا على كل واحد بطريقة مختلفة.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "",
            "Verification",
            "Validation"
          ],
          "rows": [
            [
              "السؤال",
              "هل إحنا بنبني المنتج صح؟",
              "هل إحنا بنبني المنتج الصح؟"
            ],
            [
              "المفروض السوفتوير يعمل إيه",
              "يطابق الـ specification بتاعته.",
              "يعمل اللي المستخدم محتاجه فعلاً."
            ],
            [
              "ملاحظة على السلايد",
              "",
              "الـ validation عملية أعم."
            ]
          ],
          "caption": "الـ verification مقابل الـ validation (السلايد 5)"
        }
      ]
    },
    {
      "heading": "الـ static والـ dynamic verification",
      "define": "الـ **software inspections** بتتعامل مع تحليل التمثيل الـ static للنظام لاكتشاف مشاكل، وده **static verification**. والـ **software testing** بتتعامل مع تنفيذ ومراقبة سلوك المنتج، وده **dynamic verification**.",
      "explain": "الـ inspections ممكن يتدعّم معاها تحليل مستندات وكود بالأدوات. وفي الـ testing النظام بيتنفذ ببيانات اختبار وسلوكه التشغيلي بيتراقب. والفرق هو هل البرنامج بيشتغل: الـ inspection بتقرا البرنامج، والـ test بيشغّله.",
      "example": "إنك تقرا function وتلاحظ إنها بتستخدم متغير غلط دي inspection. وإنك تشغّل نفس الـ function بمدخل بيطلع إجابة غلط دي testing. ونفس العيب ممكن يتلاقى بالطريقتين، بس واحدة بس فيهم محتاجة الكود يترجم (compile).",
      "connect": "دول الطريقتين لتنفيذ الـ V&V اللي في القسم اللي فات، والقسمين الجايين بياخدوا كل واحدة لوحدها."
    },
    {
      "heading": "الـ software inspections",
      "define": "الـ **software inspections** فيها ناس بيفحصوا التمثيل المصدري بهدف اكتشاف الشواذ والعيوب.",
      "explain": "وهي مش محتاجة تنفيذ النظام، وممكن تتطبق على أي تمثيل للنظام: requirements، وdesign، وtest data، وغيرها. والسلايدات بتسميها تقنية فعّالة جداً لاكتشاف الأخطاء.",
      "example": "مستند الـ requirements ممكن يتفحص قبل ما يتكتب سطر كود واحد. ودي فكرة التقنية: العيوب اللي بتتلاقى هناك بتتلاقى في أرخص لحظة ممكنة.",
      "connect": "دي الـ static verification، وده بيفسّر ليه الـ inspections بتيجي الأولى في المحاضرة: بتتطبق على كل حاجة، بما فيها المستندات اللي الـ testing عمره ما يقدر يشغّلها."
    },
    {
      "heading": "الـ inspections والـ testing مع بعض",
      "define": "الـ inspections والـ testing **complementary** ومش تقنيات متعارضة للـ verification، والاتنين لازم يتستخدموا في عملية الـ V&V.",
      "explain": "سبب إن الاتنين لازمين إن كل واحد فيهم عنده نقطة عمى. الـ inspections بتقدر تتحقق من المطابقة للـ specification لكن مش من المطابقة لمتطلبات العميل الحقيقية، والـ inspections مش بتقدر تتحقق من الخصائص غير الوظيفية زي الـ performance والـ usability.",
      "example": "الـ inspection بتقدر تأكد إن كل حقل في الفورم بيتحقق منه زي ما الـ specification بتطلب. لكن مش هتقولك إن الفورم بياخد أربع ثواني يرد على شبكة المستشفى، ولا هتقولك إن موظفي الاستقبال بيلاقوه مربك. دول محتاجين النظام شغال.",
      "connect": "ده خلاصة القسمين اللي فاتوا: الـ static والـ dynamic verification الاتنين مطلوبين لأن مفيش واحد فيهم بيغطي نقطة عمى التاني. وهي كمان الرسمة اللي تحت، وهي أوضح جملة في الملف عن كل واحد فيهم بيغطي إيه."
    },
    {
      "heading": "الـ testing: الهدف هو اللي بيحدد النتيجة",
      "define": "الـ **testing** هي عملية تنفيذ برنامج بنية إيجاد أخطاء (G. Myers).",
      "explain": "إنجاز الـ testing بيعتمد جداً على الأهداف. لو هدفك توري غياب الأخطاء، مش هتكتشف كتير. ولو بتحاول توري إن البرنامج صح، هتعمل حالات اختبار آمنة. ولو هدفك توري وجود الأخطاء، هتكتشف نسبة كبيرة منها. وجملة Dijkstra على نفس السلايد بتقول إن الـ testing بيقدر يوري وجود الـ bugs لكن عمره ما بيوري غيابها.",
      "example": "مختبِر مطلوب منه يثبت إن شاشة الـ login شغالة هيجرب كلمة السر الصح ويقف. ومختبِر مطلوب منه يكسرها هيجرب كلمة سر فاضية، وكلمة سر فيها علامة اقتباس، واتنين login في نفس الوقت. التاني بيكتشف أكتر، والفرق في الهدف مش في السوفتوير.",
      "connect": "عشان كده الـ testing متعرّفة كنية مش كنشاط. وده كمان بيفسّر القسم اللي جاي: نموذج العملية هو الشكل اللي النية دي بتاخده لما تتخطط."
    },
    {
      "heading": "نموذج لعملية الـ software testing",
      "define": "عملية الـ testing بتمشي من **design test cases** لـ **prepare test data** لـ **run program with test data** لـ **compare results to test cases**، والـ **test cases** والـ **test data** والـ **test results** والـ **test reports** هي الحاجات اللي بتنتج وبتستخدم على الطريق.",
      "explain": "الرسمة على السلايد نموذج مجرّد لعملية الـ testing التقليدية، زي ما بتستخدم في الـ plan-driven development. الـ test cases بتيجي الأول، والمقارنة في الآخر بتبقى معاها، وده اللي بيخلي النتيجة نتيجة مش رأي.",
      "example": "مثال الترتيب (sort) اللي بعد كده في المحاضرة بيمشي على نفس المسار بالظبط: الـ test case متصممة بمخرَج متوقع، والـ test data هي القايمة غير المرتبة، والبرنامج بيتشغل عليها، والمخرَج بيتقارن بالمخرَج المتوقع.",
      "connect": "ده نية القسم اللي فات مكتوبة كإجراء، وبيجهّز للمصطلحات اللي القسم اللي جاي بيعرّفها."
    },
    {
      "heading": "المصطلحات: test case وtest data وtest scenario وtest suite",
      "define": "الـ **test case** هي تحديد لمدخلات الاختبار والمخرَج المتوقع من النظام، يعني نتائج الاختبار. والـ **test data** هي المدخلات اللي اتصممت لاختبار نظام. والـ **test scenario** حكاية تتختبر. والـ **test suite** مجموعة حالات اختبار لنظام.",
      "explain": "الأربع كلمات سهل يتخلطوا والسلايدات بتفصلهم. الـ test case هي الزوج بتاع المدخل والمخرَج المتوقع، وهي تحديد مش البيانات نفسها. والـ test data هي المدخل الفعلي. والـ scenario حكاية مش زوج رسمي. والـ suite هي المجموعة.",
      "example": "في function للترتيب، الـ test data هي القايمة 12 و-29 و32، والمخرَج المتوقع -29 و12 و32. الاتنين مع بعض بيعملوا test case واحدة. والـ suite كل حالات الاختبار بتاعة function الترتيب، والـ scenario حكاية مستخدم بيرتب قايمة أسعار.",
      "connect": "دول الحاجات اللي عملية القسم اللي فات بتنتجها وتستهلكها، وهم المفردات اللي باقي المحاضرة بتستخدمها في الـ automated testing."
    },
    {
      "heading": "مثال على test case",
      "define": "السلايدات بتدي test case مشروحة لإضافة تقرير مجدول (scheduled report)، وتانية للترتيب.",
      "explain": "الأولى مكتوبة كسلسلة خطوات ونتيجة متوقعة: ادخل على الصفحة كـ administrator، وروح لصفحة Reports، واقلب على زرار Schedule reports، وضيف تقارير، وحدّث؛ والنتيجة المتوقعة إن جدول التقارير يتضاف لجدول الـ report schedule. والتانية مكتوبة كـ test data ومخرَج متوقع: test data هي 12 و-29 و32، والمخرَج المتوقع -29 و12 و32.",
      "example": "الشكلين شرعيين وبيختبروا نوعين مختلفين من الحاجات. الأول بيختبر workflow عبر user interface، والمدخل فيه سلسلة أفعال. والتاني بيختبر حساب، والمدخل فيه مجموعة قيم.",
      "connect": "ده شكل تعريف الـ test case في الواقع، وهو النقطة اللي المحاضرة بتنتقل فيها من المصطلحات للمصادر اللي بتصمم منها الاختبارات."
    },
    {
      "heading": "مصادر تحديد الـ test case",
      "define": "الـ test cases ممكن تتحدد من الـ requirements للبرنامج، وspecification بتاعته، ومجموعة scenarios أو use cases، ومجموعة sequence diagrams، وstate machine، والنظام نفسه (الكود أو تنفيذ التطبيق)، والـ heuristics زي إرشادات الاختبار، وخبرة المختبِر.",
      "explain": "السرد بيمشي من المصدر الأكثر رسمية للأقل. الـ specification بتقول المفروض يحصل إيه؛ والكود بيقول بيحصل إيه فعلاً؛ والـ heuristics والخبرة بيكملوا اللي المصادر التانية بتسيبه.",
      "example": "اختبار مستخرج من الـ specification بيتحقق من السلوك الموعود. واختبار مستخرج من الكود بيتحقق من branch الـ specification عمرها ما ذكرتها، وده بالظبط المكان اللي بيتخبى فيه سلوك غير مقصود.",
      "connect": "ده بيجاوب على السؤال اللي القسمين اللي فاتوا بيرفعوه: الـ test case بتيجي منين. وبيجهّز للقسم اللي جاي، لأن مراحل الاختبار المختلفة بتسحب من مصادر مختلفة."
    },
    {
      "heading": "مراحل الـ testing",
      "define": "فيه تلات مراحل للـ testing: **development testing**، حيث النظام بيتختبر خلال التطوير لاكتشاف الـ bugs والعيوب؛ و**release testing**، حيث team اختبار منفصل بيختبر نسخة كاملة من النظام قبل إطلاقها للمستخدمين؛ و**user testing**، حيث المستخدمين أو مستخدمين محتملين بيختبروا النظام في بيئتهم.",
      "explain": "المراحل بتختلف في مين بيختبر وإيه اللي بيتختبر. خلال التطوير الناس اللي كتبوا الكود هما اللي بيختبروه. وقبل الإطلاق team منفصل بيختبر نسخة كاملة. وفي الـ user testing النظام بيخرج من المبنى ويقابل بيئته الحقيقية.",
      "example": "مطوّر بيشغّل unit tests على function هو في development testing. وteam اختبار بيشغّل النظام كامل على قائمة الإطلاق هو في release testing. ومستشفى بيشغّل النظام أسبوع مع موظفَي استقبال هو في user testing.",
      "connect": "ده التركيب لباقي المحاضرة: الأقسام الجاية بتفكك الـ development testing لـ unit وcomponent وsystem، والـ automated testing اللي بعدها بتنتمي لأولهم."
    },
    {
      "heading": "الـ development testing: unit وcomponent وsystem",
      "define": "الـ **development testing** بتشمل كل أنشطة الاختبار اللي بيعملها الفريق اللي بيطوّر النظام: **unit testing**، و**component testing**، و**system testing**.",
      "explain": "الـ unit testing المفروض تركز على اختبار وظائف الـ objects أو الـ methods. والـ component testing هي لما كذا unit يتجمعوا ويعملوا composite components، والمفروض تركز على اختبار component interfaces. والـ system testing هي لما بعض أو كل الـ components تتجمع والنظام يتختبر ككل، والمفروض تركز على اختبار تفاعلات الـ components.",
      "example": "اختبار sum method لوحدها unit testing. واختبار الـ class اللي بتستخدم sum وبتنادي تلات classes تانية component testing، والمخاطرة في الـ interfaces. واختبار البرنامج كله بـ login حقيقي وdatabase حقيقية system testing.",
      "connect": "دي أول مرحلة من التلاتة اللي في القسم اللي فات، مفتّتة لتلات مستويات. والخمس أقسام الجاية بياخدوا المستويات بالترتيب.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المستوى",
            "بيتجمع إيه",
            "الاختبار بيركز على إيه"
          ],
          "rows": [
            [
              "Unit testing",
              "unit واحدة، بتتختبر لوحدها",
              "وظائف الـ objects أو الـ methods"
            ],
            [
              "Component testing",
              "كذا unit متجمعة في composite components",
              "الـ component interfaces"
            ],
            [
              "System testing",
              "بعض أو كل الـ components في النظام",
              "تفاعلات الـ components"
            ]
          ],
          "caption": "تلات مستويات الـ development testing (السلايد 18)"
        }
      ]
    },
    {
      "heading": "الـ unit testing",
      "define": "الـ **unit testing** هي عملية اختبار components فردية لوحدها. وهي عملية defect testing.",
      "explain": "الـ units ممكن تكون functions أو methods جوّه object، وده أبسط نوع، أو object classes فيها كذا attribute وmethod. وكلمة isolation هي المهمة: الـ unit بتتختبر من غير باقي النظام، فأي فشل بيشاور على unit واحدة مش على كل حاجة.",
      "example": "الـ sum method اللي في السلايدات هي unit من أبسط نوع: method واحدة، وبارامترين integer، وقيمة راجعة واحدة. وممكن تتختبر من غير database ولا user interface ولا أي class تانية في البرنامج.",
      "connect": "ده أول مستوى من التلاتة اللي في القسم اللي فات، وهو المكان اللي الـ automation في القسم اللي جاي بتتطبق فيه الأول، لأن الـ unit test ملهاش dependencies تتحضّر."
    },
    {
      "heading": "الـ automated testing وتلات أجزائها",
      "define": "كل ما يمكن، الـ unit testing المفروض تكون **automated** عشان الاختبارات تتشغّل وتتحقق من غير تدخل يدوي. والاختبار الـ automated فيه تلات أجزاء: جزء **setup**، اللي بتهيّئ فيه النظام بالـ test case، يعني المدخلات والمخرجات المتوقعة؛ وجزء **call**، اللي بتنادي فيه الـ object أو الـ method اللي هتتختبر؛ وجزء **assertion**، اللي بتقارن فيه نتيجة النداء بالنتيجة المتوقعة.",
      "explain": "في الـ automated unit testing بتستخدم test automation framework زي JUnit عشان تكتب وتشغّل اختبارات برنامجك. والـ unit testing frameworks بتوفر generic test classes بتورثها عشان تعمل test cases محددة، وبعد كده بتقدر تشغّل كل الاختبارات اللي نفذتها وتبلّغ، غالباً من خلال GUI، بنجاح الاختبارات أو غير ذلك. ونتايج الاختبار إما PASSED، لما المخرَج المتوقع يبقى نفسه المخرَج الفعلي، أو FAILED، لما المخرَج المتوقع يختلف عن الفعلي.",
      "example": "لو الـ assertion طلعت true، يبقى الاختبار نجح؛ ولو طلعت false، يبقى فشل. الجملة دي هي الميكانيزم كله: الـ framework مش عارف يعني إيه صح، هو بس عارف إن الـ assertion بتاعتك ثبتت ولا لأ.",
      "connect": "كده بيتعمل الـ unit testing اللي في القسم اللي فات في الواقع، والتلات أجزاء دول هما بالظبط التلات حاجات اللي مثال JUnit في القسم اللي جاي بيعملها."
    },
    {
      "heading": "مثال JUnit",
      "define": "مثال السلايدات هو class اسمه `Add` فيه static method اسمها `sum`، وclass اختبار JUnit اسمها `TestCase1_add_Junit3` بتمتد من `TestCase` وبتتحقق من الـ method بـ methodـين للاختبار.",
      "explain": "أول method اختبار هي التركيب التلاتي بالترتيب: بتعمل الـ object، وبتنادي الـ method، وبتعمل assert. وتاني method اختبار بتعيد استخدام نفس الـ class وبتغير البيانات بس، ودي ميزة الاختبارات الـ automated: حالة زيادة بتكلف خمس سطور.",
      "example": "`testAdd` بتنادي `add.sum(3, 2)` وبتعمل assert إن الناتج يساوي 5. الـ assertion بتتحقق، فالاختبار بينجح. و`testAdd_2` بتنادي `add.sum(3, -2)` وبتعمل assert إن الناتج يساوي 5.",
      "connect": "دول التلات أجزاء اللي في القسم اللي فات مكتوبين بكود حقيقي، وهو كمان السبب إن الـ regression testing في آخر المحاضرة بتبقى رخيصة لما الاختبارات تكون automated.",
      "codeAr": [
        {
          "purpose": "المكوّن اللي بيتختبر: كلاس واحد فيه method واحد، أبسط نوع من الوحدات اللي قسم الـ unit testing بيسميه.",
          "keyPoints": [
            "باراميترين int ونتيجة int، ومن غير أي اعتماد على حاجة تانية، وده اللي بيخلّيه قابل للاختبار لوحده.",
            "كل سلوك الوحدة: مجموع البراميترين."
          ]
        },
        {
          "purpose": "بيوضّح أجزاء الاختبار الآلي في JUnit 3: التجهيز، والنداء، والتأكيد.",
          "keyPoints": [
            "الإطار بيدي كلاس الاختبار العام، وحالة الاختبار بتمتد منه.",
            "التجهيز: الكائن اللي الاختبار محتاجه بيتعمل.",
            "النداء: الـ method اللي بتتختبر بتتنادى ببيانات الاختبار.",
            "التأكيد: النتيجة الفعلية بتتقارن بالنتيجة المتوقعة، والاختبار بينجح بس لو الاتنين متساويين."
          ]
        },
        {
          "purpose": "حالة اختبار تانية في نفس كلاس الاختبار، ببيانات اختبار مختلفة.",
          "keyPoints": [
            "أول test method زي ما هي وبتشتغل، فإضافة اختبار مش بتحل محل القديم.",
            "التغيير الوحيد في البيانات: البراميتر التاني بقى بالسالب.",
            "التأكيد بنفس القيمة المتوقعة بتاعة الاختبار الأول."
          ]
        }
      ]
    },
    {
      "heading": "الـ component testing",
      "define": "الـ **component testing** هي اختبار composite components: components السوفتوير كتير بتكون مكوّنة من كذا object بيتفاعلوا، وبتوصل وظائفها من خلال الـ component interface المحدد.",
      "explain": "فاختبار الـ composite components المفروض يركز على إثبات إن الـ component interface بيتصرف حسب الـ specification بتاعته. وتقدر تفترض إن الـ unit tests على الـ objects الفردية جوّه الـ component خلصت.",
      "example": "component دفع مكوّن من validator وledger وformatter بيتختبر من خلال الـ interface اللي بيقدمه لباقي النظام: بياخد إيه، وبيرجّع إيه، وبيعمل إيه لما المدخل يبقى غير صالح.",
      "connect": "ده تاني مستوى في الـ development testing، والافتراض اللي بيعمله هو سبب ترتيب المستويات: unit tests الأول، وبعدها الـ interfaces بين الـ units."
    },
    {
      "heading": "الـ interface testing وأخطاء الـ interface",
      "define": "الـ **interface testing** هدفها اكتشاف الأخطاء الناتجة عن interface errors أو افتراضات غلط عن الـ interfaces. والسلايدات بتسمّي تلات أنواع من الـ interfaces: **parameter interfaces**، و**shared memory interfaces**، و**message passing interfaces**.",
      "explain": "الـ parameter interfaces هي بيانات بتتبعت من method أو procedure لتانية. والـ shared memory interfaces هي بلوك من الذاكرة مشترك بين الـ components، وبيتحط فيه البيانات من subsystem وتتقرا منه subsystems تانية؛ والنوع ده مستخدم في الأنظمة المدمجة (embedded)، حيث الحساسات بتعمل بيانات بتتقرا وتتعالج من components تانية في النظام. والـ message passing interfaces هي اللي فيها الـ sub-systems بتطلب خدمات من sub-systems تانية.",
      "example": "تلات أخطاء الـ interface بتتبع التلات أنواع. الـ **interface misuse** هي component بتحتوي (caller) بتنادي component تانية وتغلط في استخدام الـ interface، مثلاً بارامترات بنوع غلط. والـ **interface misunderstanding** هي caller بتحط افتراضات عن سلوك الـ component اللي بتناديها وهي غلط، مثلاً binary search method بتتنادى بمصفوفة غير مرتبة، وساعتها البحث هيفشل. والـ **timing errors** بتحصل في الأنظمة الـ real-time اللي بتستخدم shared memory أو message-passing interface، حيث الـ called والـ caller بيشتغلوا بسرعات مختلفة، والـ consumer ممكن توصل لمعلومات قديمة لأن الـ producer لسه محدّثش المعلومات المشتركة.",
      "connect": "ده التفصيل اللي ورا تركيز القسم اللي فات على الـ interfaces. والـ component testing هي المكان اللي الأخطاء دي بتتلاقى فيه، والتلات أنواع بيفسّروا ليه interface ممكن يبقى غلط حتى لو كل component لوحدها صح."
    },
    {
      "heading": "الـ system testing",
      "define": "الـ **system testing** خلال التطوير فيها تجميع الـ components عشان تعمل نسخة من النظام، وبعدين اختبار النظام المتجمّع.",
      "explain": "الـ system testing بتتحقق إن الـ components متوافقة، وبتتفاعل صح، وبتنقل البيانات الصح في الوقت الصح عبر الـ interfaces بتاعتها. وهي بتتداخل مع الـ component testing، لكن السلايدات بتدي فرقين مهمين: خلال الـ system testing ممكن components قابلة لإعادة الاستخدام اتطوّرت لوحدها وأنظمة جاهزة (off-the-shelf) تتجمع مع components متطورة جديدة، وبعد كده النظام الكامل بيتختبر؛ وcomponents طوّرها أعضاء فريق أو sub-teams مختلفة ممكن تتجمع في المرحلة دي، فالـ system testing عملية جماعية مش فردية. وفي بعض الشركات، الـ system testing ممكن تشمل team اختبار منفصل من غير مشاركة من المصممين والمبرمجين.",
      "example": "نظام بيستخدم مكتبة دفع متشراة وتلات components كتبهم تلات مطورين بيتختبر ككل، لأن مفيش واحد من التلاتة يقدر يختبر التركيبة لوحده.",
      "connect": "ده تالت مستوى في الـ development testing، والطابع الجماعي اللي بيكسبه هنا هو اللي بيكمل للـ release testing في قائمة المراحل اللي في القسم اللي فات."
    },
    {
      "heading": "الـ exhaustive testing صعب",
      "define": "الـ **exhaustive testing** طريقة اختبار بتحاول تلاقي كل الأخطاء باستخدام كل مدخل ممكن.",
      "explain": "السلايد بيوضّح الفكرة بإنه يقول إيه اللي التقنية بتطلبه ويسيب الاستنتاج للقارئ: عشان تبقى exhaustive لازم تجرب كل مدخل ممكن، واللي لأي برنامج حقيقي مش كمية شغل عملية. وعشان كده الـ test cases بتتختار من المصادر اللي اتذكرت قبل كده بدل ما تتولّد بلا حدود.",
      "example": "method بتاخد بارامترين 32-bit integer عندها أكتر من ثمانية عشر كوينتيليون زوج مدخل قبل ما نحسب أي loop. مفيش suite بتغطي ده، فالمختبِر بيختار المدخلات اللي أقرب إنها تكشف عيب.",
      "connect": "ده الحد الصادق على كل حاجة من الأربع أقسام اللي فاتوا: unit وcomponent وsystem testing كلهم بيختاروا مجموعة محدودة من الحالات، والاختيار نفسه هو المهارة."
    },
    {
      "heading": "الـ test-driven development",
      "define": "الـ **test-driven development** (TDD) منهج في تطوير البرامج بتتداخل فيه الـ testing مع تطوير الكود.",
      "explain": "بتطوّر الكود تدريجياً، ومعاه اختبار للزيادة دي، ومش بتنتقل للزيادة اللي بعدها غير لما الكود اللي طوّرته يعدي اختباره. والـ TDD اتقدم كجزء من الـ agile methods زي Extreme Programming، لكن ممكن يستخدم كمان في الـ plan-driven development processes.",
      "example": "الدورة على السلايد بتمشي: حدد الوظيفة الجديدة، واكتب الاختبار، وشغّل الاختبار، ولما يفشل نفّذ الوظيفة واعمل refactor؛ ولما ينجح، ارجع وحدد الوظيفة الجديدة اللي بعدها. الاختبار موجود قبل الكود، ودي الفكرة كلها.",
      "connect": "ده بيقلب ترتيب نموذج العملية اللي في أول المحاضرة، حيث الـ test cases بتتصمم والبرنامج بيتشغل بعدها. الاتنين بيسيبوا الـ test case هي الحاجة اللي النتيجة بتتقارن بيها؛ الفرق في إمتى بتتكتب."
    },
    {
      "heading": "مميزات الـ test-driven development",
      "define": "السلايدات بتدي أربع مميزات للـ TDD: **code coverage**، و**regression testing**، و**simplified debugging**، و**system documentation**.",
      "explain": "الـ code coverage معناها إن كل segment كود بتكتبه عنده اختبار واحد على الأقل مرتبط بيه، فكل الكود المكتوب عنده اختبار واحد على الأقل، والكود بيتختبر وهو بيتكتب، فالعيوب بتتكشف بدري في التطوير. والـ regression testing معناها إن regression test suite بتتطور تدريجياً مع تطور البرنامج. والـ simplified debugging معناها إن الاختبار لما يفشل، المفروض يبقى واضح المشكلة فين، لأن الكود المكتوب جديد هو اللي محتاج يتراجع ويتعدّل. والـ system documentation معناها إن الاختبارات نفسها شكل من التوثيق بيوصف المفروض الكود يعمل إيه.",
      "example": "لو آخر حاجة اتكتبت كانت اختبار وأول حاجة اتكتبت كانت اختبار، يبقى الفشل تقريباً أكيد في الكود القليل اللي اتكتب من آخر نجاح. وده كل الـ simplified debugging.",
      "connect": "الأربعة دول إجابة سؤال ليه حد يكتب الاختبار الأول، وتاني واحد فيهم هو موضوع القسم اللي جاي."
    },
    {
      "heading": "الـ regression testing",
      "define": "تشغيل كل الاختبارات بتاعتك بعد كل تغيير اسمه **regression testing**. والـ regression testing هي اختبار النظام للتأكد إن التغييرات مكسرتش كود كان شغال قبل كده.",
      "explain": "في عملية اختبار يدوية، الـ regression testing مكلفة، لكن مع الـ automated testing بتبقى بسيطة ومباشرة. كل الاختبارات بتتعاد كل مرة يحصل تغيير في البرنامج، والاختبارات لازم تعدي بنجاح قبل ما التغيير يتعمله commit.",
      "example": "ملاحظة السلايد بالعربي بتفسّر الهدف: تتأكد إن الكود المضاف جديد مسببش أخطاء في أماكن تانية من الكود. ميزة تصدير (export) جديدة بتغير صيغة التاريخ اللي التقارير بتستخدمها من غير ما حد ياخد باله هي بالظبط نوع الضرر اللي ده بيمسكه.",
      "connect": "عشان كده الـ automation اللي في أول المحاضرة مهمة، وعشان كده تاني ميزة في الـ TDD هي regression suite. وهي كمان النقطة اللي المحاضرة بتقابل فيها الـ evolution، النشاط الرابع في الـ software process."
    },
    {
      "heading": "الـ testing والـ debugging",
      "define": "الـ **defect testing** والـ **debugging** عمليتين منفصلتين. الـ verification and validation معنية بإثبات وجود العيوب في البرنامج، والـ **debugging** معنية بتحديد مكان الأخطاء دي وإصلاحها.",
      "explain": "الـ debugging فيها تكوين فرضية عن سلوك البرنامج وبعدين اختبار الفرضيات دي لإيجاد خطأ النظام. والفرق هو نفسه اللي المحاضرة بدأت بيه: نشاط يثبت إن فيه حاجة غلط، والتاني يحدد إيه هي وفين.",
      "example": "اختبار فاشل بيقولك إن الإجمالي غلط في مدخل معيّن. وهنا تخلص وظيفة الـ testing. والـ debugging يبدأ بفرضية إن التقريب (rounding) بيحصل قبل ما الخصم يتطبق، وبعد كده بيشغّل حالة تفصل الترتيبين دول.",
      "connect": "ده بيقفل المحاضرة بفصل النشاط اللي كانت بتوصفه عن اللي بيجي بعده. الـ testing بتطلّع الدليل؛ والـ debugging بيستخدمه."
    }
  ],
  "keyTerms": [
    {
      "term": "Software process",
      "definition": "مجموعة منظمة من الأنشطة اللازمة لتطوير نظام سوفتوير: specification، وdesign and implementation، وvalidation، وevolution."
    },
    {
      "term": "Verification and validation",
      "definition": "إثبات إن النظام بيطابق الـ specification بتاعته وبيحقق متطلبات عميله."
    },
    {
      "term": "Verification",
      "definition": "هل إحنا بنبني المنتج صح؟ السوفتوير لازم يطابق الـ specification بتاعته."
    },
    {
      "term": "Validation",
      "definition": "هل إحنا بنبني المنتج الصح؟ السوفتوير لازم يعمل اللي المستخدم محتاجه فعلاً. وهي عملية أعم من الـ verification."
    },
    {
      "term": "Static verification",
      "definition": "تحليل التمثيل الـ static للنظام لاكتشاف المشاكل، وبتتعمل بالـ software inspections."
    },
    {
      "term": "Dynamic verification",
      "definition": "تنفيذ ومراقبة سلوك المنتج عن طريق تشغيل النظام ببيانات اختبار."
    },
    {
      "term": "Software inspection",
      "definition": "ناس بتفحص التمثيل المصدري بهدف اكتشاف الشواذ والعيوب، من غير تنفيذ النظام."
    },
    {
      "term": "Test case",
      "definition": "تحديد لمدخلات الاختبار والمخرَج المتوقع من النظام."
    },
    {
      "term": "Test data",
      "definition": "المدخلات اللي اتصممت لاختبار نظام."
    },
    {
      "term": "Test scenario",
      "definition": "حكاية تتختبر."
    },
    {
      "term": "Test suite",
      "definition": "مجموعة حالات اختبار لنظام."
    },
    {
      "term": "Development testing",
      "definition": "اختبار بيتعمله الفريق اللي بيطوّر النظام: unit testing، وcomponent testing، وsystem testing."
    },
    {
      "term": "Unit testing",
      "definition": "اختبار components فردية لوحدها؛ عملية defect testing."
    },
    {
      "term": "Component testing",
      "definition": "اختبار composite components، وبيتركز على إن الـ component interface بيتصرف حسب الـ specification بتاعته."
    },
    {
      "term": "Interface testing",
      "definition": "اختبار هدفه اكتشاف الأخطاء الناتجة عن interface errors أو افتراضات غلط عن الـ interfaces."
    },
    {
      "term": "Interface misuse",
      "definition": "component بتحتوي بتغلط في استخدام الـ interface بتاع component تانية، زي بارامترات بنوع غلط."
    },
    {
      "term": "Interface misunderstanding",
      "definition": "component بتحتوي بتحط افتراضات غلط عن سلوك الـ component اللي بتناديها."
    },
    {
      "term": "System testing",
      "definition": "تجميع الـ components عشان تعمل نسخة من النظام واختبار النظام المتجمّع، مع التركيز على تفاعلات الـ components."
    },
    {
      "term": "Exhaustive testing",
      "definition": "اختبار بيحاول يلاقي كل الأخطاء باستخدام كل مدخل ممكن."
    },
    {
      "term": "Test-driven development",
      "definition": "منهج بيتداخل فيه الـ testing مع تطوير الكود، بكتابة اختبار لكل زيادة قبل الكود ومش بننتقل غير لما يعدي."
    },
    {
      "term": "Regression testing",
      "definition": "تشغيل كل الاختبارات بعد كل تغيير، للتأكد إن التغييرات مكسرتش كود كان شغال قبل كده."
    },
    {
      "term": "Debugging",
      "definition": "تحديد الأخطاء وإصلاحها، بتكوين فرضية عن سلوك البرنامج واختبارها."
    }
  ],
  "oral": [
    {
      "concept": "إيه الفرق بين الـ verification والـ validation؟",
      "answer": "الـ verification بتسأل هل إحنا بنبني المنتج صح، ومعناها إن السوفتوير لازم يطابق الـ specification بتاعته. والـ validation بتسأل هل إحنا بنبني المنتج الصح، ومعناها إن السوفتوير لازم يعمل اللي المستخدم محتاجه فعلاً. والـ validation عملية أعم من الـ verification، لأن النظام ممكن يطابق الـ specification وبرضه ميعملش اللي المستخدم محتاجه."
    },
    {
      "concept": "إيه هي الـ software inspections، وليه مش كفاية لوحدها؟",
      "answer": "الـ software inspections فيها ناس بيفحصوا التمثيل المصدري بهدف اكتشاف الشواذ والعيوب. وهي مش محتاجة تنفيذ النظام وممكن تتطبق على أي تمثيل، زي requirements أو design أو test data، وهي تقنية فعّالة جداً لاكتشاف الأخطاء. ومش كفاية لأنها بتقدر تتحقق من المطابقة للـ specification لكن مش من المطابقة لمتطلبات العميل الحقيقية، ومش بتقدر تتحقق من الخصائص غير الوظيفية زي الـ performance والـ usability. والـ inspections والـ testing complementary والاتنين لازم يتستخدموا."
    },
    {
      "concept": "ليه هدف الـ testing بيغير اللي الـ testing بيلاقيه؟",
      "answer": "لأن إنجاز الـ testing بيعتمد جداً على الأهداف. لو هدفك توري غياب الأخطاء مش هتكتشف كتير؛ ولو بتحاول توري إن البرنامج صح هتعمل حالات اختبار آمنة؛ ولو هدفك توري وجود الأخطاء هتكتشف نسبة كبيرة منها. والـ testing هي عملية تنفيذ برنامج بنية إيجاد أخطاء، وزي ما Dijkstra قال: الـ testing بيقدر يوري وجود الـ bugs لكن عمره ما بيوري غيابها."
    },
    {
      "concept": "إيه الفرق بين الـ unit testing والـ component testing والـ system testing؟",
      "answer": "الـ unit testing هي اختبار components فردية لوحدها، والمفروض تركز على وظائف الـ objects أو الـ methods. والـ component testing هي لما كذا unit يتجمعوا في composite components، والمفروض تركز على اختبار الـ component interfaces. والـ system testing هي لما بعض أو كل الـ components تتجمع والنظام يتختبر ككل، والمفروض تركز على تفاعلات الـ components. والـ system testing بتختلف كمان لأن components قابلة لإعادة الاستخدام وأنظمة جاهزة ممكن تتجمع في المرحلة دي، ولأنها عملية جماعية مش فردية."
    },
    {
      "concept": "إيه هو الـ test-driven development، وبيّدي إيه؟",
      "answer": "الـ test-driven development منهج في تطوير البرامج بتتداخل فيه الـ testing مع تطوير الكود: بتطوّر الكود تدريجياً ومعاه اختبار للزيادة دي، ومش بتنتقل غير لما الكود يعدي اختباره. واتقدم كجزء من الـ agile methods زي Extreme Programming لكن ممكن يستخدم في plan-driven processes كمان. ومميزاته: code coverage، لأن كل segment مكتوب عنده اختبار والعيوب بتتكشف بدري؛ وregression testing، لأن الـ suite بتتطور تدريجياً؛ وsimplified debugging، لأن الفشل بيشاور على الكود المكتوب جديد؛ وsystem documentation، لأن الاختبارات بتوصف المفروض الكود يعمل إيه."
    },
    {
      "concept": "إيه هي الـ regression testing، والـ testing بيختلف عن الـ debugging إزاي؟",
      "answer": "الـ regression testing هي تشغيل كل الاختبارات بعد كل تغيير، للتأكد إن التغييرات مكسرتش كود كان شغال قبل كده. وهي مكلفة في عملية يدوية لكن بسيطة ومباشرة مع الـ automated testing، والاختبارات لازم تعدي بنجاح قبل ما التغيير يتعمله commit. والـ testing والـ debugging منفصلين: الـ verification and validation بتثبت وجود العيوب، والـ debugging بتحدد مكانها وتصلحها، بتكوين فرضية عن سلوك البرنامج وبعدين اختبار الفرضية دي لإيجاد خطأ النظام."
    }
  ],
  "needsChecking": [
    {
      "text": "الملف مفيهوش أسئلة من الدكتور، فالمحاضرة دي مفيهاش قسم Professor's Questions & Answers. ومفيش حاجة اتألّفت تملاه.",
      "where": "الملف كله"
    },
    {
      "text": "تاني اختبار JUnit بيعمل assert إن 3 زائد سالب 2 يساوي 5. والسلايد بيعرض الكود من غير ما يقول الاختبار بينجح ولا لأ، والحساب بيدي 1، فالـ assertion مش ممكن يتحقق. والكود متنقل زي ما هو، والنتيجة المتوقعة متسجلة كتفسير مش كلام الدكتور.",
      "where": "السلايد 23"
    },
    {
      "text": "قسم الـ interface testing مقسوم على السلايدين 26 و27، والسلايد 27 بيكرر عنوان Interface testing ويكمّل قائمة أنواع الـ interfaces. والمحاضرة دمجتهم في قسم واحد لأن أرقام السلايدات مش بتدل على موضوع جديد.",
      "where": "السلايدين 26 و27"
    },
    {
      "text": "سلايد الـ regression testing بينتهي بجملة عربي بتفسّر الهدف، ومعناها إن لازم تتأكد إن الكود المضاف جديد مسببش أخطاء في أماكن تانية. وهي هنا بالعربي لأن ده ملف الشرح العربي، والمعنى هو اللي متنقل مش الصياغة.",
      "where": "السلايد 35"
    },
    {
      "text": "الرسمات على السلايدات 8 و12 و25 و33 صور. والسلايدات 8 و12 و33 اتعاد بناؤها من اللابلات بتاعتها؛ والسلايد 25 فيه عنوان Interface testing بس من غير محتوى رسمة في الملف، فمفيش حاجة اتعاد بناؤها ليه.",
      "where": "السلايدات 8 و12 و25 و33"
    },
    {
      "text": "كود الـ JUnit هو JUnit 3 (بستورد junit.framework.TestCase وبمتد من TestCase). والسلايدات مش بتذكر الإصدار غير في اسم الـ class اللي فيه Junit3. وهو معروض زي ما هو.",
      "where": "السلايدين 22 و23"
    }
  ],
  "recap": [
    "الـ verification بتسأل هل إحنا بنبني المنتج صح؛ والـ validation بتسأل هل إحنا بنبني المنتج الصح، وهي العملية الأعم.",
    "الـ inspections هي static verification ومش محتاجة تنفيذ؛ والـ testing هي dynamic verification. وهما complementary مش بدائل.",
    "الـ testing بتنفّذ برنامج بنية إيجاد أخطاء: بتقدر توري وجود الـ bugs، وعمرها ما بتوري غيابها.",
    "الـ development testing فيه تلات مستويات: unit (الوظائف)، وcomponent (الـ interfaces)، وsystem (تفاعلات الـ components).",
    "الاختبار الـ automated فيه تلات أجزاء: setup، وcall، وassertion. وPASSED معناها المتوقع يساوي الفعلي.",
    "أخطاء الـ interface: misuse، وmisunderstanding، وtiming errors.",
    "الـ TDD بيكتب الاختبار الأول ومش بينتقل غير لما يعدي؛ ومميزاته: coverage، وregression، وتصحيح أسهل، وتوثيق.",
    "الـ regression testing بتعيد كل الاختبارات بعد كل تغيير؛ والـ testing بتلاقي العيوب والـ debugging بيحدد مكانها ويصلحها."
  ]
};
})();
