/* ==========================================================================
   questions/software-engineering.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/software-engineering/<lecture-id>.md
   Rebuild with:    node tools/build-questions.mjs

   The questions for one subject, registered on window.QUESTION_BANK.
   Loaded by js/app.js when a questions page for this subject is opened,
   never with the rest of the site. Every string is JSON.
   ========================================================================== */

window.QUESTION_BANK = window.QUESTION_BANK || {};
(function (bank) {
  for (var slug in bank) {
    if (Object.prototype.hasOwnProperty.call(bank, slug)) window.QUESTION_BANK[slug] = bank[slug];
  }
})({
  "software-engineering": {
    "slug": "software-engineering",
    "code": "SE",
    "name": "Software Engineering",
    "demo": false,
    "lectures": {
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 0,
        "title": "Introduction to Software Engineering",
        "demo": false,
        "source": "questions/software-engineering/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "The lecture defines software engineering as being concerned with all aspects of software production. Besides the technical process of development, what does it say this includes?",
            "options": [
              {
                "label": "A",
                "text": "Project management and the development of tools, methods and so on to support software production"
              },
              {
                "label": "B",
                "text": "Only the maintenance of the system after it has gone into use"
              },
              {
                "label": "C",
                "text": "The marketing and sale of the finished software product"
              },
              {
                "label": "D",
                "text": "The design of the hardware that the software runs on"
              }
            ],
            "answer": "A",
            "explanation": "Slide 6 splits the definition in two parts. Engineering discipline means using appropriate theories and methods to solve problems while bearing in mind organizational and financial constraints. All aspects of software production means not just the technical process of development, but also project management and the development of tools, methods and so on to support software production.",
            "difficulty": "Easy",
            "topic": "What software engineering is",
            "source": "Slide 6"
          },
          {
            "id": "MCQ-002",
            "question": "For a customized (bespoke) software product, who owns the specification and makes the decisions on the software changes that are required?",
            "options": [
              {
                "label": "A",
                "text": "The software developer who wrote the code"
              },
              {
                "label": "B",
                "text": "The customer for the software"
              },
              {
                "label": "C",
                "text": "The development team's project manager"
              },
              {
                "label": "D",
                "text": "The end users of the system"
              }
            ],
            "answer": "B",
            "explanation": "The lecture contrasts the two product kinds. For generic products the specification is owned by the software developer, and decisions on software change are made by the developer. For customized products the specification is owned by the customer, and the customer makes the decisions on the changes that are required.",
            "difficulty": "Easy",
            "topic": "Who owns the product specification",
            "source": "The lecture's section on ownership of the product specification"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following is NOT one of the four essential attributes of good software named in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Maintainability"
              },
              {
                "label": "B",
                "text": "Portability"
              },
              {
                "label": "C",
                "text": "Dependability and security"
              },
              {
                "label": "D",
                "text": "Acceptability"
              }
            ],
            "answer": "B",
            "explanation": "The slides name four attributes: maintainability, dependability and security, efficiency, and acceptability. Portability is not among them.",
            "difficulty": "Easy",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "MCQ-004",
            "question": "Which essential attribute includes reliability, security and safety, and requires that malicious users should not be able to access or damage the system?",
            "options": [
              {
                "label": "A",
                "text": "Efficiency"
              },
              {
                "label": "B",
                "text": "Acceptability"
              },
              {
                "label": "C",
                "text": "Dependability and security"
              },
              {
                "label": "D",
                "text": "Maintainability"
              }
            ],
            "answer": "C",
            "explanation": "The slide says software dependability includes a range of characteristics including reliability, security and safety, and that malicious users should not be able to access or damage the system. Efficiency is about not wasting system resources, acceptability about being understandable, usable and compatible with other systems, and maintainability about being able to evolve.",
            "difficulty": "Easy",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "MCQ-005",
            "question": "Which type of application does the lecture say there are probably more of, numerically, than any other type of system?",
            "options": [
              {
                "label": "A",
                "text": "Interactive transaction-based applications"
              },
              {
                "label": "B",
                "text": "Entertainment systems"
              },
              {
                "label": "C",
                "text": "Embedded control systems"
              },
              {
                "label": "D",
                "text": "Data collection systems"
              }
            ],
            "answer": "C",
            "explanation": "In the list of six application types, the slide on embedded control systems says that numerically there are probably more embedded systems than any other type of system. Embedded control systems are software control systems that control and manage hardware devices.",
            "difficulty": "Medium",
            "topic": "Software engineering diversity and application types",
            "source": "Slides 13 and 14"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is NOT one of the software engineering fundamentals that apply to all types of system?",
            "options": [
              {
                "label": "A",
                "text": "Develop the system with a managed and understood development process"
              },
              {
                "label": "B",
                "text": "Use the same process for every type of software system"
              },
              {
                "label": "C",
                "text": "Understand and manage the software specification and requirements"
              },
              {
                "label": "D",
                "text": "Reuse software that has already been developed, where appropriate"
              }
            ],
            "answer": "B",
            "explanation": "The fundamentals say systems should be developed using a managed and understood development process, and that different processes are used for different types of software. One process for every type of system contradicts that sentence, so it is not one of the four fundamentals.",
            "difficulty": "Medium",
            "topic": "Software engineering fundamentals",
            "source": "Slide 15"
          },
          {
            "id": "MCQ-007",
            "question": "An engineer is offered work in an area they do not know and accepts it anyway. Which issue of professional responsibility does this break?",
            "options": [
              {
                "label": "A",
                "text": "Confidentiality"
              },
              {
                "label": "B",
                "text": "Intellectual property rights"
              },
              {
                "label": "C",
                "text": "Competence"
              },
              {
                "label": "D",
                "text": "Computer misuse"
              }
            ],
            "answer": "C",
            "explanation": "The competence rule says engineers should not misrepresent their level of competence and should not knowingly accept work which is outwith their competence. Confidentiality concerns employers' and clients' information, intellectual property rights concern patents and copyright, and computer misuse concerns using technical skills to misuse other people's computers.",
            "difficulty": "Easy",
            "topic": "Software engineering ethics and professional responsibility",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-008",
            "question": "Which list gives the four generic activities that are part of all software processes?",
            "options": [
              {
                "label": "A",
                "text": "Specification, development, validation, evolution"
              },
              {
                "label": "B",
                "text": "Elicitation, analysis, design, maintenance"
              },
              {
                "label": "C",
                "text": "Specification, prototyping, testing, deployment"
              },
              {
                "label": "D",
                "text": "Requirements, architecture, implementation, documentation"
              }
            ],
            "answer": "A",
            "explanation": "Slide 20 names the generic activities in all software processes as software specification, software development, software validation and software evolution. Elicitation and analysis, specification and validation are the three activities of the requirements engineering process, which is a part of specification only.",
            "difficulty": "Easy",
            "topic": "The four software process activities",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-009",
            "question": "Which of these is one of the four design activities listed under software design and implementation?",
            "options": [
              {
                "label": "A",
                "text": "Requirements validation"
              },
              {
                "label": "B",
                "text": "Database design"
              },
              {
                "label": "C",
                "text": "Component testing"
              },
              {
                "label": "D",
                "text": "Project planning"
              }
            ],
            "answer": "B",
            "explanation": "Slide 27 lists four design activities: architectural design, database design, interface design, and component selection and design. Database design designs the system data structures and how these are to be represented in a database.",
            "difficulty": "Medium",
            "topic": "Software design and implementation",
            "source": "Slide 27"
          },
          {
            "id": "MCQ-010",
            "question": "According to the lecture's frequently asked questions, roughly what share of software costs is testing?",
            "options": [
              {
                "label": "A",
                "text": "10%"
              },
              {
                "label": "B",
                "text": "40%"
              },
              {
                "label": "C",
                "text": "60%"
              },
              {
                "label": "D",
                "text": "80%"
              }
            ],
            "answer": "B",
            "explanation": "The answer on costs says that roughly 60% of software costs are development costs and 40% are testing costs, and that for custom software, evolution costs often exceed development costs.",
            "difficulty": "Medium",
            "topic": "Frequently asked questions about software engineering",
            "source": "Slides 34 and 35"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Computer science focuses on theory and fundamentals, while software engineering is concerned with the practicalities of developing and delivering useful software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's own answer to the question of how software engineering differs from computer science.",
            "difficulty": "Easy",
            "topic": "Software engineering and computer science",
            "source": "Slides 34 and 35"
          },
          {
            "id": "TF-002",
            "statement": "System engineering is a part of software engineering.",
            "answer": false,
            "correction": "Software engineering is part of system engineering: system engineering is concerned with all aspects of computer-based systems development including hardware, software and process engineering, and software engineering is part of this more general process.",
            "explanation": "The lecture puts the two the other way round. The wider discipline is system engineering, which covers hardware, software and process engineering.",
            "difficulty": "Medium",
            "topic": "Software engineering and system engineering",
            "source": "Slides 34 and 35"
          },
          {
            "id": "TF-003",
            "statement": "The insulin pump control system is a safety-critical system because low blood sugar can lead to brain malfunctioning, coma and death.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives exactly this reason for calling the pump safety-critical, and adds that high blood sugar levels have long-term consequences such as eye and kidney damage.",
            "difficulty": "Easy",
            "topic": "Case study: the insulin pump control system",
            "source": "Slide 38"
          },
          {
            "id": "TF-004",
            "statement": "Software design and implementation are separate activities that are never interleaved.",
            "answer": false,
            "correction": "The two activities are closely related and may be interleaved.",
            "explanation": "Slide 25 states that design and implementation are closely related and may be interleaved, so treating them as strictly separate and never interleaved is wrong.",
            "difficulty": "Medium",
            "topic": "Software design and implementation",
            "source": "Slide 25"
          },
          {
            "id": "TF-005",
            "statement": "The Mentcare clinics are held only in hospitals.",
            "answer": false,
            "correction": "To make it easier for patients to attend, the clinics are not just run in hospitals: they may also be held in local medical practices or community centres.",
            "explanation": "The slide makes the point the other way round. Most mental health patients do not require dedicated hospital treatment but need to attend specialist clinics regularly, and those clinics are not confined to hospitals.",
            "difficulty": "Easy",
            "topic": "Case study: Mentcare",
            "source": "Slide 40"
          },
          {
            "id": "TF-006",
            "statement": "The key challenges facing software engineering are coping with increasing diversity, demands for reduced delivery times, and developing trustworthy software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's answer to the question of the key challenges facing software engineering.",
            "difficulty": "Medium",
            "topic": "Frequently asked questions about software engineering",
            "source": "Slides 34 and 35"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is software engineering, and what does the phrase all aspects of software production cover?",
            "modelAnswer": "Software engineering is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use. Engineering discipline means using appropriate theories and methods to solve problems while bearing in mind organizational and financial constraints. All aspects of software production means that the work is not only the technical process of development: it also includes project management and the development of tools, methods and so on to support software production.",
            "keyPoints": [
              "An engineering discipline, not just programming.",
              "Covers the whole life of the system, from specification to maintenance after it is in use.",
              "Theories and methods are used within organizational and financial constraints.",
              "All aspects includes project management and the development of tools and methods."
            ],
            "difficulty": "Easy",
            "topic": "What software engineering is",
            "source": "Slide 6"
          },
          {
            "id": "ORAL-002",
            "question": "What are the four essential attributes of good software, and what does each mean?",
            "modelAnswer": "They are maintainability, dependability and security, efficiency, and acceptability. Maintainability means the software should be written so that it can evolve to meet the changing needs of customers, which is critical because software change is an inevitable requirement of a changing business environment. Dependability and security include reliability, security and safety, and malicious users should not be able to access or damage the system. Efficiency means the software should not make wasteful use of system resources such as memory and processor cycles, so it includes responsiveness, processing time and memory utilisation. Acceptability means the software must be acceptable to the type of users it is designed for, so it must be understandable, usable and compatible with the other systems they use.",
            "keyPoints": [
              "Maintainability: the software can evolve as customer needs change, and change is inevitable.",
              "Dependability and security: reliability, security and safety, against malicious users too.",
              "Efficiency: no wasteful use of memory and processor cycles.",
              "Acceptability: understandable, usable and compatible with the users' other systems."
            ],
            "difficulty": "Medium",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "ORAL-003",
            "question": "What are the six application types the lecture lists, and why does software engineering diversity matter?",
            "modelAnswer": "The six types are stand-alone applications, which run on a local computer and include all the functionality they need without a network; interactive transaction-based applications, which execute on a remote computer and are accessed from users' own PCs or terminals, such as e-commerce applications; embedded control systems, which control and manage hardware devices and are probably more numerous than any other type; entertainment systems, which are primarily for personal use and are intended to entertain the user; data collection systems, which collect data from their environment using sensors and send it to other systems for processing; and systems of systems, which are composed of a number of other software systems, some of them generic products such as an ERP system. Diversity matters because there is no universal set of software techniques that applies to all of them: the methods and tools used depend on the type of application, the requirements of the customer and the background of the development team. What does hold for every type is the four fundamentals: a managed and understood process, attention to dependability and performance, understanding and managing the specification and requirements, and reuse where appropriate.",
            "keyPoints": [
              "Six types: stand-alone, interactive transaction-based, embedded control, entertainment, data collection, systems of systems.",
              "Embedded control systems are probably the most numerous type.",
              "No universal set of techniques applies to all types.",
              "The methods and tools depend on the application type, the customer's requirements and the team's background.",
              "The four fundamentals apply to all types."
            ],
            "difficulty": "Medium",
            "topic": "Software engineering diversity and application types",
            "source": "Slides 13, 14 and 15"
          },
          {
            "id": "ORAL-004",
            "question": "What are the four generic activities that are part of every software process, and what does each one do?",
            "modelAnswer": "They are software specification, software development, software validation and software evolution. Software specification is where customers and engineers define the software that is to be produced and the constraints on its operation. Software development is where the software is designed and programmed. Software validation is where the software is checked to ensure that it is what the customer requires. Software evolution is where the software is modified to reflect changing customer and market requirements. They are called generic because they are the activities found in all software processes, even though the process models differ in how they arrange them.",
            "keyPoints": [
              "Specification: define the software and the constraints on its operation.",
              "Development: design and program it.",
              "Validation: check that it is what the customer requires.",
              "Evolution: modify it for changing customer and market requirements.",
              "They are generic because they appear in all software processes."
            ],
            "difficulty": "Easy",
            "topic": "The four software process activities",
            "source": "Slide 20"
          },
          {
            "id": "ORAL-005",
            "question": "What are the issues of professional responsibility in software engineering ethics, and why is ethical behaviour more than obeying the law?",
            "modelAnswer": "The lecture gives four issues. Confidentiality: engineers should normally respect the confidentiality of their employers or clients, irrespective of whether or not a formal confidentiality agreement has been signed. Competence: they should not misrepresent their level of competence and should not knowingly accept work which is outwith their competence. Intellectual property rights: they should be aware of the local laws governing the use of intellectual property such as patents and copyright, and should ensure that the intellectual property of employers and clients is protected. Computer misuse: they should not use their technical skills to misuse other people's computers, which ranges from something trivial such as playing games on an employer's machine to something extremely serious such as the dissemination of viruses. Ethical behaviour is more than obeying the law because software engineers must behave in an honest and ethically responsible way if they are to be respected as professionals, and that means following a set of principles that are morally correct, not only staying inside the law.",
            "keyPoints": [
              "Four issues: confidentiality, competence, intellectual property rights, computer misuse.",
              "Confidentiality holds even without a signed agreement.",
              "Competence: no misrepresentation, no work outside it.",
              "Intellectual property: know the laws and protect the employer's and client's property.",
              "Computer misuse ranges from trivial game playing to spreading viruses.",
              "Ethics is more than the law: it is a set of morally correct principles that earns professional respect."
            ],
            "difficulty": "Medium",
            "topic": "Software engineering ethics and professional responsibility",
            "source": "Slides 17, 18 and 19"
          },
          {
            "id": "ORAL-006",
            "question": "Name the three case studies of the lecture, say what kind of system each one is, and why the course uses them.",
            "modelAnswer": "The three are a personal insulin pump, a mental health care patient management system called Mentcare, and a wilderness weather station. The insulin pump is an embedded system used by diabetics to maintain blood glucose control: it collects data from a blood sugar sensor, calculates the insulin required from the rate of change of the blood sugar level, and signals a micro-pump to deliver the dose, which makes it a safety-critical system because low blood sugar can lead to brain malfunctioning, coma and death. Mentcare is a medical information system that maintains information about patients suffering from mental health problems and the treatments they have received, with clinics held in local practices and community centres as well as hospitals. The wilderness weather station is a data collection system: stations in remote areas take readings of wind speed and direction, ground and air temperature, barometric pressure and rainfall over a 24-hour period. They are used because they are three different application types from the lecture's list, so later chapters can return to them for processes, requirements, modelling and architecture.",
            "keyPoints": [
              "Insulin pump: embedded control system, safety-critical, dose computed from the rate of change of blood sugar.",
              "Mentcare: medical information system for mental health records.",
              "Wilderness weather station: data collection system in remote areas.",
              "Each is a different application type, which is why they carry the diversity point into later chapters."
            ],
            "difficulty": "Medium",
            "topic": "The three case studies",
            "source": "Slides 37 to 41"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 1,
        "title": "Software Processes",
        "demo": false,
        "source": "questions/software-engineering/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is a software process model, sometimes called a Software Development Life Cycle or SDLC model?",
            "options": [
              {
                "label": "A",
                "text": "An abstract representation of a process, presenting a description of it from some particular perspective"
              },
              {
                "label": "B",
                "text": "A complete list of the code files that make up a software system"
              },
              {
                "label": "C",
                "text": "The final schedule agreed with the customer before development starts"
              },
              {
                "label": "D",
                "text": "A set of test cases derived from the system specification"
              }
            ],
            "answer": "A",
            "explanation": "Slide 6 defines a process model as an abstract representation of a process, and says a model presents a description of a process from some particular perspective. The slide then draws the models the lecture covers: the classical phase model, the iterative phase model, the V model, the incremental model, prototyping and the spiral model.",
            "difficulty": "Easy",
            "topic": "Software process models",
            "source": "Slides 6 and 7"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT one of the five phases the lecture lists for the waterfall model?",
            "options": [
              {
                "label": "A",
                "text": "Requirements analysis and definition"
              },
              {
                "label": "B",
                "text": "Implementation and unit testing"
              },
              {
                "label": "C",
                "text": "Risk analysis and risk resolution"
              },
              {
                "label": "D",
                "text": "Operation and maintenance"
              }
            ],
            "answer": "C",
            "explanation": "The five phases on the slide are requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. Risk analysis belongs to the spiral model, not to the waterfall model as this lecture lists it.",
            "difficulty": "Easy",
            "topic": "The waterfall model",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-003",
            "question": "What does the lecture give as the main problem of the waterfall model?",
            "options": [
              {
                "label": "A",
                "text": "It produces no documentation for the customer"
              },
              {
                "label": "B",
                "text": "It is difficult to accommodate change after the process is underway"
              },
              {
                "label": "C",
                "text": "It cannot be used for critical systems"
              },
              {
                "label": "D",
                "text": "It delivers the system in increments that are hard to integrate"
              }
            ],
            "answer": "B",
            "explanation": "Slide 11 says the difficulty of accommodating change after the process is underway is the main problem, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. For that reason the model is only appropriate when the requirements are well understood and changes will be fairly limited during the design process.",
            "difficulty": "Easy",
            "topic": "Waterfall model problems and applicability",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-004",
            "question": "What does the V-model show?",
            "options": [
              {
                "label": "A",
                "text": "The cost of each phase of the waterfall model"
              },
              {
                "label": "B",
                "text": "The software validation activities that correspond to each stage of the waterfall process model"
              },
              {
                "label": "C",
                "text": "The order in which increments are delivered to the customer"
              },
              {
                "label": "D",
                "text": "The four phases of the Rational Unified Process"
              }
            ],
            "answer": "B",
            "explanation": "Slide 14 says the V-model shows the software validation activities that correspond to each stage of the waterfall process. When a waterfall process is used, for example for critical systems development, testing is driven by a set of test plans, and an independent team of testers works from those plans, which have been developed from the system specification and design.",
            "difficulty": "Medium",
            "topic": "The V-model",
            "source": "Slide 14"
          },
          {
            "id": "MCQ-005",
            "question": "In incremental development, which activities are interleaved as the system is built in a series of versions?",
            "options": [
              {
                "label": "A",
                "text": "Specification, development and validation"
              },
              {
                "label": "B",
                "text": "Specification, testing and maintenance"
              },
              {
                "label": "C",
                "text": "Design, deployment and retirement"
              },
              {
                "label": "D",
                "text": "Requirements, architecture and documentation"
              }
            ],
            "answer": "A",
            "explanation": "Slides 16 and 17 state that incremental development interleaves specification, development and validation, and that the system is developed as a series of versions (increments), with each version adding functionality to the previous version.",
            "difficulty": "Easy",
            "topic": "Incremental development",
            "source": "Slides 16 and 17"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is listed as a problem of incremental development?",
            "options": [
              {
                "label": "A",
                "text": "The cost of accommodating changing customer requirements is higher than with the waterfall model"
              },
              {
                "label": "B",
                "text": "The process is not visible, so managers need regular deliverables to measure progress"
              },
              {
                "label": "C",
                "text": "Customers cannot give feedback until the final version is delivered"
              },
              {
                "label": "D",
                "text": "Useful software reaches the customer later than with a waterfall process"
              }
            ],
            "answer": "B",
            "explanation": "The slides give two problems: the process is not visible, because managers need regular deliverables to measure progress, and the system structure tends to degrade as new increments are added unless time and money is spent on refactoring. The other three options contradict the benefits the slides list: reduced cost of change, easier customer feedback, and more rapid delivery of useful software.",
            "difficulty": "Medium",
            "topic": "Incremental development",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-007",
            "question": "In incremental delivery, which requirements are included in the early increments?",
            "options": [
              {
                "label": "A",
                "text": "The requirements that are easiest to implement"
              },
              {
                "label": "B",
                "text": "The requirements that carry the highest priority"
              },
              {
                "label": "C",
                "text": "The requirements that were written first in the document"
              },
              {
                "label": "D",
                "text": "The requirements the developers are most confident about"
              }
            ],
            "answer": "B",
            "explanation": "Slide 20 says user requirements are prioritised and the highest priority requirements are included in early increments. One of the stated advantages of incremental delivery follows from this: the highest priority system services tend to receive the most testing.",
            "difficulty": "Easy",
            "topic": "Incremental delivery",
            "source": "Slides 20 and 23"
          },
          {
            "id": "MCQ-008",
            "question": "What is the objective of throw-away prototyping, and which requirements does it start with?",
            "options": [
              {
                "label": "A",
                "text": "To deliver a working system to end-users, starting with the requirements which are best understood"
              },
              {
                "label": "B",
                "text": "To validate or derive the system requirements, starting with the requirements which are poorly understood"
              },
              {
                "label": "C",
                "text": "To replace the waterfall model on critical systems, starting with the safety requirements"
              },
              {
                "label": "D",
                "text": "To document the architecture, starting with the non-functional requirements"
              }
            ],
            "answer": "B",
            "explanation": "Slide 26 separates the two kinds of prototype by objective. The objective of throw-away prototyping is to validate or derive the system requirements, starting with the requirements which are poorly understood. Delivering a working system to end-users, starting with the best understood requirements, is the objective of evolutionary prototyping.",
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 26 and 27"
          },
          {
            "id": "MCQ-009",
            "question": "Which of the following is a disadvantage the lecture gives for the reuse-oriented model?",
            "options": [
              {
                "label": "A",
                "text": "The amount of software to be developed increases"
              },
              {
                "label": "B",
                "text": "Requirements compromises are inevitable, so the system may not meet the real needs of users"
              },
              {
                "label": "C",
                "text": "Delivery and deployment of the system are slower"
              },
              {
                "label": "D",
                "text": "The cost and risks of the project are higher"
              }
            ],
            "answer": "B",
            "explanation": "Slide 34 lists two disadvantages: requirements compromises are inevitable, so the system may not meet the real needs of users, and there is a loss of control over the evolution of reused system elements. Reduced software to develop, reduced cost and risk, and faster delivery are the advantages of the model, so the other three options state the opposite.",
            "difficulty": "Medium",
            "topic": "The reuse-oriented model",
            "source": "Slide 34"
          },
          {
            "id": "MCQ-010",
            "question": "Which RUP phase establishes the business case for the system, and may end with the project being cancelled if the system's contribution to the business is minor?",
            "options": [
              {
                "label": "A",
                "text": "Inception"
              },
              {
                "label": "B",
                "text": "Elaboration"
              },
              {
                "label": "C",
                "text": "Construction"
              },
              {
                "label": "D",
                "text": "Transition"
              }
            ],
            "answer": "A",
            "explanation": "Slide 40 gives Inception the goal of establishing the business case for the system. It identifies all external entities that will interact with the system and assesses the contribution the system makes to the business, and if that contribution is minor the project may be cancelled after this phase.",
            "difficulty": "Easy",
            "topic": "RUP phases in detail",
            "source": "Slide 40"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The waterfall model is only appropriate when the requirements are well-understood and changes will be fairly limited during the design process.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 11 reaches exactly this conclusion from the model's main problem: the inflexible partitioning into distinct stages makes it difficult to respond to changing customer requirements.",
            "difficulty": "Easy",
            "topic": "Waterfall model problems and applicability",
            "source": "Slide 11"
          },
          {
            "id": "TF-002",
            "statement": "In the waterfall model, the phases may overlap freely, because a phase does not have to be complete before the next one starts.",
            "answer": false,
            "correction": "In principle, a phase has to be complete before moving onto the next phase.",
            "explanation": "The waterfall model has separate and distinct phases of specification and development, and the slide says that in principle a phase has to be complete before moving onto the next phase.",
            "difficulty": "Easy",
            "topic": "The waterfall model",
            "source": "Slides 9 and 10"
          },
          {
            "id": "TF-003",
            "statement": "Evolutionary prototyping starts with the requirements which are best understood.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The objective of evolutionary prototyping is to deliver a working system to end-users, starting with the requirements which are best understood. Throw-away prototyping is the one that starts with the poorly understood requirements.",
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slide 27"
          },
          {
            "id": "TF-004",
            "statement": "A throw-away prototype is normally kept and used as the basis of the production system.",
            "answer": false,
            "correction": "A throw-away prototype is discarded, and the system is then developed using some other development process, because the prototype is not a good basis for a production system.",
            "explanation": "Slide 29 gives four reasons why a throw-away prototype is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.",
            "difficulty": "Easy",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 26 and 29"
          },
          {
            "id": "TF-005",
            "statement": "One of the advantages of incremental delivery is a lower risk of overall project failure.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 23 lists three advantages of incremental delivery: early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.",
            "difficulty": "Medium",
            "topic": "Incremental delivery",
            "source": "Slide 23"
          },
          {
            "id": "TF-006",
            "statement": "The Rational Unified Process is normally described from three perspectives: a dynamic perspective, a static perspective and a practice perspective.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 36 gives the three perspectives: the dynamic perspective shows phases over time, the static perspective shows process activities, and the practice perspective suggests good practice.",
            "difficulty": "Easy",
            "topic": "The Rational Unified Process: overview and perspectives",
            "source": "Slide 36"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a software process, what activities does it contain, and what is a software process model?",
            "modelAnswer": "A software process is a structured set of activities required to develop a software system, and the generic activities in it are specification, design and implementation, validation and evolution. Specification defines what the system should do, design and implementation define the organization of the system and implement it, validation checks that it does what the customer wants, and evolution changes the system in response to changing customer needs. A software process model, sometimes called a Software Development Life Cycle or SDLC model, is an abstract representation of a process: it presents a description of a process from some particular perspective, which is why the same activities can be drawn as a waterfall, as a V, as increments or as a spiral.",
            "keyPoints": [
              "A process is a structured set of activities required to develop a software system.",
              "Four activities: specification, design and implementation, validation, evolution.",
              "A process model is an abstract representation of a process from a particular perspective.",
              "Models differ in perspective, not in which activities exist."
            ],
            "difficulty": "Easy",
            "topic": "Topics covered and the software process",
            "source": "Slides 3 to 7"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the waterfall model: its phases, its main problem, and the systems it is used for.",
            "modelAnswer": "The waterfall model has separate and distinct phases of specification and development: requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. In principle a phase has to be complete before moving onto the next phase. The main problem is the difficulty of accommodating change after the process is underway, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. It is therefore only appropriate when the requirements are well-understood and changes will be fairly limited during the design process. In practice it is mostly used for embedded systems where the software has to interface with hardware systems, for critical systems where there is a need for extensive safety and security analysis of the software specification and design, and for large systems engineering projects where a system is developed at several sites.",
            "keyPoints": [
              "Five phases, from requirements analysis and definition to operation and maintenance.",
              "A phase is complete before the next begins.",
              "Main problem: change is hard once the process is underway.",
              "Appropriate when requirements are well-understood and change is limited.",
              "Used for embedded systems, critical systems and large systems engineering projects."
            ],
            "difficulty": "Medium",
            "topic": "The waterfall model",
            "source": "Slides 9 to 12"
          },
          {
            "id": "ORAL-003",
            "question": "What is incremental development, and what are its benefits and its problems?",
            "modelAnswer": "Incremental development interleaves specification, development and validation, and the system is developed as a series of versions, called increments, with each version adding functionality to the previous one. The benefits are three: the cost of accommodating changing customer requirements is reduced, because much less analysis and documentation has to be redone than with the waterfall model; it is easier to get customer feedback on the work that has been done, since customers can comment on demonstrations of the software; and more rapid delivery and deployment of useful software to the customer is possible, so customers gain value earlier. The problems are two: the process is not visible, because managers need regular deliverables to measure progress, and if systems are developed quickly it is not cost-effective to produce documents that reflect every version; and the system structure tends to degrade as new increments are added, so unless time and money is spent on refactoring, regular change corrupts the structure and further changes become increasingly difficult and costly.",
            "keyPoints": [
              "Specification, development and validation are interleaved.",
              "The system grows as a series of versions, each adding functionality.",
              "Benefits: cheaper change, easier customer feedback, faster delivery of useful software.",
              "Problems: the process is not visible, and the structure degrades without refactoring."
            ],
            "difficulty": "Medium",
            "topic": "Incremental development",
            "source": "Slides 16 to 19"
          },
          {
            "id": "ORAL-004",
            "question": "Distinguish incremental development from incremental delivery, and give the advantages of incremental delivery.",
            "modelAnswer": "Incremental development develops the system in increments and evaluates each increment before proceeding to the next; it is the normal approach used in agile methods, and the evaluation is done by a user or a customer proxy. Incremental delivery goes further and deploys an increment for use by end-users, which gives a more realistic evaluation about the practical use of the software. In incremental delivery, user requirements are prioritised and the highest priority requirements are included in early increments. Its advantages are that early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.",
            "keyPoints": [
              "Incremental development evaluates each increment before the next, as agile methods do.",
              "Incremental delivery deploys each increment for real end-users, so the evaluation is more realistic.",
              "Requirements are prioritised, with the highest priority in early increments.",
              "Advantages: early increments elicit later requirements, lower risk of overall project failure, the highest priority services get the most testing."
            ],
            "difficulty": "Medium",
            "topic": "Incremental delivery",
            "source": "Slides 20 to 23"
          },
          {
            "id": "ORAL-005",
            "question": "Compare evolutionary and throw-away prototyping: what each is for, which requirements each starts with, and why a throw-away prototype is discarded.",
            "modelAnswer": "A prototype is an initial version of a system used to demonstrate concepts and try out design options. Evolutionary prototyping produces an initial prototype and refines it through a number of stages to the final system; its objective is to deliver a working system to end-users, so it starts with the requirements which are best understood. Throw-away prototyping produces a prototype that is usually a practical implementation of the system, used to help discover requirements problems and then discarded, after which the system is developed using some other development process; its objective is to validate or derive the system requirements, so it starts with the requirements which are poorly understood. A throw-away prototype is discarded because it is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.",
            "keyPoints": [
              "A prototype is an initial version used to demonstrate concepts and try out design options.",
              "Evolutionary: refined into the final system, starts with the best understood requirements, aims to deliver a working system.",
              "Throw-away: built to discover requirements problems, starts with the poorly understood requirements, then discarded.",
              "Discarded because it cannot be tuned for non-functional requirements, is undocumented, has a degraded structure and misses quality standards."
            ],
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 25 to 29"
          },
          {
            "id": "ORAL-006",
            "question": "Describe the Rational Unified Process: its three perspectives, its four phases with the goal of each, and its good practices.",
            "modelAnswer": "The Rational Unified Process is a modern generic process that brings together aspects of the three generic process models discussed in the lecture. It is normally described from three perspectives: a dynamic perspective that shows phases over time, a static perspective that shows process activities, and a practice perspective that suggests good practice. It has four phases. Inception establishes the business case for the system, identifying all the external entities that will interact with it and assessing its contribution to the business, and if that contribution is minor the project may be cancelled after this phase. Elaboration develops an understanding of the problem domain and the system architecture, and on completion it should have a requirements model, an architectural description and a development plan. Construction is system design, programming and testing, and on completion it should have a working software system and documentation ready for delivery. Transition moves the system from the development community to the user community and makes it work in a real environment. Each phase may be enacted iteratively, which is in-phase iteration, and the whole set of phases may be enacted incrementally, which is cross-phase iteration. The practice perspective lists six good practices: develop software iteratively, manage requirements, use component-based architectures, visually model software, verify software quality, and control changes to software.",
            "keyPoints": [
              "RUP brings together aspects of the three generic process models.",
              "Three perspectives: dynamic (phases over time), static (process activities), practice (good practice).",
              "Four phases: Inception (business case), Elaboration (problem domain and architecture), Construction (design, programming, testing), Transition (move to the user community).",
              "In-phase iteration inside a phase and cross-phase iteration over the whole set.",
              "Six good practices, from developing iteratively to controlling changes to software."
            ],
            "difficulty": "Hard",
            "topic": "The Rational Unified Process",
            "source": "Slides 36 to 47"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 2,
        "title": "Agile Software Development",
        "demo": false,
        "source": "questions/software-engineering/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which statement describes where iteration happens in agile development, as the lecture contrasts it with plan-driven development?",
            "options": [
              {
                "label": "A",
                "text": "Iteration occurs within activities, because each stage is completed before the next"
              },
              {
                "label": "B",
                "text": "Iteration occurs across activities, because specification, design, implementation and testing are interleaved"
              },
              {
                "label": "C",
                "text": "There is no iteration at all until the final delivery"
              },
              {
                "label": "D",
                "text": "Iteration happens only in the testing activity"
              }
            ],
            "answer": "B",
            "explanation": "The lecture's comparison table gives the contrast in two lines: plan-driven development is based around separate development stages with the outputs of each stage planned in advance, and iteration occurs within activities; in agile development specification, design, implementation and testing are interleaved, and iteration occurs across activities.",
            "difficulty": "Easy",
            "topic": "Plan-driven and agile development",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "Which of these is one of the four statements of the agile manifesto?",
            "options": [
              {
                "label": "A",
                "text": "Processes and tools over individuals and interactions"
              },
              {
                "label": "B",
                "text": "Comprehensive documentation over working software"
              },
              {
                "label": "C",
                "text": "Customer collaboration over contract negotiation"
              },
              {
                "label": "D",
                "text": "Following a plan over responding to change"
              }
            ],
            "answer": "C",
            "explanation": "The manifesto puts four values in the form X over Y: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The other three options reverse the manifesto's own wording.",
            "difficulty": "Easy",
            "topic": "Agile methods and the agile manifesto",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following is NOT one of the five principles of agile methods given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Customer involvement"
              },
              {
                "label": "B",
                "text": "Incremental delivery"
              },
              {
                "label": "C",
                "text": "Comprehensive documentation"
              },
              {
                "label": "D",
                "text": "Maintain simplicity"
              }
            ],
            "answer": "C",
            "explanation": "The five principles are customer involvement, incremental delivery, people not process, embrace change and maintain simplicity. Comprehensive documentation is the opposite of the manifesto's preference for working software over comprehensive documentation.",
            "difficulty": "Easy",
            "topic": "The principles of agile methods",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-004",
            "question": "According to the lecture, agile methods are applicable to which kind of work?",
            "options": [
              {
                "label": "A",
                "text": "Any system, whatever its size and however it is procured"
              },
              {
                "label": "B",
                "text": "A small or medium-sized product for sale, or custom system development within an organization with a clear commitment from the customer to be involved"
              },
              {
                "label": "C",
                "text": "Only safety-critical systems where a complete specification is required"
              },
              {
                "label": "D",
                "text": "Only large systems engineering projects developed at several sites"
              }
            ],
            "answer": "B",
            "explanation": "The applicability slide gives two cases: a small or medium-sized product for sale, and custom system development within an organization where there is a clear commitment from the customer to become involved in the development process.",
            "difficulty": "Medium",
            "topic": "Where agile methods apply",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-005",
            "question": "How often does Extreme Programming deliver increments to customers, according to the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Every day"
              },
              {
                "label": "B",
                "text": "Every 2 weeks"
              },
              {
                "label": "C",
                "text": "Every 3 months"
              },
              {
                "label": "D",
                "text": "Once, at the end of the project"
              }
            ],
            "answer": "B",
            "explanation": "Slide 15 says increments are delivered to customers every 2 weeks, and that all tests must be run for every build and the build is only accepted if tests run successfully.",
            "difficulty": "Easy",
            "topic": "Extreme Programming (XP)",
            "source": "Slide 15"
          },
          {
            "id": "MCQ-006",
            "question": "Which template does the lecture give for writing a user story?",
            "options": [
              {
                "label": "A",
                "text": "As a user role, I want a goal, so that a desired benefit"
              },
              {
                "label": "B",
                "text": "The system shall do something, when something happens, within some time"
              },
              {
                "label": "C",
                "text": "Given a state, when an event, then an outcome"
              },
              {
                "label": "D",
                "text": "If a condition, then a requirement, otherwise a constraint"
              }
            ],
            "answer": "A",
            "explanation": "The story card on the slide carries the template: as a user role, I want a goal, so that a desired benefit. A user story is a brief, simple requirement statement from a user's perspective.",
            "difficulty": "Easy",
            "topic": "What a user story is",
            "source": "Slides 18 and 20"
          },
          {
            "id": "MCQ-007",
            "question": "What are acceptance criteria, as the lecture defines them?",
            "options": [
              {
                "label": "A",
                "text": "The list of tasks the development team breaks a story into"
              },
              {
                "label": "B",
                "text": "Conditions a software product must satisfy to be accepted by a user, customer or other stakeholder, each with a clear pass or fail result"
              },
              {
                "label": "C",
                "text": "The estimates the team gives each story during release planning"
              },
              {
                "label": "D",
                "text": "The non-functional requirements only, kept apart from the functional ones"
              }
            ],
            "answer": "B",
            "explanation": "The slide defines acceptance criteria as conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder. They are a set of statements, each with a clear pass or fail result, that specify both functional requirements, such as minimal marketable functionality, and non-functional requirements, such as minimal quality.",
            "difficulty": "Medium",
            "topic": "Acceptance criteria",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-008",
            "question": "In INVEST, which quality says that a story is not a contract and not a detailed specification, but a reminder of features for the team to discuss and clarify near the time of development?",
            "options": [
              {
                "label": "A",
                "text": "Independent"
              },
              {
                "label": "B",
                "text": "Negotiable"
              },
              {
                "label": "C",
                "text": "Estimable"
              },
              {
                "label": "D",
                "text": "Testable"
              }
            ],
            "answer": "B",
            "explanation": "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small and Testable. Negotiable is the quality that says a story is not a contract and not a detailed specification but a reminder of features for the team to discuss and clarify near the time of development.",
            "difficulty": "Medium",
            "topic": "INVEST in good user stories",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-009",
            "question": "What does the lecture give as the purpose of refactoring?",
            "options": [
              {
                "label": "A",
                "text": "To add new functionality to the system in each increment"
              },
              {
                "label": "B",
                "text": "To improve the code so that changes are easier to make when they have to be implemented"
              },
              {
                "label": "C",
                "text": "To replace manual testing with automated test scripts"
              },
              {
                "label": "D",
                "text": "To document the design before implementation starts"
              }
            ],
            "answer": "B",
            "explanation": "Refactoring is defined as code improvement to make changes easier when they have to be implemented. It improves the understandability of the software and so reduces the need for documentation, and changes are easier to make because the code is well-structured and clear. The examples are reorganizing a class hierarchy to remove duplicate code and tidying up and renaming attributes and methods.",
            "difficulty": "Easy",
            "topic": "Refactoring",
            "source": "Slides 26 and 27"
          },
          {
            "id": "MCQ-010",
            "question": "Which Scrum role identifies product requirements, prioritizes them for development and continuously reviews the product backlog?",
            "options": [
              {
                "label": "A",
                "text": "The Scrum master"
              },
              {
                "label": "B",
                "text": "The product owner"
              },
              {
                "label": "C",
                "text": "The development team"
              },
              {
                "label": "D",
                "text": "The sprint retrospective"
              }
            ],
            "answer": "B",
            "explanation": "The product owner is an individual, or possibly a small group, whose job is to identify product requirements, prioritize these for development, and continuously review the product backlog to ensure the project continues to meet critical business needs. The Scrum master arranges daily meetings, tracks the backlog, records decisions, measures progress against the backlog and communicates outside the team.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 40"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In Extreme Programming, a build is only accepted if all tests run successfully.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 15 states that all tests must be run for every build and that the build is only accepted if tests run successfully.",
            "difficulty": "Easy",
            "topic": "Extreme Programming (XP)",
            "source": "Slide 15"
          },
          {
            "id": "TF-002",
            "statement": "In agile development, iteration occurs within activities rather than across them.",
            "answer": false,
            "correction": "In agile development iteration occurs across activities, because specification, design, implementation and testing are interleaved. Iteration within activities is the plan-driven pattern.",
            "explanation": "The comparison table on the slide sets the two approaches against each other on exactly this point.",
            "difficulty": "Easy",
            "topic": "Plan-driven and agile development",
            "source": "Slide 7"
          },
          {
            "id": "TF-003",
            "statement": "The Scrum team is a self-organizing group of software developers, no more than 7 people, responsible for developing the software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition of the team in Scrum.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 39"
          },
          {
            "id": "TF-004",
            "statement": "In pair programming, the pairs are fixed for the whole project so that each pair becomes expert in one part of the code.",
            "answer": false,
            "correction": "Pairs are created dynamically so that all team members work with each other during the development process.",
            "explanation": "The slide says pairs are created dynamically so that all team members work with each other. The sharing of knowledge that happens in pair programming reduces the overall risks to a project when team members leave.",
            "difficulty": "Medium",
            "topic": "Pair programming",
            "source": "Slide 32"
          },
          {
            "id": "TF-005",
            "statement": "Refactoring improves the understandability of the software and so reduces the need for documentation.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says refactoring improves the understandability of the software and so reduces the need for documentation, and that changes are easier to make because the code is well-structured and clear.",
            "difficulty": "Easy",
            "topic": "Refactoring",
            "source": "Slide 26"
          },
          {
            "id": "TF-006",
            "statement": "The product backlog is a list of to do items which the Scrum team must develop, holding definitions for the software requirements.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition of the product backlog. The product owner prioritizes it and reviews it continuously.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 39"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the difference between plan-driven and agile development, and say what agile methods aim to do.",
            "modelAnswer": "Plan-driven development is an approach based around separate development stages, with the outputs to be produced at each stage planned in advance, and in it iteration occurs within activities. In agile development specification, design, implementation and testing are interleaved, and iteration occurs across activities. Agile methods focus on the code rather than the design, are based on an iterative approach, and are intended to deliver working software quickly. Their aim is to reduce overheads in the software process, for example by limiting documentation. Agile development also keeps stakeholders involved in version specification and evaluation, which is how the working software that comes out of each increment gets judged.",
            "keyPoints": [
              "Plan-driven: separate stages with outputs planned in advance, iteration within activities.",
              "Agile: specification, design, implementation and testing interleaved, iteration across activities.",
              "Agile methods focus on the code, deliver working software quickly and limit documentation.",
              "Stakeholders take part in specifying and evaluating each version."
            ],
            "difficulty": "Medium",
            "topic": "Plan-driven and agile development",
            "source": "Slides 5 to 8"
          },
          {
            "id": "ORAL-002",
            "question": "State the agile manifesto's four values and the five principles of agile methods, and say where agile methods are applicable.",
            "modelAnswer": "The manifesto states four values in the form X over Y: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The five principles of agile methods are customer involvement, incremental delivery, people not process, embrace change and maintain simplicity. Agile methods are applicable to a small or medium-sized product for sale, and to custom system development within an organization where there is a clear commitment from the customer to become involved in the development process.",
            "keyPoints": [
              "Four manifesto values: individuals and interactions, working software, customer collaboration, responding to change.",
              "Five principles: customer involvement, incremental delivery, people not process, embrace change, maintain simplicity.",
              "Applicable to a small or medium-sized product for sale.",
              "Applicable to custom system development where the customer commits to being involved."
            ],
            "difficulty": "Medium",
            "topic": "Agile methods, manifesto and principles",
            "source": "Slides 10 to 12"
          },
          {
            "id": "ORAL-003",
            "question": "What is a user story, how is it written in Extreme Programming, and what are acceptance criteria?",
            "modelAnswer": "A user story is a brief, simple requirement statement from a user's perspective. In Extreme Programming user requirements are expressed as user stories or scenarios, written on cards, and the development team break them down into implementation tasks. The customer or user is part of the XP team and brings the requirements to the team, and the customer chooses the stories for inclusion in the next release based on their priorities. The template is: as a user role, I want a goal, so that a desired benefit. Acceptance criteria are conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder: a set of statements, each with a clear pass or fail result, specifying both functional requirements such as minimal marketable functionality and non-functional requirements such as minimal quality.",
            "keyPoints": [
              "A brief, simple requirement statement from the user's perspective.",
              "Written on cards in XP, broken into tasks by the team, selected by the customer for the next release.",
              "Template: as a user role, I want a goal, so that a desired benefit.",
              "Acceptance criteria: conditions for acceptance, each with a clear pass or fail result, covering functional and non-functional requirements."
            ],
            "difficulty": "Medium",
            "topic": "User stories and acceptance criteria",
            "source": "Slides 16 to 20"
          },
          {
            "id": "ORAL-004",
            "question": "What does INVEST stand for, and what does each quality require of a user story?",
            "modelAnswer": "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small and Testable. Independent means stories should be as independent as possible. Negotiable means a story is not a contract and not a detailed specification, but a reminder of features for the team to discuss and clarify near the time of development. Valuable means it is valuable to the user or owner, written in user language, and describes features and not tasks. Estimable means it has enough detail for the development team to understand and estimate it. Small means not too small and not too big. Testable means it is worded in a way that can be tested, which the Confirmation on the back of the card supports.",
            "keyPoints": [
              "Independent, Negotiable, Valuable, Estimable, Small, Testable.",
              "Negotiable: a reminder to discuss, not a contract or a detailed specification.",
              "Valuable: user language, features not tasks.",
              "Estimable: enough detail to estimate.",
              "Testable: supported by the Confirmation."
            ],
            "difficulty": "Medium",
            "topic": "INVEST in good user stories",
            "source": "Slide 23"
          },
          {
            "id": "ORAL-005",
            "question": "Explain refactoring, test-first development and pair programming as Extreme Programming practices.",
            "modelAnswer": "Refactoring is code improvement to make changes easier when they have to be implemented. The team look for possible improvements and make them, which improves the understandability of the software and reduces the need for documentation, and changes become easier because the code is well-structured and clear. Two examples are reorganizing a class hierarchy to remove duplicate code and tidying up and renaming attributes and methods to make them easier to understand. Test-first development means writing the tests before the code: testing is central to XP and the program is tested after every change has been made, with the three XP testing features being test-first development, incremental test development from scenarios, and user involvement in test development and validation. In pair programming, programmers sit together at the same computer to develop the software, pairs are created dynamically so that all team members work with each other, the sharing of knowledge reduces the overall risks to a project when team members leave, and it encourages refactoring because the whole team can benefit from improving the system code.",
            "keyPoints": [
              "Refactoring: improving the code so changes are easier; improves understandability and reduces the need for documentation.",
              "Examples: removing duplicate code from a class hierarchy, renaming attributes and methods.",
              "Test-first: tests are written before the code, and the program is tested after every change.",
              "Pair programming: two at one computer, dynamic pairs, knowledge sharing reduces risk, encourages refactoring."
            ],
            "difficulty": "Medium",
            "topic": "XP key practices",
            "source": "Slides 25 to 32"
          },
          {
            "id": "ORAL-006",
            "question": "How does Scrum organise a project, and what do its roles and artefacts do?",
            "modelAnswer": "Scrum is an agile method that focuses on managing iterative development, and it has three phases. The initial phase is an outline planning phase where the general objectives for the project are established. This is followed by a series of sprint cycles, where each cycle develops an increment of the system. The project closure phase wraps up the project and completes required documentation such as system help frames and user manuals. The product owner identifies product requirements, prioritizes them for development and continuously reviews the product backlog to make sure the project continues to meet critical business needs; the owner can be a customer but might also be a product manager. The product backlog is a list of to do items which the Scrum team must develop, with definitions for the software requirements. The team is a self-organizing group of software developers, no more than 7 people, responsible for developing the software, and it holds a daily meeting that reviews progress and prioritizes the work to be done that day. The Scrum master arranges daily meetings, tracks the backlog of work to be done, records decisions, measures progress against the backlog, and communicates with customers and management outside of the team.",
            "keyPoints": [
              "Three phases: outline planning, sprint cycles, project closure.",
              "Each sprint cycle develops an increment of the system.",
              "Product owner identifies and prioritizes requirements and reviews the backlog continuously.",
              "Product backlog: to do items the team must develop, with requirement definitions.",
              "Team: self-organizing, no more than 7 people, with a short daily meeting.",
              "Scrum master: daily meetings, backlog tracking, recording decisions, measuring progress, outside communication."
            ],
            "difficulty": "Hard",
            "topic": "Scrum",
            "source": "Slides 34 to 40"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 3,
        "title": "Requirements Engineering: Types, Elicitation and Specification",
        "demo": false,
        "source": "questions/software-engineering/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of the following is a non-functional requirement?",
            "options": [
              {
                "label": "A",
                "text": "The system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day"
              },
              {
                "label": "B",
                "text": "A user shall be able to search the appointments lists for all clinics"
              },
              {
                "label": "C",
                "text": "The system shall be available to all clinics during normal working hours (Monday to Friday, 08.30 to 17.30)"
              },
              {
                "label": "D",
                "text": "Each staff member using the system shall be uniquely identified by his or her 8-digit employee number"
              }
            ],
            "answer": "C",
            "explanation": "Functional requirements are the specific services or functions the system must provide: searching the appointments lists, generating the daily list, and identifying each staff member are all services or rules the software must implement. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, and availability during normal working hours is one of those product requirements.",
            "difficulty": "Easy",
            "topic": "Functional and non-functional requirements",
            "source": "Slides 8, 10 and 12"
          },
          {
            "id": "MCQ-002",
            "question": "The MHC-PMS requirement that users shall authenticate themselves using their health authority identity card belongs to which group of non-functional requirement?",
            "options": [
              {
                "label": "A",
                "text": "Product requirement"
              },
              {
                "label": "B",
                "text": "Organizational requirement"
              },
              {
                "label": "C",
                "text": "External requirement"
              },
              {
                "label": "D",
                "text": "Functional requirement"
              }
            ],
            "answer": "B",
            "explanation": "Non-functional requirements are classified as product, organizational and external requirements. The identity-card requirement is the lecture's example of an organizational requirement. Availability during working hours is its product requirement example, and implementing the patient privacy provisions of HStan-03-2006-priv is its external requirement example.",
            "difficulty": "Medium",
            "topic": "Types of non-functional requirements",
            "source": "Slides 11 and 12"
          },
          {
            "id": "MCQ-003",
            "question": "Which pair of measures does the lecture give for the reliability of a system?",
            "options": [
              {
                "label": "A",
                "text": "Training time and number of help frames"
              },
              {
                "label": "B",
                "text": "Processed transactions per second and user or event response time"
              },
              {
                "label": "C",
                "text": "Mean time to failure and rate of failure occurrence"
              },
              {
                "label": "D",
                "text": "Time to restart after failure and probability of data corruption on failure"
              }
            ],
            "answer": "C",
            "explanation": "The metrics table gives reliability as mean time to failure and rate of failure occurrence. Training time and number of help frames measure ease of use, transactions per second and response time measure speed, and time to restart and probability of data corruption measure robustness.",
            "difficulty": "Medium",
            "topic": "Metrics for specifying non-functional requirements",
            "source": "Slide 13"
          },
          {
            "id": "MCQ-004",
            "question": "Which list gives the four stakeholder types named in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "End users, system managers, system owners and external stakeholders"
              },
              {
                "label": "B",
                "text": "Customers, developers, testers and maintainers"
              },
              {
                "label": "C",
                "text": "Patients, doctors, nurses and receptionists"
              },
              {
                "label": "D",
                "text": "Product owners, Scrum masters, developers and users"
              }
            ],
            "answer": "A",
            "explanation": "A stakeholder is any person or organization who is affected by the system in some way and so has a legitimate interest, and the lecture names four types: end users, system managers, system owners and external stakeholders. Patients, doctors, nurses and receptionists are the specific Mentcare stakeholders listed later, not the four types.",
            "difficulty": "Medium",
            "topic": "System stakeholders",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-005",
            "question": "Which of the following is NOT one of the problems of requirements elicitation given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Stakeholders don't know what they really want"
              },
              {
                "label": "B",
                "text": "Stakeholders express requirements in their own terms"
              },
              {
                "label": "C",
                "text": "Different stakeholders may have conflicting requirements"
              },
              {
                "label": "D",
                "text": "Stakeholders refuse to read the requirements document"
              }
            ],
            "answer": "D",
            "explanation": "The four problems are that stakeholders don't know what they really want, that they express requirements in their own terms, that different stakeholders may have conflicting requirements, and that the requirements change during the analysis process. Refusing to read the document is not one of them.",
            "difficulty": "Medium",
            "topic": "Problems of requirements elicitation",
            "source": "Slide 32"
          },
          {
            "id": "MCQ-006",
            "question": "Ethnography is particularly effective for which two types of requirement?",
            "options": [
              {
                "label": "A",
                "text": "Requirements for the user interface, and requirements for data storage"
              },
              {
                "label": "B",
                "text": "Requirements derived from the way that people actually work, and requirements derived from cooperation and awareness of other people's activities"
              },
              {
                "label": "C",
                "text": "Requirements stated in a contract, and requirements imposed by legislation"
              },
              {
                "label": "D",
                "text": "Requirements that are easy to interview for, and requirements that are already documented"
              }
            ],
            "answer": "B",
            "explanation": "Ethnography is an observational technique in which a social scientist spends considerable time observing and analysing how people actually work. The lecture says it is particularly effective for requirements derived from the way that people actually work, and for requirements derived from cooperation and awareness of other people's activities.",
            "difficulty": "Medium",
            "topic": "Ethnography",
            "source": "Slides 35 and 36"
          },
          {
            "id": "MCQ-007",
            "question": "Which of these is one of the rules the lecture gives for the Storm phase of a brainstorming session?",
            "options": [
              {
                "label": "A",
                "text": "Only the most experienced participants may speak"
              },
              {
                "label": "B",
                "text": "Quantity and not quality is the goal, and criticism is absolutely forbidden"
              },
              {
                "label": "C",
                "text": "Ideas are ranked by priority as they are suggested"
              },
              {
                "label": "D",
                "text": "Every idea must be written in the organisation's standard template"
              }
            ],
            "answer": "B",
            "explanation": "The Storm is the idea-generating phase, and its rules are that quantity and not quality is the goal, that criticism is absolutely forbidden, that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see. Ranking the list by priority belongs to the Calm, the consolidation phase.",
            "difficulty": "Medium",
            "topic": "Brainstorming",
            "source": "Slides 50 and 51"
          },
          {
            "id": "MCQ-008",
            "question": "For which situation does the lecture recommend questionnaires as the elicitation technique?",
            "options": [
              {
                "label": "A",
                "text": "When the team needs to observe how people actually carry out their work"
              },
              {
                "label": "B",
                "text": "When requirements must be gathered from stakeholders in remote locations, or from dozens, hundreds or thousands of people"
              },
              {
                "label": "C",
                "text": "When a small group needs to invent completely new ways of doing things"
              },
              {
                "label": "D",
                "text": "When a single stakeholder must be questioned in depth"
              }
            ],
            "answer": "B",
            "explanation": "Questionnaires are much more informal than other techniques and are good tools to gather requirements from stakeholders in remote locations. They can also be used when you have to gather input from dozens, hundreds or thousands of people. Observing how people work is ethnography, inventing new ways in a small group is brainstorming, and questioning one stakeholder in depth is an interview.",
            "difficulty": "Easy",
            "topic": "Questionnaires",
            "source": "Slides 55 and 56"
          },
          {
            "id": "MCQ-009",
            "question": "Which notation for a system requirements specification uses UML use case and sequence diagrams, supplemented by text annotations?",
            "options": [
              {
                "label": "A",
                "text": "Natural language"
              },
              {
                "label": "B",
                "text": "Structured natural language"
              },
              {
                "label": "C",
                "text": "Graphical notations"
              },
              {
                "label": "D",
                "text": "Mathematical specifications"
              }
            ],
            "answer": "C",
            "explanation": "Graphical models, supplemented by text annotations, define the functional requirements, and UML use case and sequence diagrams are commonly used. Natural language writes numbered sentences, structured natural language writes on a standard form, and mathematical specifications are based on concepts such as finite-state machines or sets.",
            "difficulty": "Easy",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 59 and 60"
          },
          {
            "id": "MCQ-010",
            "question": "Why does the lecture say individual requirements must be tracked and links kept between dependent requirements?",
            "options": [
              {
                "label": "A",
                "text": "So that the requirements document can be printed in a fixed order"
              },
              {
                "label": "B",
                "text": "So that the impact of requirements changes can be assessed"
              },
              {
                "label": "C",
                "text": "So that each requirement can be assigned to one developer"
              },
              {
                "label": "D",
                "text": "So that the number of requirements can be counted at the end of the project"
              }
            ],
            "answer": "B",
            "explanation": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge while the system is being developed and after it has gone into use, and you need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes, with a formal process for making change proposals and linking these to system requirements.",
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 81"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Non-functional requirements may be more critical than functional requirements, because if they are not met the system may be useless.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide on non-functional requirements says exactly this. A system with every function but an unusable response time is the example of a system that fails a non-functional requirement and so fails as a whole.",
            "difficulty": "Easy",
            "topic": "Non-functional requirements",
            "source": "Slide 10"
          },
          {
            "id": "TF-002",
            "statement": "Non-functional requirements are classified into three groups: product requirements, organizational requirements and external requirements.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The tree on the slide branches non-functional requirements into product, organizational and external. Product requirements lead to usability, efficiency, reliability and portability, organizational requirements to delivery, implementation and standards, and external requirements to interoperability, ethical and legislative requirements.",
            "difficulty": "Easy",
            "topic": "Types of non-functional requirements",
            "source": "Slide 11"
          },
          {
            "id": "TF-003",
            "statement": "A scenario needs to describe only the normal flow of events.",
            "answer": false,
            "correction": "A scenario should include a description of the starting situation, a description of the normal flow of events, a description of what can go wrong, information about other concurrent activities, and a description of the state when the scenario finishes.",
            "explanation": "A scenario is a structured form of user story, and the lecture lists five things it should include, of which the normal flow is only one.",
            "difficulty": "Medium",
            "topic": "Stories and scenarios",
            "source": "Slide 38"
          },
          {
            "id": "TF-004",
            "statement": "A use case is a kind of scenario included in the UML, which identifies the actors in an interaction and describes the interaction itself.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition. It adds that a set of use cases should describe all possible interactions with the system, that the model is high-level and graphical and supplemented by a more detailed tabular description, and that UML sequence diagrams may be used to add detail by showing the sequence of event processing.",
            "difficulty": "Easy",
            "topic": "Use cases",
            "source": "Slide 65"
          },
          {
            "id": "TF-005",
            "statement": "In the Storm phase of brainstorming, quantity and not quality is the goal and criticism is absolutely forbidden.",
            "answer": true,
            "correction": "N/A",
            "explanation": "These are two of the rules of the Storm. The others are that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see.",
            "difficulty": "Easy",
            "topic": "Brainstorming",
            "source": "Slide 51"
          },
          {
            "id": "TF-006",
            "statement": "Questionnaires are effective and efficient when stakeholders are not located in one place, but questions can be misinterpreted.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Both statements are on the advantages and disadvantages slide: questionnaires are effective and efficient when stakeholders are not located at one place, and questions can be misinterpreted, which is why other techniques such as interviews can be used as follow-ups.",
            "difficulty": "Easy",
            "topic": "Questionnaires",
            "source": "Slide 56"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the two ways this lecture classifies requirements: functional against non-functional, and user against system.",
            "modelAnswer": "Requirements are the descriptions of the system services and constraints that are generated during the requirements engineering process. The first classification splits them into functional and non-functional. Functional requirements are the specific services or functions the system must provide, the software functionality the developers must build in so that users can accomplish their tasks. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, they may also cover process requirements such as the platform, the programming language or the development method, and they may be more critical than functional requirements because if they are not met the system may be useless. They are grouped as product, organizational and external requirements. The second classification splits requirements specification into user requirements, which are abstract statements of the services and constraints that are readable by everybody, and system requirements, which are a more detailed description, precise and covering all cases, useful for design and development.",
            "keyPoints": [
              "Functional: the specific services or functions the system must provide.",
              "Non-functional: properties and constraints such as performance, reliability, security and usability, plus process requirements.",
              "Non-functional requirements may be more critical than functional ones.",
              "They are grouped as product, organizational and external.",
              "User requirements are abstract and readable by everybody; system requirements are detailed, precise and cover all cases."
            ],
            "difficulty": "Medium",
            "topic": "Types of requirements",
            "source": "Slides 5 to 12 and 20 to 22"
          },
          {
            "id": "ORAL-002",
            "question": "What is requirements elicitation, what problems does it face, and which techniques does the lecture give for it?",
            "modelAnswer": "Requirements elicitation and analysis, sometimes called requirements elicitation or requirements discovery, involves technical staff working with customers to find out about the application domain, the services that the system should provide and the system's operational constraints. It may involve end-users, managers, engineers involved in maintenance and domain experts, who are the stakeholders. The process runs as a cycle of requirements discovery, requirements classification and organization, requirements prioritization and negotiation, and requirements specification. It faces four problems: stakeholders don't know what they really want, stakeholders express requirements in their own terms, different stakeholders may have conflicting requirements, and the requirements change during the analysis process. The eight techniques the lecture gives are brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, and questionnaire.",
            "keyPoints": [
              "Elicitation is technical staff working with customers to learn the application domain, the services and the operational constraints.",
              "The process cycles through discovery, classification and organization, prioritization and negotiation, and specification.",
              "Four problems: stakeholders don't know what they want, they use their own terms, they conflict, and requirements change during analysis.",
              "Eight techniques: brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, questionnaire."
            ],
            "difficulty": "Medium",
            "topic": "Requirements elicitation",
            "source": "Slides 29 to 32"
          },
          {
            "id": "ORAL-003",
            "question": "How does the lecture turn a goal into a verifiable non-functional requirement?",
            "modelAnswer": "A goal is a general intention of the user, such as ease of use, and it cannot be marked pass or fail. A verifiable non-functional requirement is a statement using some measure that can be objectively tested. The lecture gives the same requirement in both forms: the manager's goal is that the system should be easy to use by medical staff and organized in such a way that user errors are minimized, and the verifiable form is that medical staff shall be able to use all the system functions after four hours of training, and that after this training the average number of errors made by experienced users shall not exceed two per hour of system use. The measures come from the metrics the lecture gives: speed is processed transactions per second and user or event response time, ease of use is training time and number of help frames, reliability is mean time to failure and rate of failure occurrence, and robustness is time to restart after failure, percentage of events causing failure, and probability of data corruption on failure.",
            "keyPoints": [
              "A goal is a general intention such as ease of use and cannot be tested.",
              "A verifiable requirement uses a measure that can be objectively tested.",
              "Example: four hours of training, and no more than two errors per hour.",
              "Metrics: speed, ease of use, reliability and robustness, each with its measures."
            ],
            "difficulty": "Medium",
            "topic": "Goals and verifiable non-functional requirements",
            "source": "Slides 13 and 14"
          },
          {
            "id": "ORAL-004",
            "question": "What are the ways of writing a system requirements specification, and what is the strength and weakness of each?",
            "modelAnswer": "There are four. Natural language is written using numbered sentences in natural language, each sentence expressing one requirement; it is used because it is expressive and universal, which means the requirements can be understood by users and customers. Structured natural language is written in natural language on a standard form or template, where each field provides information about an aspect of the requirement; the freedom of the writer is limited, which works well for some types of requirements such as an embedded control system, but it is sometimes too rigid for writing business system requirements. Graphical notations are graphical models supplemented by text annotations that define the functional requirements, and UML use case and sequence diagrams are commonly used. Mathematical specifications are based on mathematical concepts such as finite-state machines or sets; they are unambiguous, but most customers do not understand a formal specification. The requirements may be part of a contract for the system development, which is why they have to be as complete as possible.",
            "keyPoints": [
              "Four ways: natural language, structured natural language, graphical notations, mathematical specifications.",
              "Natural language: expressive and universal, understood by users and customers.",
              "Structured: limits the writer's freedom, good for embedded control systems, sometimes too rigid for business systems.",
              "Graphical: UML use case and sequence diagrams, supplemented by text.",
              "Mathematical: unambiguous, but most customers do not understand a formal specification.",
              "Requirements may be part of a contract, so completeness matters."
            ],
            "difficulty": "Hard",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 58 to 60"
          },
          {
            "id": "ORAL-005",
            "question": "What is requirements validation, what does it check, and which techniques does it use?",
            "modelAnswer": "Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants, and it is very important because requirements error costs are high. It runs five checks. Validity asks whether the system provides the functions that best support the customer's needs. Consistency asks whether there are any requirements conflicts. Completeness asks whether all functions required by the customer are included. Realism asks whether the requirements can be implemented given the available budget and technology. Verifiability asks whether the requirements can be checked. It uses three techniques: requirements reviews, which are a systematic manual analysis of the requirements; prototyping, which uses an executable model of the system to check the requirements; and test-case generation, which develops tests for the requirements in order to check testability.",
            "keyPoints": [
              "Validation demonstrates that the requirements define the system the customer really wants.",
              "Five checks: validity, consistency, completeness, realism, verifiability.",
              "Three techniques: requirements reviews, prototyping, test-case generation.",
              "Requirements error costs are high, which is why validation matters."
            ],
            "difficulty": "Medium",
            "topic": "Requirements validation",
            "source": "Slides 76 to 78"
          },
          {
            "id": "ORAL-006",
            "question": "What is requirements management, and why does the lecture insist on links between requirements?",
            "modelAnswer": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge as a system is being developed and after it has gone into use, so the work does not stop when the document is written. You need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes: when one requirement changes, the links show which other requirements depend on it and what else has to be revisited. You also need to establish a formal process for making change proposals and linking these to system requirements.",
            "keyPoints": [
              "Requirements management manages changing requirements during requirements engineering and development.",
              "New requirements emerge during development and after the system is in use.",
              "Track individual requirements and the links between dependent ones.",
              "The links let you assess the impact of a change.",
              "A formal process handles change proposals and links them to system requirements."
            ],
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 81"
          }
        ]
      },
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 4,
        "title": "Requirements Engineering",
        "demo": false,
        "source": "questions/software-engineering/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of the following is NOT one of the four generic activities common to all requirements engineering processes?",
            "options": [
              {
                "label": "A",
                "text": "Requirements elicitation and analysis"
              },
              {
                "label": "B",
                "text": "Requirements specification"
              },
              {
                "label": "C",
                "text": "Requirements compilation"
              },
              {
                "label": "D",
                "text": "Requirements management"
              }
            ],
            "answer": "C",
            "explanation": "The slides give four generic activities: requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. Compilation is not one of them.",
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "MCQ-002",
            "question": "User requirements have to be understandable by which readers?",
            "options": [
              {
                "label": "A",
                "text": "End-users and customers who do not have a technical background"
              },
              {
                "label": "B",
                "text": "System test engineers only"
              },
              {
                "label": "C",
                "text": "The development team only"
              },
              {
                "label": "D",
                "text": "The maintenance engineers only"
              }
            ],
            "answer": "A",
            "explanation": "The slides state that user requirements have to be understandable by end-users and customers who do not have a technical background, while system requirements are more detailed and may include more technical information.",
            "difficulty": "Easy",
            "topic": "Requirements specification",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-003",
            "question": "Which notation can reduce the ambiguity in a requirements document but is not understood by most customers?",
            "options": [
              {
                "label": "A",
                "text": "Natural language"
              },
              {
                "label": "B",
                "text": "Structured natural language"
              },
              {
                "label": "C",
                "text": "Mathematical specifications"
              },
              {
                "label": "D",
                "text": "Graphical notations"
              }
            ],
            "answer": "C",
            "explanation": "Mathematical specifications are based on concepts such as finite-state machines or sets. The slides say that although these unambiguous specifications can reduce ambiguity, most customers do not understand a formal specification.",
            "difficulty": "Medium",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slide 5"
          },
          {
            "id": "MCQ-004",
            "question": "A structured specification, where the freedom of the requirements writer is limited, works well for which type of requirements?",
            "options": [
              {
                "label": "A",
                "text": "Business system requirements"
              },
              {
                "label": "B",
                "text": "Requirements for embedded control systems"
              },
              {
                "label": "C",
                "text": "Marketing requirements"
              },
              {
                "label": "D",
                "text": "User interface requirements"
              }
            ],
            "answer": "B",
            "explanation": "The slides say structured specifications work well for some types of requirements, for example requirements for embedded control systems, but are sometimes too rigid for writing business system requirements.",
            "difficulty": "Medium",
            "topic": "Structured specifications",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-005",
            "question": "In a structured specification, what does a pre-condition set out?",
            "options": [
              {
                "label": "A",
                "text": "What must be true before the function is called"
              },
              {
                "label": "B",
                "text": "What is true after the function is called"
              },
              {
                "label": "C",
                "text": "The dose of insulin to be delivered"
              },
              {
                "label": "D",
                "text": "The destination of the output"
              }
            ],
            "answer": "A",
            "explanation": "The slide states that a pre-condition sets out what must be true before the function is called, and a post-condition specifies what is true after the function is called.",
            "difficulty": "Easy",
            "topic": "Structured specification of the insulin pump requirement",
            "source": "Slide 9"
          },
          {
            "id": "MCQ-006",
            "question": "Which statement about the software requirements document is correct?",
            "options": [
              {
                "label": "A",
                "text": "It is a design document that says how the system should do what it does"
              },
              {
                "label": "B",
                "text": "It contains only the user requirements, not the system requirements"
              },
              {
                "label": "C",
                "text": "It is not a design document and should set out what the system should do rather than how"
              },
              {
                "label": "D",
                "text": "It is written only for the customers"
              }
            ],
            "answer": "C",
            "explanation": "The slides say the document is the official statement of what is required of the system developers, it should include both a definition of user requirements and a specification of the system requirements, and it is NOT a design document: as far as possible it should set out WHAT the system should do rather than HOW.",
            "difficulty": "Medium",
            "topic": "The software requirements document",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-007",
            "question": "Which of the following is NOT listed as a user of the requirements document?",
            "options": [
              {
                "label": "A",
                "text": "Customers"
              },
              {
                "label": "B",
                "text": "Managers"
              },
              {
                "label": "C",
                "text": "System test engineers"
              },
              {
                "label": "D",
                "text": "Software vendors"
              }
            ],
            "answer": "D",
            "explanation": "The slides list customers, managers, system engineers, system test engineers and system maintenance engineers. Software vendors are not among them.",
            "difficulty": "Easy",
            "topic": "Users of a requirements document",
            "source": "Slides 13 and 14"
          },
          {
            "id": "MCQ-008",
            "question": "Which requirements check asks whether the requirements can be implemented given the available budget and technology?",
            "options": [
              {
                "label": "A",
                "text": "Validity"
              },
              {
                "label": "B",
                "text": "Consistency"
              },
              {
                "label": "C",
                "text": "Realism"
              },
              {
                "label": "D",
                "text": "Verifiability"
              }
            ],
            "answer": "C",
            "explanation": "The realism check asks: can the requirements be implemented given available budget and technology? Validity asks whether the functions best support the customer's needs, consistency whether requirements conflict, and verifiability whether the requirements can be checked.",
            "difficulty": "Medium",
            "topic": "Requirements checking",
            "source": "Slide 22"
          },
          {
            "id": "MCQ-009",
            "question": "Which requirements validation technique develops tests for requirements in order to check testability?",
            "options": [
              {
                "label": "A",
                "text": "Requirements reviews"
              },
              {
                "label": "B",
                "text": "Prototyping"
              },
              {
                "label": "C",
                "text": "Test-case generation"
              },
              {
                "label": "D",
                "text": "Requirements management"
              }
            ],
            "answer": "C",
            "explanation": "Test-case generation is described as developing tests for requirements to check testability. Requirements reviews are a systematic manual analysis, and prototyping uses an executable model of the system to check requirements.",
            "difficulty": "Easy",
            "topic": "Requirements validation techniques",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-010",
            "question": "What is requirements management concerned with?",
            "options": [
              {
                "label": "A",
                "text": "Writing the requirements document for the first time"
              },
              {
                "label": "B",
                "text": "Managing changing requirements during the requirements engineering process and system development"
              },
              {
                "label": "C",
                "text": "Testing the system against the requirements"
              },
              {
                "label": "D",
                "text": "Designing the system architecture from the requirements"
              }
            ],
            "answer": "B",
            "explanation": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development, keeping track of individual requirements and maintaining links between dependent requirements so that the impact of changes can be assessed.",
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 26"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In practice, requirements engineering is an iterative activity in which the four processes are interleaved.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says exactly this: there are generic activities common to all processes, and in practice requirements engineering is an iterative activity in which these processes are interleaved.",
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "TF-002",
            "statement": "System requirements are less detailed than user requirements.",
            "answer": false,
            "correction": "System requirements are more detailed requirements than user requirements, and may include more technical information.",
            "explanation": "The slides contrast the two: user requirements must be understandable by non-technical readers, while system requirements are more detailed and may include more technical information.",
            "difficulty": "Easy",
            "topic": "Requirements specification",
            "source": "Slide 3"
          },
          {
            "id": "TF-003",
            "statement": "Natural language specification is used because it is expressive and universal.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives exactly this reason, adding that this means the requirements can be understood by users and customers.",
            "difficulty": "Easy",
            "topic": "Natural language specification",
            "source": "Slide 6"
          },
          {
            "id": "TF-004",
            "statement": "The software requirements document should describe how the system will do what it does.",
            "answer": false,
            "correction": "The software requirements document is not a design document: as far as possible it should set out what the system should do rather than how it should do it.",
            "explanation": "The slide is explicit that the document is NOT a design document and that it should state WHAT rather than HOW.",
            "difficulty": "Easy",
            "topic": "The software requirements document",
            "source": "Slide 12"
          },
          {
            "id": "TF-005",
            "statement": "Requirements error costs are low, so requirements validation is optional.",
            "answer": false,
            "correction": "Requirements error costs are high, so validation is very important.",
            "explanation": "The slide gives the cost of requirements errors as the reason that validation matters, not as a reason to skip it.",
            "difficulty": "Easy",
            "topic": "Requirements validation",
            "source": "Slide 21"
          },
          {
            "id": "TF-006",
            "statement": "A requirement that cannot be checked or tested fails the verifiability check.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The verifiability check asks whether the requirements can be checked, and the characteristics of excellent requirements define verifiable as written in a way so that the completed system could be tested against them.",
            "difficulty": "Medium",
            "topic": "Requirements checking",
            "source": "Slides 22 and 24"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What are the four generic activities of requirements engineering, and how do they run in practice?",
            "modelAnswer": "They are requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. They are called generic because they are common to all requirements processes. In practice requirements engineering is an iterative activity in which these processes are interleaved, so the work does not pass through them once in a straight line: what validation finds can send the team back to elicitation, and a change can send it back to specification.",
            "keyPoints": [
              "Four activities: elicitation and analysis, specification, validation, management.",
              "They are common to all processes, which is why they are called generic.",
              "In practice they are interleaved and the activity is iterative."
            ],
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the difference between user requirements and system requirements, and say why the difference matters.",
            "modelAnswer": "User requirements have to be understandable by end-users and customers who do not have a technical background. System requirements are more detailed requirements and may include more technical information. Both are written into the requirements document, the user requirements as a definition and the system requirements as a specification. The difference matters because the requirements may be part of a contract for the system development, so they have to be as complete as possible while still being readable by the people who are paying for the system.",
            "keyPoints": [
              "User requirements: understandable by non-technical end-users and customers.",
              "System requirements: more detailed, may include technical information.",
              "Both belong in the requirements document.",
              "The document may be part of a contract, so completeness matters."
            ],
            "difficulty": "Medium",
            "topic": "Requirements specification",
            "source": "Slides 3 and 12"
          },
          {
            "id": "ORAL-003",
            "question": "Name the four ways of writing a system requirements specification and give the strength and weakness of each.",
            "modelAnswer": "The four notations are natural language, structured natural language, graphical notations, and mathematical specifications. Natural language uses numbered sentences, each expressing one requirement; it is expressive and universal so users and customers understand it. Structured natural language writes the requirements on a standard form where each field provides information about an aspect of the requirement; the writer's freedom is limited, which suits embedded control systems but is sometimes too rigid for business systems. Graphical notations use models supplemented by text annotations, with UML use case and sequence diagrams commonly used. Mathematical specifications are based on concepts such as finite-state machines or sets; they are unambiguous but most customers do not understand a formal specification.",
            "keyPoints": [
              "Natural language: numbered sentences, expressive and universal.",
              "Structured natural language: standard form, limited freedom, good for embedded control.",
              "Graphical notations: UML use case and sequence diagrams.",
              "Mathematical specifications: unambiguous, but most customers cannot read them."
            ],
            "difficulty": "Medium",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 4, 5, 6 and 7"
          },
          {
            "id": "ORAL-004",
            "question": "What is requirements validation, and what are the five checks it involves?",
            "modelAnswer": "Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants. It matters because requirements error costs are high. The five checks are: validity, does the system provide the functions which best support the customer's needs; consistency, are there any requirements conflicts; completeness, are all functions required by the customer included; realism, can the requirements be implemented given available budget and technology; and verifiability, can the requirements be checked.",
            "keyPoints": [
              "Validation shows the requirements define the system the customer really wants.",
              "Error costs are high, so validation is very important.",
              "Validity, consistency, completeness, realism, verifiability."
            ],
            "difficulty": "Medium",
            "topic": "Requirements validation and checking",
            "source": "Slides 21 and 22"
          },
          {
            "id": "ORAL-005",
            "question": "What is requirements management and why is it needed?",
            "modelAnswer": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. It is needed because new requirements emerge as a system is being developed and after it has gone into use. It keeps track of individual requirements and maintains links between dependent requirements so that the impact of requirements changes can be assessed, and it establishes a formal process for making change proposals and linking these to system requirements.",
            "keyPoints": [
              "It manages changing requirements during RE and during development.",
              "New requirements emerge during development and after the system is in use.",
              "It tracks individual requirements and the links between dependent ones, to assess impact.",
              "It needs a formal process for change proposals linked to system requirements."
            ],
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 26"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 5,
        "title": "Business models and requirements in context",
        "demo": false,
        "source": "questions/software-engineering/lecture-02.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A business model describes the rationale of how an organization does what?",
            "options": [
              {
                "label": "A",
                "text": "Creates, delivers and captures value"
              },
              {
                "label": "B",
                "text": "Hires, trains and pays its staff"
              },
              {
                "label": "C",
                "text": "Designs, codes and tests its software"
              },
              {
                "label": "D",
                "text": "Buys, stores and ships its inventory"
              }
            ],
            "answer": "A",
            "explanation": "The slide defines a business model as describing the rationale of how an organization creates, delivers and captures value.",
            "difficulty": "Easy",
            "topic": "What a business model is",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT one of the nine building blocks of the Business Model Canvas?",
            "options": [
              {
                "label": "A",
                "text": "Customer segments"
              },
              {
                "label": "B",
                "text": "Value propositions"
              },
              {
                "label": "C",
                "text": "Marketing strategy"
              },
              {
                "label": "D",
                "text": "Cost structure"
              }
            ],
            "answer": "C",
            "explanation": "The nine blocks are customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships and cost structure. Marketing strategy is not one of them.",
            "difficulty": "Easy",
            "topic": "The Business Model Canvas",
            "source": "Slides 4 to 28"
          },
          {
            "id": "MCQ-003",
            "question": "Which statement describes mass marketing on the slides?",
            "options": [
              {
                "label": "A",
                "text": "It designs a separate marketing program for each individual buyer"
              },
              {
                "label": "B",
                "text": "It does not discriminate between different customer segments"
              },
              {
                "label": "C",
                "text": "It targets a segment with extremely defined characteristics and very particular needs"
              },
              {
                "label": "D",
                "text": "It serves different types of user that each need the other"
              }
            ],
            "answer": "B",
            "explanation": "Products and services that target the mass market segment are appealing to a wide cross section of the population and do not discriminate between different customer segments. The separate program for each buyer is the other end of the segmentation scale, and the niche definition belongs to niche marketing.",
            "difficulty": "Medium",
            "topic": "Market segmentation levels",
            "source": "Slides 8 and 9"
          },
          {
            "id": "MCQ-004",
            "question": "Which revenue stream sells continuous or repeated access to a service?",
            "options": [
              {
                "label": "A",
                "text": "Asset sale"
              },
              {
                "label": "B",
                "text": "Usage fee"
              },
              {
                "label": "C",
                "text": "Subscription fees"
              },
              {
                "label": "D",
                "text": "Brokerage fees"
              }
            ],
            "answer": "C",
            "explanation": "Subscription fees are described as continuous or repeated access to a service being sold. An asset sale sells ownership rights of a physical product, a usage fee depends on the amount of use, and a brokerage fee comes from intermediation between two or more parties.",
            "difficulty": "Easy",
            "topic": "Revenue streams",
            "source": "Slides 17 and 18"
          },
          {
            "id": "MCQ-005",
            "question": "Which pricing strategy bases the price on what the product and service is worth to the buyer?",
            "options": [
              {
                "label": "A",
                "text": "Cost-based pricing"
              },
              {
                "label": "B",
                "text": "Value-based pricing"
              },
              {
                "label": "C",
                "text": "Market-based pricing"
              },
              {
                "label": "D",
                "text": "Fixed pricing"
              }
            ],
            "answer": "B",
            "explanation": "Value-based pricing bases your price on what your product and service is worth to the buyer. Cost-based pricing sets the price as a multiple of cost, or cost plus a determined amount, and market-based pricing lets the market determine the price.",
            "difficulty": "Easy",
            "topic": "Pricing strategy",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is one of the three key activities named on the slides?",
            "options": [
              {
                "label": "A",
                "text": "Advertising"
              },
              {
                "label": "B",
                "text": "Problem solving"
              },
              {
                "label": "C",
                "text": "Recruitment"
              },
              {
                "label": "D",
                "text": "Auditing"
              }
            ],
            "answer": "B",
            "explanation": "The key activities named are production, problem solving and maintenance.",
            "difficulty": "Easy",
            "topic": "Key activities",
            "source": "Slide 24"
          },
          {
            "id": "MCQ-007",
            "question": "What do context models show?",
            "options": [
              {
                "label": "A",
                "text": "What lies outside the system boundaries"
              },
              {
                "label": "B",
                "text": "The classes that hold the system data"
              },
              {
                "label": "C",
                "text": "The order of messages between objects"
              },
              {
                "label": "D",
                "text": "The cost drivers of the business"
              }
            ],
            "answer": "A",
            "explanation": "Context models are used to illustrate the operational context of a system and show what lies outside the system boundaries. Architectural models show the system and its relationship with other systems.",
            "difficulty": "Easy",
            "topic": "Context models",
            "source": "Slide 43"
          },
          {
            "id": "MCQ-008",
            "question": "Which perspective models the dynamic behaviour of the system and how it responds to events?",
            "options": [
              {
                "label": "A",
                "text": "External perspective"
              },
              {
                "label": "B",
                "text": "Interaction perspective"
              },
              {
                "label": "C",
                "text": "Structural perspective"
              },
              {
                "label": "D",
                "text": "Behavioral perspective"
              }
            ],
            "answer": "D",
            "explanation": "The behavioral perspective models the dynamic behaviour of the system and how it responds to events, using activity diagrams and state machine diagrams. The external perspective models the context, the interaction perspective models interactions, and the structural perspective models the organisation of the system or its data.",
            "difficulty": "Medium",
            "topic": "System perspectives",
            "source": "Slides 37 to 42"
          },
          {
            "id": "MCQ-009",
            "question": "What does an include relationship represent in a use case model?",
            "options": [
              {
                "label": "A",
                "text": "Optional functionality added to a use case when a condition holds"
              },
              {
                "label": "B",
                "text": "A piece of behaviour that is similar across many use cases, broken out as a separate use case that the others include"
              },
              {
                "label": "C",
                "text": "An actor that is another system"
              },
              {
                "label": "D",
                "text": "The order of event processing inside a use case"
              }
            ],
            "answer": "B",
            "explanation": "An include relationship is used when you have a piece of behaviour that is similar across many use cases: you break it out as a separate use case and let the other ones include it. Optional functionality is the extend relationship.",
            "difficulty": "Medium",
            "topic": "Include and extend",
            "source": "Slide 53"
          },
          {
            "id": "MCQ-010",
            "question": "In a sequence diagram, what indicates when an object is performing an action?",
            "options": [
              {
                "label": "A",
                "text": "The lifeline"
              },
              {
                "label": "B",
                "text": "The activation"
              },
              {
                "label": "C",
                "text": "The message arrow"
              },
              {
                "label": "D",
                "text": "The vertical position"
              }
            ],
            "answer": "B",
            "explanation": "Activations indicate when an object is performing an action. Lifelines identify the existence of the object over time, messages indicate the communications between objects, and vertical position signifies sequence.",
            "difficulty": "Medium",
            "topic": "Sequence diagram notation",
            "source": "Slides 58 and 59"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A niche market is a customer segment with extremely defined characteristics and very particular needs.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide defines a niche market in exactly these words, and adds that the value propositions, distribution channels and customer relationships are closely defined according to the preferences of that particular segment.",
            "difficulty": "Easy",
            "topic": "Market segmentation levels",
            "source": "Slide 9"
          },
          {
            "id": "TF-002",
            "statement": "Recurring revenues result from one-time customer payments.",
            "answer": false,
            "correction": "Transaction revenues result from one-time customer payments; recurring revenues result from ongoing payments to deliver a value proposition or provide post-purchase customer support.",
            "explanation": "The slide separates the two types: transaction revenues come from one-time payments, and recurring revenues come from ongoing payments.",
            "difficulty": "Easy",
            "topic": "Revenue streams",
            "source": "Slide 19"
          },
          {
            "id": "TF-003",
            "statement": "Key partnerships are third parties who also perform key activities in order to provide the value proposition.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the slide's definition. The question the block asks is what the company cannot do, so that it can focus on its key activities, and the two reasons given are optimization and economy of scale, and reduction of risk and uncertainty.",
            "difficulty": "Easy",
            "topic": "Key partnerships",
            "source": "Slides 25 and 26"
          },
          {
            "id": "TF-004",
            "statement": "In a use case, the actors may be people or other systems.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that actors in a use case may be people or other systems.",
            "difficulty": "Easy",
            "topic": "Use case modelling",
            "source": "Slide 47"
          },
          {
            "id": "TF-005",
            "statement": "An extend relationship represents functionality that is always performed as part of the extended use case.",
            "answer": false,
            "correction": "An extend relationship represents the extension of the use case to include optional functionality.",
            "explanation": "The slides define extend as the optional part, in contrast with include, which breaks out behaviour that is similar across many use cases.",
            "difficulty": "Medium",
            "topic": "Include and extend",
            "source": "Slide 53"
          },
          {
            "id": "TF-006",
            "statement": "In a sequence diagram, earlier messages appear nearer the top of the diagram.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Vertical position signifies sequence, and the slides state that earlier messages appear nearer the top.",
            "difficulty": "Easy",
            "topic": "Sequence diagram notation",
            "source": "Slide 61"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a business model, and what is the Business Model Canvas used for?",
            "modelAnswer": "A business model describes the rationale of how an organization creates, delivers and captures value. The canvas gives us a common language to describe, challenge, design and invent new business models more systematically. It does that by dividing the model into nine building blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, and cost structure.",
            "keyPoints": [
              "A business model is the rationale of creating, delivering and capturing value.",
              "The canvas is a common language for describing and inventing business models.",
              "Nine building blocks."
            ],
            "difficulty": "Easy",
            "topic": "What a business model is",
            "source": "Slides 3 and 4"
          },
          {
            "id": "ORAL-002",
            "question": "Explain customer segments and the levels at which market segmentation can be carried out.",
            "modelAnswer": "Customer segments answer who you serve, and the slides name mass market, niche market, segmented, and multi-sided platforms. Segmentation exists because consumers have different needs, and good sellers satisfy them by designing a separate marketing program for each buyer, which is why market segmentation can be carried out at different levels: segments, niches, local areas, individuals and mass marketing. Mass marketing targets products and services that appeal to a wide cross section of the population and do not discriminate between different customer segments, while a niche market is a segment with extremely defined characteristics and very particular needs.",
            "keyPoints": [
              "Customer segments: mass market, niche market, segmented, multi-sided platforms.",
              "Segmentation levels: segments, niches, local areas, individuals, mass marketing.",
              "Mass marketing does not discriminate between segments.",
              "A niche market has extremely defined characteristics and particular needs."
            ],
            "difficulty": "Medium",
            "topic": "Customer segments and market segmentation",
            "source": "Slides 7, 8 and 9"
          },
          {
            "id": "ORAL-003",
            "question": "Name the revenue streams on the slides and the two types of revenue.",
            "modelAnswer": "The revenue streams are asset sale, usage fee, subscription fees, lending, renting or leasing, licensing, brokerage fees, and advertising. An asset sale sells ownership rights of a physical product; a usage fee sells use of a service, with the amount depending on usage; subscription fees sell continuous or repeated access to a service; lending, renting or leasing grants the exclusive right to an asset for a fixed period for a fee; licensing keeps copyright with the content owner while selling licences to third parties; brokerage fees come from an intermediation service performed on behalf of two or more parties; and advertising is based on fees for advertising a product, service or brand. The two types of revenue are transaction revenues, from one-time customer payments, and recurring revenues, from ongoing payments to deliver a value proposition or provide post-purchase support.",
            "keyPoints": [
              "Seven streams: asset sale, usage fee, subscription, lending/renting/leasing, licensing, brokerage fees, advertising.",
              "Transaction revenues: one-time payments.",
              "Recurring revenues: ongoing payments."
            ],
            "difficulty": "Medium",
            "topic": "Revenue streams",
            "source": "Slides 17, 18 and 19"
          },
          {
            "id": "ORAL-004",
            "question": "What is system modelling, and what are the four perspectives?",
            "modelAnswer": "System modelling is the process of developing abstract models of a system, each model presenting a different view or perspective of that system. It has come to mean representing a system using a graphical notation, almost always based on the UML, and it helps the analyst to understand the functionality of the system and is used to communicate with customers. The four perspectives are external, which models the context or environment of the system, using context and architecture models; interaction, which models the interactions between the system and its environment or between components, using use case and sequence models; structural, which models the organisation of the system or the structure of the data it processes, using class diagrams; and behavioral, which models the dynamic behaviour of the system and how it responds to events, using activity and state machine diagrams.",
            "keyPoints": [
              "System modelling develops abstract models, each giving a different view.",
              "It is graphical and UML-based, helps the analyst, and communicates with customers.",
              "External, interaction, structural, behavioral, with the notation for each."
            ],
            "difficulty": "Medium",
            "topic": "System modelling and its perspectives",
            "source": "Slides 36 to 42"
          },
          {
            "id": "ORAL-005",
            "question": "Describe the notation of a sequence diagram.",
            "modelAnswer": "A sequence diagram models the interactions between the actors and the objects within a system, and shows the sequence of interactions that take place during a particular use case. The objects and actors involved are listed along the top of the diagram, with a dotted line drawn vertically from each; that dotted line is the lifeline and it identifies the existence of the object over time. Activations indicate when an object is performing an action, and messages, shown as annotated arrows, indicate the communications between objects. The vertical position signifies sequence, because earlier messages appear nearer the top.",
            "keyPoints": [
              "Actors and objects along the top, each with a lifeline.",
              "Lifelines show existence over time.",
              "Activations show when an object is performing an action.",
              "Messages are annotated arrows; vertical position gives the order."
            ],
            "difficulty": "Medium",
            "topic": "Sequence diagrams",
            "source": "Slides 55 to 61"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 6,
        "title": "Architectural Design",
        "demo": false,
        "source": "questions/software-engineering/lecture-03.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Architectural design is the critical link between design and which other activity?",
            "options": [
              {
                "label": "A",
                "text": "Testing"
              },
              {
                "label": "B",
                "text": "Requirements engineering"
              },
              {
                "label": "C",
                "text": "Maintenance"
              },
              {
                "label": "D",
                "text": "Project management"
              }
            ],
            "answer": "B",
            "explanation": "The slide says architectural design is the critical link between design and requirements engineering, as it identifies the main structural components in a system and the relationships between them.",
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slide 4"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT listed as an advantage of an explicit architecture?",
            "options": [
              {
                "label": "A",
                "text": "Stakeholder communication"
              },
              {
                "label": "B",
                "text": "System analysis"
              },
              {
                "label": "C",
                "text": "Large-scale reuse"
              },
              {
                "label": "D",
                "text": "Automatic code generation"
              }
            ],
            "answer": "D",
            "explanation": "The three advantages on the slide are stakeholder communication, system analysis, and large-scale reuse. Automatic code generation is not one of them.",
            "difficulty": "Easy",
            "topic": "Advantages of explicit architecture",
            "source": "Slide 6"
          },
          {
            "id": "MCQ-003",
            "question": "To support performance, what does the slide recommend for the architecture?",
            "options": [
              {
                "label": "A",
                "text": "Localise critical operations and minimise communications, using large rather than fine-grain components"
              },
              {
                "label": "B",
                "text": "Use fine-grain, replaceable components"
              },
              {
                "label": "C",
                "text": "Use a layered architecture with critical assets in the inner layers"
              },
              {
                "label": "D",
                "text": "Include redundant components and mechanisms for fault tolerance"
              }
            ],
            "answer": "A",
            "explanation": "Performance is supported by localising critical operations and minimising communications, and by using large rather than fine-grain components. Fine-grain components support maintainability, inner layers support security, and redundancy supports availability.",
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "MCQ-004",
            "question": "What is the stated disadvantage of the MVC pattern?",
            "options": [
              {
                "label": "A",
                "text": "The data cannot change independently of its representation"
              },
              {
                "label": "B",
                "text": "It can involve additional code and code complexity when the data model and interactions are simple"
              },
              {
                "label": "C",
                "text": "It cannot be used in web-based systems"
              },
              {
                "label": "D",
                "text": "It always requires a separate database server"
              }
            ],
            "answer": "B",
            "explanation": "The disadvantage on the slide is that MVC can involve additional code and code complexity when the data model and interactions are simple. Its advantage is the opposite of option A: it allows the data to change independently of its representation and vice versa.",
            "difficulty": "Medium",
            "topic": "The MVC pattern",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-005",
            "question": "In which pattern do components not interact directly, but only through a central store of data?",
            "options": [
              {
                "label": "A",
                "text": "MVC"
              },
              {
                "label": "B",
                "text": "Layered architecture"
              },
              {
                "label": "C",
                "text": "Repository"
              },
              {
                "label": "D",
                "text": "Pipe and filter"
              }
            ],
            "answer": "C",
            "explanation": "In the repository pattern all data in a system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository.",
            "difficulty": "Easy",
            "topic": "Repository architecture",
            "source": "Slide 22"
          },
          {
            "id": "MCQ-006",
            "question": "For which kind of system is the pipe and filter architecture described as not really suitable?",
            "options": [
              {
                "label": "A",
                "text": "Batch data processing systems"
              },
              {
                "label": "B",
                "text": "Interactive systems"
              },
              {
                "label": "C",
                "text": "Transaction-based data processing systems"
              },
              {
                "label": "D",
                "text": "Compilers"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that the pipe and filter model is not really suitable for interactive systems. It is commonly used in data processing applications, both batch- and transaction-based.",
            "difficulty": "Medium",
            "topic": "Pipe and filter architecture",
            "source": "Slides 29 and 30"
          },
          {
            "id": "MCQ-007",
            "question": "How may transaction processing systems be organized, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "As a pipe and filter architecture, with components for input, processing and output"
              },
              {
                "label": "B",
                "text": "As an MVC architecture only"
              },
              {
                "label": "C",
                "text": "As a repository with no transaction manager"
              },
              {
                "label": "D",
                "text": "As a client-server architecture with no database"
              }
            ],
            "answer": "A",
            "explanation": "The slide says transaction processing systems may be organized as a pipe and filter architecture, with system components responsible for input, processing, and output.",
            "difficulty": "Medium",
            "topic": "Transaction processing systems",
            "source": "Slide 39"
          },
          {
            "id": "MCQ-008",
            "question": "Which of the following is NOT one of the layers the slides list for information systems?",
            "options": [
              {
                "label": "A",
                "text": "The user interface"
              },
              {
                "label": "B",
                "text": "User communications"
              },
              {
                "label": "C",
                "text": "Information retrieval"
              },
              {
                "label": "D",
                "text": "Advertising"
              }
            ],
            "answer": "D",
            "explanation": "The layers listed are the user interface, user communications, information retrieval, and the system database. Advertising is a revenue stream in the business model lecture, not a layer here.",
            "difficulty": "Easy",
            "topic": "Information systems architecture",
            "source": "Slide 42"
          },
          {
            "id": "MCQ-009",
            "question": "In a compiler, which component walks the syntax tree and generates abstract machine code?",
            "options": [
              {
                "label": "A",
                "text": "The lexical analyzer"
              },
              {
                "label": "B",
                "text": "The semantic analyzer"
              },
              {
                "label": "C",
                "text": "The code generator"
              },
              {
                "label": "D",
                "text": "The symbol table"
              }
            ],
            "answer": "C",
            "explanation": "The code generator walks the syntax tree and generates abstract machine code. The lexical analyzer converts tokens to an internal form, the semantic analyzer checks semantic correctness, and the symbol table holds information about names.",
            "difficulty": "Easy",
            "topic": "Compiler components",
            "source": "Slide 50"
          },
          {
            "id": "MCQ-010",
            "question": "What is the stated disadvantage of the client-server pattern?",
            "options": [
              {
                "label": "A",
                "text": "Servers cannot be distributed across a network"
              },
              {
                "label": "B",
                "text": "Each service is a single point of failure, and performance may be unpredictable because it depends on the network"
              },
              {
                "label": "C",
                "text": "General functionality has to be implemented by every client"
              },
              {
                "label": "D",
                "text": "It cannot be used when the load on a system is variable"
              }
            ],
            "answer": "B",
            "explanation": "The disadvantages on the slide are that each service is a single point of failure, so it is susceptible to denial of service attacks or server failure, that performance may be unpredictable because it depends on the network as well as the system, and that there may be management problems if servers are owned by different organizations.",
            "difficulty": "Medium",
            "topic": "Client-server architecture",
            "source": "Slide 27"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The output of the architectural design process is an architectural model that describes how the system is organized as a set of communicating components.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the slide's own statement of what architectural design produces.",
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slide 4"
          },
          {
            "id": "TF-002",
            "statement": "In a layered architecture, a layer provides services to the layer below it.",
            "answer": false,
            "correction": "A layer provides services to the layer above it, so the lowest-level layers represent core services that are likely to be used throughout the system.",
            "explanation": "The direction matters: services go upwards, and the lowest layers hold the core services.",
            "difficulty": "Easy",
            "topic": "Layered architecture",
            "source": "Slide 17"
          },
          {
            "id": "TF-003",
            "statement": "In the repository pattern, the repository is a single point of failure, so problems in the repository affect the whole system.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the first disadvantage listed on the slide, together with the difficulty of distributing the repository across several computers.",
            "difficulty": "Easy",
            "topic": "Repository architecture",
            "source": "Slide 23"
          },
          {
            "id": "TF-004",
            "statement": "An architectural pattern should include information about when it is and when it is not useful.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that patterns should include information about when they are and when they are not useful, and that they may be represented using tabular and graphical descriptions.",
            "difficulty": "Easy",
            "topic": "Architectural patterns",
            "source": "Slide 10"
          },
          {
            "id": "TF-005",
            "statement": "Fine-grain components are recommended when maintainability is the characteristic the architecture must support.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives fine-grain, replaceable components for maintainability, while large rather than fine-grain components are given for performance.",
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "TF-006",
            "statement": "Compilers can be implemented using a composite of a repository and a pipe and filter model.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says alternative architectural patterns may be used in a language processing system, and that compilers can be implemented using a composite of a repository and a pipe and filter model, with the symbol table as a repository for shared data.",
            "difficulty": "Medium",
            "topic": "Compiler architectures",
            "source": "Slide 52"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is architectural design, and what are the advantages of an explicit architecture?",
            "modelAnswer": "Architectural design is concerned with understanding how a software system should be organized and designing the overall structure of that system. It is the critical link between design and requirements engineering, because it identifies the main structural components in a system and the relationships between them, and its output is an architectural model describing the system as a set of communicating components. An explicit architecture gives three advantages: stakeholder communication, because it may be used as a focus of discussion by system stakeholders; system analysis, because it makes it possible to analyse whether the system can meet its non-functional requirements; and large-scale reuse, because the architecture may be reusable across a range of systems and product-line architectures may be developed.",
            "keyPoints": [
              "Architectural design designs the overall structure of the system.",
              "It is the critical link between design and requirements engineering.",
              "Output: an architectural model of communicating components.",
              "Advantages: stakeholder communication, system analysis, large-scale reuse."
            ],
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slides 4 and 6"
          },
          {
            "id": "ORAL-002",
            "question": "How does the architecture support the non-functional characteristics of a system?",
            "modelAnswer": "The architecture is where the non-functional characteristics are decided. For performance you localise critical operations, minimise communications, and use large rather than fine-grain components. For security you use a layered architecture with critical assets in the inner layers. For safety you localise safety-critical features in a small number of sub-systems. For availability you include redundant components and mechanisms for fault tolerance. For maintainability you use fine-grain, replaceable components. Notice that performance and maintainability pull in opposite directions, which is why the choice has to be made at the architecture rather than everywhere at once.",
            "keyPoints": [
              "Performance: localise critical operations, minimise communications, large components.",
              "Security: layered, critical assets in inner layers.",
              "Safety: localise safety-critical features in a few sub-systems.",
              "Availability: redundancy and fault tolerance.",
              "Maintainability: fine-grain, replaceable components."
            ],
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the MVC pattern: what it separates, when it is used, and its advantages and disadvantages.",
            "modelAnswer": "MVC separates presentation and interaction from the system data. The system is structured into three logical components that interact with each other: the Model manages the system data and the associated operations on that data, the View defines and manages how the data is presented to the user, and the Controller manages user interaction such as key presses and mouse clicks and passes these interactions to the View and the Model. It is used when there are multiple ways to view and interact with data, and also when the future requirements for interaction and presentation of data are unknown. Its advantage is that it allows the data to change independently of its representation and vice versa, and its disadvantage is that it can involve additional code and code complexity when the data model and interactions are simple.",
            "keyPoints": [
              "Separates presentation and interaction from the system data.",
              "Model manages data, View presents it, Controller handles interaction.",
              "Used with multiple views, or when future presentation requirements are unknown.",
              "Advantage: data and representation change independently. Disadvantage: extra code for simple cases."
            ],
            "difficulty": "Medium",
            "topic": "The MVC pattern",
            "source": "Slides 11 and 12"
          },
          {
            "id": "ORAL-004",
            "question": "Compare the repository pattern with the client-server pattern.",
            "modelAnswer": "In a repository architecture all data in the system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository. It is used when large volumes of information are generated that have to be stored for a long time. Its advantages are that components can be independent, changes made by one component can be propagated to all components, and all data can be managed consistently because it is in one place. Its disadvantages are that the repository is a single point of failure, and that distributing the repository across several computers may be difficult. In a client-server architecture the functionality of the system is organized into services, with each service delivered from a separate server, and clients access those servers over a network. It is used when data in a shared database has to be accessed from a range of locations, and because servers can be replicated it may also be used when the load is variable. Its advantage is that servers can be distributed across a network and general functionality can be available to all clients, and its disadvantages are that each service is a single point of failure, performance depends on the network as well as the system, and there may be management problems if servers are owned by different organizations.",
            "keyPoints": [
              "Repository: one central store, components do not talk to each other.",
              "Repository advantages: independence, propagation of changes, consistent data.",
              "Repository disadvantages: single point of failure, hard to distribute.",
              "Client-server: services on servers, clients over a network.",
              "Client-server disadvantages: single point of failure per service, unpredictable performance, ownership problems."
            ],
            "difficulty": "Hard",
            "topic": "Repository and client-server patterns",
            "source": "Slides 22, 23, 26 and 27"
          },
          {
            "id": "ORAL-005",
            "question": "What is the pipe and filter architecture, and what are its advantages and disadvantages?",
            "modelAnswer": "In a pipe and filter architecture, functional transformations process their inputs to produce outputs. Each processing component, a filter, is discrete and carries out one type of data transformation, and the data flows through pipes from one component to another for processing. It is commonly used in data processing applications, both batch- and transaction-based, where inputs are processed in separate stages to generate related outputs, and when the transformations are sequential it is called a batch sequential model. It is not really suitable for interactive systems. Its advantages are that it is easy to understand and supports transformation reuse, its workflow style matches the structure of many business processes, evolution by adding transformations is straightforward, and it can be implemented as either a sequential or a concurrent system. Its disadvantage is that the format for data transfer has to be agreed upon between communicating transformations.",
            "keyPoints": [
              "Filters transform data, pipes carry it between them.",
              "Used in data processing, batch and transaction based.",
              "Not suitable for interactive systems.",
              "Advantages: easy to understand, reuse, matches business workflows, easy to evolve, sequential or concurrent.",
              "Disadvantage: the data format must be agreed between transformations."
            ],
            "difficulty": "Medium",
            "topic": "Pipe and filter architecture",
            "source": "Slides 29, 30 and 31"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 7,
        "title": "Software Testing",
        "demo": false,
        "source": "questions/software-engineering/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Are we building the product right is the question asked by which activity?",
            "options": [
              {
                "label": "A",
                "text": "Verification"
              },
              {
                "label": "B",
                "text": "Validation"
              },
              {
                "label": "C",
                "text": "Debugging"
              },
              {
                "label": "D",
                "text": "Regression testing"
              }
            ],
            "answer": "A",
            "explanation": "Verification asks are we building the product right, and the software should conform to its specification. Validation asks are we building the right product, and the software should do what the user really requires.",
            "difficulty": "Easy",
            "topic": "Verification versus validation",
            "source": "Slide 5"
          },
          {
            "id": "MCQ-002",
            "question": "Which statement about software inspections is correct?",
            "options": [
              {
                "label": "A",
                "text": "They require the system to be executed with test data"
              },
              {
                "label": "B",
                "text": "They are static verification and do not require execution of a system"
              },
              {
                "label": "C",
                "text": "They can only be applied to the source code"
              },
              {
                "label": "D",
                "text": "They cannot discover errors in requirements"
              }
            ],
            "answer": "B",
            "explanation": "Software inspections are concerned with analysis of the static system representation to discover problems, they do not require execution of a system, and they may be applied to any representation of the system, including requirements, design and test data.",
            "difficulty": "Easy",
            "topic": "Software inspections",
            "source": "Slides 6 and 7"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following can inspections NOT check?",
            "options": [
              {
                "label": "A",
                "text": "Conformance with a specification"
              },
              {
                "label": "B",
                "text": "Non-functional characteristics such as performance and usability"
              },
              {
                "label": "C",
                "text": "Anomalies in the design"
              },
              {
                "label": "D",
                "text": "Defects in the test data"
              }
            ],
            "answer": "B",
            "explanation": "The slide says inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability.",
            "difficulty": "Medium",
            "topic": "Inspections and testing",
            "source": "Slide 9"
          },
          {
            "id": "MCQ-004",
            "question": "According to the definition on the slides, testing is the process of doing what?",
            "options": [
              {
                "label": "A",
                "text": "Executing a program with the intention of finding errors"
              },
              {
                "label": "B",
                "text": "Proving that a program has no errors"
              },
              {
                "label": "C",
                "text": "Reading the program to find anomalies"
              },
              {
                "label": "D",
                "text": "Running the program once to see that it starts"
              }
            ],
            "answer": "A",
            "explanation": "The slide quotes G. Myers: testing is the process of executing a program with the intention of finding errors. Reading the program to find anomalies is inspection, and proving absence of errors is impossible, as Dijkstra's line on the same slide says.",
            "difficulty": "Easy",
            "topic": "Program testing",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-005",
            "question": "What is a test suite?",
            "options": [
              {
                "label": "A",
                "text": "The inputs devised to test a system"
              },
              {
                "label": "B",
                "text": "A set of test cases for a system"
              },
              {
                "label": "C",
                "text": "A story to be tested"
              },
              {
                "label": "D",
                "text": "The expected output of one test"
              }
            ],
            "answer": "B",
            "explanation": "A test suite is a set of test cases for a system. Test data are the inputs devised to test a system, a test scenario is a story to be tested, and a test case is a specification of the inputs and the expected output.",
            "difficulty": "Easy",
            "topic": "Terminology",
            "source": "Slide 13"
          },
          {
            "id": "MCQ-006",
            "question": "Unit testing should focus on testing what?",
            "options": [
              {
                "label": "A",
                "text": "The functionality of objects or methods"
              },
              {
                "label": "B",
                "text": "Component interfaces"
              },
              {
                "label": "C",
                "text": "Component interactions"
              },
              {
                "label": "D",
                "text": "The customer's real requirements"
              }
            ],
            "answer": "A",
            "explanation": "Unit testing should focus on testing the functionality of objects or methods. Component testing focuses on component interfaces, and system testing focuses on component interactions.",
            "difficulty": "Easy",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "MCQ-007",
            "question": "In automated unit testing, when is the test result reported as PASSED?",
            "options": [
              {
                "label": "A",
                "text": "When the test finishes without crashing"
              },
              {
                "label": "B",
                "text": "When the expected output is the same as the actual output"
              },
              {
                "label": "C",
                "text": "When the assertion evaluates to false"
              },
              {
                "label": "D",
                "text": "When the test was written before the code"
              }
            ],
            "answer": "B",
            "explanation": "The slides give two results: PASSED, when the expected output is the same as the actual output, and FAILED, when the expected output is different from the actual output.",
            "difficulty": "Easy",
            "topic": "Automated testing",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-008",
            "question": "Calling a binary search method with a parameter that is an unordered array is given as an example of which interface error?",
            "options": [
              {
                "label": "A",
                "text": "Interface misuse"
              },
              {
                "label": "B",
                "text": "Interface misunderstanding"
              },
              {
                "label": "C",
                "text": "Timing error"
              },
              {
                "label": "D",
                "text": "Parameter interface error"
              }
            ],
            "answer": "B",
            "explanation": "Interface misunderstanding is when a calling component embeds assumptions about the behaviour of the called component which are incorrect, and the slide's example is a binary search method called with an unordered array, where the search would then fail.",
            "difficulty": "Medium",
            "topic": "Interface errors",
            "source": "Slide 28"
          },
          {
            "id": "MCQ-009",
            "question": "In test-driven development, when do you move on to the next increment?",
            "options": [
              {
                "label": "A",
                "text": "When the design for the increment is complete"
              },
              {
                "label": "B",
                "text": "When the code that you have developed passes its test"
              },
              {
                "label": "C",
                "text": "When the whole system has been integrated"
              },
              {
                "label": "D",
                "text": "When the release testing team approves it"
              }
            ],
            "answer": "B",
            "explanation": "You develop code incrementally, along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test.",
            "difficulty": "Easy",
            "topic": "Test-driven development",
            "source": "Slide 32"
          },
          {
            "id": "MCQ-010",
            "question": "What is regression testing?",
            "options": [
              {
                "label": "A",
                "text": "Testing a system for the first time before release"
              },
              {
                "label": "B",
                "text": "Running all your tests after every change, to check that changes have not broken previously working code"
              },
              {
                "label": "C",
                "text": "Testing only the code that was changed"
              },
              {
                "label": "D",
                "text": "Testing the system in the user's own environment"
              }
            ],
            "answer": "B",
            "explanation": "Regression testing is running all your tests after every change, and it checks that changes have not broken previously working code. All tests are rerun every time a change is made, and they must run successfully before the change is committed.",
            "difficulty": "Easy",
            "topic": "Regression testing",
            "source": "Slide 35"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Software inspections do not require execution of a system.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that inspections do not require execution of a system, and that they may be applied to any representation of the system.",
            "difficulty": "Easy",
            "topic": "Software inspections",
            "source": "Slide 7"
          },
          {
            "id": "TF-002",
            "statement": "Inspections and testing are opposing verification techniques, so a project should choose one of them.",
            "answer": false,
            "correction": "Inspections and testing are complementary and not opposing verification techniques, and both should be used during the V&V process.",
            "explanation": "The slide is explicit that the two are complementary, because each covers something the other cannot: inspections reach the documents and the static representation, and testing exercises the running system.",
            "difficulty": "Easy",
            "topic": "Inspections and testing",
            "source": "Slide 9"
          },
          {
            "id": "TF-003",
            "statement": "Testing can show the presence of bugs but never their absence.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is Dijkstra's statement as quoted on the slide, and it is the reason testing is defined by its intention of finding errors rather than by proving correctness.",
            "difficulty": "Easy",
            "topic": "Program testing",
            "source": "Slide 11"
          },
          {
            "id": "TF-004",
            "statement": "Exhaustive testing tries to find all errors by using every possible input.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide defines exhaustive testing as a way of testing which tries to find all errors by using every possible input.",
            "difficulty": "Easy",
            "topic": "Exhaustive testing",
            "source": "Slide 31"
          },
          {
            "id": "TF-005",
            "statement": "Component testing should focus on testing component interactions.",
            "answer": false,
            "correction": "Component testing should focus on testing component interfaces. System testing should focus on testing component interactions.",
            "explanation": "The three levels each have their own focus: unit testing on functionality, component testing on interfaces, and system testing on interactions.",
            "difficulty": "Medium",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "TF-006",
            "statement": "In a manual testing process regression testing is expensive, but with automated testing it is simple and straightforward.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says exactly this, and adds that all tests are rerun every time a change is made and must run successfully before the change is committed.",
            "difficulty": "Easy",
            "topic": "Regression testing",
            "source": "Slide 35"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the difference between verification and validation, and say which is the more general process.",
            "modelAnswer": "Verification asks are we building the product right, and it means the software should conform to its specification. Validation asks are we building the right product, and it means the software should do what the user really requires. Validation is a more general process than verification. Together, verification and validation are intended to show that a system conforms to its specification and meets the requirements of the system customer, and they involve checking and review processes and system testing.",
            "keyPoints": [
              "Verification: are we building the product right, conformance to specification.",
              "Validation: are we building the right product, doing what the user requires.",
              "Validation is the more general process.",
              "V&V shows conformance to specification and meeting the customer's requirements."
            ],
            "difficulty": "Easy",
            "topic": "Verification and validation",
            "source": "Slides 4 and 5"
          },
          {
            "id": "ORAL-002",
            "question": "What are software inspections, and why are inspections and testing both needed?",
            "modelAnswer": "Software inspections involve people examining the source representation with the aim of discovering anomalies and defects. They do not require execution of a system, they may be applied to any representation of the system such as requirements, design or test data, and they are a very effective technique for discovering errors. Both are needed because inspections and testing are complementary and not opposing verification techniques: inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability. So both should be used during the V&V process.",
            "keyPoints": [
              "Inspections: people examine the representation, no execution needed.",
              "They apply to any representation and are very effective for finding errors.",
              "Inspections cannot check the customer's real requirements or non-functional characteristics.",
              "Inspections and testing are complementary; use both."
            ],
            "difficulty": "Medium",
            "topic": "Inspections and testing",
            "source": "Slides 6, 7 and 9"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the three levels of development testing and what each one focuses on.",
            "modelAnswer": "Development testing includes all testing activities carried out by the team developing the system, and it has three levels. Unit testing tests individual components in isolation, and it should focus on testing the functionality of objects or methods. Component testing is where several individual units are integrated to create composite components, and it should focus on testing component interfaces, because software components are often composite components accessed through a defined interface. System testing is where some or all of the components in a system are integrated and the system is tested as a whole, and it should focus on testing component interactions. System testing also differs from component testing because reusable and off-the-shelf components may be integrated at that stage, and because it is a collective rather than an individual process.",
            "keyPoints": [
              "Unit testing: individual components in isolation, functionality of objects or methods.",
              "Component testing: units integrated into components, focus on interfaces.",
              "System testing: the integrated system, focus on component interactions.",
              "System testing can involve bought-in components and is collective."
            ],
            "difficulty": "Medium",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "ORAL-004",
            "question": "What is test-driven development, and what are its benefits?",
            "modelAnswer": "Test-driven development is an approach to program development in which you inter-leave testing and code development. You develop code incrementally along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test. It was introduced as part of agile methods such as Extreme Programming, but it can also be used in plan-driven development processes. It has four benefits. Code coverage: every code segment written has at least one associated test, and code is tested as it is written so defects are discovered early. Regression testing: a regression test suite is developed incrementally as the program is developed. Simplified debugging: when a test fails it should be obvious where the problem lies, because the newly written code needs to be checked and modified. System documentation: the tests themselves are a form of documentation that describes what the code should be doing.",
            "keyPoints": [
              "Testing and code development are inter-leaved.",
              "Do not move on until the code passes its test.",
              "Benefits: code coverage, regression testing, simplified debugging, system documentation."
            ],
            "difficulty": "Medium",
            "topic": "Test-driven development",
            "source": "Slides 32 and 34"
          },
          {
            "id": "ORAL-005",
            "question": "What is regression testing, and how is debugging different from testing?",
            "modelAnswer": "Regression testing is running all your tests after every change, and it is testing the system to check that changes have not broken previously working code. In a manual testing process it is expensive, but with automated testing it is simple and straightforward: all tests are rerun every time a change is made to the program, and the tests must run successfully before the change is committed. Debugging is a different process from testing. Verification and validation is concerned with establishing the existence of defects in a program, while debugging is concerned with locating and repairing these errors, and it involves formulating a hypothesis about program behaviour and then testing these hypotheses to find the system error.",
            "keyPoints": [
              "Regression testing reruns all tests after every change.",
              "It checks that previously working code has not been broken.",
              "Cheap with automation; tests must pass before a change is committed.",
              "Testing establishes that defects exist; debugging locates and repairs them by testing hypotheses."
            ],
            "difficulty": "Medium",
            "topic": "Regression testing and debugging",
            "source": "Slides 35 and 36"
          }
        ]
      }
    }
  }
});
