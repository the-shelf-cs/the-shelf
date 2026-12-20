/* ==========================================================================
   SOFTWARE ENGINEERING — 2023 oral exam paper

   Attaches one more question set to the Software Engineering book, in the same
   shape as the oral sets in the Assembly book: question, model answer, key
   points, difficulty, topic, source.

   The question text is the paper's own wording, in English, with the paper's
   options as they are printed. Nothing here is translated. The Arabic
   explanation of each answer lives in `explanationAr` and is only shown when
   the reader picks شرح عربي on the page.

   Where the lectures on this site do not cover a question, the model
   answer says so instead of inventing a justification.
   ========================================================================== */
(function () {
  var bank = window.QUESTION_BANK || {};
  var S = bank["software-engineering"];
  if (!S || !S.lectures) return;

  S.lectures["exam-2023"] = {
    lectureId: "exam-2023",
    index: 8,
    title: "2023 Oral Exam",
    crumb: "2023 exam",
    lede: "The 2023 oral exam paper, every question as it is printed, with a model answer for each. Choose the Arabic explanation to read it in Arabic.",
    demo: false,
    source: "questions/software-engineering/exam-2023.md",
    counts: { mcq: 0, tf: 0, oral: 10, total: 10 },
    mcq: [],
    tf: [],
    oral: [
      {
        id: "ORAL-2023-01",
        question:
          "Changing the system in response to changing customer needs is ....\na. Specifications\nb. Validation\nc. Evolution\nd. Verification",
        modelAnswer:
          "c. Evolution. The software process has four activities: specification, design and implementation, validation, and evolution. Evolution is defined as changing the system in response to changing customer needs. Specification is defining what the system should do, validation is checking that it does what the customer wants, and verification is checking that the product is built right against its specification.",
        keyPoints: [
          "The four process activities: specification, design and implementation, validation, evolution.",
          "Evolution is the response to changing customer needs.",
          "Verification is about building the product right; validation is about building the right product."
        ],
        difficulty: "Easy",
        topic: "Software process activities",
        source: "Lecture 8, Where testing sits in the software process",
        explanationAr:
          "المحاضرة 8 بتعرّف الـ software process كأربع أنشطة: specification، design and implementation، validation، evolution. والـ evolution بتتعرّف حرفياً كده: changing the system in response to changing customer needs. والـ specification هي تعريف النظام المفروض يعمل إيه، والـ validation هي التأكد إنه بيعمل اللي العميل عايزه، والـ verification إنه مبني صح حسب الـ specification."
      },
      {
        id: "ORAL-2023-02",
        question:
          "Which one of the following Requirements Elicitation Techniques allows people to suggest and explore ideas in an atmosphere free of criticism or judgment?\na. Brainstorming\nb. Interview\nc. Questionnaires\nd. Ethnography",
        modelAnswer:
          "a. Brainstorming. A brainstorming session is run so that ideas are produced freely, with no criticism or judgement of them while they are being generated; evaluation comes afterwards. An interview is a structured conversation with one person, questionnaires are written questions answered by many people, and ethnography is observation of people at work. Lecture 4 covers the elicitation techniques in sections of its own: brainstorming is defined there as a simple group technique for generating ideas that allows people to suggest and explore ideas in an atmosphere free of criticism or judgment, with the Storm generating ideas and the Calm consolidating them, and interviewing, ethnography, questionnaires and reviewing documentation each have a section as well.",
        keyPoints: [
          "Brainstorming separates idea generation from evaluation.",
          "Interview, questionnaires and ethnography are the other three techniques named.",
          "Grounded in Lecture 4, Brainstorming."
        ],
        difficulty: "Medium",
        topic: "Requirements elicitation",
        source: "Lecture 4, Brainstorming",
        explanationAr:
          "المحاضرة 4 فيها قسم كامل عن الـ brainstorming، وبيقول حرفياً إنها تقنية جماعية بسيطة لتوليد الأفكار، وبتسمح للناس يقترحوا ويستكشفوا أفكار في جو من غير نقد أو حكم — ودي نفس صياغة السؤال. والجلسة فيها نشاطين: الـ Storm اللي بيولّد أكبر عدد أفكار، والـ Calm (consolidation) اللي بيفلتر الأفكار ويحتفظ بأحسنها. وinterviews و questionnaires و ethnography و reviewing documentation كلهم أقسام في نفس المحاضرة. فالإجابة brainstorming ومتحققة من المحاضرة 4."
      },
      {
        id: "ORAL-2023-03",
        question:
          "The specifications of the inputs to the test and the expected output from the system known as\na. Test case\nb. Test data\nc. Test scenario\nd. Test suite",
        modelAnswer:
          "a. Test case. A test case is a specification of the inputs to the test and the expected output from the system, the test results. Test data are the inputs that have been devised to test a system, a test scenario is a story to be tested, and a test suite is a set of test cases for a system.",
        keyPoints: [
          "Test case = input specification plus expected output.",
          "Test data are the actual inputs; a suite is a set of cases.",
          "A scenario is a story, not a formal input-output pair."
        ],
        difficulty: "Easy",
        topic: "Testing terminology",
        source: "Lecture 8, Terminology: test case, test data, test scenario, test suite",
        explanationAr:
          "المحاضرة 8، قسم Terminology: test case, test data, test scenario, test suite. الـ test case بتتعرّف حرفياً كده: a specification of the inputs to the test and the expected output from the system, the test results. والـ test data هي المدخلات نفسها اللي اتوضعت للاختبار، والـ test scenario حكاية تتختبر، والـ test suite مجموعة test cases. فالوصف في السؤال هو تعريف الـ test case بالظبط."
      },
      {
        id: "ORAL-2023-04",
        question:
          "The process of testing individual components in isolation is\na. Unit test\nb. Integration test\nc. System test\nd. Object test",
        modelAnswer:
          "a. Unit test. Unit testing focuses on testing the functionality of objects or methods. Component testing is where several units are integrated into a composite component and the interfaces are tested, and system testing is where some or all components are integrated and the system is tested as a whole. The lecture words unit testing as testing the functionality of objects or methods; in isolation is the paper's wording.",
        keyPoints: [
          "Unit testing: objects or methods on their own.",
          "Component testing: interfaces after integration.",
          "System testing: the system as a whole."
        ],
        difficulty: "Easy",
        topic: "Development testing",
        source: "Lecture 8, Development testing: unit, component, system",
        explanationAr:
          "المحاضرة 8، قسم Development testing: unit, component, system. الـ unit testing بتركز على اختبار وظيفة الـ objects أو الـ methods، والـ component testing بتختبر الـ interfaces بعد ما كذا unit يتجمّعوا في مكوّن، والـ system testing بتختبر النظام ككل بعد تجميع المكونات. فاختبار المكوّن لوحده قبل أي تجميع هو الـ unit test."
      },
      {
        id: "ORAL-2023-05",
        question:
          "White Box techniques are also classified as\na. Design based testing\nb. Structural testing\nc. Error guessing technique\nd. Specification based testing",
        modelAnswer:
          "b. Structural testing. White box techniques are called structural because they work from the structure of the code itself: the statements, branches and paths it contains. Black box techniques are the specification based ones, because they work from the specification rather than the code. Note: the lectures on this site do not draw the white box / black box classification, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "White box = structural testing, driven by the code.",
          "Black box = specification based testing.",
          "Grounded in Lecture 4, Brainstorming."
        ],
        difficulty: "Medium",
        topic: "Testing techniques",
        source: "Lecture 4, Brainstorming",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع اللي في الموقع مفيها تصنيف white box / black box ولا مصطلح structural testing بالمعنى ده. الإجابة المتعارف عليها في المنهج إن الـ white box techniques بتتسمى كمان structural testing، لأنها بتشتغل على تركيب الكود نفسه (statements وbranches وpaths)، والـ black box بتتسمى specification based testing. راجعها على سلايدات الـ testing اللي قبل محاضرة 4."
      },
      {
        id: "ORAL-2023-06",
        question:
          "Which of the following determines maximum user load the software application can handle?\na. Stability\nb. Scalability\nc. Throughput\nd. Speed",
        modelAnswer:
          "b. Scalability. Scalability is the property that decides how much load, in users or in work, an application can take before it has to be changed. Throughput is the rate of work completed in a period of time, speed is how fast a single response comes back, and stability is whether the system keeps behaving correctly under load. Note: the lectures on this site do not cover these performance attributes, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "Scalability = how much load the application can take.",
          "Throughput is a rate, speed is a latency, stability is behaviour under load.",
          "Grounded in Lecture 4, Brainstorming."
        ],
        difficulty: "Medium",
        topic: "Non-functional requirements",
        source: "Lecture 4, Brainstorming",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتغطي صفات الأداء دي (scalability، throughput، stability، speed)، فالإجابة مش متحققة من المحاضرات. المتعارف عليه إن الـ scalability هي قدرة التطبيق إنه يستوعب زيادة عدد المستخدمين أو الحمل، والـ throughput معدل الشغل المنجز في وقت، والـ speed سرعة الاستجابة، والـ stability استقرار النظام تحت الحمل. راجعها على سلايدات الـ non-functional requirements."
      },
      {
        id: "ORAL-2023-07",
        question:
          "If the requirements can be implemented given available budget and technology this means that SRS is\na. Consistent\nb. Realism\nc. Completed\nd. Valid",
        modelAnswer:
          "b. Realism. Requirements validation carries out five checks, and realism asks exactly this: can the requirements be implemented given available budget and technology? Validity asks whether the system provides the functions that best support the customer's needs, consistency asks whether there are requirements conflicts, and completeness asks whether all the functions the customer requires are included.",
        keyPoints: [
          "Realism: implementable with the available budget and technology.",
          "The five checks: validity, consistency, completeness, realism, verifiability.",
          "Validity is about the customer's needs, not about feasibility."
        ],
        difficulty: "Easy",
        topic: "Requirements validation",
        source: "Lecture 5, Requirements checking: the five checks",
        explanationAr:
          "المحاضرة 5، قسم Requirements checking: the five checks. فحص الـ realism بيتسأل كده بالحرف: Can the requirements be implemented given available budget and technology? والـ validity بتسأل هل النظام بيقدّم الوظايف اللي بتدعم احتياجات العميل، والـ consistency هل فيه تعارض بين الـ requirements، والـ completeness هل كل الوظايف المطلوبة موجودة."
      },
      {
        id: "ORAL-2023-08",
        question:
          "The process of establishing the services that the customer requires from a system and the constraints under which it operates and is developed.\na. Requirements\nb. Requirements engineering\nc. Requirements Specification\nd. Requirements elicitation",
        modelAnswer:
          "b. Requirements engineering. Requirements engineering is the process that establishes what the system must do, and it is made of four activities: elicitation and analysis, specification, validation, and management. The requirements are the output rather than the process, specification is the activity that writes them into a document, and elicitation is one activity inside requirements engineering.",
        keyPoints: [
          "Requirements engineering is the process; requirements are its output.",
          "Its four activities: elicitation and analysis, specification, validation, management.",
          "Elicitation and specification are parts of it, not the whole."
        ],
        difficulty: "Medium",
        topic: "Requirements engineering",
        source: "Lecture 5, The requirements engineering process",
        explanationAr:
          "المحاضرة 5 بتعرّف الـ requirements engineering كنشاط بيحدد النظام لازم يعمل إيه، وبعدين بيفصّله لأربع أنشطة: elicitation and analysis، وspecification، وvalidation، وmanagement. اللي في السؤال عملية (process) بتحدد الخدمات والقيود، فالـ requirements engineering هي الكل، والـ elicitation مجرد نشاط فرعي جواها، والـ specification كتابة المطلوب في مستند، والـ requirements هي الناتج نفسه مش العملية."
      },
      {
        id: "ORAL-2023-09",
        question:
          "In incremental development the four basic process activities are\na. separate and distinct\nb. interleaved\nc. sequences\nd. spiral",
        modelAnswer:
          "b. interleaved. In incremental development the four basic activities, specification, design and implementation, validation and evolution, are not carried out once each in a straight line: they are interleaved, and the activities run concurrently on different increments. Partly grounded: the four activities are named in Lecture 8 and Lecture 5 says the requirements activities are interleaved in practice, but the statement about incremental development belongs to the process-model weeks, which are not on this site.",
        keyPoints: [
          "Interleaved, not separate and distinct.",
          "The four activities: specification, design and implementation, validation, evolution.",
          "The incremental-development claim itself is not in the lectures here."
        ],
        difficulty: "Medium",
        topic: "Process models",
        source: "Partly Lecture 8, Where testing sits in the software process — the rest is outside the lectures on this site",
        explanationAr:
          "جزء من السؤال موجود عندنا وجزء لأ. المحاضرة 8 بتسمّي الأنشطة الأربعة الأساسية للـ software process (specification، design and implementation، validation، evolution)، والمحاضرة 5 بتقول إن أنشطة الـ requirements في الواقع iterative وinterleaved. لكن جملة إن الأنشطة الأربعة في الـ incremental development بتتداخل interleaved مش موجودة في المحاضرات اللي في الموقع؛ دي من أسابيع الـ process models. الإجابة المتعارف عليها b. interleaved، فراجعها على سلايدات الـ incremental development."
      },
      {
        id: "ORAL-2023-10",
        question:
          "A structured document that setting out abstract descriptions of the system's functions, services and operational constraints.\na. Functional requirements\nb. User requirements\nc. Non-functional requirements\nd. System requirements",
        modelAnswer:
          "d. System requirements. The lecture separates the two levels: user requirements have to be understandable by end-users and customers without a technical background, while system requirements are more detailed and may include more technical information, and both are written into the same requirements document. The paper says abstract descriptions where the lecture says more detailed, so the wording of the question and the wording of the slide disagree; the option that fits a structured document of the system's functions, services and operational constraints is still system requirements.",
        keyPoints: [
          "User requirements: readable by a non-technical customer.",
          "System requirements: more detailed, may be technical, in the same document.",
          "Wording conflict: the paper says abstract, the lecture says more detailed."
        ],
        difficulty: "Hard",
        topic: "User and system requirements",
        source: "Lecture 5, Requirements specification: user requirements and system requirements",
        explanationAr:
          "المحاضرة 5 بتفرّق بين الاتنين: الـ user requirements لازم تكون مفهومة للمستخدم والعميل اللي ملوش خلفية تقنية، والـ system requirements بتفاصيل أكتر وممكن تشيل معلومات تقنية أكتر، والاتنين بيتكتبوا في نفس المستند. الوصف في السؤال (structured document، functions، services، operational constraints) بيشاور على الـ system requirements. ملاحظة مهمة: السؤال بيقول abstract descriptions، والمحاضرة بتقول more detailed، فالصياغة نفسها فيها تعارض."
      }
    ]
  };
})();
