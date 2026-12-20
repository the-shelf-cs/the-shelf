/* ==========================================================================
   SOFTWARE ENGINEERING — 2025 oral exam paper

   Attaches one more question set to the Software Engineering book, in the same
   shape as the 2023 paper: question, model answer, key points, difficulty,
   topic, source.

   The file he supplied holds three models of the same paper - Model 1,
   Model 5 and Model 2 - ten questions each, numbered 1 to 10 inside each
   model. The questions are grouped by model and keep the paper's own numbers.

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

  S.lectures["exam-2025"] = {
    lectureId: "exam-2025",
    index: 9,
    title: "2025 Oral Exam",
    crumb: "2025 exam",
    lede: "The 2025 oral exam paper, three models printed in the file, every question as it is printed, with a model answer for each. Choose the Arabic explanation to read it in Arabic.",
    demo: false,
    source: "questions/software-engineering/exam-2025.md",
    counts: { mcq: 0, tf: 0, oral: 30, total: 30 },
    mcq: [],
    tf: [],
    oral: [
      {
        id: "ORAL-2025-M1-01",
        group: "Model 1",
        question: "Applications where system actions depend on interpreting events from the system's environment are considered Transaction processing applications. (T/F)",
        modelAnswer: "False. Lecture 7 defines a transaction processing system as a system that processes user requests for information from a database, or requests to update the database, with a transaction manager handling asynchronous requests. Interpreting events from the environment is not that definition: the lectures name only two generic application architectures, transaction processing systems and language processing systems, and event-driven applications are not one of the classes they set out.",
        keyPoints: [
          "Transaction processing = user requests against a database, handled by a transaction manager.",
          "The description in the question is of an event-driven application, not a transaction.",
          "Lecture 7 names only transaction processing and language processing as generic application architectures."
        ],
        difficulty: "Medium",
        topic: "Application architectures",
        source: "Lecture 7, Transaction processing systems",
        explanationAr:
          "المحاضرة 7 بتعرّف الـ transaction processing systems إنها بتعالج طلبات المستخدم للمعلومات من database أو لتحديثها، والـ transaction manager هو اللي بيستقبل الطلبات الـ asynchronous ويعالجها. الوصف اللي في السؤال — إن النظام بيفسّر events جاية من environment — مش ده تعريفها، ده سلوك application من نوع event-driven. والمحاضرة بتسمّي نوعين بس من الـ generic application architectures: transaction processing و language processing، فالجملة غلط."
      },
      {
        id: "ORAL-2025-M1-02",
        group: "Model 1",
        question: "When the attributes of higher level classes are transferred to lower level classes this is called Inheritance. (T/F)",
        modelAnswer: "True, in the standard object-oriented sense: a subclass inherits the attributes and operations of its superclass, so what is defined at the higher level is available at the lower level. Note: the lectures on this site do not cover inheritance or the class hierarchy at all, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "Inheritance passes attributes and operations from a superclass to its subclasses.",
          "The transfer runs from the higher level class down to the lower level one.",
          "Not covered by the lectures on this site."
        ],
        difficulty: "Easy",
        topic: "Object-oriented concepts",
        source: "Not in the lectures on this site",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع اللي في الموقع مش بتغطي الـ inheritance ولا الـ class hierarchy خالص. الإجابة المتعارف عليها إن الـ inheritance هي إن الـ subclass بيورث الـ attributes والـ operations من الـ superclass، فاللي متعرّف في المستوى الأعلى بيتنقل للمستوى الأدنى، والجملة تبقى True. بس راجعها على سلايدات الـ OO في المنهج لأنها مش من محاضرات الموقع."
      },
      {
        id: "ORAL-2025-M1-03",
        group: "Model 1",
        question: "UML diagrams which show the interactions between a system and its environment.\na. Use case diagrams\nb. State diagrams\nc. Activity diagrams\nd. Sequence diagrams",
        modelAnswer: "a. Use case diagrams. Lecture 6 defines interaction models as models of the interactions between a system and its environment, or between the components of a system, and names use case diagrams and sequence diagrams as the two notations for it. The use case is the one that shows which external actors, people or other systems, interact with the system at all: each use case is a discrete task involving external interaction.",
        keyPoints: [
          "Interaction models cover interactions with the environment and between components.",
          "The two interaction notations are use case diagrams and sequence diagrams.",
          "Actors may be people or other systems."
        ],
        difficulty: "Easy",
        topic: "Interaction models",
        source: "Lecture 6, Interaction models and Use case modelling",
        explanationAr:
          "المحاضرة 6 بتقول إن الـ interaction models بتنمذج التفاعلات بين النظام والـ environment بتاعه أو بين مكونات النظام، والـ notations اللي بتستخدمها هي use case diagrams و sequence diagrams. والـ use case diagram هي اللي بتوضّح مين الـ actors اللي بيتفاعلوا مع النظام — سواء أشخاص أو أنظمة تانية — وكل use case عبارة عن task منفصلة فيها تفاعل خارجي. فالإجابة use case diagrams."
      },
      {
        id: "ORAL-2025-M1-04",
        group: "Model 1",
        question: "UML diagrams which show how the system reacts to internal and external events.\na. State diagrams\nb. Use case diagrams\nc. Activity diagrams\nd. Sequence diagrams",
        modelAnswer: "a. State diagrams. Lecture 6 names four perspectives on a system, and the fourth is the behavioural one, drawn as the states a thing moves through; the state diagram is that perspective's notation. The wording about reacting to internal and external events is the standard UML definition of a state machine rather than a sentence from the slides, which describe the behavioural perspective as the states an object passes through in response to events.",
        keyPoints: [
          "The four perspectives: external, interaction, structural, behavioural.",
          "The behavioural perspective is drawn as states a thing moves through.",
          "A state diagram shows the states and the events that move between them."
        ],
        difficulty: "Medium",
        topic: "System modelling perspectives",
        source: "Lecture 6, System modelling and its four perspectives",
        explanationAr:
          "المحاضرة 6 بتقسّم الـ system modelling لأربع perspectives: external و interaction و structural و behavioural. الـ behavioural هي اللي بتترسم على شكل الـ states اللي الكيان بيمر بيها، والـ notation بتاعتها هي الـ state diagram. جملة reacts to internal and external events دي تعريف UML القياسي للـ state machine، والمحاضرة بتوصفها كـ states بيتنقل بينها الكيان بسبب events. فالإجابة state diagrams."
      },
      {
        id: "ORAL-2025-M1-05",
        group: "Model 1",
        question: "The following are called Architectural patterns and are used to organize the identified system components:\na. Model view controller and Repository pattern\nb. Layered architecture pattern and Client-Server pattern\nc. Pipe and filter pattern\nd. Model view controller, Repository pattern, Layered architecture pattern, Client-Server pattern, and Pipe and filter pattern",
        modelAnswer: "d. Lecture 7 describes five architectural patterns in the same table shape so they can be compared: MVC, layered architecture, repository, client-server, and pipe and filter. Each of the first three options names only some of them, so the only complete answer is the one that lists all five.",
        keyPoints: [
          "Five patterns: MVC, layered, repository, client-server, pipe and filter.",
          "An architectural pattern is a stylized description of good design practice, tried and tested.",
          "Options a, b and c each drop some of the five."
        ],
        difficulty: "Easy",
        topic: "Architectural patterns",
        source: "Lecture 7, Architectural patterns",
        explanationAr:
          "المحاضرة 7 بتعرّف الـ architectural pattern إنه وصف منمّق لـ good design practice اتجرّب واتأكد في بيئات مختلفة، وبتشرح خمسة patterns بنفس شكل الجدول عشان يتقارنوا: MVC و layered architecture و repository و client-server و pipe and filter. كل اختيار من a و b و c بينسى واحد أو أكتر، فالاختيار الكامل هو d."
      },
      {
        id: "ORAL-2025-M1-06",
        group: "Model 1",
        question: "Among the common activities in structured object-oriented design processes include:\na. Using grammatical and scenario-based analysis\nb. Design system architecture and Specify object interfaces\nc. Using tangible things in the application domain\nd. Using behavioural approach",
        modelAnswer: "b. Design system architecture and Specify object interfaces. Designing the system architecture and specifying the object interfaces are design activities: the architecture is the structure of components and their relationships, and the interfaces are what those components agree to expose. Option a describes analysis of the requirements text, and options c and d describe ways of finding objects rather than the design activities themselves. Note: the lectures on this site do not set out the full list of object-oriented design activities, so this answer follows the standard list for the course rather than a sentence from the material here. The nearest material is Lecture 1, which lists four design activities (architectural design, database design, interface design, and component selection and design), and Lecture 7, where architectural design identifies the components and their relationships.",
        keyPoints: [
          "Design activities: the system architecture and the object interfaces.",
          "Analysis of the wording and finding candidate objects come before the design.",
          "The full OOD activity list is not in the lectures on this site."
        ],
        difficulty: "Medium",
        topic: "Design process",
        source: "Lecture 1, design activities; Lecture 7, What architectural design is",
        explanationAr:
          "الـ design activities في المنهج هي إنك تصمّم الـ system architecture وتحدّد الـ object interfaces، لأن الـ architecture هي تركيب الـ components والعلاقات بينها، والـ interfaces هي اللي كل مكوّن بيتفق يعرّضها. الاختيار a بيتكلم عن تحليل نص الـ requirements، و c و d طرق لتحديد الـ objects مش أنشطة تصميم. وأقرب مادة في المحاضرات: المحاضرة 1 بتسمّي أربع design activities (architectural design، وdatabase design، وinterface design، وcomponent selection and design)، والمحاضرة 7 بتشرح architectural design اللي بتحدد الـ components والعلاقات بينها. لكن قائمة أنشطة الـ OOD نفسها مش مسرودة، فالإجابة من المنهج."
      },
      {
        id: "ORAL-2025-M1-07",
        group: "Model 1",
        question: "A license where you can write components that link to an open-source code without having to publish the source of these components.\na. General Public License (GBL)\nb. Lesser General Public License (LGPL)\nc. The Berkley Standard Distribution (BSD) License\nd. No license is doing such thing",
        modelAnswer: "b. Lesser General Public License (LGPL). The LGPL allows a program to link against a library licensed under it without the program itself having to be released under the same licence, which is exactly the permission the question describes; the GPL in option a is the copyleft licence that does require the wider work to be shared under the same terms. Note: the lectures on this site do not cover open-source licences at all, so this answer is the standard one for the course rather than one quoted from the material here. Option a is printed as GBL in the paper, which is a typo for GPL.",
        keyPoints: [
          "LGPL permits linking without publishing the linking component's source.",
          "GPL is the copyleft licence that asks for the wider work to be shared.",
          "Not covered by the lectures on this site; option a is printed GBL in the paper."
        ],
        difficulty: "Medium",
        topic: "Open-source licensing",
        source: "Not in the lectures on this site",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع اللي في الموقع مش بتتكلم عن الـ open-source licenses خالص. الإجابة المتعارف عليها إن الـ LGPL هي اللي بتسمح إن برنامجك يعمل link مع library مرخّصة بيها من غير ما تلتزم تنشر سورس برنامجك، أما الـ GPL فهي الـ copyleft اللي بتطلب إن العمل الأوسع يتشارك بنفس الشروط. لاحظ إن الاختيار a مطبوع في الورقة GBL وده خطأ مطبعي للـ GPL. راجع الإجابة على سلايدات المنهج."
      },
      {
        id: "ORAL-2025-M1-08",
        group: "Model 1",
        question: "Architectural design is the critical link between:\na. Design and implementation\nb. Feasibility study and requirements\nc. Requirements and design\nd. Implementation and requirements",
        modelAnswer: "c. Requirements and design. Lecture 7 states it in those words: architectural design is the critical link between design and requirements engineering, because it identifies the main structural components in a system and the relationships between them. Its output is the architectural model, which describes the system as a set of communicating components.",
        keyPoints: [
          "Architectural design links requirements engineering and design.",
          "It identifies the main structural components and their relationships.",
          "Its output is the architectural model."
        ],
        difficulty: "Easy",
        topic: "Architectural design",
        source: "Lecture 7, What architectural design is",
        explanationAr:
          "المحاضرة 7 بتقولها بالنص: architectural design is the critical link between design and requirements engineering، والسبب إنها بتحدد الـ main structural components والعلاقات بينها. ومخرَج العملية هو الـ architectural model اللي بيوصف النظام كمجموعة components بتتكلم مع بعض. فالإجابة requirements and design."
      },
      {
        id: "ORAL-2025-M1-09",
        group: "Model 1",
        question: "If you have a system in which data base is shared and must be accessed from a range of locations, the most suitable pattern for this system is:\na. Repository pattern\nb. Layered architecture pattern\nc. Pipe and filter pattern\nd. Client-Server pattern",
        modelAnswer: "d. Client-Server pattern. Lecture 7 gives that condition as the client-server pattern's own when-used line: it is used when data in a shared database has to be accessed from a range of locations, and because servers can be replicated it also suits a variable load. The repository pattern is the one for large amounts of shared data held centrally, which is a different condition; here the deciding words are the range of locations.",
        keyPoints: [
          "Client-server: a shared database reached from a range of locations.",
          "Repository: large amounts of shared data, managed centrally.",
          "The two conditions are different and the lecture keeps them apart."
        ],
        difficulty: "Medium",
        topic: "Architectural patterns",
        source: "Lecture 7, Client-server architecture",
        explanationAr:
          "المحاضرة 7 بتقول إن الـ client-server pattern بيتستخدم لما الـ data في shared database تحتاج تتوصل من أماكن متعددة (a range of locations)، وكمان لما الحمل على النظام متغير لأن الـ servers ممكن تتكرر. الـ repository pattern بقى حالته إن كمية data كبيرة ومشتركة ومركزية. الكلمات الحاسمة في السؤال هي range of locations، فالإجابة client-server."
      },
      {
        id: "ORAL-2025-M1-10",
        group: "Model 1",
        question: "If you have developed a use case model, then there should be a sequence model which shows the sequence of object interactions that take place for each use case that you have identified. (T/F)",
        modelAnswer: "True. Lecture 6 says a sequence diagram shows the sequence of interactions that take place during a particular use case, and that sequence diagrams are used to add detail to use cases by showing the order of event processing. The use case diagram gives the overview; the sequence diagram supplies the order the use case diagram leaves out, which is why one follows the other.",
        keyPoints: [
          "A sequence diagram shows the interactions of one particular use case.",
          "It adds the order that a use case diagram cannot show.",
          "Lifelines, activations, messages and vertical sequence are its four parts."
        ],
        difficulty: "Easy",
        topic: "Sequence diagrams",
        source: "Lecture 6, Sequence diagrams",
        explanationAr:
          "المحاضرة 6 بتقول إن الـ sequence diagram بتوضّح الـ sequence of interactions اللي بتحصل في use case معيّنة، وإنها بتضيف تفصيل للـ use case عن طريق ترتيب الـ event processing. يعني الـ use case diagram بتدي النظرة العامة، والـ sequence diagram بتدي الترتيب اللي الـ use case مش بتوضحه. فالجملة صح."
      },
      {
        id: "ORAL-2025-M5-01",
        group: "Model 5",
        question: "A dynamic model that shows how the system interacts with its environment as it is used is called:\na. A system context model\nb. An interaction model\nc. Repository model\nd. Client-Server model",
        modelAnswer: "b. An interaction model. Lecture 6 defines interaction models as the ones that model the interactions between a system and its environment, or between the components of a system, and gives use case diagrams and sequence diagrams as their notations. The context model is the static picture of what lies outside the system boundary; it says where the system ends, not how it is used.",
        keyPoints: [
          "Interaction models: system to environment, and component to component.",
          "Notations: use case diagrams and sequence diagrams.",
          "A context model shows the boundary, not the usage."
        ],
        difficulty: "Easy",
        topic: "Interaction models",
        source: "Lecture 6, Interaction models and Context models",
        explanationAr:
          "المحاضرة 6 بتعرّف الـ interaction models إنها بتنمذج التفاعل بين النظام والـ environment أو بين مكونات النظام، وأدواتها use case diagrams و sequence diagrams. أما الـ context model فهي صورة ثابتة لللي بره حدود النظام: بتقول النظام بيخلص فين وبيبدأ إيه، مش النظام بيتستخدم إزاي. فالإجابة interaction model."
      },
      {
        id: "ORAL-2025-M5-02",
        group: "Model 5",
        question: "The following are called Architectural patterns and are used to organize the identified system components:\na. Model view controller and Repository pattern\nb. Layered architecture pattern and Client-Server pattern\nc. Pipe and filter pattern\nd. Model view controller, Repository pattern, Layered architecture pattern, Client-Server pattern, and Pipe and filter pattern",
        modelAnswer: "d. Lecture 7 sets out five architectural patterns in one comparable table: MVC, layered architecture, repository, client-server, and pipe and filter. Each of the first three options lists only some of them, so the complete answer is the one that names all five.",
        keyPoints: [
          "Five patterns: MVC, layered, repository, client-server, pipe and filter.",
          "The paper repeats this question in Model 1.",
          "Only option d lists the whole set."
        ],
        difficulty: "Easy",
        topic: "Architectural patterns",
        source: "Lecture 7, Architectural patterns",
        explanationAr:
          "نفس سؤال Model 1: المحاضرة 7 بتحط خمسة architectural patterns في جدول واحد عشان يتقارنوا — MVC و layered و repository و client-server و pipe and filter. الاختيارات a و b و c كل واحد بينسى جزء، فالإجابة d. ولاحظ إن السؤال ده متكرر في Model 1 بنفس الصياغة."
      },
      {
        id: "ORAL-2025-M5-03",
        group: "Model 5",
        question: "A billing and invoicing system is an example of:\na. Data processing applications\nb. Transaction processing applications\nc. Event processing applications\nd. Language processing applications",
        modelAnswer: "a. Data processing applications. Lecture 7 describes the batch sequential form of pipe and filter as the one used extensively in data processing systems, and says the pattern is used in data processing applications, both batch- and transaction-based, where inputs are processed in separate stages to produce related outputs; its worked example is a payments system that reads issued invoices and then issues receipts or payment reminders. A billing system that runs over a batch of invoices is that shape. Note: Lecture 7's application architecture section names only transaction processing and language processing as the generic classes, so the class named in this question comes from the pipe and filter section rather than from that list.",
        keyPoints: [
          "Batch sequential is the pipe and filter variant used in data processing systems.",
          "The lecture's own example is a payments and invoicing pipeline.",
          "Only transaction processing and language processing are named as generic classes."
        ],
        difficulty: "Medium",
        topic: "Application architectures",
        source: "Lecture 7, Pipe and filter architecture",
        explanationAr:
          "المحاضرة 7 بتقول إن الـ batch sequential — وهو variant من pipe and filter — بيتستخدم بكثرة في الـ data processing systems، وإن الـ pattern ده شغّال في data processing applications سواء batch أو transaction، والمثال في السلايدات هو payments system بيقرأ الـ invoices وبعدين يطلع receipts أو payment reminders. ونظام billing بيشتغل على دفعة invoices هو بالظبط الشكل ده. خد بالك إن قسم الـ application architectures في المحاضرة بيسمّي نوعين بس: transaction processing و language processing، فكلمة data processing جاية من قسم pipe and filter."
      },
      {
        id: "ORAL-2025-M5-04",
        group: "Model 5",
        question: "UML diagrams which show how the system reacts to internal and external events.\na. State diagrams\nb. Use case diagrams\nc. Activity diagrams\nd. Sequence diagrams",
        modelAnswer: "a. State diagrams. Lecture 6's fourth perspective is the behavioural one, drawn as the states a thing moves through; the state diagram is that notation, and a state machine is defined by the states it can be in and the events that move it between them. The exact wording about internal and external events is the standard UML definition rather than a sentence from the slides.",
        keyPoints: [
          "Behavioural perspective = the states a thing moves through.",
          "The state diagram is its notation.",
          "Repeated in Model 1."
        ],
        difficulty: "Medium",
        topic: "System modelling perspectives",
        source: "Lecture 6, System modelling and its four perspectives",
        explanationAr:
          "نفس سؤال Model 1: المحاضرة 6 بتحط أربع perspectives، والرابعة هي الـ behavioural اللي بتترسم على شكل الـ states اللي الكيان بيمر بيها، وأداتها الـ state diagram. والـ state machine بتتعرف بحالاتها والـ events اللي بتنقلها بين الحالات. الصياغة نفسها (internal and external events) هي تعريف UML القياسي مش جملة من السلايدات."
      },
      {
        id: "ORAL-2025-M5-05",
        group: "Model 5",
        question: "The Observer pattern is used to summarize the behavior of an object or a subsystem in response to messages and events while a state machine model is used when multiple displays of state are needed. (T/F)",
        modelAnswer: "False. The two halves are swapped: the observer pattern is the one used when several displays or views of the same state have to stay consistent, and the state machine model is the one that summarizes the behaviour of an object or subsystem in response to messages and events. Note: the lectures on this site do not name the observer pattern; the closest material is Lecture 7's MVC section, where the view and the model are kept separate so the data can change independently of its representation.",
        keyPoints: [
          "Observer: several views of one state kept in step.",
          "State machine: behaviour in response to events.",
          "Observer is not named in the lectures on this site."
        ],
        difficulty: "Hard",
        topic: "Design patterns",
        source: "Not in the lectures on this site (nearest: Lecture 7, The Model-View-Controller pattern)",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتسمّي الـ Observer pattern. الإجابة المتعارف عليها إن الجملة فيها قلب: الـ Observer هو اللي بيتستخدم لما يكون عندك أكتر من display أو view لنفس الـ state ولازم يفضلوا متسقين، والـ state machine model هو اللي بيلخّص سلوك object أو subsystem رداً على messages و events. أقرب حاجة في المحاضرات هي قسم MVC في المحاضرة 7، اللي بيفصل الـ view عن الـ model عشان البيانات تتغير مستقلة عن طريقة عرضها. فالجملة غلط."
      },
      {
        id: "ORAL-2025-M5-06",
        group: "Model 5",
        question: "When the attributes and operations associated with higher-level object classes are associated with the lower-level classes this is called: Inheritance. (T/F)",
        modelAnswer: "True, in the standard object-oriented sense: a subclass inherits both the attributes and the operations defined at the higher level. Note: the lectures on this site do not cover inheritance or class hierarchies, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "Inheritance carries attributes and operations down the hierarchy.",
          "The statement adds operations to the attributes version asked in Model 1.",
          "Not covered by the lectures on this site."
        ],
        difficulty: "Easy",
        topic: "Object-oriented concepts",
        source: "Not in the lectures on this site",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتغطي الـ inheritance ولا الـ class hierarchy. الإجابة القياسية إن الـ subclass بيورث الـ attributes والـ operations مع بعض من الـ superclass، فالجملة True. وهي نفس فكرة سؤال Model 1 بس بزيادة الـ operations. راجعها على سلايدات الـ OO في المنهج."
      },
      {
        id: "ORAL-2025-M5-07",
        group: "Model 5",
        question: "Data driven applications that process data in batches without explicit user intervention during the processing are considered Data processing applications. (T/F)",
        modelAnswer: "True. Lecture 7 describes the batch sequential variant of pipe and filter as the one used extensively in data processing systems, where inputs are processed in separate stages to produce related outputs and the run does not need a user in the loop. The lecture's payments example reads a batch of issued invoices and then produces receipts or reminders.",
        keyPoints: [
          "Batch sequential = the data processing shape.",
          "Inputs are processed in stages to produce related outputs.",
          "No user in the loop during the batch run."
        ],
        difficulty: "Easy",
        topic: "Application architectures",
        source: "Lecture 7, Pipe and filter architecture",
        explanationAr:
          "المحاضرة 7 بتقول إن الـ batch sequential variant من pipe and filter بيتستخدم بكثرة في الـ data processing systems، وإن المدخلات بتتعالج على مراحل منفصلة تطلع مخرجات مرتبطة بيها، من غير ما يكون فيه مستخدم بيدخّل في نص التشغيل. والمثال في السلايدات بيقرأ دفعة invoices ويطلع receipts أو reminders. فالجملة صح."
      },
      {
        id: "ORAL-2025-M5-08",
        group: "Model 5",
        question: "A dynamically update web pages is an example of:\na. Data processing applications\nb. Transaction processing applications\nc. Event processing applications\nd. Language processing applications",
        modelAnswer: "c. Event processing applications. A page that updates itself is reacting to events as they arrive rather than to a batch run or to a user request against a database, which is the event-driven shape. Note: the lectures on this site do not name event processing applications as a class, so this answer is the standard one for the course rather than one quoted from the material here; Lecture 7's application architecture section names only transaction processing and language processing.",
        keyPoints: [
          "Event-driven: the system reacts to events as they arrive.",
          "Data processing is batch; transaction processing is a request against a database.",
          "Not named in the lectures on this site."
        ],
        difficulty: "Medium",
        topic: "Application architectures",
        source: "Not in the lectures on this site (nearest: Lecture 7, Application architectures)",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتسمّي الـ event processing applications كنوع مستقل؛ المحاضرة 7 بتسمّي نوعين بس: transaction processing و language processing. الإجابة القياسية إن الصفحة اللي بتتحدّث لوحدها بتتفاعل مع events أول ما توصل، مش batch ومش طلب مستخدم على database، فتصنيفها event processing applications. راجعها على سلايدات المنهج."
      },
      {
        id: "ORAL-2025-M5-09",
        group: "Model 5",
        question: "UML diagrams which show the interactions between a system and its environment.\na. Use case diagrams\nb. State diagrams\nc. Activity diagrams\nd. Sequence diagrams",
        modelAnswer: "a. Use case diagrams. Lecture 6 defines interaction models as models of the interactions between a system and its environment or between components, and names use case diagrams and sequence diagrams as the notations; the use case diagram is the one that shows which actors, people or other systems, interact with the system at all.",
        keyPoints: [
          "Use case diagram = who interacts with the system.",
          "Interaction models are the perspective this belongs to.",
          "Repeated in Model 1."
        ],
        difficulty: "Easy",
        topic: "Interaction models",
        source: "Lecture 6, Use case modelling",
        explanationAr:
          "نفس سؤال Model 1: الـ interaction models في المحاضرة 6 بتغطي التفاعل بين النظام والـ environment أو بين المكونات، وأدواتها use case diagrams و sequence diagrams، والـ use case diagram هي اللي بتوضّح مين الـ actors اللي بيتفاعلوا مع النظام، أشخاص أو أنظمة. فالإجابة use case diagrams."
      },
      {
        id: "ORAL-2025-M5-10",
        group: "Model 5",
        question: "Includes the installed operating system plus other supporting software such as a database management system or, an interactive development environment, Integrated compiler, Graphical editing tools, Testing tools, and Project support tools.\na. A platform\nb. Implementation issues\nc. Configuration management activities\nd. Object oriented design activities",
        modelAnswer: "a. A platform. The installed operating system together with the supporting software a team builds on, such as a database management system, a development environment, a compiler, editing and testing tools, is what a software platform means. Note: a platform is named in passing in Lecture 1, where platform information is one of the inputs to the design process, and in Lecture 4, where a requirement may say that the system must run on a certain platform or operating system, but no lecture defines it; so this answer is the standard one for the course. The option letters on the paper are clipped at the left edge of the photograph; the four options themselves are legible and are transcribed in their printed order.",
        keyPoints: [
          "A platform is the operating system plus the supporting software built on it.",
          "The other three options are activities, not a collection of installed software.",
          "Not covered by the lectures on this site; the option letters are clipped in the scan."
        ],
        difficulty: "Medium",
        topic: "Platforms",
        source: "Not in the lectures on this site",
        explanationAr:
          "الـ platform بتتذكر مرور الكرام في المحاضرة 1، حيث platform information واحدة من مدخلات عملية التصميم، وفي المحاضرة 4، حيث ممكن يكون فيه requirement إن النظام يشتغل على platform أو نظام تشغيل معيّن — لكن مفيش محاضرة بتعرّفها. والإجابة القياسية إن الـ platform هي نظام التشغيل المثبّت مع البرمجيات المساندة اللي الفريق بيبني عليها: database management system، وبيئة تطوير تفاعلية، وcompiler، وأدوات تحرير واختبار، وأدوات دعم المشروع. والاختيارات التانية أنشطة مش مجموعة برمجيات مثبّتة. ولاحظ إن حروف الاختيارات في الورقة مقطوعة عند حافة الصورة، لكن نص الاختيارات مقروء ومكتوب هنا بترتيبه المطبوع."
      },
      {
        id: "ORAL-2025-M2-01",
        group: "Model 2",
        question: "When building new facilities on top of existing systems, the most suitable pattern for this system is:\na. Repository pattern\nb. Layered architecture pattern\nc. Pipe and filter pattern\nd. Client-Server pattern",
        modelAnswer: "b. Layered architecture pattern. Lecture 7 gives that exact condition among the layered pattern's when-used cases: it is used when building new facilities on top of existing systems, when development is spread across several teams each responsible for a layer, and when multi-level security is required. A layer provides services to the layer above it, so new facilities can be added on top without disturbing what is underneath.",
        keyPoints: [
          "Layered: new facilities on top of existing systems.",
          "Also used for several teams, one per layer, and for multi-level security.",
          "A layer serves the layer above it."
        ],
        difficulty: "Medium",
        topic: "Architectural patterns",
        source: "Lecture 7, Layered architecture",
        explanationAr:
          "المحاضرة 7 بتذكر الشرط ده بالنص ضمن حالات استخدام الـ layered pattern: بيتستخدم لما تبني facilities جديدة فوق أنظمة موجودة، ولما التطوير يتوزع على أكتر من team كل واحد مسؤول عن layer، ولما يكون فيه مطلب multi-level security. وكل layer بتقدم خدمات للـ layer اللي فوقيها، فتقدر تضيف فوق من غير ما تلمس اللي تحت."
      },
      {
        id: "ORAL-2025-M2-02",
        group: "Model 2",
        question: "When you have a system in which large volumes of information are generated and must be shared and stored for a long time, the most suitable pattern for this system is:\na. Repository pattern\nb. Layered architecture pattern\nc. Pipe and filter pattern\nd. Client-Server pattern",
        modelAnswer: "a. Repository pattern. Lecture 7 says that when large amounts of data are to be shared the repository model is most commonly used, because it is an efficient data sharing mechanism: all the data is managed in a central repository that every component reaches, and components do not interact directly. The lecture's example is an IDE whose tools all read and write one project repository.",
        keyPoints: [
          "Repository: large amounts of shared data, managed centrally.",
          "Components talk through the repository, not to each other.",
          "The example is an IDE with one project repository."
        ],
        difficulty: "Easy",
        topic: "Architectural patterns",
        source: "Lecture 7, Repository architecture",
        explanationAr:
          "المحاضرة 7 بتقول إنه لما تكون كمية البيانات الكبيرة محتاجة تتشارك، فالـ repository model هو الأكثر استخداماً لأنه efficient data sharing mechanism: كل البيانات بتتدار في central repository كل المكونات بتوصلها، والمكونات مش بتتكلم مع بعض مباشرة. والمثال في السلايدات IDE كل أدواته بتقرأ وتكتب في project repository واحد. فالإجابة repository."
      },
      {
        id: "ORAL-2025-M2-03",
        group: "Model 2",
        question: "When the attributes of higher-level classes are transferred to lower-level classes this is called:\na. Generalization\nb. Association\nc. Inheritance\nd. Aggregation",
        modelAnswer: "c. Inheritance. Moving the attributes defined at the higher level class down to the lower level one is inheritance, and it is the mechanism that makes generalization useful rather than just a drawing convention: the general class holds what is common, and the more specific classes inherit it. Note: the lectures on this site do not cover inheritance, generalization, association or aggregation, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "Inheritance carries attributes from the general class to the specific one.",
          "Generalization is the relationship drawn in the model; inheritance is the mechanism.",
          "Not covered by the lectures on this site."
        ],
        difficulty: "Easy",
        topic: "Object-oriented concepts",
        source: "Not in the lectures on this site",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتغطي الـ inheritance ولا الـ generalization ولا الـ association ولا الـ aggregation. الإجابة القياسية إن نقل الـ attributes من الـ class الأعلى للـ class الأدنى هو الـ inheritance، وهو الميكانيزم اللي بيخلي الـ generalization مفيدة مش مجرد رسمة: الـ class العام بيحمل المشترك، والـ classes الأخص بتورثه. راجعها على سلايدات الـ OO."
      },
      {
        id: "ORAL-2025-M2-04",
        group: "Model 2",
        question: "One of the following is a Real time, event driven system:\na. AN ATM banking system\nb. The insulin pump system\nc. An order processing system\nd. An invoice and billing system",
        modelAnswer: "b. The insulin pump system. An insulin pump is the classic real-time, event-driven example: it reads the sensor and responds to a changing blood sugar level as it happens. Note: the lectures on this site use the insulin pump only as the structured-specification example in Lecture 5, where a single dose requirement is written into a standard form; they do not classify it as real-time or event-driven, and real-time systems appear only in passing in Lecture 8's timing errors. So this answer is the standard classification for the course rather than a sentence from the material here. The other three options are transaction processing or batch data processing systems.",
        keyPoints: [
          "The pump reacts to sensor readings as they change.",
          "The lectures use the pump only as a specification example.",
          "ATM, order processing and billing are transaction or batch systems."
        ],
        difficulty: "Medium",
        topic: "Application architectures",
        source: "Not in the lectures on this site (the pump appears in Lecture 5 only as a specification example)",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع بتستخدم الـ insulin pump كمثال على الـ structured specification في المحاضرة 5 (متطلب جرعة واحدة مكتوب في standard form)، ومش بتصنّفه real-time ولا event-driven، والـ real-time systems بتظهر بس عابر في المحاضرة 8 عند الـ timing errors. الإجابة القياسية إن الـ insulin pump هو المثال الكلاسيكي للـ real-time event-driven لأنه بيقرأ الـ sensor ويرد على تغيّر السكر وقت ما يحصل. والاختيارات التانية transaction processing أو batch data processing."
      },
      {
        id: "ORAL-2025-M2-05",
        group: "Model 2",
        question: "Applications where system actions depend on interpreting events from the system's environment are considered Transaction processing applications. (T/F)",
        modelAnswer: "False. Lecture 7 defines a transaction processing system as one that processes user requests for information from a database, or requests to update the database, with a transaction manager handling asynchronous requests. Reacting to events from the environment is not that definition, and the lectures name only transaction processing and language processing as generic application architectures.",
        keyPoints: [
          "Transaction processing works on user requests against a database.",
          "Reacting to environment events is a different class.",
          "Repeated in Model 1."
        ],
        difficulty: "Medium",
        topic: "Application architectures",
        source: "Lecture 7, Transaction processing systems",
        explanationAr:
          "نفس سؤال Model 1: المحاضرة 7 بتعرّف الـ transaction processing systems إنها بتعالج طلبات المستخدم على database (قراءة أو تحديث) والـ transaction manager بيتعامل مع الطلبات الـ asynchronous. الرد على events من الـ environment مش ده، والمحاضرة بتسمّي نوعين بس من الـ generic architectures. فالجملة غلط."
      },
      {
        id: "ORAL-2025-M2-06",
        group: "Model 2",
        question: "When the attributes of higher level classes are transferred to lower level classes this is called Inheritance. (T/F)",
        modelAnswer: "True, in the standard object-oriented sense: the lower level class inherits what is defined at the higher level. Note: the lectures on this site do not cover inheritance, so this answer is the standard one for the course rather than one quoted from the material here.",
        keyPoints: [
          "Inheritance runs from the general class to the specific one.",
          "Repeated in Models 1 and 5.",
          "Not covered by the lectures on this site."
        ],
        difficulty: "Easy",
        topic: "Object-oriented concepts",
        source: "Not in the lectures on this site",
        explanationAr:
          "تحذير: المحاضرات اللي في الموقع مش بتغطي الـ inheritance. الإجابة القياسية إن الـ class الأدنى بيورث اللي متعرّف في الـ class الأعلى، فالجملة True. والسؤال ده متكرر في Model 1 و Model 5 بصياغات قريبة."
      },
      {
        id: "ORAL-2025-M2-07",
        group: "Model 2",
        question: "The activity in which you identify software components and their relationships, based on a customer's requirements is called:\na. Software design\nb. Software implementation\nc. Software deployment\nd. Requirement definition",
        modelAnswer: "a. Software design. Lecture 7 describes architectural design as the stage that identifies the main structural components in a system and the relationships between them, and calls it the critical link between design and requirements engineering, which is exactly the activity the question describes. Requirement definition is the input to it, not the activity itself.",
        keyPoints: [
          "Design identifies the components and their relationships.",
          "Architectural design is the critical link to requirements engineering.",
          "Requirement definition comes before, implementation after."
        ],
        difficulty: "Easy",
        topic: "Design process",
        source: "Lecture 7, What architectural design is",
        explanationAr:
          "المحاضرة 7 بتوصف الـ architectural design إنها المرحلة اللي بتحدد الـ main structural components في النظام والعلاقات بينها، وبتسميها critical link between design and requirements engineering. وده بالظبط النشاط اللي السؤال بيوصفه. الـ requirement definition هي المدخل مش النشاط نفسه. فالإجابة software design."
      },
      {
        id: "ORAL-2025-M2-08",
        group: "Model 2",
        question: "The process of realizing the design as a program is called:\na. Software deployment\nb. Requirement definition\nc. Software verification\nd. Software implementation",
        modelAnswer: "d. Software implementation. Turning the design into a working program is implementation; deployment is putting the finished system into use, requirement definition is deciding what it must do, and verification is checking that it does it. Note: Lecture 2 names design and implementation as one of the four activities of the software process and defines it as defining the organization of the system and implementing it; no lecture gives implementation a section of its own, so the rest of this answer is the standard one for the course.",
        keyPoints: [
          "Implementation: design turned into a program.",
          "Deployment puts it into use; verification checks it.",
          "Not defined in the lectures on this site."
        ],
        difficulty: "Easy",
        topic: "Software process activities",
        source: "Lecture 2, the software process activities",
        explanationAr:
          "المحاضرة 2 بتسمّي design and implementation واحد من أنشطة الـ software process الأربعة، وبتعرّفه بأنه تعريف تنظيم النظام وتنفيذه. يعني تحويل الـ design لبرنامج شغّال هو software implementation، أما deployment فهو تشغيل النظام بعد ما يخلص، و requirement definition تحديد المطلوب، و verification التأكد إنه بيعمل الصح. المحاضرات مش بتدي للـ implementation قسماً مستقلاً، فباقي التفصيل من المنهج."
      },
      {
        id: "ORAL-2025-M2-09",
        group: "Model 2",
        question: "A structural model that demonstrates the other systems in the environment of the system being developed.\na. A system context model\nb. An interaction model\nc. Repository model\nd. Client-Server model",
        modelAnswer: "a. A system context model. Lecture 6 describes context models as the ones that illustrate the operational context of a system, showing what lies outside the system boundaries, and draws the external perspective first because you cannot describe interactions until you know which other systems are on the other side of them. The ATM example puts six other systems outside the boundary.",
        keyPoints: [
          "Context model = what lies outside the system boundary.",
          "It is the external perspective, drawn before the interaction models.",
          "The ATM example has six external systems."
        ],
        difficulty: "Easy",
        topic: "Context models",
        source: "Lecture 6, Context models",
        explanationAr:
          "المحاضرة 6 بتوصف الـ context models إنها بتوضّح الـ operational context للنظام، يعني اللي بره حدوده، وبتترسم الأول لأنك مش هتقدر توصف التفاعلات قبل ما تعرف الأنظمة التانية اللي على الناحية التانية. ومثال الـ ATM بيحط ست أنظمة بره الحدود. فالإجابة system context model."
      },
      {
        id: "ORAL-2025-M2-10",
        group: "Model 2",
        question: "When you have a system in which large volumes of information are generated and must be shared and stored for a long time, the most suitable pattern for this system is:\na. Repository pattern\nb. Layered architecture pattern\nc. Pipe and filter pattern\nd. Client-Server pattern",
        modelAnswer: "a. Repository pattern. Lecture 7 says that when large amounts of data are to be shared the repository model is most commonly used, because it is an efficient data sharing mechanism: the data is held in a central repository that all components reach, and the components do not interact directly. The paper prints this same question twice in Model 2, as question 2 and question 10.",
        keyPoints: [
          "Repository: large amounts of shared data in one place.",
          "Components reach the repository, never each other.",
          "The paper prints this question twice in Model 2."
        ],
        difficulty: "Easy",
        topic: "Architectural patterns",
        source: "Lecture 7, Repository architecture",
        explanationAr:
          "نفس سؤال رقم 2 في Model 2: المحاضرة 7 بتقول إن الـ repository model هو الأكثر استخداماً لما كمية كبيرة من البيانات محتاجة تتشارك، لأنه efficient data sharing mechanism — البيانات في central repository وكل المكونات بتوصلها من غير ما تتكلم مع بعض. والورقة مطبوعة فيها السؤال ده مرتين في Model 2 (سؤال 2 وسؤال 10)."
      },
    ]
  };
})();
