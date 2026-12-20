/* ==========================================================================
   SOFTWARE ENGINEERING — Arabic explanation of lecture 6

   Business models and system modelling. Same section order and the same
   section count as the English lecture: twenty sections, then the key terms,
   the oral answers, the checks and the revision points.

   The slide figures are not redrawn here. The Arabic side of the page takes
   every figure from the original lecture as it is, and this file only carries
   the explanation.
   ========================================================================== */
(function () {
  var S = (window.SUBJECTS || {})["software-engineering"];
  if (!S || !S.lectures || !S.lectures[5]) return;

  S.lectures[5].arabic = {
  "bigPicture": "المحاضرة دي بتجاوب على سؤال واحد من ناحيتين: إيه اللي حوالين السوفتوير اللي إحنا بنكتبله requirements؟ النص الأول هو الـ business model، يعني المنطق اللي ورا إزاي المؤسسة بتخلق value وتوصّلها وتلتقطها، وهو مصدر الـ requirements الحقيقية بتاعة العميل. والنص التاني هو الـ system modelling، الموديلات المجرّدة اللي بتعرض النظام من أربع perspectives وبتحدد حدوده وتفاعلاته قبل ما الـ requirements تتكتب.",
  "sections": [
    {
      "heading": "إيه هو الـ business model",
      "define": "الـ **business model** بيوصف منطق إزاي المؤسسة بتخلق **value** وتوصّلها وتلتقطها: the rationale of how an organization creates, delivers and captures value.",
      "explain": "التعريف فيه تلات أفعال بترتيب، والترتيب نفسه مقصود. الـ creating value هو إنك تعمل حاجة حد عايزها، والـ delivering هو إنك توصّلها له، والـ capturing هو إنك تحتفظ بجزء من القيمة دي في شكل **revenue**. الموديل اللي بيعمل الأولين ومش بيعمل التالت ده **charity** مش business.",
      "example": "صيدلية بتخلق value لما توفّر الأدوية اللي الحي محتاجها، وبتوصّلها بإنها تفتح كاونتر في الشارع، وبتلتقط القيمة بإنها تبيع بهامش. التلاتة دول تلات قرارات منفصلة، وكل واحد فيهم ممكن يتغير من غير التانيين.",
      "connect": "دي الجملة اللي باقي النص الأول كله بيفكّها. والـ **canvas** في القسم اللي جاي هو ببساطة التسعة أماكن اللي التلات أفعال دول بيتكتبوا فيها.",
      "blocks": [
        {
          "type": "note",
          "title": "ليه canvas أصلاً؟",
          "text": "إحنا محتاجين لغة مشتركة نوصف بيها ونناقش ونصمم ونبتكر business models جديدة بشكل منظم أكتر. والـ **Business Model Canvas** بيدي اللغة دي في تسع **building blocks**."
        }
      ]
    },
    {
      "heading": "الـ Business Model Canvas والتسع building blocks",
      "define": "الـ **Business Model Canvas** صفحة واحدة مقسومة تسع **building blocks**: **customer segments**، و**value propositions**، و**channels**، و**customer relationships**، و**revenue streams**، و**key resources**، و**key activities**، و**key partnerships**، و**cost structure**.",
      "explain": "كل block وراه سؤال، والأسئلة دي هي طريقة استخدام الـ canvas نفسها: مين اللي بتخدمه؟ إيه اللي بيخلي العرض compelling وليه العملاء بيشتروا أو بيستخدموا؟ إزاي العرض بيتعمله promote وبيع وبيوصل، وهل ده شغال؟ إزاي بتتفاعل مع العميل في رحلته واستخدامه للمنتج؟ إزاي البيزنس بيكسب revenue من الـ value propositions؟ إيه الأصول الاستراتيجية اللي لازم تكون عنده عشان ينافس؟ إيه اللي بيعمله بشكل استراتيجي عشان يوصّل عرضه؟ وإيه اللي مش قادر يعمله عشان يركّز على key activities بتاعته؟ وإيه الـ cost drivers الرئيسية وإزاي مرتبطة بالـ revenue؟",
      "example": "خدمة توصيل أكل جوّه الجامعة بتملا الصفحة في قعدة واحدة: طلبة في الكامبس، أكل سخن في عشرين دقيقة، طلب من خلال app، من غير دعم تليفوني، رسم على كل أوردر زائد subscription، تلات مطابخ، طبخ وdispatch، اتفاق مع أمن الكامبس، وإيجار زائد أجور الدليفري.",
      "connect": "التسعة blocks هما التسعة أقسام الجاية بنفس ترتيب الـ canvas. ويستاهل تحفظ الترتيب مش الأسماء بس، لأن ناحية الشمال في الـ canvas هي التكلفة وناحية اليمين هي الإيراد.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Building block",
            "السؤال اللي بيجاوبه"
          ],
          "rows": [
            [
              "Customer segments (CS)",
              "مين اللي بتخدمه؟ مين العملاء؟ بيفكروا ويشوفوا ويحسّوا ويعملوا إيه؟"
            ],
            [
              "Value propositions (VP)",
              "إيه اللي بيخلي العرض compelling؟ وليه العملاء بيشتروا أو بيستخدموا؟"
            ],
            [
              "Channels (CH)",
              "إزاي العرض بيتعمله promote وبيع وبيوصل؟ وليه بالطريقة دي؟ وهل ده شغال؟"
            ],
            [
              "Customer relationships",
              "إزاي بتتفاعل مع العميل في رحلته واستخدامه للمنتج؟"
            ],
            [
              "Revenue streams (R$)",
              "إزاي البيزنس بيكسب revenue من الـ value propositions؟"
            ],
            [
              "Key resources (KR)",
              "إيه الأصول الاستراتيجية اللي لازم تكون موجودة عشان ينافس؟"
            ],
            [
              "Key activities (KA)",
              "إيه اللي بيعمله البيزنس بشكل استراتيجي عشان يوصّل عرضه؟"
            ],
            [
              "Key partnerships (KP)",
              "إيه اللي مش قادر يعمله، عشان يركّز على key activities بتاعته؟"
            ],
            [
              "Cost structure (C$)",
              "إيه الـ cost drivers الرئيسية وإزاي مرتبطة بالـ revenue؟"
            ]
          ]
        }
      ]
    },
    {
      "heading": "الـ customer segments",
      "define": "الـ **customer segments** هو الـ block اللي بيجاوب على سؤال مين اللي بتخدمه. والسلايدات بتسمّي أربع أنواع: **mass market**، و**niche market**، و**segmented**، و**multi-sided platforms**.",
      "explain": "الـ **mass market** بيتعامل مع كل العملاء على إن عندهم نفس المشكلة. والـ **niche market** مجموعة عندها احتياجات محددة جداً. والـ **segmented** بيخدم كذا مجموعة احتياجاتها مختلفة شوية، والـ **multi-sided platform** بيخدم أنواع مختلفة من المستخدمين في نفس الوقت، وكل طرف محتاج الطرف التاني عشان المنصة تبقى ليها قيمة أصلاً.",
      "example": "شاحن موبايل بيتباع في كل محل إلكترونيات بيخدم mass market. وبرنامج لمعمل تحاليل في مستشفى معيّنة بيخدم niche. وبنك بيدي حسابات جارية للطلبة ورَهَن لعائلات هو segmented. وسوق فيه مطاعم بتبيع لأكلاء هو multi-sided platform: الأكلاء مش هييجوا من غير المطاعم، والمطاعم مش هتيجي من غير الأكلاء.",
      "connect": "ده أول block على يمين الـ canvas، وكل حاجة على شماله موجودة عشان تخدمه. ولو الـ segment غلط، يبقى الـ value proposition بيجاوب على سؤال غلط.",
      "blocks": [
        {
          "type": "list",
          "items": [
            "**Mass market**: مجموعة واحدة كبيرة عندها احتياج مشترك.",
            "**Niche market**: segment بخصائص محددة جداً واحتياجات خاصة جداً.",
            "**Segmented**: كذا segment احتياجاتهم ومشاكلهم مختلفة شوية.",
            "**Multi-sided platforms**: أنواع مختلفة من المستخدمين، وكل طرف محتاج التاني."
          ]
        }
      ]
    },
    {
      "heading": "مستويات الـ market segmentation",
      "define": "الـ **market segmentation** ممكن تتعمل على مستويات مختلفة: **segments**، و**niches**، و**local areas**، و**individuals**، و**mass marketing**.",
      "explain": "سبب وجود الـ segmentation إن المستهلكين احتياجاتهم مختلفة، والبائع الشاطر لازم يرضيهم بأنه يصمم marketing program منفصل لكل مشتري. والـ **mass marketing** هو المستوى اللي بتوقف فيه عن ده: منتجات وخدمات بتستهدف الـ mass market segment وبتكون جاذبة أو ملبّية لشريحة عريضة من الناس، ومش بتفرّق بين segments مختلفة. والـ value propositions والـ distribution channels والـ customer relationships بتبقى موجهة لعدد كبير من الناس عندهم مشكلة مشتركة، والنوع ده من الـ business models بيتلاقى كتير في قطاع الإلكترونيات الاستهلاكية.",
      "example": "الـ **niche market** على الناحية التانية هو customer segment بخصائص محددة جداً واحتياجات خاصة جداً، والـ value propositions والـ distribution channels والـ customer relationships بتاعته متحددة بدقة على مقاس تفضيلات الـ segment ده بالتحديد.",
      "connect": "ده مستوى التفصيل اللي ورا الـ customer segments block: لما تختار الـ segment، إنت فعلياً بتختار الـ canvas كله بيتكتب على أنهي مستوى من الـ segmentation.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "المستوى",
            "معناه في السلايدات"
          ],
          "rows": [
            [
              "Mass marketing",
              "منتجات وخدمات جاذبة لشريحة عريضة من الناس ومش بتفرّق بين segments. الـ value propositions والـ channels والـ relationships موجهة لعدد كبير عندهم مشكلة مشتركة. شائعة في الإلكترونيات الاستهلاكية."
            ],
            [
              "Niche marketing",
              "segment بخصائص محددة جداً واحتياجات خاصة جداً، وعرضه وقنواته وعلاقاته متحددة على مقاس تفضيلاته."
            ],
            [
              "Segments و local areas و individuals",
              "المستويات الوسطانية اللي السلايد بيسميها بين mass marketing والمشتري الواحد اللي بيتصممله برنامج منفصل."
            ]
          ]
        }
      ]
    },
    {
      "heading": "الـ value propositions",
      "define": "الـ **value proposition** هو اللي بيخلي العرض compelling: السبب اللي بيخلي العميل يشتري أو يستخدم المنتج ده بدل غيره.",
      "explain": "السلايدات بتعدّد أشهر الأنواع: **newness**، و**performance**، و**customization**، و**convenience and usability**، و**attractive design**، و**price**، و**risk reduction**، و**accessibility**. دول إجابات مختلفة على نفس السؤال، والمنتج عادة بيتّكئ على واحد أو اتنين منهم مش على التمانية كلهم.",
      "example": "تطبيقين لتدوين الملاحظات ممكن يكونوا الاتنين سوفتوير سليم وعندهم propositions مختلفة: واحد بيبيع الـ convenience لأنه بيفتح بتشة واحدة، والتاني بيبيع الـ risk reduction لأنه بيحتفظ بنسخة offline من كل حاجة. والـ features اللي تهم بتتحدد على أساس إنت بتدّعي أنهي واحد.",
      "connect": "الـ value proposition قاعد في نص الـ canvas، بين اللي البيزنس بيعمله واللي بيخدمه. كل حاجة على الشمال موجودة عشان تنتجه، وكل حاجة على اليمين موجودة عشان توصّله وتتقاضى تمنه.",
      "blocks": [
        {
          "type": "list",
          "items": [
            "Newness",
            "Performance",
            "Customization",
            "Convenience / Usability",
            "Attractive Design",
            "Price",
            "Risk reduction",
            "Accessibility"
          ]
        }
      ]
    },
    {
      "heading": "الـ channels",
      "define": "الـ **channels** بتجاوب على سؤال إزاي القيمة بتوصل للعملاء: إزاي الـ value propositions بتتعملها promote وبتتباع وبتوصل.",
      "explain": "السلايدات بتقسّم الـ channels لـ **own direct** و**partner indirect**، وبتسمّي خمس أنواع: web sales، وown stores، وpartner، وstores، وwholesaler. والسؤال اللي على الـ block مش بيقف عند التسمية: بيسأل كمان ليه، وهل ده شغال.",
      "example": "مخبز بيبيع من الكاونتر بتاعه بيستخدم own direct channel. ونفس المخبز لما يبيع من خلال سوبر ماركت بقى بيستخدم partner indirect channel، وبقى بيشارك جزء من القيمة مع السوبر ماركت في مقابل الوصول لناس أكتر.",
      "connect": "الـ channels هي الإجابة المادية على الـ value proposition: الـ proposition بتقول العميل بياخد إيه، والـ channel بتقول إزاي يوصله. وبرضه بتحدد جزء من الـ cost structure اللي بيتحسب بعدين في الـ canvas."
    },
    {
      "heading": "الـ customer relationships",
      "define": "الـ **customer relationships** هي بيئة التواصل مع العملاء: إزاي بتتفاعل معاهم في رحلتهم واستخدامهم للمنتج.",
      "explain": "السلايدات بتعدّد ست أنواع: **personal assistance**، و**dedicated personal assistance**، و**self-service**، و**automated services**، و**communities**، و**co-creation**. وهم ماشيين من شخص بيرد عليك لحد العميل نفسه اللي بيساعد يبني الحاجة، وكل واحد فيهم تكلفته مختلفة.",
      "example": "بنك عنده كاونتر في الفرع بيدي personal assistance. ونفس البنك عنده ماكينة ATM بيدي self-service. وبنك عنده منتدى العملاء بيردوا فيه على بعض بيدير community. المنتج تقريباً واحد في التلاتة؛ اللي اتغير هو العلاقة.",
      "connect": "الـ block ده قاعد جنب الـ channels وبيجاوب على النص التاني من نفس السؤال: الـ channel هي إزاي العرض بيسافر للعميل، والـ relationship هي إزاي الطرفين بيتكلموا وهو بيسافر."
    },
    {
      "heading": "الـ revenue streams",
      "define": "الـ **revenue streams** هي مصادر الإيراد: الطرق اللي البيزنس بيكسب بيها revenue من الـ value propositions.",
      "explain": "السلايدات بتسمّي سبعة: **asset sale**، و**usage fee**، و**subscription fees**، و**lending, renting or leasing**، و**licensing**، و**brokerage fees**، و**advertising**. وكل واحد بيبيع حاجة مختلفة: الأصل نفسه، أو استخدام خدمة، أو وصول مستمر، أو حق حصري مؤقت لأصل، أو ترخيص استخدام محتوى صاحبه محتفظ بالـ copyright، أو خدمة إنك تقف بين طرفين، أو انتباه الناس.",
      "example": "نفس الكورس الأونلاين ممكن يتباع كـ asset (تشتري ملفات الفيديو)، أو بالـ usage (تدفع على كل درس)، أو بالـ subscription (رسم شهري للكاتالوج كله)، أو بالـ licensing (جامعة تدفع عشان طلبتها يستخدموه).",
      "connect": "الـ revenue streams هي المقابل على اليمين للـ cost structure اللي تحت على الشمال. الـ canvas بيتقري كميزان: اللي بيدخل هنا لازم يغطي اللي بيطلع هناك.",
      "blocks": [
        {
          "type": "p",
          "text": "فيه نوعين من الإيراد. الـ **Transaction revenues** بتيجي من دفعة عميل لمرة واحدة، والـ **Recurring revenues** بتيجي من دفعات متكررة، إما مقابل تقديم value proposition للعميل بشكل مستمر أو دعم بعد البيع."
        },
        {
          "type": "table",
          "head": [
            "Revenue stream",
            "بيبيع إيه"
          ],
          "rows": [
            [
              "Asset sale",
              "بيع حقوق ملكية منتج مادي."
            ],
            [
              "Usage fee",
              "بيع استخدام خدمة معيّنة، والمبلغ بيتحدد على حسب الاستخدام."
            ],
            [
              "Subscription fees",
              "بيع وصول مستمر أو متكرر لخدمة."
            ],
            [
              "Lending / Renting / Leasing",
              "منح حد حق حصري لأصل معيّن لمدة محددة مقابل رسم."
            ],
            [
              "Licensing",
              "صاحب المحتوى بيحتفظ بالـ copyright وبيبيع تراخيص لطرف تالت."
            ],
            [
              "Brokerage fees",
              "بتيجي من خدمة وساطة بتتعمل بالنيابة عن طرفين أو أكتر."
            ],
            [
              "Advertising",
              "رسوم الإعلان عن منتج أو خدمة أو براند هي أساس الـ stream ده."
            ]
          ],
          "caption": "توليد الإيراد (السلايد 21)"
        },
        {
          "type": "note",
          "title": "نوعين من الإيراد",
          "text": "فيه نوعين من الـ revenue. الـ **transaction revenues** بتيجي من دفعات العميل مرة واحدة. والـ **recurring revenues** بتيجي من دفعات مستمرة، سواء عشان توصّل value proposition أو عشان تقدم دعم بعد البيع."
        }
      ]
    },
    {
      "heading": "استراتيجية التسعير",
      "define": "السلايدات بتدي تلات استراتيجيات تسعير: **cost-based pricing**، و**value-based pricing**، و**market-based pricing**.",
      "explain": "الـ **cost-based pricing** بيحدد سعرك كمضاعف للتكلفة، أو التكلفة زائد مبلغ محدد. والـ **value-based pricing** بيبني السعر على قيمة المنتج والخدمة عند المشتري. والـ **market-based pricing** بيسيب السوق هو اللي يحدد السعر.",
      "example": "خدمة طباعة بتتقاضى تمن المواد زائد أربعين في المية بتسعّر على التكلفة. ونظام فواتير لمستشفى متسعّر على اللي المستشفى بتوفره في ساعات العمل الإداري بيتسعّر على القيمة. وتطبيق تاكسي الأجرة فيه بتتحرك مع الطلب بيسيب السوق يحدد السعر.",
      "connect": "ده آخر قرار جوّه الـ revenue block: السبعة revenue streams بيقولوا إنت بتتقاضى على إيه، واستراتيجية التسعير بتقول الرقم بيتوصل إزاي."
    },
    {
      "heading": "الـ key resources",
      "define": "الـ **key resources** هي الحاجات اللي محتاجها عشان تخلق value proposition بتاعك: الأصول الاستراتيجية الفريدة اللي لازم البيزنس تكون عنده عشان ينافس.",
      "explain": "السلايدات بتجمّعهم في **physical** و**human** و**financial**. والمورد بيبقى key لما الـ proposition مش ممكن يتعمل من غيره، مش لمجرد إن البيزنس صادف إنه بيملكه.",
      "example": "بالنسبة لمطبخ دليفري، الموارد الـ physical هي المطابخ والعجل، والمورد الـ human هو الطباخين والدليفري، والمورد الـ financial هو الكاش اللي يدفع بيهم الاتنين قبل ما الأوردرات تتحصّل.",
      "connect": "الموارد هي اللي الـ key activities بتشتغل عليها بعدين. والـ canvas بيحط البلوكين جنب بعض لأن البيزنس عبارة عن مجموعة موارد زائد الحاجات اللي بتتعمل بيها."
    },
    {
      "heading": "الـ key activities",
      "define": "الـ **key activities** هي الحاجات اللي بتعملها بالموارد دي: إيه اللي البيزنس بيعمله بشكل استراتيجي عشان يوصّل proposition بتاعه.",
      "explain": "السلايدات بتسمّي تلاتة: **production**، و**problem solving**، و**maintenance**. الـ production بيعمل الحاجة، والـ problem solving بيطلّع الإجابة لكل عميل، والـ maintenance بيخلّي اللي موجود أصلاً شغال.",
      "example": "شركة سوفتوير عندها عقد دعم بتشغّل التلاتة: بتنتج إصدارات جديدة، وبتجيب حل لمشكلة الإعداد (configuration) بتاعة كل عميل، وبتصون التركيبات اللي شغالة بالفعل.",
      "connect": "الأنشطة هي الفعل مقابل الاسم في الموارد. والاتنين مع بعض بيملوا البلوكين اللي على شمال الـ canvas فوق الـ cost structure، لأن كل حاجة البيزنس بيعملها بماله بتظهر في الآخر كتكلفة."
    },
    {
      "heading": "الـ key partnerships",
      "define": "الـ **key partnerships** هي أطراف تالتة بتعمل هي كمان key activities عشان تقدّم الـ value proposition.",
      "explain": "السؤال اللي على السلايد مكتوب من الناحية التانية: إيه اللي الشركة مش قادرة تعمله، عشان تقدر تركّز على key activities بتاعتها؟ والسلايدات بتدي سببين للشراكة: **optimization and economy of scale**، و**reduction of risk and uncertainty**.",
      "example": "متجر أونلاين صغير بيستخدم شركة شحن بدل ما يشتري عربيات. ده أرخص للطرد الواحد لأن شركة الشحن عندها الـ scale أصلاً، وده هو الـ optimization، والمتجر بقى مش شايل خطر أسطول توصيل، وده هو الـ risk reduction.",
      "connect": "الشراكات هي الحافة البرّانية لناحية الشمال في الـ canvas. وهي الطريقة اللي البيزنس بيجيب بيها الأنشطة اللي مش قادر يعملها بنفسه من غير ما يملك مواردها."
    },
    {
      "heading": "الـ cost structure",
      "define": "الـ **cost structure** هي تكاليفك: الـ cost drivers الرئيسية للبيزنس، وإزاي مرتبطة بالـ revenue.",
      "explain": "السلايدات بتدي أربع تسميات: **cost-driven**، و**value-driven**، و**fixed costs**، و**variable costs**. البيزنس الـ cost-driven بينافس بأنه يخلّي التكلفة واطية، والـ value-driven بيصرف عشان يعمل عرض premium. والـ fixed costs مش بتتغير مع الكمّية، والـ variable costs بتتغير.",
      "example": "شركة طيران اقتصادي cost-driven وبتتعب عشان تخلّي كل تكلفة variable. وفندق فخم value-driven وشايل fixed costs كبيرة، لأن المبنى والموظفين هما اللي الضيف بيدفع فيهم.",
      "connect": "ده بيقفل الـ canvas: كل مورد ونشاط وشراكة من البلوكات اللي فوق بتظهر كبند هنا، والـ revenue streams اللي على اليمين لازم تغطي الإجمالي."
    },
    {
      "heading": "الـ system modelling والـ four perspectives",
      "define": "الـ **system modelling** هو عملية تطوير موديلات مجرّدة للنظام، وكل موديل بيعرض رؤية أو perspective مختلفة للنظام ده.",
      "explain": "الـ system modelling بقى معناه عملياً تمثيل النظام ببعض أنواع الـ graphical notation، واللي بقى تقريباً دايماً مبني على notations من الـ **Unified Modeling Language (UML)**. وهو بيساعد المحلل يفهم وظائف النظام، والموديلات بتستخدم للتواصل مع العملاء.",
      "example": "نفس نظام العيادة بيترسم أربع مرات: مرة مع الأنظمة التانية اللي حواليه، ومرة بالتفاعلات اللي موظف الاستقبال بيعملها، ومرة بالـ classes اللي شايلة بيانات المريض، ومرة بالـ states اللي الروشتة بتتحرك فيها. مفيش رسمة واحدة بتعرض الأربعة.",
      "connect": "النص الأول من المحاضرة قال مين العميل وإيه القيمة اللي بياخدها. النص ده بيبدأ الموديلات اللي بتحوّل ده لنظام، والـ four perspectives اللي جاية هي أربع أنواع الرسم اللي هتتطلب منك."
    },
    {
      "heading": "الـ context models",
      "define": "الـ **context models** بتستخدم لتوضيح الـ operational context للنظام: بتوضّح إيه اللي برّه حدود النظام.",
      "explain": "الـ architectural models بتوضّح النظام وعلاقته بالأنظمة التانية. والفرق هو الرسمة اتعملت ليه: الـ context model بتجاوب على سؤال النظام ده بيخلص فين وكل حاجة تانية بتبدأ فين، والـ architectural model بتجاوب على سؤال النظام مركّب إزاي.",
      "example": "في الـ ATM، الـ context مش جوّه الماكينة. نظام الصراف بيتكلم مع security system، وaccount database، وbranch accounting system، وbranch counter system، وusage database، وmaintenance system، وكل واحد فيهم برّه الحدود.",
      "connect": "دي الـ external perspective من القسم اللي قبله، مرسومة بالتفصيل. وهي بتيجي الأولى بين الموديلات لأنك مش هتقدر توصف التفاعلات قبل ما تعرف الأنظمة التانية اللي على الناحية التانية منها."
    },
    {
      "heading": "الـ interaction models",
      "define": "الـ **interaction models** بتنمذج التفاعلات بين النظام والـ environment بتاعه، أو بين مكونات النظام نفسه.",
      "explain": "نمذجة تفاعل المستخدم مهمة لأنها بتساعد في تحديد الـ user requirements. والـ **use case diagrams** والـ **sequence diagrams** ممكن يتستخدموا في الـ interaction modelling.",
      "example": "موظف استقبال بينقل بيانات مريض لنظام سجلات خارجي هو تفاعل واحد. ورسمه بيوضّح الموظف بيعمل إيه، والنظام بيعمل إيه، والنظام الخارجي لازم يوفّر إيه، وده تلات requirements اتحصلت من الرسم مش من السؤال.",
      "connect": "دي التانية من الأربع perspectives، وهي اللي بتطلّع requirements بشكل مباشر أكتر من غيرها، وعشان كده التلات أقسام الجاية كلها interaction models."
    },
    {
      "heading": "الـ use case modelling",
      "define": "الـ **use case** بتمثّل task منفصلة فيها تفاعل خارجي مع النظام. والـ **actors** في الـ use case ممكن يكونوا أشخاص أو أنظمة تانية.",
      "explain": "الـ use cases اتعملت في الأصل لدعم الـ requirements elicitation، ودلوقتي بقت جزء من الـ UML. وكل use case بتتمثل بالرسم عشان تدّي نظرة عامة، وبشكل نصي مفصّل أكتر. والرسمة تحت بتوضّح جزئين من الـ notation: الـ actor، والـ use case، وخط التواصل اللي بينهم.",
      "example": "في نظام Mentcare، موظف استقبال طبي عنده use cases لتسجيل مريض وعرض البيانات الشخصية، والممرض عنده عرض وتعديل السجلات، والدكتور عنده عرض وتعديل السجلات وإعداد استشارة، والمدير عنده تصدير إحصاءات وتوليد تقارير.",
      "connect": "القسم اللي فات سمّى الـ use case diagrams كواحدة من اتنين interaction notations. دي الأولى فيهم؛ والـ sequence diagram بتيجي في آخر المحاضرة وبتضيف ترتيب الأحداث اللي الـ use case diagram بتسيبه."
    },
    {
      "heading": "وصف الـ use case في جدول",
      "define": "الـ use case بتتوصف في جدول بحقول ثابتة: **actors**، و**description**، و**data**، و**stimulus**، و**response**، و**comments**.",
      "explain": "الرسمة بتدي النظرة العامة والجدول بيدي التفصيل، وده اللي السلايدات تقصده بـ high-level graphical model supplemented by a more detailed tabular description. والحقول بتجاوب على: مين بيشارك، وبيحصل إيه، وبيتنقل إيه بيانات، وإيه اللي بيبدأ، وإيه اللي بيرجع، وإيه اللي لازم القارئ يعرفه عن الشروط.",
      "example": "في use case نقل البيانات، الـ actors هما موظف الاستقبال الطبي ونظام سجلات المرضى (PRS). والـ stimulus أمر مستخدم بيديه الموظف، والـ response تأكيد إن الـ PRS اتحدّث. والـ comments بتسجّل إن الموظف لازم يكون عنده صلاحيات أمنية مناسبة للوصول لبيانات المريض وللـ PRS.",
      "connect": "ده النص التاني من الـ use case اللي في القسم اللي فات. والجدول هو المكان اللي الـ requirement بيبقى فيه دقيق كفاية إنه يتختبر، لأن الـ stimulus والـ response هما الحاجتين اللي الاختبار بيفحصهم فعلاً.",
      "blocks": [
        {
          "type": "table",
          "head": [
            "الحقل",
            "MHC-PMS: نقل البيانات"
          ],
          "rows": [
            [
              "Actors",
              "موظف استقبال طبي، ونظام سجلات المرضى (PRS)"
            ],
            [
              "Description",
              "الموظف ممكن ينقل بيانات من نظام Mentcare لقاعدة بيانات سجلات مرضى عامة بتديرها هيئة صحية. البيانات المنقولة ممكن تكون بيانات شخصية محدّثة (عنوان، تليفون، إلخ) أو ملخص تشخيص المريض وعلاجه."
            ],
            [
              "Data",
              "البيانات الشخصية للمريض، وملخص العلاج"
            ],
            [
              "Stimulus",
              "أمر مستخدم بيديه موظف الاستقبال"
            ],
            [
              "Response",
              "تأكيد إن الـ PRS اتحدّث"
            ],
            [
              "Comments",
              "الموظف لازم يكون عنده صلاحيات أمنية مناسبة للوصول لبيانات المريض وللـ PRS."
            ]
          ],
          "caption": "الوصف الجدولي لـ use case نقل البيانات"
        }
      ]
    },
    {
      "heading": "الـ include والـ extend",
      "define": "علاقة الـ **include** بتستخدم لما يكون عندك جزء من السلوك متشابه في use cases كتير: بتفصله كـ use case مستقلة وبتسيب الباقي يعملها include. وعلاقة الـ **extend** بتمثّل امتداد use case عشان تضيف وظيفة اختيارية.",
      "explain": "الفرق هو هل السلوك موجود دايماً ولا ساعات بس. الـ include هو الجزء المشترك اللي كل use case بتعمله include محتاجاه؛ والـ extend هو الجزء الاختياري اللي بيتضاف لما شرط يتحقق.",
      "example": "في مثال البنك اللي على السلايد، سحب الفلوس وإيداع الفلوس الاتنين بيعملوا include لتحديث الرصيد، لأن ولا واحد فيهم ممكن يحصل من غيره. وحساب البونص بيعمل extend للإيداع، وبيحصل بس لما المبلغ يعدّي 10000 أو العميل يعدّي 55 سنة. وموظف البنك هو الـ actor اللي بيبدأ البونص.",
      "connect": "ده اللي بيمنع الـ use case model إنه يكرر نفسه: السلوك المشترك من الأقسام اللي فاتت بيتفصل مرة واحدة، والسلوك الاختياري بيتعلّق في مكانه بدل ما يتكتب في كل use case ممكن تحتاجه."
    },
    {
      "heading": "الـ sequence diagrams",
      "define": "الـ **sequence diagrams** بتستخدم لنمذجة التفاعلات بين الـ actors والـ objects جوّه النظام. والـ sequence diagram بتوضّح ترتيب التفاعلات اللي بتحصل في use case معيّنة.",
      "explain": "بتستخدم عشان تضيف تفصيل للـ use cases عن طريق إظهار ترتيب الـ event processing في النظام. والـ objects والـ actors المشاركين بيتكتبوا على طول أعلى الرسمة، ونازل من كل واحد منهم خط منقّط. والتفاعلات بين الـ objects بتتمثل بأسهم معلَّم عليها.",
      "example": "أربع أجزاء من الـ notation بيشتغلوا مع بعض على رسمة واحدة. الـ **lifelines**، وهي الخطوط الرأسية المنقّطة، بتحدد وجود الـ object عبر الزمن. والـ **activations**، وهي الشرائط الرفيعة على الـ lifeline، بتوضّح إمتى الـ object بيقوم بعمل. والـ **messages**، وهي الأسهم المعلَّم عليها، بتمثّل التواصل بين الـ objects. والـ **sequence** بتتقري من الوضع الرأسي: الرسايل الأبدر بتظهر أقرب لفوق.",
      "connect": "دي تاني interaction notation من القسم اللي فات، وهي اللي بتوفر اللي الـ use case diagram مش قادرة توفره: الترتيب. الـ use case بتقول إن موظف الاستقبال بيشوف سجل مريض؛ والـ sequence diagram بتقول أنهي object بيسأل أنهي object، وبأنهي ترتيب."
    }
  ],
  "keyTerms": [
    {
      "term": "Business model",
      "definition": "المنطق اللي بيوصف إزاي المؤسسة بتخلق value وتوصّلها وتلتقطها."
    },
    {
      "term": "Business Model Canvas",
      "definition": "موديل للبيزنس في صفحة واحدة مقسوم تسع building blocks، من customer segments وvalue propositions لحد cost structure وrevenue streams."
    },
    {
      "term": "Customer segment",
      "definition": "المجموعة أو المجموعات اللي البيزنس بيخدمها: mass market، أو niche market، أو segmented، أو multi-sided platform."
    },
    {
      "term": "Value proposition",
      "definition": "اللي بيخلي العرض compelling، والسبب اللي بيخلي العملاء يشتروا أو يستخدموا."
    },
    {
      "term": "Channel",
      "definition": "إزاي الـ value proposition بتتعملها promote وبتتباع وبتوصل: own direct أو partner indirect، من خلال web sales أو own stores أو partner stores أو wholesaler."
    },
    {
      "term": "Revenue stream",
      "definition": "مصدر إيراد من الـ value propositions، زي asset sale أو usage fee أو subscription أو licensing أو brokerage fee أو advertising."
    },
    {
      "term": "Transaction revenue",
      "definition": "إيراد بييجي من دفعات العميل مرة واحدة."
    },
    {
      "term": "Recurring revenue",
      "definition": "إيراد بييجي من دفعات مستمرة عشان توصّل value proposition أو تقدّم دعم بعد البيع."
    },
    {
      "term": "Cost structure",
      "definition": "الـ cost drivers الرئيسية للبيزنس وإزاي مرتبطة بالـ revenue: cost-driven أو value-driven، وfixed أو variable."
    },
    {
      "term": "System modelling",
      "definition": "تطوير موديلات مجرّدة للنظام، وكل واحد بيعرض رؤية أو perspective مختلفة، وعادة في graphical notation مبنية على UML."
    },
    {
      "term": "Context model",
      "definition": "موديل بيوضّح الـ operational context للنظام وبيبيّن إيه اللي برّه حدوده."
    },
    {
      "term": "Use case",
      "definition": "task منفصلة فيها تفاعل خارجي مع النظام، بترسم على شكل actor وuse case وخط تواصل بينهم."
    },
    {
      "term": "Actor",
      "definition": "مشارك في الـ use case، وممكن يكون شخص أو نظام تاني."
    },
    {
      "term": "Include relationship",
      "definition": "علاقة بيتفصل فيها السلوك المتشابه في use cases كتير كـ use case مستقلة، والباقي بيعملها include."
    },
    {
      "term": "Extend relationship",
      "definition": "علاقة بتمثّل امتداد use case عشان تضيف وظيفة اختيارية."
    },
    {
      "term": "Sequence diagram",
      "definition": "رسمة بتنمذج التفاعلات بين الـ actors والـ objects خلال use case معيّنة، وبتوضّح ترتيب إرسال الرسايل."
    },
    {
      "term": "Lifeline",
      "definition": "الخط الرأسي المنقّط في الـ sequence diagram اللي بيحدد وجود الـ object عبر الزمن."
    },
    {
      "term": "Activation",
      "definition": "الشريط على الـ lifeline في الـ sequence diagram اللي بيوضّح إمتى الـ object بيقوم بعمل."
    }
  ],
  "oral": [
    {
      "concept": "إيه هو الـ business model، والـ canvas بيعمل إيه؟",
      "answer": "الـ business model بيوصف منطق إزاي المؤسسة بتخلق value وتوصّلها وتلتقطها. والـ Business Model Canvas بيدينا لغة مشتركة نوصف بيها ونناقش ونصمم ونبتكر business models جديدة بشكل منظم أكتر، عن طريق تقسيم الموديل لتسع building blocks: customer segments، وvalue propositions، وchannels، وcustomer relationships، وrevenue streams، وkey resources، وkey activities، وkey partnerships، وcost structure."
    },
    {
      "concept": "سمّي التسعة building blocks والسؤال اللي كل واحد بيجاوبه.",
      "answer": "الـ customer segments بيسأل مين اللي بتخدمه. والـ value propositions بيسأل إيه اللي بيخلي العرض compelling وليه العملاء بيشتروا أو بيستخدموا. والـ channels بيسأل إزاي العرض بيتعمله promote وبيع وبيوصل، وهل ده شغال. والـ customer relationships بيسأل إزاي بتتفاعل مع العميل في رحلته. والـ revenue streams بيسأل إزاي البيزنس بيكسب revenue من الـ value propositions. والـ key resources بيسأل إيه الأصول الاستراتيجية اللي لازم تكون موجودة عشان ينافس. والـ key activities بيسأل إيه اللي بيعمله بشكل استراتيجي عشان يوصّل عرضه. والـ key partnerships بيسأل إيه اللي مش قادر يعمله عشان يركّز على key activities بتاعته. والـ cost structure بيسأل إيه الـ cost drivers الرئيسية وإزاي مرتبطة بالـ revenue."
    },
    {
      "concept": "إيه هو الـ system modelling، وإيه هي الـ four perspectives؟",
      "answer": "الـ system modelling هو عملية تطوير موديلات مجرّدة للنظام، وكل موديل بيعرض رؤية أو perspective مختلفة ليه. وبقى معناه عملياً تمثيل النظام في graphical notation، اللي تقريباً دايماً مبنية على UML، وبيتساعد المحلل يفهم وظائف النظام ويتواصل مع العملاء. والـ four perspectives هي: external اللي بتنمذج الـ context أو الـ environment؛ وinteraction اللي بتنمذج التفاعلات بين النظام والـ environment أو بين المكونات؛ وstructural اللي بتنمذج تنظيم النظام أو البيانات اللي بيعالجها؛ وbehavioral اللي بتنمذج السلوك الديناميكي للنظام وإزاي بيستجيب للأحداث."
    },
    {
      "concept": "إيه الفرق بين علاقة الـ include وعلاقة الـ extend؟",
      "answer": "علاقة الـ include بتستخدم لما يكون فيه جزء من السلوك متشابه في use cases كتير: بتفصل السلوك ده كـ use case مستقلة وبتسيب الباقي يعملها include. وعلاقة الـ extend بتمثّل امتداد use case عشان تضيف وظيفة اختيارية، فبتتطبق بس لما شرطها يتحقق. يعني الـ include هو الجزء المشترك اللي بيحصل دايماً، والـ extend هو الجزء الاختياري اللي بيحصل ساعات."
    },
    {
      "concept": "الـ sequence diagram بتضيف إيه للـ use case؟",
      "answer": "الـ sequence diagram بتنمذج التفاعلات بين الـ actors والـ objects جوّه النظام، وبتوضّح ترتيب التفاعلات اللي بتحصل خلال use case معيّنة. وبتضيف تفصيل للـ use case عن طريق إظهار ترتيب الـ event processing. الـ actors والـ objects بيتكتبوا على طول أعلى الرسمة ومع كل واحد lifeline منقّط، والـ activations بتوضّح إمتى الـ object بيقوم بعمل، والأسهم المعلَّم عليها هي الـ messages، والوضع الرأسي بيدي الترتيب لأن الرسايل الأبدر بتظهر أقرب لفوق."
    }
  ],
  "needsChecking": [
    {
      "text": "الملف مفيهوش أسئلة من الدكتور، فالمحاضرة دي مفيهاش قسم Professor's Questions & Answers. ومفيش حاجة اتألّفت تملاه.",
      "where": "الملف كله"
    },
    {
      "text": "مادة الـ business model موجودة مرتين في ملفات الكورس: السلايدات 27 إلى 59 في ملف الأسبوع الخامس، والسلايدات 2 إلى 34 في الملف ده. الاتنين نفس السلايدات، والـ canvas بيتدرّس هنا مرة واحدة. والمحاضرة الأولى بتشاور عليه بدل ما تكرره.",
      "where": "السلايدات 2 إلى 34"
    },
    {
      "text": "سلايد الـ market segmentation بيسمّي خمس مستويات (segments وniches وlocal areas وindividuals وmass marketing) لكن بيعرّف اتنين بس: mass marketing وniche marketing. التلاتة التانية مسمّاة ومش مشروحة، فاتسجلت هنا كأسماء من غير تعريف.",
      "where": "السلايدات 8 و9"
    },
    {
      "text": "سلايد الـ channels بيسمّي own direct وpartner indirect، وبعدين بيسرد web sales وown stores وpartner وstores وwholesaler كأنواع channels. وpartner وstores ظاهرين كبندين منفصلين على السلايد، وده غير واضح زي ما هو مكتوب؛ فاتنقلوا بنفس الترتيب اللي جايين بيه.",
      "where": "السلايد 13"
    },
    {
      "text": "أمثلة الـ canvas (السلايدات 31 إلى 33) صور لـ canvases متملية ومفيهاش نص مقروء في الملف، واللينكين اللي على السلايد 34 بيوّدوا برّه الكورس. مفيش بيزنس مثال موصوف بالنص في أي مكان في الملف، فمفيش مثال اتقدّم على إنه مثال الدكتور.",
      "where": "السلايدات 31 إلى 34"
    },
    {
      "text": "رسمة الـ context بتاعة Mentcare (السلايد 44) صورة مفيهاش نص في الملف. الـ ATM context (السلايد 45) هو الوحيد اللي قدرنا نعيد بناءه، فهو الـ context model المعروض في المحاضرة دي.",
      "where": "السلايد 44"
    },
    {
      "text": "الـ sequence diagram بتاعة عرض بيانات المريض (السلايد 63) والـ use case diagrams على السلايدين 51 و52 صور مفيهاش لابلات مقروءة في الملف. والـ notation اتعاد بناؤها من السلايدات 57 إلى 61 اللي فيها لابلات، والـ use cases بتاعة Mentcare مأخوذة من اللابلات المقروءة في ملف الأسبوع الخامس.",
      "where": "السلايدات 51 و52 و63"
    }
  ],
  "recap": [
    "الـ business model بيوصف منطق إزاي المؤسسة بتخلق value وتوصّلها وتلتقطها.",
    "الـ canvas فيه تسع blocks: customer segments، value propositions، channels، customer relationships، revenue streams، key resources، key activities، key partnerships، cost structure.",
    "سبعة revenue streams، ونوعين من الإيراد: transaction revenue وrecurring revenue. والتسعير ممكن يكون cost-based أو value-based أو market-based.",
    "الـ system modelling بيدي أربع perspectives: external، interaction، structural، behavioral.",
    "الـ context models بتوضّح إيه اللي برّه حدود النظام؛ والـ architectural models بتوضّح النظام وعلاقته بالأنظمة التانية.",
    "الـ use case بتتوصف برسمة وبجدول: actors، description، data، stimulus، response، comments.",
    "الـ include هو سلوك مشترك بيحصل دايماً؛ والـ extend وظيفة اختيارية بتحصل لما شرط يتحقق.",
    "في الـ sequence diagram: lifelines، وactivations، وmessages، والترتيب بيتقري من فوق لتحت."
  ]
};
})();
