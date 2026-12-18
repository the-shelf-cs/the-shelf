/* ==========================================================================
   SOFTWARE ENGINEERING
   Eight lectures, in the professor's order. Written to the rules in
   AUTHORING.md. Slide numbers are the PDF page numbers, counting the title
   page as page 1.

     Lecture 1  Lecture 1 - Software Engineering.pdf     42 slides
     Lecture 2  Software_Engineering_Week2_Amal_Lec.pdf  48 slides
     Lecture 3  Software_Engineering_Week3_Amal_Lec.pdf  42 slides
     Lecture 4  Lecture 4 - Software Engineering.pdf     82 slides
     Lecture 5  software_engineering_week5.pdf           62 slides
     Lecture 6  Software_Engineering_Week6.pdf           64 slides
     Lecture 7  Architecture design.pdf                  53 slides
     Lecture 8  software_testing.pdf                     37 slides
   ========================================================================== */
window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["software-engineering"] = {
  slug: "software-engineering",
  title: "Software Engineering",
  subtitle: "Introduction, processes, agile, requirements, business models, architecture, testing.",
  kicker: "Faculty of Computers and Information",
  accent: "#8a5a2b",
  description:
    "Eight lectures from the Software Engineering course: what software engineering is, the software process models, agile development with Extreme Programming and Scrum, requirements engineering from types and elicitation to specification, how requirements are written, checked and kept under control, the business model canvas and the models that put a system in context, architectural design and its patterns, and verification, validation and testing. Each lecture follows the professor's slide order and keeps his wording for his own questions.",
  order: 1,

  lectures: [
    /* ================================================================ 1 */
    {
      "title": "Introduction to Software Engineering",
      "summary": "What software and software engineering are, the attributes of good software, application types, ethics, the four process activities, and the three case studies.",
      "bigPicture": "This lecture opens the course. It defines software and software engineering, lists what makes software good, shows how many kinds of system there are, and introduces the professional and ethical side of the work. It then walks through the four activities every software process contains and closes with three case studies, the insulin pump, Mentcare and the weather station, that the course uses again later. It matters because every later chapter, processes, agile, requirements, modelling and architecture, builds on these definitions and these examples.",
      "sections": [
        {
          "heading": "Course outline and topics covered",
          "define": "The **course outline** on slide 2 lists the chapters of the course in the professor's order: Chapter 1 Introduction, Chapter 2 Software Processes, Chapter 3 Agile Software Development, Chapter 4 Requirements Engineering, Chapter 6 Business Model, Chapter 5 System Modeling, Chapter 6 Architectural Design, and Chapter 7 Design and Implementation.",
          "explain": "This lecture is Chapter 1. Slide 4 lists its three topics: **professional software development** (what is meant by software engineering), **software engineering ethics** (a brief introduction to the ethical issues that affect software engineering), and **case studies** (an introduction to three examples that are used in later chapters).",
          "example": "The outline gives the course a fixed path: processes first, then agile methods, then requirements, then modelling and architecture, then design and implementation. This lecture only sets up the vocabulary for that path.",
          "connect": "It is the entry point of the whole course, so nothing comes before it. The three topics on slide 4 become the three parts of the lecture below.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Chapter",
                "Title in the outline (slide 2)"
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
              "caption": "The outline exactly as slide 2 numbers it."
            },
            {
              "type": "note",
              "title": "Two chapter numbers",
              "source": "interpretation",
              "text": "The outline numbers Chapter 6 twice, as Business Model and as Architectural Design, and it lists Chapter 5 System Modeling after Chapter 6 Business Model. It is copied as printed and not renumbered."
            }
          ]
        },
        {
          "heading": "What software engineering is",
          "define": "**Software engineering** is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use.",
          "explain": "Slide 6 splits the definition in two. **Engineering discipline** means using appropriate theories and methods to solve problems, bearing in mind organizational and financial constraints. **All aspects of software production** means not just the technical process of development, but also project management and the development of tools, methods and so on to support software production.",
          "example": "A team that only writes code is doing programming. A team that also plans the budget, chooses a method, builds tools to support the work and keeps the system running after release is doing software engineering in the sense of this slide.",
          "connect": "This is the base definition. The next section defines the thing being engineered, software itself."
        },
        {
          "heading": "What is software, and generic versus bespoke products",
          "define": "**Software** is computer programs and associated documentation. Software products may be developed for a particular customer or for a general market. A **generic** product is developed to be sold to a range of different customers. A **bespoke (custom)** product is developed for a single customer according to their specification.",
          "explain": "Slide 7 shows the definition as a picture of a computer plus a stack of books: programs plus documentation. Slide 8 gives the two product kinds. Generic products are stand-alone systems marketed and sold to any customer who wishes to buy them, for example PC software such as graphics programs and project management tools, and software for specific markets such as appointments systems for dentists. Customized products are commissioned by a specific customer to meet their own needs, for example embedded control systems, air traffic control software and traffic monitoring systems.",
          "example": "A graphics program sold in a shop is generic. The software of an air traffic control centre, written to that centre's requirements, is customized.",
          "connect": "The difference matters most for who owns the specification, which is the next section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Kind",
                "Meaning",
                "Examples on slide 8"
              ],
              "rows": [
                [
                  "Generic products",
                  "Stand-alone systems marketed and sold to any customer who wishes to buy them.",
                  "PC software such as graphics programs and project management tools; software for specific markets such as appointments systems for dentists."
                ],
                [
                  "Customized products",
                  "Software commissioned by a specific customer to meet their own needs.",
                  "Embedded control systems, air traffic control software, traffic monitoring systems."
                ]
              ],
              "caption": "Slides 7 and 8. Slide 7 calls the second kind bespoke (custom); slide 8 calls it customized."
            }
          ]
        },
        {
          "heading": "Who owns the product specification",
          "define": "The **specification** is the statement of what the software should do. For **generic products** it is owned by the software developer, and decisions on software change are made by the developer. For **customized products** it is owned by the customer for the software, and the customer makes the decisions on the software changes that are required.",
          "explain": "Ownership decides who controls change. A developer of a generic product decides alone what to add or alter. In a customized product the developer builds what the customer's specification says and the customer approves changes.",
          "example": "If a dentist's appointment package needs a new report, the developer who sells it to many dentists decides whether to add it. If a customer's own air traffic system needs a new report, the customer decides.",
          "connect": "This follows from the two product kinds in the previous section and explains why requirements work is treated so carefully in the later chapters."
        },
        {
          "heading": "Essential attributes of good software",
          "define": "The slides name four essential attributes of good software: **maintainability**, **dependability and security**, **efficiency**, and **acceptability**.",
          "explain": "Maintainability: software should be written so that it can evolve to meet the changing needs of customers. This is a critical attribute because software change is an inevitable requirement of a changing business environment. Dependability and security: dependability includes reliability, security and safety, and malicious users should not be able to access or damage the system. Efficiency: software should not make wasteful use of system resources such as memory and processor cycles, so efficiency includes responsiveness, processing time and memory utilisation. Acceptability: software must be acceptable to the type of users for which it is designed, which means it must be understandable, usable and compatible with other systems that they use.",
          "example": "A system that is correct today but written so that nobody can change it fails the first attribute. A system that works but can be damaged by a malicious user fails the second.",
          "connect": "Slide 34 later repeats the same idea in the FAQ: good software delivers the required functionality and performance and is maintainable, dependable and usable.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Product characteristic",
                "Description"
              ],
              "rows": [
                [
                  "Maintainability",
                  "Software should be written in such a way so that it can evolve to meet the changing needs of customers. This is a critical attribute because software change is an inevitable requirement of a changing business environment."
                ],
                [
                  "Dependability and security",
                  "Software dependability includes a range of characteristics including reliability, security and safety. Malicious users should not be able to access or damage the system."
                ],
                [
                  "Efficiency",
                  "Software should not make wasteful use of system resources such as memory and processor cycles. Efficiency therefore includes responsiveness, processing time, memory utilisation, etc."
                ],
                [
                  "Acceptability",
                  "Software must be acceptable to the type of users for which it is designed. This means that it must be understandable, usable and compatible with other systems that they use."
                ]
              ],
              "caption": "Slides 10 and 11, in the professor's wording."
            }
          ]
        },
        {
          "heading": "Software engineering diversity and application types",
          "define": "**Software engineering diversity** is the fact that there are many different types of software system and no universal set of software techniques is applicable to all of them.",
          "explain": "The methods and tools used depend on the type of application being developed, the requirements of the customer and the background of the development team. Slides 13 and 14 list six application types: stand-alone applications, interactive transaction-based applications, embedded control systems, entertainment systems, data collection systems, and systems of systems.",
          "example": "An e-commerce web site is an interactive transaction-based application. The software inside an insulin pump is an embedded control system. A weather station that sends readings to another system is a data collection system.",
          "connect": "Diversity is the reason the next section can only give principles that hold for every type, not one method for all.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Application type",
                "Slide's description"
              ],
              "rows": [
                [
                  "Stand-alone applications",
                  "Application systems that run on a local computer, such as a PC. They include all necessary functionality and do not need to be connected to a network."
                ],
                [
                  "Interactive transaction-based applications",
                  "Applications that execute on a remote computer and are accessed by users from their own PCs or terminals. These include web applications such as e-commerce applications."
                ],
                [
                  "Embedded control systems",
                  "Software control systems that control and manage hardware devices. Numerically, there are probably more embedded systems than any other type of system."
                ],
                [
                  "Entertainment systems",
                  "Systems that are primarily for personal use and which are intended to entertain the user."
                ],
                [
                  "Data collection systems",
                  "Systems that collect data from their environment using a set of sensors and send that data to other systems for processing."
                ],
                [
                  "Systems of systems",
                  "Systems that are composed of a number of other software systems. Some of these may be generic software products, such as an ERP system."
                ]
              ],
              "caption": "Slides 13 and 14."
            }
          ]
        },
        {
          "heading": "Software engineering fundamentals",
          "define": "The **fundamentals** are the principles that apply to all types of software system, irrespective of the development techniques used.",
          "explain": "Slide 15 gives four. Systems should be developed using a managed and understood development process, and different processes are used for different types of software. Dependability and performance are important for all types of system. Understanding and managing the software specification and requirements, what the software should do, are important. Where appropriate, you should reuse software that has already been developed rather than write new software.",
          "example": "A game and a safety-critical controller use different processes, but both need a managed process, and both need their requirements understood.",
          "connect": "This answers the diversity problem of the previous section: techniques differ, but these four principles do not.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "Develop with a managed and understood development process.",
                "Dependability and performance are important for all types of system.",
                "Understand and manage the software specification and requirements.",
                "Reuse software that already exists, where appropriate."
              ]
            }
          ]
        },
        {
          "heading": "Software engineering ethics and professional responsibility",
          "define": "**Software engineering ethics** is the idea that software engineering involves wider responsibilities than simply the application of technical skills.",
          "explain": "Slide 17 says engineers must behave in an honest and ethically responsible way if they are to be respected as professionals, and that ethical behaviour is more than upholding the law: it involves following a set of principles that are morally correct. Slides 18 and 19 list four **issues of professional responsibility**. **Confidentiality**: respect the confidentiality of employers or clients whether or not a formal agreement has been signed. **Competence**: do not misrepresent your level of competence and do not knowingly accept work outside it. **Intellectual property rights**: know the local laws on patents, copyright and so on, and protect the intellectual property of employers and clients. **Computer misuse**: do not use technical skills to misuse other people's computers, which ranges from relatively trivial, such as game playing on an employer's machine, to extremely serious, such as dissemination of viruses.",
          "example": "An engineer who copies a client's private data to a personal laptop breaks confidentiality even if no contract says so. An engineer who accepts a task in a field they do not know breaks the competence rule.",
          "connect": "This is the second of the lecture's three topics. It stands apart from the technical sections that follow, which return to the software process.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Issue",
                "What engineers should do"
              ],
              "rows": [
                [
                  "Confidentiality",
                  "Normally respect the confidentiality of employers or clients, irrespective of whether or not a formal confidentiality agreement has been signed."
                ],
                [
                  "Competence",
                  "Not misrepresent their level of competence. Not knowingly accept work which is outwith their competence."
                ],
                [
                  "Intellectual property rights",
                  "Be aware of local laws governing the use of intellectual property such as patents and copyright, and ensure the intellectual property of employers and clients is protected."
                ],
                [
                  "Computer misuse",
                  "Not use technical skills to misuse other people's computers. Misuse ranges from trivial (game playing on an employer's machine) to extremely serious (dissemination of viruses)."
                ]
              ],
              "caption": "Slides 18 and 19."
            }
          ]
        },
        {
          "heading": "The four software process activities",
          "define": "A **software process** is a set of activities whose goal is the development or evolution of software. The generic activities in all software processes are **software specification**, **software development**, **software validation** and **software evolution**.",
          "explain": "Slide 20 defines each. Specification: customers and engineers define the software to be produced and the constraints on its operation. Development: the software is designed and programmed. Validation: the software is checked to ensure that it is what the customer requires. Evolution: the software is modified to reflect changing customer and market requirements. Slides 21, 24, 29 and 32 are divider slides that introduce each activity in turn: specification, design and implementation, validation, evolution.",
          "example": "For a clinic system: specification is agreeing what the system must do, development is building it, validation is checking it against what the clinic wanted, and evolution is changing it when the clinic's rules change.",
          "connect": "These four activities are the frame for the next four sections, which take them in order.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "**Software specification:** customers and engineers define the software and the constraints on its operation.",
                "**Software development:** the software is designed and programmed.",
                "**Software validation:** the software is checked to ensure it is what the customer requires.",
                "**Software evolution:** the software is modified to reflect changing customer and market requirements."
              ]
            }
          ]
        },
        {
          "heading": "Software specification and the requirements engineering process",
          "define": "**Software specification** is the process of establishing what services are required and the constraints on the system's operation and development.",
          "explain": "Slide 22 lists the **requirements engineering process** with three activities: **requirements elicitation and analysis**, which asks what the system stakeholders require or expect from the system; **requirements specification**, which defines the requirements in detail; and **requirements validation**, which checks the validity of the requirements. Slide 23 draws the process as a diagram.",
          "example": "In the diagram, elicitation and analysis produces system descriptions and feeds specification. Specification produces user and system requirements and feeds validation, and validation sends work back to specification. The system descriptions, the user and system requirements and validation all lead into the requirements document.",
          "connect": "This is the first of the four activities. Chapter 4 of the course takes it up in full detail.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 23 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-05/fig-01.png\" alt=\"The requirements engineering process: requirements elicitation and analysis, requirements specification and requirements validation, with arrows between them, and system descriptions and user and system requirements both leading to the requirements document\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The requirements engineering process as slide 23 draws it. Elicitation and analysis leads to system descriptions and to requirements specification. Specification leads to validation and to user and system requirements. Return arrows run from specification back to elicitation and from validation back to specification. System descriptions, user and system requirements and validation all lead into the requirements document."
            }
          ]
        },
        {
          "heading": "Software design and implementation",
          "define": "**Software design and implementation** is the process of converting the system specification into an executable system. **Software design** designs a software structure that realises the specification. **Implementation** translates that structure into an executable program.",
          "explain": "Slide 25 says the two activities are closely related and may be interleaved. Slide 27 lists four **design activities**: architectural design, database design, interface design, and component selection and design. Slide 28 adds that the software is implemented either by developing a program or programs or by configuring an application system, that programming is an individual activity with no standard process, and that **debugging** is the activity of finding program faults and correcting them.",
          "example": "A banking program needs an overall structure (architectural design), tables for accounts (database design), the agreed contract between its parts (interface design) and a choice between reusing a library or writing a component (component selection and design).",
          "connect": "Design takes the specification from the previous section as its input. Its output is what slide 26 shows, four specifications that implementation then turns into code.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 26 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-05/fig-02.png\" alt=\"A general model of the design process: platform information, requirements specification and data description feed the design activities architectural design, interface design, component design and database design, which produce system architecture, database specification, interface specification and component specification\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "A general model of the design process, slide 26. Three inputs, platform information, requirements specification and data description, feed four design activities, and the activities produce four outputs."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Design activity",
                "What it does (slide 27)"
              ],
              "rows": [
                [
                  "Architectural design",
                  "Identifies the overall structure of the system, the principal components (subsystems or modules), their relationships and how they are distributed."
                ],
                [
                  "Database design",
                  "Designs the system data structures and how these are to be represented in a database."
                ],
                [
                  "Interface design",
                  "Defines the interfaces between system components."
                ],
                [
                  "Component selection and design",
                  "Searches for reusable components. If unavailable, designs how it will operate."
                ]
              ],
              "caption": "Slide 27."
            }
          ]
        },
        {
          "heading": "Software validation and the testing stages",
          "define": "**Verification and validation (V & V)** is intended to show that a system conforms to its specification and meets the requirements of the system customer.",
          "explain": "It involves checking and review processes and system testing. **System testing** involves executing the system with test cases that are derived from the specification of the real data to be processed. Testing is the most commonly used V & V activity (slide 30). Slide 31 gives three **testing stages**: **component testing**, where individual components are tested independently and may be functions or objects; **system testing**, which tests the system as a whole; and **customer testing (acceptance testing)**, which tests with customer data to check that the system meets the customer's needs.",
          "example": "A function that adds two prices is tested alone first (component testing), then the whole shopping cart is tested (system testing), then the customer runs it with real orders (acceptance testing).",
          "connect": "Validation checks the work of the design and implementation section against the specification from the specification section, which closes the loop between them.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "**Component testing:** individual components are tested independently; components may be functions or objects.",
                "**System testing:** testing of the system as a whole.",
                "**Customer testing (acceptance testing):** testing with customer data to check that the system meets the customer's needs."
              ]
            }
          ]
        },
        {
          "heading": "Software evolution",
          "define": "**Software evolution** is changing the system in response to changing customer needs.",
          "explain": "Slide 33 states that software change is inevitable and gives five reasons: new requirements emerge when the software is used, the business environment changes, errors must be repaired, new computers and equipment are added to the system, and the performance or reliability of the system may have to be improved.",
          "example": "A shop adds a new payment method. The software must change, even though it was complete when delivered.",
          "connect": "This explains why maintainability, the first essential attribute, is called critical.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "New requirements emerge when the software is used.",
                "The business environment changes.",
                "Errors must be repaired.",
                "New computers and equipment are added to the system.",
                "The performance or reliability of the system may have to be improved."
              ]
            }
          ]
        },
        {
          "heading": "Frequently asked questions about software engineering",
          "define": "The **frequently asked questions** on slides 34 and 35 are the professor's summary of the lecture as nine question and answer pairs.",
          "explain": "The answers repeat earlier sections: software, attributes of good software, the definition of software engineering, and the four fundamental activities. They add five new points: the difference from computer science, the difference from system engineering, the key challenges, the costs, and the best techniques.",
          "example": "The answer on costs says roughly 60% of software costs are development costs and 40% are testing costs, and that for custom software, evolution costs often exceed development costs.",
          "connect": "This section collects the whole lecture in one table before the case studies begin.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Question",
                "Answer on the slides"
              ],
              "rows": [
                [
                  "What is software?",
                  "Computer programs and associated documentation. Software products may be developed for a particular customer or may be developed for a general market."
                ],
                [
                  "What are the attributes of good software?",
                  "Good software should deliver the required functionality and performance to the user and should be maintainable, dependable and usable."
                ],
                [
                  "What is software engineering?",
                  "An engineering discipline that is concerned with all aspects of software production."
                ],
                [
                  "What are the fundamental software engineering activities?",
                  "Software specification, software development, software validation and software evolution."
                ],
                [
                  "What is the difference between software engineering and computer science?",
                  "Computer science focuses on theory and fundamentals; software engineering is concerned with the practicalities of developing and delivering useful software."
                ],
                [
                  "What is the difference between software engineering and system engineering?",
                  "System engineering is concerned with all aspects of computer-based systems development including hardware, software and process engineering. Software engineering is part of this more general process."
                ],
                [
                  "What are the key challenges facing software engineering?",
                  "Coping with increasing diversity, demands for reduced delivery times and developing trustworthy software."
                ],
                [
                  "What are the costs of software engineering?",
                  "Roughly 60% of software costs are development costs, 40% are testing costs. For custom software, evolution costs often exceed development costs."
                ],
                [
                  "What are the best software engineering techniques and methods?",
                  "While all software projects have to be professionally managed and developed, different techniques are appropriate for different types of system. For example, games should always be developed using a series of prototypes whereas safety critical control systems require a complete and analyzable specification to be developed. You can't, therefore, say that one method is better than another."
                ]
              ],
              "caption": "Slides 34 and 35."
            },
            {
              "type": "note",
              "title": "What the 60 and 40 are a share of",
              "source": "interpretation",
              "text": "The slide does not say what the 60% development and 40% testing costs are a share of. The figures are given as printed."
            }
          ]
        },
        {
          "heading": "The three case studies",
          "define": "The lecture introduces three **case studies** that are used in later chapters: **a personal insulin pump**, **a mental health care patient management system (Mentcare)**, and **a wilderness weather station**.",
          "explain": "Slide 37 gives each in one line. The insulin pump is an embedded system used by diabetics to maintain blood glucose control. Mentcare is a system used to maintain records of people receiving care for mental health problems. The weather station is a data collection system that collects data about weather conditions in remote areas.",
          "example": "They are three different application types from the earlier list: an embedded control system, a medical information system, and a data collection system.",
          "connect": "They carry the diversity point from earlier into concrete cases. The next three sections take them one at a time.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Case study",
                "Kind of system (slide 37)"
              ],
              "rows": [
                [
                  "A personal insulin pump",
                  "An embedded system in an insulin pump used by diabetics to maintain blood glucose control."
                ],
                [
                  "A mental health care patient management system",
                  "Mentcare: a system used to maintain records of people receiving care for mental health problems."
                ],
                [
                  "A wilderness weather station",
                  "A data collection system that collects data about weather conditions in remote areas."
                ]
              ],
              "caption": "Slide 37."
            }
          ]
        },
        {
          "heading": "Case study: the insulin pump control system",
          "define": "The **insulin pump control system** collects data from a blood sugar sensor and calculates the amount of insulin required to be injected.",
          "explain": "Slide 38 gives its rules. The calculation is based on the rate of change of blood sugar levels. The system sends signals to a micro-pump to deliver the correct dose of insulin. It is a **safety-critical system**, because low blood sugars can lead to brain malfunctioning, coma and death, and high blood sugar levels have long-term consequences such as eye and kidney damage. Slide 39 shows the hardware architecture.",
          "example": "In the diagram on slide 39 the needle assembly connects into the pump, and the sensor and the clock feed the controller. The controller sends to the pump, the alarm and the two displays. The top band of the frame is the insulin reservoir and the bottom band is the power supply.",
          "connect": "This is the system on which dependability from the attributes section matters most, because a wrong dose harms a person.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 39 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-05/fig-03.png\" alt=\"Insulin pump hardware architecture: a sensor, needle assembly, pump, clock, controller, alarm and two displays inside a frame that has an insulin reservoir at the top and a power supply at the bottom\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The insulin pump hardware architecture, slide 39. The needle assembly points to the pump, the sensor and the clock point to the controller, and the controller points to the pump, the alarm, Display1 and Display2. The insulin reservoir is the top band of the frame and the power supply the bottom band."
            }
          ]
        },
        {
          "heading": "Case study: Mentcare",
          "define": "**Mentcare** is a patient information system to support mental health care. It is a medical information system that maintains information about patients suffering from mental health problems and the treatments that they have received.",
          "explain": "Slide 40 adds two facts. Most mental health patients do not require dedicated hospital treatment but need to attend specialist clinics regularly, where they can meet a doctor who has detailed knowledge of their problems. To make it easier for patients to attend, these clinics are not just run in hospitals: they may also be held in local medical practices or community centres.",
          "example": "A patient visits a clinic held in a community centre. The system must therefore keep their record available outside the hospital as well.",
          "connect": "Mentcare returns in the requirements chapters as the example for stakeholders, use cases and requirement statements."
        },
        {
          "heading": "Case study: the wilderness weather station",
          "define": "The **wilderness weather station** case is a government plan to deploy several hundred weather stations in remote areas of a country with large areas of wilderness.",
          "explain": "Slide 41 says the stations collect data from a set of instruments that measure temperature and pressure, sunshine, rainfall, wind speed and wind direction. Each station includes instruments that measure wind speed and direction, ground and air temperatures, barometric pressure and the rainfall over a 24-hour period. Each instrument is controlled by a software system that takes parameter readings periodically and manages the data collected from the instruments.",
          "example": "One instrument reads the air temperature at regular intervals and stores the readings for the station to send on.",
          "connect": "It is the data collection system from the application types list, and it completes the set of three cases."
        }
      ],
      "keyTerms": [
        {
          "term": "Software engineering",
          "definition": "An engineering discipline concerned with all aspects of software production, from system specification to maintaining the system after it is in use."
        },
        {
          "term": "Software",
          "definition": "Computer programs and associated documentation."
        },
        {
          "term": "Generic product",
          "definition": "A stand-alone system developed to be sold to a range of different customers; its specification is owned by the developer."
        },
        {
          "term": "Bespoke (customized) product",
          "definition": "Software developed for a single customer according to their specification; the customer owns the specification."
        },
        {
          "term": "Maintainability",
          "definition": "The attribute that software can evolve to meet the changing needs of customers."
        },
        {
          "term": "Dependability",
          "definition": "A range of characteristics including reliability, security and safety."
        },
        {
          "term": "Embedded control system",
          "definition": "A software control system that controls and manages hardware devices."
        },
        {
          "term": "System of systems",
          "definition": "A system composed of a number of other software systems, some of which may be generic products such as an ERP system."
        },
        {
          "term": "Software process",
          "definition": "A set of activities whose goal is the development or evolution of software."
        },
        {
          "term": "Software specification",
          "definition": "The process of establishing what services are required and the constraints on the system's operation and development."
        },
        {
          "term": "Verification and validation (V & V)",
          "definition": "Showing that a system conforms to its specification and meets the requirements of the system customer."
        },
        {
          "term": "Component testing",
          "definition": "Testing of individual components independently; components may be functions or objects."
        },
        {
          "term": "Acceptance testing",
          "definition": "Testing with customer data to check that the system meets the customer's needs; also called customer testing."
        },
        {
          "term": "Debugging",
          "definition": "The activity of finding program faults and correcting them."
        },
        {
          "term": "Safety-critical system",
          "definition": "A system whose failure can cause serious harm; the insulin pump is the lecture's example."
        }
      ],
      "oral": [
        {
          "concept": "What is software engineering?",
          "answer": "Software engineering is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use. It uses appropriate theories and methods to solve problems while bearing in mind organizational and financial constraints. It is not only the technical process of development, but also project management and the development of tools and methods that support production."
        },
        {
          "concept": "What is the difference between generic and customized software products?",
          "answer": "Generic products are stand-alone systems sold to any customer who wishes to buy them, and the developer owns the specification and decides on changes. Customized products are commissioned by a specific customer to meet their own needs, and the customer owns the specification and decides on changes. PC graphics programs are generic, and air traffic control software is customized."
        },
        {
          "concept": "What are the essential attributes of good software?",
          "answer": "There are four: maintainability, dependability and security, efficiency, and acceptability. Maintainability means the software can evolve to meet changing needs, which is critical because change is inevitable. Dependability includes reliability, security and safety, efficiency means no wasteful use of memory and processor cycles, and acceptability means it is understandable, usable and compatible with the systems users already use."
        },
        {
          "concept": "What are the four fundamental software process activities?",
          "answer": "They are software specification, software development, software validation and software evolution. Specification defines the software and its constraints, development designs and programs it, validation checks it is what the customer requires, and evolution modifies it as customer and market requirements change."
        },
        {
          "concept": "What are the professional responsibility issues in software engineering ethics?",
          "answer": "The slides give four: confidentiality, competence, intellectual property rights and computer misuse. Engineers should respect confidentiality even without a signed agreement, should not accept work outside their competence, should protect the intellectual property of employers and clients, and should not misuse other people's computers, from trivial game playing to spreading viruses."
        },
        {
          "concept": "What are the testing stages?",
          "answer": "There are three. Component testing tests individual components independently, system testing tests the system as a whole, and customer or acceptance testing uses customer data to check that the system meets the customer's needs."
        }
      ],
      "professorQuestions": [],      "recap": [
        "Software engineering covers all aspects of software production, from specification to maintenance after use.",
        "Software is programs plus documentation. Generic products are owned by the developer, customized products by the customer.",
        "The four essential attributes are maintainability, dependability and security, efficiency and acceptability.",
        "There is no universal technique. Six application types exist, but four fundamentals apply to all.",
        "Four ethical issues: confidentiality, competence, intellectual property rights, computer misuse.",
        "The four process activities are specification, development (design and implementation), validation and evolution.",
        "Testing stages: component, system, customer (acceptance).",
        "The case studies are the insulin pump (embedded, safety-critical), Mentcare (patient information) and the wilderness weather station (data collection)."
      ]
    },
    /* ================================================================ 2 */
    {
      "title": "Software Processes",
      "summary": "The software process, process models, the waterfall and V-models, incremental development and delivery, prototyping, reuse-oriented development, and the Rational Unified Process.",
      "bigPicture": "This lecture is about how software development is organised into a process. It defines the software process, names the process models, and then takes them one at a time: the waterfall model and its V-model view of testing, incremental development and delivery, prototyping, and reuse-oriented development. It ends with the Rational Unified Process, a modern process that combines aspects of the earlier models. It matters because the choice of process decides how change, risk, documentation and customer feedback are handled in a real project.",
      "sections": [
        {
          "heading": "Topics covered and the software process",
          "define": "The **software process** is a structured set of activities required to develop a software system.",
          "explain": "Slide 4 lists four activities: **specification**, defining what the system should do; **design and implementation**, defining the organization of the system and implementing it; **validation**, checking that it does what the customer wants; and **evolution**, changing the system in response to changing customer needs. Slide 3 lists the topics of the lecture: the waterfall, incremental development, prototyping and reuse-oriented models, and the Rational Unified Process as an example of a modern software process.",
          "example": "For a library system: specification says what loans and fines the system handles, design and implementation build it, validation checks it against the librarian's needs, and evolution adds a new rule next year.",
          "connect": "These four activities are the same four from Lecture 1. This lecture shows different ways to arrange them in time.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "**Specification:** defining what the system should do.",
                "**Design and implementation:** defining the organization of the system and implementing the system.",
                "**Validation:** checking that it does what the customer wants.",
                "**Evolution:** changing the system in response to changing customer needs."
              ]
            }
          ]
        },
        {
          "heading": "Software process models",
          "define": "A **software process model**, sometimes called a Software Development Life Cycle or SDLC model, is an abstract representation of a process.",
          "explain": "Slide 6 says a model presents a description of a process from some particular perspective. Slide 7 draws the most familiar process models as a diagram around the words Process models: the classical phase model (waterfall model), the iterative phase model (life cycle), the V model, the incremental model, prototyping (evolutionary SE), and the spiral model.",
          "example": "A waterfall model describes a process as a sequence of phases. An incremental model describes the same work as a series of versions. Both describe the same activities from different perspectives.",
          "connect": "This is the map of the lecture. The next sections take the models in the order the slides do.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 7 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-01.png\" alt=\"Process models drawn as a mind map: classical phase model (waterfall model), iterative phase model (life cycle), V model, incremental model, prototyping (evolutionary SE) and spiral model around the words Process models\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 7. The six process models the slide names."
            }
          ]
        },
        {
          "heading": "The waterfall model",
          "define": "The **waterfall model** has separate and distinct phases of specification and development.",
          "explain": "Slide 10 lists five identified phases: requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. In principle, a phase has to be complete before moving onto the next phase.",
          "example": "A team finishes the full requirements document before any design starts, and finishes the full design before any code is written.",
          "connect": "This is the first model and the base for the V-model and the problems in the next sections.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 9 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-02.png\" alt=\"The waterfall model: requirements definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance in a descending cascade with return lines to earlier phases\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The waterfall model, slide 9. The five phases step down from requirements definition to operation and maintenance. Lines from the bottom of the diagram run back up into the earlier phases."
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "Requirements analysis and definition",
                "System and software design",
                "Implementation and unit testing",
                "Integration and system testing",
                "Operation and maintenance"
              ]
            }
          ]
        },
        {
          "heading": "Waterfall model problems and applicability",
          "define": "The main **waterfall problem** is the difficulty of accommodating change after the process is underway.",
          "explain": "Slide 11 explains that the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. Therefore the model is only appropriate when the requirements are well-understood and changes will be fairly limited during the design process. Slide 12 says the model is mostly used for embedded systems where the software has to interface with hardware systems, critical systems where there is a need for extensive safety and security analysis of the software specification and design, and large systems engineering projects where a system is developed at several sites.",
          "example": "If the customer changes a requirement after implementation has started, the waterfall process has to return to a phase it has already closed.",
          "connect": "The problem is the reason the incremental model in a later section exists.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Applicable to (slide 12)",
                "Reason given"
              ],
              "rows": [
                [
                  "Embedded systems",
                  "The software has to interface with hardware systems."
                ],
                [
                  "Critical systems",
                  "There is a need for extensive safety and security analysis of the software specification and design."
                ],
                [
                  "Large systems engineering projects",
                  "A system is developed at several sites."
                ]
              ],
              "caption": "Slide 12."
            }
          ]
        },
        {
          "heading": "The V-model",
          "define": "The **V-model** shows the software validation activities that correspond to each stage of the waterfall process model.",
          "explain": "Slide 14 says that when a waterfall process is used, for example for critical systems development, testing is driven by a set of test plans. An independent team of testers works from these test plans, which have been developed from the system specification and design.",
          "example": "The acceptance test plan comes from the requirements specification, the system integration test plan from the system specification, and the sub-system integration test plan from the system design.",
          "connect": "This extends the waterfall model of the earlier section with the testing that matches each of its stages.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 14 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-03.png\" alt=\"The V-model: requirements specification, system specification, system design and detailed design across the top, with acceptance test plan, system integration test plan and sub-system integration test plan below, then module and unit code and test, sub-system integration test, system integration test, acceptance test and service\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The V-model, slide 14. The top row runs requirements specification, system specification, system design, detailed design. Each of the first three points down to a test plan: acceptance, system integration and sub-system integration. Detailed design leads to module and unit code and test, and the bottom row runs back through sub-system integration test, system integration test and acceptance test to service."
            }
          ]
        },
        {
          "heading": "Incremental development",
          "define": "**Incremental development** interleaves specification, development and validation. The system is developed as a series of versions (increments), with each version adding functionality to the previous version.",
          "explain": "Slides 16 and 17 state this. The diagram on slide 16 starts from an outline description. The concurrent activities specification, development and validation produce an initial version, intermediate versions and a final version.",
          "example": "The first version of an e-shop shows products. The next adds the cart. The next adds payment. Each is specified, built and validated in turn.",
          "connect": "This answers the waterfall problem: change is accepted because work is divided into increments.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 16 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-04.png\" alt=\"Incremental development: an outline description leads to the concurrent activities specification, development and validation, which produce an initial version, intermediate versions and a final version\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Incremental development, slide 16. The outline description enters the box of concurrent activities (specification, development and validation, linked by two-way arrows) and the box of versions shows the initial version, intermediate versions and final version."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Benefits (slide 18)",
                "Problems (slide 19)"
              ],
              "rows": [
                [
                  "The cost of accommodating changing customer requirements is reduced. The amount of analysis and documentation that has to be redone is much less than with the waterfall model.",
                  "The process is not visible. Managers need regular deliverables to measure progress. If systems are developed quickly, it is not cost-effective to produce documents that reflect every version of the system."
                ],
                [
                  "It is easier to get customer feedback on the development work that has been done. Customers can comment on demonstrations of the software and see how much has been implemented.",
                  "System structure tends to degrade as new increments are added. Unless time and money is spent on refactoring, regular change tends to corrupt its structure, and further changes become increasingly difficult and costly."
                ],
                [
                  "More rapid delivery and deployment of useful software to the customer is possible. Customers can use and gain value from the software earlier than with a waterfall process.",
                  ""
                ]
              ],
              "caption": "Slides 18 and 19. The third row has a benefit and no matching problem; the slides list two problems and three benefits."
            }
          ]
        },
        {
          "heading": "Incremental delivery",
          "define": "**Incremental delivery** breaks development and delivery down into increments, rather than delivering the system as a single delivery, with each increment delivering part of the required functionality.",
          "explain": "Slide 20 adds that user requirements are prioritised and the highest priority requirements are included in early increments. Slide 21 separates two terms. **Incremental development** develops the system in increments and evaluates each increment before proceeding to the next; it is the normal approach used in agile methods, with evaluation done by a user or customer proxy. **Incremental delivery** deploys an increment for use by end-users, which gives a more realistic evaluation about practical use of software. Slide 23 lists three advantages: early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.",
          "example": "A tax system delivers first the part that handles income, since it has the highest priority. Users work with it while the next increments are built.",
          "connect": "This builds on the previous section by moving from developing in increments to putting each increment in front of real users.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 22 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-05.png\" alt=\"Incremental delivery: define outline requirements, assign requirements to increments, design system architecture, develop system increment, validate increment, integrate increment, validate system, deploy increment, with system incomplete and system complete decisions leading back or to the final system\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Incremental delivery, slide 22. The top row runs define outline requirements, assign requirements to increments, design system architecture, develop system increment. The bottom row runs validate increment, integrate increment, validate system, deploy increment. After deploy increment, system incomplete goes back to develop system increment and system complete leads to the final system."
            }
          ]
        },
        {
          "heading": "Software prototyping",
          "define": "A **prototype** is an initial version of a system used to demonstrate concepts and try out design options.",
          "explain": "Slide 25 says a prototype can be used in the requirements engineering process to help with requirements elicitation and validation, and in design processes to explore options and develop a UI design. Slide 26 separates two kinds: **evolutionary prototyping**, where an initial prototype is produced and refined through a number of stages to the final system, and **throw-away prototyping**, a prototype that is usually a practical implementation of the system, produced to help discover requirements problems and then discarded, after which the system is developed using some other development process.",
          "example": "A screen mock-up of a booking form that the customer reviews and the team then discards is a throw-away prototype.",
          "connect": "Prototyping gives the requirements work in the earlier sections a way to be checked before the final system is built."
        },
        {
          "heading": "Evolutionary and throw-away prototyping: objectives and process",
          "define": "The **objective of evolutionary prototyping** is to deliver a working system to end-users, starting with the requirements which are best understood. The **objective of throw-away prototyping** is to validate or derive the system requirements, starting with the requirements which are poorly understood.",
          "explain": "Slide 27 draws the evolutionary process: develop an abstract specification, build the prototype system, use the prototype system, and ask whether the system is adequate. If not (N), the process returns to building the prototype. If yes, the system is delivered. Slide 29 gives four reasons to discard throw-away prototypes, because they are not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.",
          "example": "A prototype built quickly for a demo may be too slow for real data, and cannot be tuned. Rewriting it is cheaper than repairing it.",
          "connect": "This explains why the two kinds differ in which requirements they begin with.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 27 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-06.png\" alt=\"Evolutionary prototyping flow: develop abstract specification, build prototype system, use prototype system, then a System adequate decision with N returning to build prototype system and YES leading to deliver system\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Evolutionary prototyping, slide 27. N from System adequate goes back to Build prototype system. YES goes to Deliver system."
            },
            {
              "type": "p",
              "source": "lecture",
              "text": "The benefits of prototyping, from slide 30:"
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "Improved system usability.",
                "A closer match to users' real needs.",
                "Improved design quality.",
                "Improved maintainability.",
                "Reduced development effort."
              ]
            }
          ]
        },
        {
          "heading": "The reuse-oriented model",
          "define": "The **reuse-oriented model** is based on software reuse, where systems are integrated from existing components or COTS (Commercial-off-the-shelf) systems.",
          "explain": "Slide 34 lists advantages: it reduces the amount of software to be developed and so reduces cost and risks, and gives faster delivery and deployment of the system. It also lists disadvantages: requirements compromises are inevitable, so the system may not meet the real needs of users, and there is a loss of control over the evolution of reused system elements.",
          "example": "A team builds a shop by configuring an existing application system and adding a few components of its own instead of writing everything.",
          "connect": "This model reuses what the specification work of earlier models produced, and its disadvantages are the price of that saving.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 33 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-07.png\" alt=\"Reuse-oriented software engineering: requirements specification, software discovery and software evaluation, requirements refinement, then configure application system, adapt components or develop new components, leading to integrate system\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Reuse-oriented software engineering, slide 33. Requirements specification leads to software discovery and software evaluation, then requirements refinement. If an application system is available it is configured. If components are available they are adapted, otherwise new components are developed. Everything leads to integrate system."
            }
          ]
        },
        {
          "heading": "The Rational Unified Process: overview and perspectives",
          "define": "The **Rational Unified Process (RUP)** is a modern generic process that brings together aspects of the three generic process models discussed previously.",
          "explain": "Slide 36 says it is normally described from three perspectives: a **dynamic perspective** that shows phases over time, a **static perspective** that shows process activities, and a **practice perspective** that suggests good practice.",
          "example": "The dynamic perspective answers when the work happens, the static one what the work is, and the practice perspective how it should be done well.",
          "connect": "RUP draws on the waterfall, incremental and reuse models of the earlier sections.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Perspective",
                "What it shows"
              ],
              "rows": [
                [
                  "Dynamic",
                  "Phases over time."
                ],
                [
                  "Static",
                  "Process activities."
                ],
                [
                  "Practice",
                  "Good practice."
                ]
              ],
              "caption": "Slide 36."
            }
          ]
        },
        {
          "heading": "RUP phases and iteration",
          "define": "The RUP has four phases, **Inception**, **Elaboration**, **Construction** and **Transition**. Iteration is supported in two ways: **in-phase iteration** and **cross-phase iteration**.",
          "explain": "Slide 39 says each phase may be enacted in an iterative way with the results developed incrementally (in-phase iteration), and the whole set of phases may also be enacted incrementally (cross-phase iteration). Slide 37 shows the RUP phase model with core process workflows and core supporting workflows over the four phases and their iterations.",
          "example": "Construction may run through several iterations before the project moves to Transition, and the whole four-phase cycle may be repeated incrementally.",
          "connect": "This is the dynamic perspective from the previous section drawn in full.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 37 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-08.png\" alt=\"The RUP phase model: phases inception, elaboration, construction and transition across the top; core process workflows business modeling, requirements, analysis and design, implementation, test and deployment; core supporting workflows configuration and change management, project management and environment; iterations initial, elab 1, elab 2, const 1, const 2, const N, tran 1 and tran 2\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The RUP phase model, slide 37. The coloured shapes show how much effort each workflow takes in each phase. Iterations run along the bottom: Initial, Elab #1, Elab #2, Const #1, Const #2, Const #N, Tran #1, Tran #2."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 38 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-06/fig-09.png\" alt=\"Phase iteration over the four RUP phases: inception, elaboration, construction and transition, each with a loop, under a long arrow labelled phase iteration\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 38. A long arrow labelled Phase Iteration runs over the four phases. Each phase has a loop, and construction is drawn widest."
            }
          ]
        },
        {
          "heading": "RUP phases in detail",
          "define": "Each RUP phase has a goal. **Inception** establishes the business case for the system. **Elaboration** develops an understanding of the problem domain and the system architecture. **Construction** is system design, programming and testing. **Transition** moves the system from the development community to the user community and makes it work in a real environment.",
          "explain": "Slide 40, Inception: establish the business case, identify all external entities (people and systems) that will interact with the system, and assess the contribution that the system makes to the business. If the contribution is minor, the project may be cancelled after this phase. Slide 41, Elaboration: on completion you should have a requirements model for the system, which may be a set of UML use cases, an architectural description, and a development plan for the software. Slide 42, Construction: on completion you should have a working software system and associated documentation that is ready for delivery to users. Transition is the final phase of the RUP.",
          "example": "A project whose business case shows little benefit can end after Inception, before any real money is spent on construction.",
          "connect": "This is the detailed content of the four phases shown in the previous section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Phase",
                "Goal and result on completion"
              ],
              "rows": [
                [
                  "Inception",
                  "Establish the business case; identify all external entities; assess the contribution to the business. If minor, the project may be cancelled."
                ],
                [
                  "Elaboration",
                  "Understand the problem domain and the system architecture. Result: a requirements model, an architectural description and a development plan."
                ],
                [
                  "Construction",
                  "System design, programming and testing. Result: a working software system and documentation ready for delivery."
                ],
                [
                  "Transition",
                  "Moving the system from the development community to the user community and making it work in a real environment."
                ]
              ],
              "caption": "Slides 40 to 42."
            }
          ]
        },
        {
          "heading": "RUP static perspective: workflows",
          "define": "The **static perspective** of the RUP shows process activities, which the RUP calls **workflows**.",
          "explain": "Slides 44 and 45 list nine. Business modelling uses business use cases. Requirements identifies actors and develops use cases. Analysis and design creates and documents a design model. Implementation implements the components. Testing is iterative and carried out in conjunction with implementation. Deployment creates a product release, distributes it and installs it. Configuration and change management, project management, and environment are supporting workflows.",
          "example": "In one iteration of Construction the team may do analysis and design, implementation and testing together.",
          "connect": "These workflows are the horizontal rows of the phase model in the earlier section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Workflow",
                "Description"
              ],
              "rows": [
                [
                  "Business modelling",
                  "The business processes are modelled using business use cases."
                ],
                [
                  "Requirements",
                  "Actors who interact with the system are identified and use cases are developed to model the system requirements."
                ],
                [
                  "Analysis and design",
                  "A design model is created and documented."
                ],
                [
                  "Implementation",
                  "The components in the system are implemented."
                ],
                [
                  "Testing",
                  "Testing is an iterative process that is carried out in conjunction with implementation."
                ],
                [
                  "Deployment",
                  "A product release is created, distributed to users and installed in their workplace."
                ],
                [
                  "Configuration and change management",
                  "This supporting workflow managed changes to the system."
                ],
                [
                  "Project management",
                  "This supporting workflow manages the system development."
                ],
                [
                  "Environment",
                  "This workflow is concerned with making appropriate software tools available to the software development team."
                ]
              ],
              "caption": "Slides 44 and 45. Slide 45 says managed in the past tense."
            }
          ]
        },
        {
          "heading": "RUP practice perspective: good practice",
          "define": "The **practice perspective** of the RUP suggests good practice.",
          "explain": "Slide 47 lists six: develop software iteratively, manage requirements, use component-based architectures, visually model software, verify software quality, and control changes to software.",
          "example": "Using a component-based architecture is the practice that matches the reuse-oriented model, and controlling changes matches the configuration and change management workflow.",
          "connect": "It is the third perspective from the RUP overview and closes the lecture.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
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
          "definition": "A structured set of activities required to develop a software system."
        },
        {
          "term": "Software process model (SDLC)",
          "definition": "An abstract representation of a process, presented from some particular perspective."
        },
        {
          "term": "Waterfall model",
          "definition": "A process with separate and distinct phases of specification and development, where a phase has to be complete before the next begins."
        },
        {
          "term": "V-model",
          "definition": "A model showing the software validation activities that correspond to each stage of the waterfall process."
        },
        {
          "term": "Incremental development",
          "definition": "Specification, development and validation are interleaved, and the system is developed as a series of versions."
        },
        {
          "term": "Incremental delivery",
          "definition": "Deploying each increment for use by end-users, with the highest priority requirements in the early increments."
        },
        {
          "term": "Prototype",
          "definition": "An initial version of a system used to demonstrate concepts and try out design options."
        },
        {
          "term": "Evolutionary prototyping",
          "definition": "A prototype produced and refined through a number of stages to the final system."
        },
        {
          "term": "Throw-away prototyping",
          "definition": "A prototype produced to discover requirements problems, then discarded."
        },
        {
          "term": "COTS",
          "definition": "Commercial-off-the-shelf systems that are integrated into a system in reuse-oriented development."
        },
        {
          "term": "Rational Unified Process (RUP)",
          "definition": "A modern generic process that brings together aspects of the three generic process models and is described from three perspectives."
        },
        {
          "term": "Inception",
          "definition": "The RUP phase that establishes the business case for the system."
        },
        {
          "term": "Elaboration",
          "definition": "The RUP phase that develops an understanding of the problem domain and the system architecture."
        },
        {
          "term": "Construction",
          "definition": "The RUP phase of system design, programming and testing."
        },
        {
          "term": "Transition",
          "definition": "The RUP phase that moves the system from the development community to the user community."
        },
        {
          "term": "In-phase and cross-phase iteration",
          "definition": "Iterating inside each phase, and enacting the whole set of phases incrementally."
        }
      ],
      "oral": [
        {
          "concept": "What is the waterfall model, and what is its main problem?",
          "answer": "The waterfall model has separate and distinct phases of specification and development: requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. In principle a phase has to be complete before the next one starts. Its problem is that it is difficult to accommodate change after the process is underway, so it suits only well-understood requirements with limited change."
        },
        {
          "concept": "What is incremental development, and what are its benefits and problems?",
          "answer": "In incremental development, specification, development and validation are interleaved and the system is developed as a series of versions, each adding functionality. The benefits are a lower cost of changing requirements, easier customer feedback and more rapid delivery of useful software. The problems are that the process is not visible and that the system structure tends to degrade as increments are added."
        },
        {
          "concept": "What is the difference between evolutionary and throw-away prototyping?",
          "answer": "Evolutionary prototyping refines an initial prototype through stages into the final system, so it starts with the requirements which are best understood. Throw-away prototyping builds a prototype to validate or derive the requirements, starts with the requirements which are poorly understood, and then discards it, because it is not a good basis for a production system."
        },
        {
          "concept": "What is the reuse-oriented model?",
          "answer": "The reuse-oriented model integrates systems from existing components or COTS systems. Its advantages are less software to develop, lower cost and risk, and faster delivery. Its disadvantages are that requirements compromises are inevitable, so the system may not meet the real needs of users, and that control over the evolution of the reused elements is lost."
        },
        {
          "concept": "What are the four phases of the RUP?",
          "answer": "Inception establishes the business case, Elaboration develops an understanding of the problem domain and the architecture, Construction covers system design, programming and testing, and Transition moves the system to the user community. The phases are shown over time in the dynamic perspective, and each may iterate, which is in-phase iteration."
        },
        {
          "concept": "What are the three perspectives of the RUP?",
          "answer": "The dynamic perspective shows the phases over time. The static perspective shows the process activities, which are the workflows such as requirements, analysis and design, implementation and testing. The practice perspective suggests good practice, for example developing software iteratively and controlling changes to software."
        }
      ],
      "professorQuestions": [],      "recap": [
        "The software process is specification, design and implementation, validation and evolution.",
        "A process model is an abstract representation of a process from one perspective.",
        "Waterfall: separate phases, each complete before the next. It fits well-understood requirements and critical or large systems, and the V-model adds matching test plans.",
        "Incremental development interleaves specification, development and validation. It reduces the cost of change but hides progress and degrades structure.",
        "Incremental delivery puts each increment in users' hands, with the highest priority first.",
        "Prototypes: evolutionary ones become the system, throw-away ones are discarded after they clarify requirements.",
        "Reuse-oriented development integrates existing components or COTS, saving cost but compromising requirements and control.",
        "RUP: four phases (Inception, Elaboration, Construction, Transition), nine workflows, six good practices, with in-phase and cross-phase iteration."
      ]
    },
    /* ================================================================ 3 */
    {
      "title": "Agile Software Development",
      "summary": "Rapid software development, plan-driven versus agile, the agile manifesto and principles, Extreme Programming with user stories, refactoring, test-first development and pair programming, and Scrum.",
      "bigPicture": "This lecture is about agile software development, the family of methods that emerged in the late 1990s to reduce the delivery time of working software. You will learn how agile differs from plan-driven development, what the agile manifesto and principles say, how Extreme Programming (XP) works with user stories and its key practices, and how Scrum manages iterative development. It matters because agile methods are built on the incremental ideas of the previous lecture and they change how requirements, testing and project management are done.",
      "sections": [
        {
          "heading": "Topics covered and rapid software development",
          "define": "**Rapid software development** is the demand that rapid development and delivery is now often the most important requirement for software systems.",
          "explain": "Slide 3 lists three topics: agile methods, agile development techniques and agile project management. Slide 4 says agile development methods emerged in the late 1990s and their aim was to radically reduce the delivery time for working software systems.",
          "example": "A company that needs a working version of its system in weeks, not years, has a rapid development requirement.",
          "connect": "This lecture picks up from the incremental development of the previous lecture and applies it as a whole method."
        },
        {
          "heading": "Agile development",
          "define": "**Agile development** interleaves program specification, design and implementation. The system is developed as a series of versions or increments, with stakeholders involved in version specification and evaluation.",
          "explain": "Slide 5 adds two aims: deliver working software quickly, and keep documentation minimal, with the focus on working code.",
          "example": "A team releases a small working version, shows it to the stakeholders, and writes the next version from their feedback instead of writing a long document first.",
          "connect": "This is the first definition. The next section compares it with the approach it was a reaction to."
        },
        {
          "heading": "Plan-driven and agile development",
          "define": "**Plan-driven development** is an approach to software engineering based around separate development stages with the outputs to be produced at each of these stages planned in advance. In plan-driven development iteration occurs within activities. In **agile development** specification, design, implementation and testing are interleaved, and iteration occurs across activities.",
          "explain": "Slide 6 draws the difference. In plan-driven development, requirements engineering leads to requirements specification and then to design and implementation, and requirements change requests flow back to requirements engineering. In agile development, requirements engineering and design and implementation are drawn as two activities linked in both directions.",
          "example": "If a requirement changes in a plan-driven project, a change request goes back to requirements engineering. In an agile project the change is absorbed in the next increment of design and implementation.",
          "connect": "This is the central contrast of the lecture and the basis of the agile manifesto in the next section.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 6 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-01.png\" alt=\"Plan-based development: requirements engineering, requirements specification and design and implementation in a line with requirements change requests returning to requirements engineering; agile development: requirements engineering and design and implementation linked by curved arrows in both directions\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 6. Top: plan-based development, with a loop on requirements engineering, a loop on design and implementation and an arrow labelled requirements change requests returning to requirements engineering. Bottom: agile development, with requirements engineering and design and implementation joined by curved arrows in both directions."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Plan-driven development",
                "Agile development"
              ],
              "rows": [
                [
                  "Based around separate development stages, with the outputs of each stage planned in advance.",
                  "Specification, design, implementation and testing are interleaved."
                ],
                [
                  "Iteration occurs within activities.",
                  "Iteration occurs across activities."
                ]
              ],
              "caption": "Slide 7."
            }
          ]
        },
        {
          "heading": "Agile methods and the agile manifesto",
          "define": "**Agile methods** focus on the code rather than the design, are based on an iterative approach to software development, and are intended to deliver working software quickly. Their aim is to reduce overheads in the software process, for example by limiting documentation.",
          "explain": "Slide 10 gives the **agile manifesto** as four statements of the form X over Y: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan.",
          "example": "A team that chooses a short working demo for the customer instead of a long design document is choosing working software over comprehensive documentation.",
          "connect": "The manifesto is the statement of values behind the five principles in the next section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Agile manifesto, preferred",
                "over"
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
              "caption": "Slide 10."
            }
          ]
        },
        {
          "heading": "The principles of agile methods and where they apply",
          "define": "The slides give five **principles of agile methods**: **customer involvement**, **incremental delivery**, **people not process**, **embrace change** and **maintain simplicity**.",
          "explain": "Slide 12 says agile methods are applicable to a small or medium-sized product for sale, and to custom system development within an organization where there is a clear commitment from the customer to become involved in the development process.",
          "example": "A software house building a small mobile app for sale is a fit. A large system developed at several sites is not listed as a fit on the slide.",
          "connect": "The principles follow the manifesto, and the applicability slide limits where they should be used.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "Customer involvement",
                "Incremental delivery",
                "People not process",
                "Embrace change",
                "Maintain simplicity"
              ]
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Agile method applicability (slide 12)"
              ],
              "rows": [
                [
                  "A small or medium-sized product for sale."
                ],
                [
                  "Custom system development within an organization, where there is a clear commitment from the customer to become involved in the development process."
                ]
              ],
              "caption": "Slide 12."
            }
          ]
        },
        {
          "heading": "Agile process models",
          "define": "**Agile process models** are the named agile methods. Slide 13 lists six: Scrum, Crystal Methodologies, DSDM (Dynamic Software Development Method), Feature driven development (FDD), Lean software development, and Extreme Programming (XP).",
          "explain": "The slide only names them. The rest of the lecture takes two of them in detail: Extreme Programming for development techniques and Scrum for project management.",
          "example": "Scrum and XP are two choices from the same list and solve different parts of the problem.",
          "connect": "This is the bridge between the general ideas of agile methods and the two methods the lecture explains.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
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
          "heading": "Extreme Programming (XP)",
          "define": "**Extreme Programming (XP)** is a very influential agile method, developed in the late 1990s.",
          "explain": "Slide 15 says increments are delivered to customers every 2 weeks, and that all tests must be run for every build and the build is only accepted if tests run successfully.",
          "example": "A team delivers a new increment every two weeks. If one test fails in a build, the build is not accepted.",
          "connect": "XP is the first of the two agile methods the lecture explains. Its requirements work is user stories, the next section."
        },
        {
          "heading": "User stories for requirements and the XP release cycle",
          "define": "A **user story** is how user requirements are expressed in Extreme Programming. A customer or user is part of the XP team and is responsible for bringing system requirements to the team for implementation.",
          "explain": "Slide 16 says user requirements are expressed as user stories or scenarios, written on cards, and the development team break them down into implementation tasks. The customer chooses the stories for inclusion in the next release based on their priorities. Slide 17 draws the **XP release cycle**: select user stories for this release, break down stories to tasks, plan release, develop, integrate and test software, release software, evaluate system, and back to selecting stories.",
          "example": "The customer picks the 'log in' story for the next release. The team breaks it into tasks such as the form, the check and the error messages.",
          "connect": "This is the XP form of the requirements work of Lecture 1, tied to the release cycle.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 17 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-02.png\" alt=\"The XP release cycle: select user stories for this release, break down stories to tasks, plan release, develop, integrate and test software, release software, evaluate system, returning to select user stories\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The XP release cycle, slide 17. The cycle runs select user stories for this release, break down stories to tasks, plan release, develop/integrate/test software, release software, evaluate system, and returns to the first step."
            }
          ]
        },
        {
          "heading": "What a user story is, and acceptance criteria",
          "define": "A **user story** is a brief, simple requirement statement from a user's perspective. **Acceptance criteria** are conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder.",
          "explain": "Slide 18 shows the story template: As a <user role>, I want to <goal>, so that <desired benefit>. Slide 19 adds that acceptance criteria are a set of statements, each with a clear pass or fail result, that specify both functional requirements (for example minimal marketable functionality) and non-functional requirements (for example minimal quality). Slide 20 shows the template on a note, with an example: as an Account Manager I want a sales report of my account to be sent to my inbox daily so that I can monitor the sales progress of my customer portfolio, with three acceptance criteria.",
          "example": "The example's criteria are testable: the report is sent daily to the inbox, the report contains the stated sales details, and the report is in csv format. Each one either passes or fails.",
          "connect": "Acceptance criteria are what makes a story testable, which comes back as the T of INVEST below.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 18 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-03.png\" alt=\"Two index cards: one showing the user story template As a user role, I want to goal, so that desired benefit, and one labelled Acceptance Criteria\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 18. The story card carries the template As a <user role>, I want to <goal>, So that <desired benefit>. The second card is labelled Acceptance Criteria."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 19 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-04.png\" alt=\"Two handwritten index cards: a story card reading As a user I can login so that I can access my dashboard, and a card of acceptance criteria listing username at least 6 characters, password must contain number and capital letter, and lock out after 3 failed attempts\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 19. A handwritten story, As a user I can login so that I can access my dashboard, with three criteria on a second card: username at least 6 characters, password must contain number and capital letter, lock out after 3 failed attempts."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 20 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-05.png\" alt=\"A yellow note with the template As a role, I want goal, so that benefit and acceptance criteria, next to an example for an account manager wanting a daily sales report\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 20. The note shows the template and the example as the slide gives it: the account manager's sales report, with acceptance criteria 1. the report is sent daily to my inbox, 2. the report contains the following sales details, 3. the report is in csv format."
            },
            {
              "type": "note",
              "title": "Acceptance criteria on the slide",
              "source": "lecture",
              "text": "Acceptance Criteria are \"Conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder.\" They are a set of statements, each with a clear pass/fail result, that specify both functional (e.g., minimal marketable functionality) and non-functional (e.g., minimal quality) requirements."
            }
          ]
        },
        {
          "heading": "Examples of a user story card",
          "define": "The two examples on slides 21 and 22 show **the front and the back of a story card**.",
          "explain": "Slide 21, the front: story #0001 USER LOGIN with size Fibonacci size 3, the statement 'As a [registered user], I want to [log in], so I can [access subscriber content]', and a mock-up of a login form with notes on how each part behaves. Slide 22, the back, is headed Confirmation: 1. Success, a valid user logged in and referred to the home page, with 'Remember me' ticked storing a cookie or automatic login next time, and 'Remember me' not ticked forcing login next time. 2. Failure, with a message to display: email address in wrong format, unrecognised user name, incorrect password, service unavailable, or account has expired.",
          "example": "The back of the card is the acceptance criteria for the story on the front: one success scenario and one failure scenario with five different messages.",
          "connect": "This is the template from the previous section filled in as a real card.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 21 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-06.png\" alt=\"Front of a user story card: story number 0001 user login, size 3, the statement as a registered user I want to log in so I can access subscriber content, and a login form mock-up with annotations\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The front of the card, slide 21: #0001 USER LOGIN, size Fibonacci 3, the story statement, and a login form with Username, Password, Remember me and a Login button, with notes about validating the email format, authenticating against SRS using a new web service, going to the forgotten password page and displaying a message if not successful."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 22 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-07.png\" alt=\"Back of the user story card titled Confirmation: scenario 1 success with remember me ticked or not ticked, and scenario 2 failure with five different error messages\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The back of the card, slide 22: Confirmation, 1. Success (a. Remember me ticked, b. Remember me not ticked) and 2. Failure with messages a to e."
            }
          ]
        },
        {
          "heading": "INVEST in good user stories",
          "define": "**INVEST** is a checklist of six qualities of a good user story: **Independent**, **Negotiable**, **Valuable**, **Estimable**, **Small**, **Testable**.",
          "explain": "Slide 23 explains each. Independent: as independent as possible. Negotiable: a story is not a contract and not a detailed specification, but a reminder of features for the team to discuss and clarify near the time of development. Valuable: valuable to the user or owner, written in user language, features and not tasks. Estimable: enough detail for the development team to understand and estimate it. Small: not too small and not too big. Testable: worded so it can be tested, which is supported by the Confirmation.",
          "example": "'The system shall use a database' is a task and not a story. 'As a shopper I want to find an item by name' is a feature.",
          "connect": "The Testable quality links to the acceptance criteria and confirmation cards earlier.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Letter",
                "Quality",
                "Slide's meaning"
              ],
              "rows": [
                [
                  "I",
                  "Independent",
                  "User stories should be as independent as possible."
                ],
                [
                  "N",
                  "Negotiable",
                  "Not a contract and not a detailed specification; a reminder of features for the team to discuss and clarify near the time of development."
                ],
                [
                  "V",
                  "Valuable",
                  "Valuable to the user or owner, written in user language, features and not tasks."
                ],
                [
                  "E",
                  "Estimable",
                  "Enough detail for the development team to understand and estimate them."
                ],
                [
                  "S",
                  "Small",
                  "Not too small and not too big."
                ],
                [
                  "T",
                  "Testable",
                  "Worded in a way that is testable, supported by the Confirmation."
                ]
              ],
              "caption": "Slide 23."
            }
          ]
        },
        {
          "heading": "Story mapping",
          "define": "A **story map** arranges user stories on a board by the part of the product they belong to and by the release they will be delivered in.",
          "explain": "Slide 24 titled STORY MAPPING shows only a picture of a story map, with no explanatory text. In the picture, orange notes across the top name areas of an email application: Organize Email, Manage Email, Manage Calendar, Manage Contacts. Rows of yellow and blue story notes sit below, and blue horizontal lines separate them into Release 1, Release 2 and Release 3. The explanation of the layout is an Interpretation of the picture.",
          "example": "The first row of stories is delivered in Release 1, and the stories below it follow in Release 2 and Release 3.",
          "connect": "It extends user stories from single cards to a whole plan of releases, in line with incremental delivery from the previous lecture.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 24 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-08.png\" alt=\"A story map: orange notes Organize Email, Manage Email, Manage Calendar and Manage Contacts across the top, rows of story notes below, separated by lines into Release 1, Release 2 and Release 3\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 24. The story map example. The slide credits it as an example story map created by Steve Rogalsky."
            }
          ]
        },
        {
          "heading": "XP key practices",
          "define": "The **XP key practices** are six: user stories for specification, refactoring, test-first development, pair programming, collective ownership and on-site customer.",
          "explain": "Slide 25 lists all six with refactoring highlighted. Slides 29 and 31 repeat the list shortened to four, with test-first development and pair programming highlighted in turn. The slides explain four of them, refactoring, test-first development and pair programming (and user stories earlier). Collective ownership and on-site customer are listed but have no slide of their own.",
          "example": "Slides 26 to 28 explain refactoring, slide 30 test-first development and slide 32 pair programming, as the sections below do.",
          "connect": "These practices are how XP puts the incremental and test-driven ideas into everyday work.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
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
          "heading": "Refactoring",
          "define": "**Refactoring** is code improvement to make changes easier when they have to be implemented.",
          "explain": "Slide 26 says the programming team look for possible software improvements and make them. This improves the understandability of the software and so reduces the need for documentation. Changes are easier to make because the code is well-structured and clear. Slide 27 gives two examples: reorganization of a class hierarchy to remove duplicate code, and tidying up and renaming attributes and methods to make them easier to understand. Slide 28 shows the refactoring **Pull Up Field**: two subclasses have the same field, and it is refactored by moving the field to the superclass.",
          "example": "In the slide's diagram, Salesman and Engineer both have a name field. After the refactoring the field is in Employee and the two subclasses no longer have it.",
          "connect": "Refactoring is the XP answer to the structure degradation that slide 19 of Lecture 2 names as a problem of incremental development.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 28 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-09.png\" alt=\"Pull Up Field refactoring: on the left, Employee with no fields and subclasses Salesman and Engineer each with a name field; an arrow; on the right, Employee with the name field and Salesman and Engineer without it\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Pull Up Field, slide 28. Before (left): Employee is empty and both Salesman and Engineer have name. After (right): name is in Employee."
            }
          ]
        },
        {
          "heading": "Test-first development",
          "define": "**Test-first development** means writing the tests before the code. Testing is central to XP and the program is tested after every change has been made.",
          "explain": "Slide 30 lists three XP testing features: test-first development, incremental test development from scenarios, and user involvement in test development and validation.",
          "example": "A developer writes the check that a user can log in with a valid password, sees it fail, then writes the code that makes it pass.",
          "connect": "Test-first development connects to the rule on slide 15 that a build is only accepted if all tests run successfully.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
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
          "heading": "Pair programming",
          "define": "In **pair programming**, programmers sit together at the same computer to develop the software.",
          "explain": "Slide 32 adds three points. Pairs are created dynamically so that all team members work with each other during the development process. The sharing of knowledge that happens during pair programming is very important as it reduces the overall risks to a project when team members leave. It encourages refactoring, as the whole team can benefit from improving the system code.",
          "example": "If one developer leaves, the knowledge of the code is not lost, because the others have already worked with them in pairs.",
          "connect": "It is the last XP practice in the lecture, and it supports refactoring."
        },
        {
          "heading": "Agile project management",
          "define": "The principal responsibility of software project managers is to manage the project so that the software is delivered on time and within the planned budget for the project.",
          "explain": "Slide 34 says the standard approach to project management is plan-driven: managers draw up a plan showing what should be delivered, when it should be delivered and who will work on the project deliverables. **Agile project management** requires a different approach, which is adapted to incremental development.",
          "example": "A plan-driven manager has a schedule of deliverables. An agile manager manages the cycle by which each increment is produced.",
          "connect": "This opens the second part of the lecture, which is about Scrum."
        },
        {
          "heading": "Scrum: phases and framework",
          "define": "**Scrum** is an agile method that focuses on managing iterative development.",
          "explain": "Slide 35 says there are three phases. The initial phase is an **outline planning phase** where the general objectives for the project are established. This is followed by a series of **sprint cycles**, where each cycle develops an increment of the system. The **project closure** phase wraps up the project and completes required documentation such as system help frames and user manuals. Slide 36 shows the Scrum framework as a picture.",
          "example": "A team plans the aims of a project, runs a series of sprints, and then writes the user manual at closure.",
          "connect": "The picture shows the roles and artefacts explained one by one in the next two sections.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 36 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-07/fig-10.png\" alt=\"The Agile Scrum Framework at a Glance: product owner, the team, product backlog, sprint planning meeting, sprint backlog, a 1 to 4 week sprint with a daily scrum meeting every 24 hours, burndown charts, scrum master, sprint review, finished work and sprint retrospective\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The Agile Scrum Framework at a Glance, slide 36 (repeated on slide 41). Inputs from executives, team, stakeholders, customers and users go to the product owner. The product backlog feeds the sprint planning meeting and the sprint backlog, and a 1 to 4 week sprint with a daily scrum meeting every 24 hours produces finished work, followed by a sprint review and a sprint retrospective."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Scrum phase (slide 35)",
                "What it does"
              ],
              "rows": [
                [
                  "Outline planning",
                  "Establish the general objectives for the project."
                ],
                [
                  "Sprint cycles",
                  "Each cycle develops an increment of the system."
                ],
                [
                  "Project closure",
                  "Wrap up the project and complete required documentation such as system help frames and user manuals."
                ]
              ],
              "caption": "Slide 35."
            }
          ]
        },
        {
          "heading": "Scrum roles: product owner, product backlog, the team and the daily meeting",
          "define": "The **product owner** is an individual, or possibly a small group, whose job is to identify product requirements, prioritize these for development, and continuously review the product backlog to ensure the project continues to meet critical business needs. The **product backlog** is a list of 'to do' items which the Scrum team must develop, with definitions for the software requirements. The **team** is a self-organizing group of software developers, no more than 7 people, responsible for developing the software.",
          "explain": "Slide 37 adds that the product owner can be a customer but might also be a product manager. Slide 39 adds a **daily meeting** of the Scrum team that reviews progress and prioritizes work to be done that day. Ideally this is a short face-to-face meeting that includes the whole team.",
          "example": "The product owner puts 'export report' at the top of the backlog. The team of five takes it in the next sprint and reports daily on progress.",
          "connect": "The owner fills the backlog, the team builds from it, and the next section adds the person who keeps the process running.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Item",
                "What the slide says"
              ],
              "rows": [
                [
                  "Product owner",
                  "Identifies product requirements, prioritizes them for development, and continuously reviews the product backlog. Can be a customer or a product manager."
                ],
                [
                  "Product backlog",
                  "A list of 'to do' items which the Scrum team must develop. Definitions for the software requirements."
                ],
                [
                  "The team",
                  "A self-organizing group of software developers, no more than 7 people, responsible for developing the software."
                ],
                [
                  "Daily meeting",
                  "Reviews progress and prioritizes work to be done that day; ideally a short face-to-face meeting that includes the whole team."
                ]
              ],
              "caption": "Slides 37 to 39."
            }
          ]
        },
        {
          "heading": "The Scrum master",
          "define": "The **Scrum master** is a person who arranges daily meetings, tracks the backlog of work to be done, records decisions, measures progress against the backlog, and communicates with customers and management outside of the team.",
          "explain": "Slide 40 lists these five tasks. The Scrum master looks after the process and the communication outside the team, while the product owner decides what is built.",
          "example": "After the daily meeting the Scrum master records a decision to move a task to the next sprint, and updates the progress against the backlog.",
          "connect": "The Scrum master completes the set of roles from the previous section: product owner, team and Scrum master.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "Arranges daily meetings",
                "Tracks the backlog of work to be done",
                "Records decisions",
                "Measures progress against the backlog",
                "Communicates with customers and management outside of the team"
              ]
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Agile development",
          "definition": "Development in which specification, design, implementation and testing are interleaved and the system is delivered as increments."
        },
        {
          "term": "Plan-driven development",
          "definition": "Development based around separate stages whose outputs are planned in advance; iteration occurs within activities."
        },
        {
          "term": "Agile manifesto",
          "definition": "Four value statements: individuals and interactions, working software, customer collaboration, responding to change, each over its counterpart."
        },
        {
          "term": "Extreme Programming (XP)",
          "definition": "A very influential agile method from the late 1990s that delivers increments every 2 weeks and accepts a build only if all tests run."
        },
        {
          "term": "User story",
          "definition": "A brief, simple requirement statement from a user's perspective, written on a card."
        },
        {
          "term": "Acceptance criteria",
          "definition": "Conditions a software product must satisfy to be accepted; each with a clear pass or fail result."
        },
        {
          "term": "INVEST",
          "definition": "Independent, Negotiable, Valuable, Estimable, Small, Testable: the qualities of a good user story."
        },
        {
          "term": "Story map",
          "definition": "A picture that arranges user stories by area and by release."
        },
        {
          "term": "Refactoring",
          "definition": "Code improvement to make changes easier when they have to be implemented."
        },
        {
          "term": "Pull Up Field",
          "definition": "A refactoring where a field that two subclasses share is moved to the superclass."
        },
        {
          "term": "Test-first development",
          "definition": "Writing tests before the code; the program is tested after every change."
        },
        {
          "term": "Pair programming",
          "definition": "Programmers sitting together at the same computer to develop software, in dynamically formed pairs."
        },
        {
          "term": "Scrum",
          "definition": "An agile method that focuses on managing iterative development."
        },
        {
          "term": "Sprint",
          "definition": "A Scrum cycle in which each cycle develops an increment of the system."
        },
        {
          "term": "Product owner",
          "definition": "The person who identifies and prioritizes product requirements and reviews the product backlog."
        },
        {
          "term": "Product backlog",
          "definition": "A list of 'to do' items which the Scrum team must develop."
        },
        {
          "term": "Scrum master",
          "definition": "The person who arranges daily meetings, tracks the backlog, records decisions, measures progress and communicates outside the team."
        }
      ],
      "oral": [
        {
          "concept": "What is the difference between plan-driven and agile development?",
          "answer": "Plan-driven development is based on separate development stages with the outputs of each stage planned in advance, and iteration occurs within activities. In agile development specification, design, implementation and testing are interleaved, and iteration occurs across activities. Agile methods focus on the code rather than the design and aim to deliver working software quickly."
        },
        {
          "concept": "What does the agile manifesto say?",
          "answer": "It values individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The principles that follow from it are customer involvement, incremental delivery, people not process, embracing change and maintaining simplicity."
        },
        {
          "concept": "What is a user story, and what are acceptance criteria?",
          "answer": "A user story is a brief, simple requirement statement from a user's perspective, in the form: as a user role, I want to goal, so that desired benefit. Acceptance criteria are conditions that a product must satisfy to be accepted, each with a clear pass or fail result, covering functional and non-functional requirements. In XP, stories are written on cards and the customer chooses them for the next release."
        },
        {
          "concept": "What does INVEST stand for?",
          "answer": "It stands for Independent, Negotiable, Valuable, Estimable, Small and Testable. A good story is as independent as possible, is a reminder to discuss and not a contract, is valuable to the user, has enough detail to estimate, is not too big or too small, and is worded so that it can be tested."
        },
        {
          "concept": "What are refactoring, test-first development and pair programming?",
          "answer": "Refactoring is improving code to make changes easier, for example moving a shared field up to a superclass. Test-first development means tests are central and the program is tested after every change, with user involvement in test development. In pair programming two programmers work at the same computer, pairs change dynamically, and sharing knowledge reduces the risk when team members leave."
        },
        {
          "concept": "How does Scrum organise a project?",
          "answer": "Scrum has three phases: outline planning, a series of sprint cycles where each develops an increment, and project closure. The product owner identifies and prioritizes requirements in the product backlog, the self-organizing team of no more than 7 people develops the software, and the Scrum master arranges the daily meetings, tracks the backlog, records decisions and communicates outside the team."
        }
      ],
      "professorQuestions": [],      "recap": [
        "Agile methods emerged in the late 1990s to cut delivery time. They interleave specification, design, implementation and testing and keep documentation minimal.",
        "Plan-driven development iterates within activities. Agile development iterates across activities.",
        "The manifesto prefers individuals and interactions, working software, customer collaboration and responding to change.",
        "Five principles: customer involvement, incremental delivery, people not process, embrace change, maintain simplicity.",
        "XP delivers increments every 2 weeks and accepts a build only if all tests run successfully.",
        "A user story is As a role, I want a goal, so that a benefit. Acceptance criteria have a clear pass or fail. INVEST checks a good story.",
        "Refactoring, test-first development and pair programming are XP practices. Pull Up Field moves a shared field to the superclass.",
        "Scrum has outline planning, sprint cycles and project closure, with a product owner, a team of up to 7 people and a Scrum master."
      ]
    },
    /* ================================================================ 4 */
    {
      "title": "Requirements Engineering: Types, Elicitation and Specification",
      "summary": "Functional and non-functional requirements, user and system requirements, stakeholders, the elicitation techniques, how requirements are specified, the requirements document, validation and management.",
      "bigPicture": "This lecture is about requirements engineering: finding out what a system must do and the constraints it works under, and writing it down so that others can check it. You will learn the types of requirement (functional and non-functional, user and system), who the stakeholders are, the techniques used to elicit requirements, the ways of writing a specification, the structure of the requirements document, and how requirements are validated and managed. It matters because every later stage of development is measured against the requirements, and a requirement that is wrong or missing is the most expensive kind of mistake to find late.",
      "sections": [
        {
          "heading": "Topics covered and what requirements are",
          "define": "**Requirements** are the descriptions of the system services and constraints that are generated during the requirements engineering process. The **requirements engineering process** is the process of establishing the services that the customer requires from a system and the constraints under which it operates and is developed.",
          "explain": "Slide 3 lists five topics: functional and non-functional requirements, user and system requirements, requirements engineering processes, requirements elicitation, and requirements specification. Slide 5 gives the two definitions above.",
          "example": "'A user shall be able to search the appointments lists' is a service. 'The system shall be available Monday to Friday' is a constraint.",
          "connect": "These two definitions are the base for everything that follows.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Topic (slide 3)"
              ],
              "rows": [
                [
                  "Functional and non-functional requirements"
                ],
                [
                  "User and system requirements"
                ],
                [
                  "Requirements engineering processes"
                ],
                [
                  "Requirements elicitation"
                ],
                [
                  "Requirements specification"
                ]
              ],
              "caption": "Slide 3."
            }
          ]
        },
        {
          "heading": "Functional requirements",
          "define": "**Functional requirements** are the specific services or functions the system must provide. They are the software functionality that the developers must build into the product to enable users to accomplish their tasks.",
          "explain": "Slide 6 draws requirements splitting into Functional and Non-functional, with Functional highlighted. Slide 8 gives three examples for the MHC-PMS (Mental Health Care Patient Management System): a user shall be able to search the appointments lists for all clinics; the system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day; each staff member using the system shall be uniquely identified by his or her 8-digit employee number.",
          "example": "The second example is a function: every day, for each clinic, produce a list. The third is a rule about how staff are identified.",
          "connect": "Functional requirements are one half of the split. The next section gives the other half.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 6 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-01.png\" alt=\"Requirements split into Functional and Non-functional, with Functional highlighted by a dark border\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 6. Requirements at the top, with two branches: Functional (outlined) and Non-functional. Slide 9 repeats the diagram with Non-functional outlined."
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "A user shall be able to search the appointments lists for all clinics.",
                "The system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day.",
                "Each staff member using the system shall be uniquely identified by his or her 8-digit employee number."
              ]
            }
          ]
        },
        {
          "heading": "Non-functional requirements",
          "define": "**Non-functional requirements** define system properties and constraints, such as performance, reliability, security and usability.",
          "explain": "Slide 10 adds that **process requirements** may also be specified: the system must run on a certain platform or operating system, must be written in a certain programming language, or follow a certain development method. It also says non-functional requirements may be more critical than functional requirements: if they are not met, the system may be useless.",
          "example": "A system with every function but a response time of one minute may be unusable. It fails a non-functional requirement.",
          "connect": "This is the second half of the split, and the next section classifies it.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "Performance",
                "Reliability",
                "Security",
                "Usability"
              ]
            }
          ]
        },
        {
          "heading": "Types of non-functional requirements and examples",
          "define": "The slides classify non-functional requirements into three groups: **product requirements**, **organizational requirements** and **external requirements**.",
          "explain": "Slide 11 draws a tree under Non-functional requirements. Product requirements lead to usability, efficiency, reliability and portability requirements, and efficiency leads to performance and space requirements. Organizational requirements lead to delivery, implementation and standards requirements. External requirements lead to interoperability, ethical and legislative requirements, with privacy and safety requirements at the bottom right. Slide 12 gives one example of each group for the MHC-PMS.",
          "example": "Availability Monday to Friday is a product requirement. Authenticating with a health authority identity card is an organizational requirement. Following the privacy provisions of a standard is an external requirement.",
          "connect": "These examples are non-functional versions of the functional examples of the previous section.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 11 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-02.png\" alt=\"Tree of non-functional requirements: product, organizational and external requirements, with efficiency, reliability, portability, usability, delivery, implementation, standards, interoperability, ethical, legislative, performance, space, privacy and safety requirements below\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 11. Three branches under Non-functional requirements: product, organizational and external, with the boxes listed on the slide below them."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Group",
                "Example for the MHC-PMS (slide 12)"
              ],
              "rows": [
                [
                  "Product requirement",
                  "The MHC-PMS shall be available to all clinics during normal working hours (Mon-Fri, 08.30-17.30). Downtime within normal working hours shall not exceed five seconds in any one day."
                ],
                [
                  "Organizational requirement",
                  "Users of the MHC-PMS system shall authenticate themselves using their health authority identity card."
                ],
                [
                  "External requirement",
                  "The system shall implement patient privacy provisions as set out in HStan-03-2006-priv."
                ]
              ],
              "caption": "Slide 12."
            }
          ]
        },
        {
          "heading": "Metrics for specifying non-functional requirements",
          "define": "A **metric** is a measure that makes a non-functional requirement testable.",
          "explain": "Slide 13 gives four properties and their measures. **Speed**: processed transactions per second and user or event response time. **Ease of use**: training time and number of help frames. **Reliability**: mean time to failure and rate of failure occurrence. **Robustness**: time to restart after failure, percentage of events causing failure and probability of data corruption on failure.",
          "example": "'Fast' cannot be tested. 'Processes 100 transactions per second' can.",
          "connect": "Metrics are what turn a goal into a verifiable requirement, which the next section explains.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Property",
                "Measure"
              ],
              "rows": [
                [
                  "Speed",
                  "Processed transactions/second; user/event response time"
                ],
                [
                  "Ease of use",
                  "Training time; number of help frames"
                ],
                [
                  "Reliability",
                  "Mean time to failure; rate of failure occurrence"
                ],
                [
                  "Robustness",
                  "Time to restart after failure; percentage of events causing failure; probability of data corruption on failure"
                ]
              ],
              "caption": "Slide 13."
            }
          ]
        },
        {
          "heading": "Goals and verifiable non-functional requirements",
          "define": "A **goal** is a general intention of the user, such as ease of use. A **verifiable non-functional requirement** is a statement using some measure that can be objectively tested.",
          "explain": "Slide 14 gives the same requirement in both forms. The goal a manager might state: the system should be easy to use by medical staff and should be organized in such a way that user errors are minimized. The testable rewrite: medical staff shall be able to use all the system functions after four hours of training; after this training, the average number of errors made by experienced users shall not exceed two per hour of system use.",
          "example": "The first sentence cannot be marked pass or fail. The second can, using training time and errors per hour from the metrics table.",
          "connect": "This connects the metrics to verifiability, which returns in requirements validation.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Form",
                "Statement (slide 14)"
              ],
              "rows": [
                [
                  "Goal",
                  "The system should be easy to use by medical staff and should be organized in such a way that user errors are minimized."
                ],
                [
                  "Verifiable non-functional requirement",
                  "Medical staff shall be able to use all the system functions after four hours of training. After this training, the average number of errors made by experienced users shall not exceed two per hour of system use."
                ]
              ],
              "caption": "Slide 14."
            }
          ]
        },
        {
          "heading": "Example: the online shopping cart application",
          "define": "The slides use an **online shopping cart application** to show both requirement types. Its users, by role, are customers (users) and the administrator (owner).",
          "explain": "Slides 17 and 18 give the functional requirements. Users shall be able to view categories on the home page, view items in different categories, add items to the cart, view more information about an item before adding it, view the items added, and delete items from the cart; they shall login or register using the authentication form, and shall not login or register if the information is incomplete or invalid. The administrator shall be able to view all users' information that completes the order form and checkout process, add new items to the list of shopping items, modify or update an item's price and description, and delete items from the main page. Slide 19 gives the non-functional ones: hardware limitation of 128 MB of RAM and a 32-MB hard-disc drive, an initial desktop application for a small set of users to test, a build in Java and JavaScript, fewer than 5 seconds to add an item to the cart or to view information about an item, authorized-user access, and a user specific interface based on the user type.",
          "example": "'Fewer than 5 seconds' is a non-functional requirement with a metric. 'Delete items from the cart' is a functional requirement.",
          "connect": "This is the first full example of the split from the earlier sections.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Role",
                "Functional requirements (slides 17 and 18)"
              ],
              "rows": [
                [
                  "Users",
                  "View the categories on the home page; view items in different categories; add items to the cart; view more information about an item before adding it; view the items added to the cart; delete items from the cart; login or register using the user authentication form; not login or register if the information is incomplete or invalid."
                ],
                [
                  "Administrator",
                  "View all the users' information that completes the order form and the checkout process; add new items to the list of shopping items; modify or update an item's price and description; delete items from the main page of the application."
                ]
              ],
              "caption": "Slides 17 and 18."
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "Hardware limitations: the minimum hardware requirement is 128 MB of RAM and a 32-MB hard-disc drive.",
                "Accessibility: initially, the software should be available as a desktop application for a small set of users to test.",
                "The application should be built using Java and JavaScript.",
                "The users shall be able to add an item to the cart in fewer than 5 seconds.",
                "The users shall be able to view information about an item in fewer than 5 seconds.",
                "The authorized user shall be allowed to access the online shopping-cart application.",
                "Based on the user type, the application shall provide a user specific interface."
              ]
            }
          ]
        },
        {
          "heading": "User requirements and system requirements",
          "define": "The slides split requirements specification into two kinds. **User requirements** are abstract points: the services and constraints of the system in abstract, readable by everybody. **System requirements** are a more detailed description: the services and constraints of the system in detail, useful for the design and development, precise and covering all cases.",
          "explain": "Slide 20 draws the split as a tree and slide 21 gives the two lists. Slide 22 shows one example in both forms: the user requirement is that the Mentcare system shall generate monthly management reports showing the cost of drugs prescribed by each clinic during that month. The system requirements specification breaks it into five numbered requirements, 1.1 to 1.5, such as the report content, the time it is generated, and the access restriction to authorized users.",
          "example": "One short user sentence becomes five detailed numbered statements that a developer can build from and a tester can check.",
          "connect": "This is the second split of requirements, after functional versus non-functional.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 20 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-03.png\" alt=\"Requirements specification split into user requirements and system requirements\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 20. Requirements Specification at the top with two branches, User Requirements and System Requirements."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "User requirements",
                "System requirements"
              ],
              "rows": [
                [
                  "Abstract points",
                  "More detailed description"
                ],
                [
                  "Services and constraints of the system in abstract",
                  "Services and constraints of the system in detail"
                ],
                [
                  "Readable by everybody",
                  "Useful for the design and development"
                ],
                [
                  "",
                  "Precise and cover all cases"
                ]
              ],
              "caption": "Slide 21."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 22 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-04.png\" alt=\"A user requirement specification: the Mentcare system shall generate monthly management reports showing the cost of drugs prescribed by each clinic during that month; and the corresponding system requirements specification with numbered requirements 1.1 to 1.5\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 22. Top: the user requirements specification, one sentence. Below: the system requirements specification 1.1 to 1.5. The slide labels the first box Use requirements specification, which reads as a typo for User requirements specification; it is printed as given."
            }
          ]
        },
        {
          "heading": "System stakeholders",
          "define": "A **stakeholder** is any person or organization who is affected by the system in some way and so has a legitimate interest.",
          "explain": "Slide 23 gives four **stakeholder types**: end users, system managers, system owners and external stakeholders. Slides 24 and 25 list the stakeholders in Mentcare: patients, doctors, nurses, medical receptionists, IT staff, a medical ethics manager and health care managers, each with a role.",
          "example": "A medical ethics manager is a stakeholder whose interest is that the system meets current ethical guidelines for patient care.",
          "connect": "Stakeholders are the people consulted in the requirements elicitation sections below.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Stakeholder in Mentcare",
                "Role (slides 24 and 25)"
              ],
              "rows": [
                [
                  "Patients",
                  "Their information is recorded in the system."
                ],
                [
                  "Doctors",
                  "Responsible for assessing and treating patients."
                ],
                [
                  "Nurses",
                  "Coordinate the consultations with doctors and administer some treatments."
                ],
                [
                  "Medical receptionists",
                  "Manage patients' appointments."
                ],
                [
                  "IT staff",
                  "Responsible for installing and maintaining the system."
                ],
                [
                  "A medical ethics manager",
                  "Must ensure that the system meets current ethical guidelines for patient care."
                ],
                [
                  "Health care managers",
                  "Obtain management information from the system."
                ]
              ],
              "caption": "Slides 24 and 25."
            }
          ]
        },
        {
          "heading": "Requirements engineering processes",
          "define": "The requirements engineering process has **four generic activities**: requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. In practice RE is an iterative activity in which these processes are interleaved.",
          "explain": "Slide 27 states this. The same four-line list returns on slides 57, 75 and 80 with a different activity highlighted each time, as a marker of where the lecture is. Slide 28 shows a **spiral view** of the process: three segments, requirements elicitation, requirements specification and requirements validation, and rings that move from business requirements specification, to user requirements specification, to system requirements specification and modeling, ending at the system requirements document.",
          "example": "Each turn around the spiral takes a deeper level of requirements: first business, then user, then system.",
          "connect": "This is the map for the rest of the lecture, which follows the four activities in order.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 28 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-05.png\" alt=\"A spiral view of the requirements engineering process with three segments: requirements elicitation, requirements specification and requirements validation, and the labels start, business requirements specification, user requirements specification, system requirements specification and modeling, feasibility study, prototyping, reviews, system requirements elicitation, user requirements elicitation, and system requirements document\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 28. Three radial lines divide the spiral into elicitation (left), specification (top) and validation (right). From Start, the rings pass business requirements specification, user requirements specification, and system requirements specification and modeling, and the end of the spiral is the system requirements document. Feasibility study, prototyping and reviews are in the validation segment; system requirements elicitation and user requirements elicitation are in the elicitation segment."
            },
            {
              "type": "note",
              "title": "Labels at the edge of the slide",
              "source": "interpretation",
              "text": "On slide 28 the label System requirements document is cut off by the bottom edge of the slide, and Requirements specification is partly covered by the title bar. The figure is shown as the slide renders it."
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": true,
              "items": [
                "Requirements elicitation and analysis.",
                "Requirements specification.",
                "Requirements validation.",
                "Requirements management."
              ]
            }
          ]
        },
        {
          "heading": "Requirements elicitation and analysis",
          "define": "**Requirements elicitation and analysis** is sometimes called requirements elicitation or requirements discovery. It involves technical staff working with customers to find out about the application domain, the services that the system should provide and the system's operational constraints.",
          "explain": "Slide 29 adds that it may involve end-users, managers, engineers involved in maintenance, domain experts and so on, and that these are called stakeholders. Slide 30 shows the process as a cycle of four steps: requirements discovery, requirements classification and organization, requirements prioritization and negotiation, and requirements specification.",
          "example": "After requirements are discovered they are grouped, ranked and negotiated, then written down, and the cycle can start again.",
          "connect": "This is the first activity of the four. Its difficulties are in the next section.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 30 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-06.png\" alt=\"The requirements elicitation and analysis process as a cycle: 1 requirements discovery, 2 requirements classification and organization, 3 requirements prioritization and negotiation, 4 requirements specification\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Slide 30. A four-step cycle: 1. Requirements discovery, 2. Requirements classification and organization, 3. Requirements prioritization and negotiation, 4. Requirements specification, with an arrow from 4 back to 1."
            }
          ]
        },
        {
          "heading": "Problems of requirements elicitation and the techniques",
          "define": "**Problems of requirements elicitation** are four: stakeholders don't know what they really want, stakeholders express requirements in their own terms, different stakeholders may have conflicting requirements, and the requirements change during the analysis process.",
          "explain": "Slide 32 lists eight **techniques for requirements elicitation**: brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, and questionnaire. The next sections take the techniques one by one in the order of the slides.",
          "example": "If two stakeholders ask for conflicting features, the analysis step must negotiate between them.",
          "connect": "The techniques are the answers to these problems.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "Brainstorming",
                "Interview",
                "Document analysis",
                "Interface analysis",
                "Ethnography",
                "Use cases and scenarios",
                "Prototyping",
                "Questionnaire"
              ]
            }
          ]
        },
        {
          "heading": "Interviewing",
          "define": "**Interviews** are formal or informal interviews with stakeholders and are part of most RE processes.",
          "explain": "Slide 33 gives two types. **Closed interviews** are based on a pre-determined list of questions. **Open interviews** explore various issues with stakeholders. Slide 34 gives advice for effective interviewing: be open-minded, listen to stakeholders, and prompt the interviewee to get discussions going by working together on a prototype system.",
          "example": "A closed interview asks every clinic nurse the same ten questions. An open interview lets one nurse explain a problem in detail.",
          "connect": "Interviews are part of most RE processes, and the other techniques add to them.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Type",
                "Description (slide 33)"
              ],
              "rows": [
                [
                  "Closed interviews",
                  "Based on a pre-determined list of questions."
                ],
                [
                  "Open interviews",
                  "Various issues are explored with stakeholders."
                ]
              ],
              "caption": "Slide 33."
            }
          ]
        },
        {
          "heading": "Ethnography",
          "define": "**Ethnography** is an observational technique that can be used to understand operational processes.",
          "explain": "Slide 35 says a social scientist spends a considerable time observing and analysing how people actually work. People do not have to explain or articulate their work, and social and organizational factors of importance may be observed. Slide 36 says it is particularly effective for two types of requirements: those derived from the way that people actually work, and those derived from cooperation and awareness of other people's activities.",
          "example": "An observer sits in a clinic and sees that nurses write a note on paper before typing. That step would never come up in an interview.",
          "connect": "It complements interviews, which only capture what people can explain."
        },
        {
          "heading": "Stories and scenarios",
          "define": "**Scenarios and user stories** are real-life examples of how a system can be used. Stories and scenarios are essentially the same thing: a description of how a system may be used for a specific task.",
          "explain": "Slide 38 says a **scenario** is a structured form of user story. It should include a description of the starting situation, a description of the normal flow of events, a description of what can go wrong, information about other concurrent activities, and a description of the state when the scenario finishes. Slide 39 gives a scenario for collecting medical history in MHC-PMS under five headings: initial assumption, normal, what can go wrong, other activities, system state on completion.",
          "example": "In the slide's scenario the normal flow has the nurse search for the patient by family name, then use a menu to add medical history. What can go wrong includes the patient's record not existing.",
          "connect": "The scenario is the structured form of the user stories seen in the agile lecture.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 39 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-07.png\" alt=\"A scenario for collecting medical history in MHC-PMS with sections initial assumption, normal, what can go wrong, other activities and system state on completion\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The scenario on slide 39, shown as extracted from the PDF."
            },
            {
              "type": "note",
              "title": "Small text in the picture",
              "source": "interpretation",
              "text": "The scenario on slide 39 is a picture of small text, shown here as the original image extracted from the PDF. On the slide itself the title partly covers the first line."
            },
            {
              "type": "list",
              "source": "lecture",
              "ordered": false,
              "items": [
                "A description of the starting situation;",
                "A description of the normal flow of events;",
                "A description of what can go wrong;",
                "Information about other concurrent activities;",
                "A description of the state when the scenario finishes."
              ]
            }
          ]
        },
        {
          "heading": "Analysis of existing systems",
          "define": "**Analysis of existing systems** is useful when building a new improved version of an existing system.",
          "explain": "Slide 41 says it is important to know what is used, not used, or missing; what works well and what does not; and how the system is used and was supposed to be used, and how we would like to use it. Slide 42 gives two reasons to analyze an existing system: to catch obvious possible improvements, meaning features that are missing or do not currently work well, and to find out which legacy features can or cannot be left out.",
          "example": "A team replacing an old booking system finds a feature nobody uses and leaves it out of the new one.",
          "connect": "This is the technique for a replacement system, which is a common case."
        },
        {
          "heading": "Reviewing available documentation",
          "define": "**Reviewing available documentation** is starting with reading the available documentation: user documents (manuals, guides), development documents and requirements documents.",
          "explain": "Slide 44 says documents can describe industry standards that must be followed, past documentation can reveal functionality that might need to be retained as well as obsolete functionality, and document analysis can reveal information people don't tell you, either because they don't think of it or because they aren't aware of it. Often documents are out of date, poorly written or wrong, but it is a good starting point. Slides 45 and 46 give advantages and disadvantages.",
          "example": "Reading an old manual shows a legal reporting rule the stakeholders forgot to mention.",
          "connect": "It is the technique for the period before stakeholders are available.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Advantages (slide 45)",
                "Disadvantages (slide 46)"
              ],
              "rows": [
                [
                  "Helpful when stakeholders and users are not available.",
                  "Time consuming to find information from huge amount of documentations."
                ],
                [
                  "Helps the business analyst to get proper understanding of the organization before meeting the stakeholders there.",
                  "Available documents might not be up to date."
                ],
                [
                  "Can be useful to frame questions for interviews.",
                  "Periodic updating of documents is required."
                ],
                [
                  "Can be used for requirements reuse.",
                  "Information might be incomplete."
                ],
                [
                  "Inexpensive technique.",
                  ""
                ]
              ],
              "caption": "Slides 45 and 46."
            }
          ]
        },
        {
          "heading": "Brainstorming",
          "define": "**Brainstorming** is a simple group technique for generating ideas. It allows people to suggest and explore ideas in an atmosphere free of criticism or judgment. A session works best with four to ten people.",
          "explain": "Slide 49 says it is used to invent new ways of doing things or when much is unknown, when there are few or too many ideas, and early on in a project, particularly when there is little expertise for the type of application or when innovation is important, for example a novel system. Slide 50 gives two activities: **the Storm**, generating as many ideas as possible, and **the Calm (consolidation)**, filtering out ideas (combine, clarify, prioritize, improve) to keep the best ones. Slide 51 adds the rules of the Storm: quantity and not quality is the goal, criticism is absolutely forbidden, participants must feel totally free to express any idea and are encouraged to combine or embellish ideas of others, unconventional ideas are encouraged, and a scribe writes down all ideas where everyone can see. Slide 52 lists the Calm: go over the list and explain ideas more clearly, reword them so all understand, review, combine, clarify and improve, and rank the list by priority.",
          "example": "In the Storm every idea is written on the board without comment. In the Calm the group merges two similar ideas and votes on the best.",
          "connect": "Brainstorming is the technique for finding ideas before the requirements are known.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Role (slide 53)",
                "What the person does"
              ],
              "rows": [
                [
                  "Scribe",
                  "Writes down all ideas (may also contribute). May ask clarifying questions during the first phase but without criticizing."
                ],
                [
                  "Moderator or leader",
                  "Opens the session by expressing a general statement of the problem. Some leaders give each participant in turn an opportunity to express one idea, going around the table as many times as necessary. Others take ideas from participants in any order, selecting them on the basis of a raised hand."
                ],
                [
                  "Participants",
                  "Generate and combine ideas (slide 50 names them as a role)."
                ]
              ],
              "caption": "Slides 50 and 53."
            }
          ]
        },
        {
          "heading": "Questionnaires",
          "define": "**Questionnaires** are much more informal than other techniques, and they are good tools to gather requirements from stakeholders in remote locations. They can also be used when you have to gather input from dozens, hundreds or thousands of people.",
          "explain": "Slide 56 gives advantages and disadvantages. Advantages: they do not typically require significant time from the responders, are effective and efficient when stakeholders are not located in one place, may result in a large number of responses, and are quick and relatively inexpensive to administer. Disadvantages: questions can be misinterpreted, and to get further information other techniques like interviews can be used as follow-ups.",
          "example": "A survey sent to a hundred clinics collects answers quickly, but a misread question gives wrong data, so an interview follows for unclear answers.",
          "connect": "It is the last of the elicitation techniques and the method for large and remote audiences.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Advantages",
                "Disadvantages"
              ],
              "rows": [
                [
                  "Does not typically require significant time from the responders.",
                  "Questions can be misinterpreted."
                ],
                [
                  "Effective and efficient when stakeholders are not located at one place.",
                  "To get further information other techniques like interviews can be used as follow-ups."
                ],
                [
                  "May result in large number of responses.",
                  ""
                ],
                [
                  "Quick and relatively inexpensive to administer.",
                  ""
                ]
              ],
              "caption": "Slide 56."
            }
          ]
        },
        {
          "heading": "Requirements specification and the ways of writing it",
          "define": "**Requirements specification** is the process of writing the user and system requirements in a requirements document. User requirements have to be understandable by end-users and customers who do not have a technical background. System requirements are more detailed and may include more technical information.",
          "explain": "Slide 58 adds that the requirements may be part of a contract for the system development, and that it is therefore important that they are as complete as possible. Slides 59 and 60 give four ways of writing a system requirements specification: **natural language**, **structured natural language**, **graphical notations** and **mathematical specifications**.",
          "example": "The same requirement can be a numbered sentence, a form, a use case diagram or a finite-state machine.",
          "connect": "The same four notations are covered again in the Requirements Engineering lecture later in this subject. The next sections take them one at a time.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Notation",
                "Description (slides 59 and 60)"
              ],
              "rows": [
                [
                  "Natural language",
                  "Written using numbered sentences in natural language. Each sentence should express one requirement."
                ],
                [
                  "Structured natural language",
                  "Written in natural language on a standard form or template. Each field provides information about an aspect of the requirement."
                ],
                [
                  "Graphical notations",
                  "Graphical models, supplemented by text annotations, define the functional requirements. UML use case and sequence diagrams are commonly used."
                ],
                [
                  "Mathematical specifications",
                  "Based on mathematical concepts such as finite-state machines or sets. Unambiguous, but most customers don't understand a formal specification."
                ]
              ],
              "caption": "Slides 59 and 60."
            }
          ]
        },
        {
          "heading": "Natural language and structured specifications",
          "define": "**Natural language specification** writes requirements as natural language sentences supplemented by diagrams and tables. A **structured specification** is an approach where the freedom of the requirements writer is limited and requirements are written in a standard way.",
          "explain": "Slide 61 says natural language is used because it is expressive and universal, which means the requirements can be understood by users and customers. Slide 62 says a structured specification works well for some types of requirements, for example for an embedded control system, but is sometimes too rigid for writing business system requirements. Slides 63 and 64 show a structured specification of a requirement for an insulin pump, the compute insulin dose function, SRS 3.3.2, with fields Function, Description, Inputs, Source, Outputs, Destination, Action, Requirements, Pre-condition, Post-condition and Side effects.",
          "example": "The insulin pump form has one field for what is needed before the function runs (the pre-condition: the reservoir contains at least the maximum allowed single dose) and one for what is true after (post-condition: r0 is replaced by r1 then r1 is replaced by r2).",
          "connect": "A structured specification is more precise than natural language, but less flexible.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 63 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-08.png\" alt=\"Structured specification of an insulin pump requirement, part one: Insulin Pump/Control Software/SRS/3.3.2, function compute insulin dose safe sugar level, description, inputs, source, outputs and destination main control loop\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The first half of the structured specification, slide 63: Function, Description, Inputs, Source, Outputs and Destination."
            },
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 64 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-09.png\" alt=\"Structured specification of an insulin pump requirement, part two: action, requirements, pre-condition, post-condition and side effects\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The second half, slide 64: Action, Requirements, Pre-condition, Post-condition and Side effects: None. The slide notes that the pre-condition sets out what must be true before the function is called, and the post-condition what is true after."
            }
          ]
        },
        {
          "heading": "Use cases",
          "define": "**Use cases** are a kind of scenario that is included in the UML. They identify the actors in an interaction and describe the interaction itself.",
          "explain": "Slide 65 adds: a set of use cases should describe all possible interactions with the system; the model is high-level and graphical, supplemented by a more detailed tabular description; and UML sequence diagrams may be used to add detail by showing the sequence of event processing. Slide 66 shows the use cases for the Mentcare system.",
          "example": "In the diagram on slide 66, the medical receptionist is linked to Register patient and View personal info. The manager is linked to View personal info, Export statistics and Generate report. The nurse is linked to View record and Edit record. The doctor is linked to View record, Edit record, Setup consultation and Generate report.",
          "connect": "This is the graphical notation from the previous section, applied to Mentcare.",
          "blocks": [
            {
              "type": "figure",
              "source": "lecture",
              "sourceNote": "Cropped from slide 66 of the PDF, not redrawn.",
              "html": "<img src=\"assets/software-engineering/lecture-08/fig-10.png\" alt=\"Use cases for the Mentcare system: medical receptionist linked to register patient and view personal info; manager linked to view personal info, export statistics and generate report; nurse linked to view record and edit record; doctor linked to view record, edit record, setup consultation and generate report\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "Use cases for the Mentcare system, slide 66. Four actors and seven use cases, with lines as described in the text."
            }
          ]
        },
        {
          "heading": "The software requirements document and its users",
          "define": "The **software requirements document** is the official statement of what is required of the system developers. It should include both a definition of user requirements and a specification of the system requirements. It is not a design document: as far as possible it should say what the system should do rather than how it should do it.",
          "explain": "Slides 68 and 69 list its users. **Customers** specify the requirements, read them to check they meet their needs, and specify changes. **Managers** use it to plan the system development process. **System engineers** use it to understand what system is to be developed. **System test engineers** use it to develop validation tests. **System maintenance engineers** use it to understand the system and the relationships between its parts. Slide 70 says the information in it depends on the type of system and the approach to development, that incrementally developed systems have less detail, and that standards exist, for example the IEEE standard, mostly applicable to the requirements for large systems engineering projects.",
          "example": "A test engineer reads the requirement that a report is generated after 17:30 and writes a test for exactly that.",
          "connect": "The users of the document are the audience of the structure in the next section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "User of the document",
                "How they use it"
              ],
              "rows": [
                [
                  "Customers",
                  "Specify the requirements and read them to check that they meet their needs; specify changes."
                ],
                [
                  "Managers",
                  "Plan the system development process."
                ],
                [
                  "System engineers",
                  "Understand what system is to be developed."
                ],
                [
                  "System test engineers",
                  "Develop validation tests for the system."
                ],
                [
                  "System maintenance engineers",
                  "Understand the system and the relationships between its parts."
                ]
              ],
              "caption": "Slides 68 and 69."
            }
          ]
        },
        {
          "heading": "The structure of a requirements document",
          "define": "The requirements document has ten **chapters** in the slides: preface, introduction, glossary, user requirements definition, system architecture, system requirements specification, system models, system evolution, appendices, and index.",
          "explain": "Slides 71 to 74 describe each. Preface: expected readership, version history and a summary of the changes in each version. Introduction: the need for the system, a brief description of its functions and how it works with other systems. Glossary: technical terms, with no assumptions about the reader's expertise. User requirements definition: the services provided for the user, plus the non-functional requirements, in natural language, diagrams or other notations understandable to customers. System architecture: a high-level overview of the anticipated architecture, with reused components highlighted. System requirements specification: functional and non-functional requirements in more detail. System models: graphical models of relationships between the components and between the system and its environment, such as object models, data-flow models or semantic data models. System evolution: anticipated changes due to hardware evolution, changing user needs and so on. Appendices: detailed specific information such as hardware and database descriptions. Index: several indexes, for example an alphabetic index, an index of diagrams and an index of functions.",
          "example": "A reader looking for a technical term goes to the glossary. A reader who wants the planned architecture goes to the system architecture chapter.",
          "connect": "The chapters follow the two levels of requirements: user definition first, system specification after.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Chapter",
                "Description (slides 71 to 74)"
              ],
              "rows": [
                [
                  "Preface",
                  "Define the expected readership of the document. Describe its version history and a summary of the changes made in each version."
                ],
                [
                  "Introduction",
                  "Describe the need for the system. Briefly describe the system's functions and explain how it will work with other systems."
                ],
                [
                  "Glossary",
                  "Define the technical terms used in the document. Do not make assumptions about the experience or expertise of the reader."
                ],
                [
                  "User requirements definition",
                  "Describe the services provided for the user. The nonfunctional system requirements should also be described here, using natural language, diagrams or other notations understandable to customers."
                ],
                [
                  "System architecture",
                  "Present a high-level overview of the anticipated system architecture, showing the distribution of functions across system modules. Highlight reused architectural components."
                ],
                [
                  "System requirements specification",
                  "Describe the functional and nonfunctional requirements in more detail. If necessary, add further detail to the nonfunctional requirements."
                ],
                [
                  "System models",
                  "Include graphical system models showing the relationships between the system components and the system and its environment, such as object models, data-flow models or semantic data models."
                ],
                [
                  "System evolution",
                  "Describe any anticipated changes due to hardware evolution, changing user needs, and so on."
                ],
                [
                  "Appendices",
                  "Provide detailed, specific information related to the application, for example hardware and database descriptions."
                ],
                [
                  "Index",
                  "Several indexes may be included: a normal alphabetic index, an index of diagrams, an index of functions, and so on."
                ]
              ],
              "caption": "Slides 71 to 74."
            }
          ]
        },
        {
          "heading": "Requirements validation",
          "define": "**Requirements validation** is concerned with demonstrating that the requirements define the system that the customer really wants. Requirements error costs are high, so validation is very important.",
          "explain": "Slide 77 lists five **requirements checks**: **validity** (does the system provide the functions which best support the customer's needs), **consistency** (are there any requirements conflicts), **completeness** (are all functions required by the customer included), **realism** (can the requirements be implemented given available budget and technology) and **verifiability** (can the requirements be checked). Slide 78 gives three validation techniques: requirements reviews (systematic manual analysis of the requirements), prototyping (using an executable model of the system to check requirements), and test-case generation (developing tests for requirements to check testability).",
          "example": "Two requirements that give different response times for the same function fail the consistency check, and a review finds it.",
          "connect": "Validation is the third of the four activities and uses the same ideas of testability as the non-functional metrics.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Check",
                "Question (slide 77)"
              ],
              "rows": [
                [
                  "Validity",
                  "Does the system provide the functions which best support the customer's needs?"
                ],
                [
                  "Consistency",
                  "Are there any requirements conflicts?"
                ],
                [
                  "Completeness",
                  "Are all functions required by the customer included?"
                ],
                [
                  "Realism",
                  "Can the requirements be implemented given available budget and technology?"
                ],
                [
                  "Verifiability",
                  "Can the requirements be checked?"
                ]
              ],
              "caption": "Slide 77."
            },
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Validation technique",
                "Description (slide 78)"
              ],
              "rows": [
                [
                  "Requirements reviews",
                  "Systematic manual analysis of the requirements."
                ],
                [
                  "Prototyping",
                  "Using an executable model of the system to check requirements."
                ],
                [
                  "Test-case generation",
                  "Developing tests for requirements to check testability."
                ]
              ],
              "caption": "Slide 78."
            }
          ]
        },
        {
          "heading": "Characteristics of excellent requirements",
          "define": "The slide names five **characteristics of excellent requirements**: correct, unambiguous, complete, consistent and verifiable.",
          "explain": "Slide 79: Correct: the requirements should reflect the actual needs of the stakeholders. Unambiguous: they should not be able to be interpreted in different ways by different people. Complete: they include descriptions of all services required. Consistent: they should not conflict with one another. Verifiable: the requirements should be written in a way so that the completed system could be tested against them.",
          "example": "'The system shall be fast' is not unambiguous or verifiable. 'The system shall respond in under 5 seconds' is both.",
          "connect": "These five describe a good requirements document, as the five checks on the previous slide describe how to test it.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": [
                "Characteristic",
                "Meaning (slide 79)"
              ],
              "rows": [
                [
                  "Correct",
                  "The requirements should reflect the actual needs of the stakeholders."
                ],
                [
                  "Unambiguous",
                  "They should not be able to be interpreted in different ways by different people."
                ],
                [
                  "Complete",
                  "Include descriptions of all services required."
                ],
                [
                  "Consistent",
                  "Should not conflict one another."
                ],
                [
                  "Verifiable",
                  "Written in a way so that the completed system could be tested against them."
                ]
              ],
              "caption": "Slide 79."
            }
          ]
        },
        {
          "heading": "Requirements management",
          "define": "**Requirements management** is the process of managing changing requirements during the requirements engineering process and system development.",
          "explain": "Slide 81 says new requirements emerge as a system is being developed and after it has gone into use. You need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes. You need to establish a formal process for making change proposals and linking these to system requirements.",
          "example": "If a requirement about report timing changes, the links show which other requirements depend on it.",
          "connect": "It is the fourth activity and the one that keeps the other three usable once the document changes."
        }
      ],
      "keyTerms": [
        {
          "term": "Requirements",
          "definition": "Descriptions of the system services and constraints that are generated during the requirements engineering process."
        },
        {
          "term": "Requirements engineering process",
          "definition": "Establishing the services the customer requires from a system and the constraints under which it operates and is developed."
        },
        {
          "term": "Functional requirement",
          "definition": "A specific service or function the system must provide."
        },
        {
          "term": "Non-functional requirement",
          "definition": "A requirement that defines system properties and constraints such as performance, reliability, security and usability."
        },
        {
          "term": "Process requirement",
          "definition": "A requirement about the platform, programming language or development method."
        },
        {
          "term": "Goal",
          "definition": "A general intention of the user such as ease of use."
        },
        {
          "term": "Verifiable non-functional requirement",
          "definition": "A statement using some measure that can be objectively tested."
        },
        {
          "term": "User requirements",
          "definition": "Abstract statements of services and constraints, readable by everybody."
        },
        {
          "term": "System requirements",
          "definition": "Detailed, precise statements of services and constraints that cover all cases and are useful for design and development."
        },
        {
          "term": "Stakeholder",
          "definition": "Any person or organization affected by the system who has a legitimate interest."
        },
        {
          "term": "Requirements elicitation",
          "definition": "Working with stakeholders to find out about the application domain, the services and the operational constraints; also called requirements discovery."
        },
        {
          "term": "Ethnography",
          "definition": "An observational technique where a social scientist observes and analyses how people actually work."
        },
        {
          "term": "Scenario",
          "definition": "A structured form of user story with a starting situation, normal flow, what can go wrong, concurrent activities and the final state."
        },
        {
          "term": "Brainstorming",
          "definition": "A group technique for generating ideas in an atmosphere free of criticism, with a Storm and a Calm phase."
        },
        {
          "term": "Structured specification",
          "definition": "A way of writing requirements in a standard form that limits the writer's freedom."
        },
        {
          "term": "Use case",
          "definition": "A kind of scenario in the UML that identifies the actors in an interaction and describes the interaction."
        },
        {
          "term": "Software requirements document",
          "definition": "The official statement of what is required of the system developers, containing user requirements and system requirements specification."
        },
        {
          "term": "Requirements validation",
          "definition": "Demonstrating that the requirements define the system that the customer really wants."
        },
        {
          "term": "Requirements management",
          "definition": "Managing changing requirements during requirements engineering and system development."
        }
      ],
      "oral": [
        {
          "concept": "What is the difference between functional and non-functional requirements?",
          "answer": "Functional requirements are the specific services or functions the system must provide. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, and they may be more critical than functional ones, because if they are not met the system may be useless. Non-functional requirements are grouped as product, organizational and external requirements."
        },
        {
          "concept": "What is the difference between user requirements and system requirements?",
          "answer": "User requirements are abstract points describing the services and constraints of the system in abstract, readable by everybody. System requirements are a more detailed description, precise and covering all cases, and useful for design and development. For example, a user requirement for monthly cost reports is broken into numbered system requirements 1.1 to 1.5."
        },
        {
          "concept": "How do you make a non-functional requirement testable?",
          "answer": "A goal is a general intention of the user, such as ease of use. A verifiable non-functional requirement states a measure that can be objectively tested, for example that staff can use all functions after four hours of training and make no more than two errors per hour. Metrics such as response time, training time, mean time to failure and time to restart help to express this."
        },
        {
          "concept": "What are the elicitation techniques, and what are the problems of elicitation?",
          "answer": "The techniques are brainstorming, interviews, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping and questionnaires. The problems are that stakeholders don't know what they want, express requirements in their own terms, may have conflicting requirements, and change the requirements during analysis."
        },
        {
          "concept": "What are the ways of writing a system requirements specification?",
          "answer": "There are four: natural language, structured natural language, graphical notations and mathematical specifications. Natural language is expressive and universal. Structured specifications limit the writer's freedom and fit embedded control systems but may be too rigid for business systems. Graphical notations use UML use case and sequence diagrams, and mathematical specifications are unambiguous but most customers don't understand them."
        },
        {
          "concept": "How are requirements validated and managed?",
          "answer": "Validation demonstrates that the requirements define the system the customer really wants, because requirements error costs are high. It checks validity, consistency, completeness, realism and verifiability, using reviews, prototyping and test-case generation. Management keeps track of individual requirements and the links between dependent ones, and uses a formal process for change proposals."
        }
      ],
      "professorQuestions": [],      "recap": [
        "Requirements are the services and constraints produced by the requirements engineering process.",
        "Functional requirements are services. Non-functional requirements are properties and constraints, grouped as product, organizational and external, and should be made verifiable with a measure.",
        "User requirements are abstract and for everybody. System requirements are detailed and precise.",
        "Stakeholders are anyone affected by the system: end users, system managers, system owners and external stakeholders.",
        "The four activities are elicitation and analysis, specification, validation and management, and they are interleaved.",
        "Elicitation techniques: interviews, ethnography, scenarios and stories, analysis of existing systems, documentation review, brainstorming, questionnaires.",
        "Specification notations: natural language, structured natural language, graphical notations, mathematical specifications. The requirements document says what, not how.",
        "Validation checks validity, consistency, completeness, realism and verifiability. Management tracks change and the links between requirements."
      ]
    },
    /* ================================================================ 5 */
    {
      title: "Requirements Engineering",
      summary:
        "The four activities of requirements engineering, the ways a specification is written, the requirements document, and how requirements are validated and managed.",
      bigPicture:
        "This lecture is about the part of software engineering that decides what the system has to do and writes it down in a form other people can check. You will learn the four generic activities of requirements engineering, the notations a specification can be written in, what a requirements document contains and who reads it, and how requirements are validated and kept under control. It matters because every later stage, design, architecture and testing, is measured against what this stage produced, and a requirement that is wrong or missing is the most expensive kind of mistake to find later.",

      sections: [
        {
          heading: "The requirements engineering process",
          define:
            "The requirements engineering process is built from four **generic activities** that are common to all processes: **requirements elicitation and analysis**, **requirements specification**, **requirements validation**, and **requirements management**.",
          explain:
            "They are called generic because every requirements process contains them, whatever method a team uses. In practice requirements engineering is an **iterative** activity in which these processes are interleaved: they are not run once each in a straight line, so what validation finds can send the team back to elicitation, and a change request can send it back to specification.",
          example:
            "A team writes the specification for a clinic system and validates it. Validation shows that two requirements contradict each other. The team goes back to elicitation, asks the customer which behaviour is really wanted, rewrites the two requirements, and validates again. The loop, not the order, is what the slide is describing.",
          connect:
            "Nothing comes before this: it is the map for the whole lecture. Each activity named here gets its own part below, and the last of them, requirements management, is what keeps the map usable once the document starts to change.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote:
                "Reconstructed from slide 2: the four activities, and the statement that in practice they are interleaved.",
              svg:
                '<svg viewBox="0 0 660 300" role="img" aria-label="The four requirements engineering activities in a loop: elicitation and analysis, specification, validation, management, with return arrows">' +
                '<defs><marker id="re1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--accent)"/></marker></defs>' +
                '<rect x="20" y="18" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="155" y="46" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Elicitation</text>' +
                '<text x="155" y="66" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">and analysis</text>' +
                '<rect x="370" y="18" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="505" y="54" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Specification</text>' +
                '<rect x="370" y="196" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="505" y="232" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Validation</text>' +
                '<rect x="20" y="196" width="270" height="76" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="155" y="232" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Management</text>' +
                '<line x1="292" y1="56" x2="366" y2="56" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#re1)"/>' +
                '<line x1="505" y1="98" x2="505" y2="192" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#re1)"/>' +
                '<line x1="366" y1="234" x2="292" y2="234" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#re1)"/>' +
                '<line x1="155" y1="192" x2="155" y2="98" style="stroke:var(--accent)" stroke-width="2" marker-end="url(#re1)"/>' +
                '<path d="M330 250 C 350 285 380 285 400 254" fill="none" style="stroke:var(--ink-3)" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#re1)"/>' +
                '<text x="330" y="150" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink-3)">interleaved in practice</text>' +
                "</svg>",
              caption:
                "The four generic activities. The arrows show the usual direction; the dashed return shows that validation or a change can send the work back to an earlier activity."
            }
          ]
        },
        {
          heading: "Requirements specification: user requirements and system requirements",
          define:
            "**Requirements specification** is the process of writing the user and system requirements in a requirements document.",
          explain:
            "The two kinds of requirement are written for different readers. **User requirements** have to be understandable by end-users and customers who do not have a technical background. **System requirements** are more detailed requirements and may include more technical information.",
          example:
            "For a hospital system, the user requirement says the receptionist must be able to find a patient record while the patient is standing at the desk. The system requirement behind it is written for the developers: the record is found by patient number or by name and date of birth, and the search returns in under two seconds.",
          connect:
            "This is the second of the four activities from the first section. Elicitation produces the raw needs; specification is where those needs are turned into requirements a document can hold, and the split between user and system requirements is the first decision about who each sentence is written for.",
          blocks: [
            {
              type: "note",
              title: "Why completeness is stressed here",
              source: "lecture",
              text:
                "The requirements may be part of a **contract** for the system development. It is therefore important that these are as complete as possible."
            }
          ]
        },
        {
          heading: "Ways of writing a system requirements specification",
          define:
            "A system requirements specification can be written in four notations: **natural language**, **structured natural language**, **graphical notations**, and **mathematical specifications**.",
          explain:
            "Each notation buys precision at a price. Natural language is understood by everyone but a sentence can be read in more than one way. A mathematical specification removes that ambiguity, but most customers do not understand a formal specification, so it cannot be the only way the customer checks the requirements.",
          example:
            "One requirement, that the pump must never deliver more than the maximum allowed single dose, can be one numbered sentence, one filled-in standard form, one UML sequence diagram, or one finite-state machine. The fact is the same in all four; the reader who can check it is not.",
          connect:
            "The next two sections take the first two rows of this table in turn. The graphical row returns as use cases, and the mathematical row is the formal end of the same scale.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Notation", "Description"],
              rows: [
                [
                  "Natural language",
                  "The requirements are written using numbered sentences in natural language. Each sentence should express one requirement."
                ],
                [
                  "Structured natural language",
                  "The requirements are written in natural language on a standard form or template. Each field provides information about an aspect of the requirement."
                ],
                [
                  "Graphical notations",
                  "Graphical models, supplemented by text annotations, are used to define the functional requirements for the system. UML use case and sequence diagrams are commonly used."
                ],
                [
                  "Mathematical specifications",
                  "These notations are based on mathematical concepts such as finite-state machines or sets. Although these unambiguous specifications can reduce the ambiguity in a requirements document, most customers do not understand a formal specification."
                ]
              ],
              caption: "The four notations, as the slides describe them (slides 4 and 5)."
            }
          ]
        },
        {
          heading: "Natural language specification",
          define:
            "In a natural language specification the requirements are written as natural language sentences supplemented by diagrams and tables.",
          explain:
            "It is used for writing requirements because it is **expressive** and **universal**: the requirements can be understood by users and customers, which is exactly what user requirements demand. The weakness is the one every reader knows, that the same sentence can mean different things to different people.",
          example:
            "Written as numbered sentences, each sentence expressing one requirement, so that a single requirement can be quoted, checked, and changed without touching its neighbours. The numbering is what makes that possible.",
          connect:
            "This is the first row of the notation table. It is the baseline that the other three notations are improvements on, and the one that structured specification tries to tighten without leaving natural language."
        },
        {
          heading: "Structured specifications",
          define:
            "A structured specification is an approach to writing requirements where the freedom of the requirements writer is limited and requirements are written in a standard way.",
          explain:
            "Limiting the writer is the point. Every requirement answers the same fields, so nothing important is left out and two requirements can be compared field by field. This works well for some types of requirements, for example requirements for an **embedded control system**, but it is sometimes **too rigid** for writing business system requirements.",
          example:
            "A pump control requirement fits the form naturally, because a control function really does have inputs, a source, outputs, a destination, and a state before and after the call. A requirement such as the system should be easy for new staff to learn has no honest answer in those fields.",
          connect:
            "This is the second row of the notation table. The next section is the slides' own worked example of the form, and it shows why the fields are shaped the way they are."
        },
        {
          heading: "A structured specification of a requirement for an insulin pump",
          define:
            "In the structured form, the **pre-condition** sets out what must be true before the function is called, and the **post-condition** specifies what is true after the function is called.",
          explain:
            "The form is the one described in the previous section: a fixed set of fields, each providing information about one aspect of the requirement. The fields are not decoration. Inputs and source say where the data comes from, outputs and destination say where the result goes, action says what is computed, requirements say what the function needs in order to work, and pre- and post-conditions say what must hold on either side of the call.",
          example:
            "Read the Action field for a sugar level that is rising at an increasing rate. The dose is computed by dividing the difference between the current sugar level and the previous level by four, and rounding the result. The pre-condition reminds the reader that this only makes sense if the reservoir holds at least the maximum allowed single dose.",
          connect:
            "This is the concrete instance of the standard form from the previous section, and it also sets up the use cases that follow, because a requirement written this precisely is what a use case has to agree with.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "Entry for the insulin pump requirement"],
              rows: [
                ["Function", "Compute insulin dose: safe sugar level."],
                [
                  "Description",
                  "Computes the dose of insulin to be delivered when the current measured sugar level is in the safe zone between 3 and 7 units."
                ],
                ["Inputs", "Current sugar reading (r2); the previous two readings (r0 and r1)."],
                ["Source", "Current sugar reading from sensor. Other readings from memory."],
                ["Outputs", "CompDose, the dose in insulin to be delivered."],
                ["Destination", "Main control loop."],
                [
                  "Action",
                  "CompDose is zero if the sugar level is stable or falling or if the level is increasing but the rate of increase is decreasing. If the level is increasing and the rate of increase is increasing, then CompDose is computed by dividing the difference between the current sugar level and the previous level by 4 and rounding the result. If the result, is rounded to zero then the minimum dose that can be delivered."
                ],
                [
                  "Requirements",
                  "Two previous readings so that the rate of change of sugar level can be computed."
                ],
                [
                  "Pre-condition",
                  "The insulin reservoir contains at least the maximum allowed single dose of insulin."
                ],
                ["Post-condition", "r0 is replaced by r1 then r1 is replaced by r2."],
                ["Side effects", "None."]
              ],
              caption:
                "The complete structured specification of the insulin pump requirement (slides 8 and 9). The last sentence of the Action field is copied as it appears on the slide, where it has no main verb after then."
            }
          ]
        },
        {
          heading: "Use cases",
          define:
            "**Use cases** are a kind of **scenario** that are included in the UML. They identify the **actors** in an interaction and describe the interaction itself.",
          explain:
            "A set of use cases should describe all possible interactions with the system. The model is high level and graphical, supplemented by a more detailed tabular description, and UML sequence diagrams may be used to add detail to use cases by showing the sequence of event processing in the system.",
          example:
            "In the Mentcare system, the medical receptionist registers a patient and views personal information, the nurse views and edits records, the doctor views and edits records and sets up a consultation, and the manager exports statistics and generates reports. Each oval is one interaction that has to be specified and later tested.",
          connect:
            "This is the graphical row of the notation table, and it is where the requirements document meets the design. A use case says what an interaction is; it deliberately does not say how the system performs it.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the use case diagram for the Mentcare system on slide 11.",
              html:
                "<img src=\"assets/software-engineering/lecture-01/fig-01.png\" alt=\"Use case diagram for the Mentcare system: the medical receptionist, nurse, manager and doctor actors linked to register patient, view personal info, view record, edit record, setup consultation, export statistics and generate report\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "Use cases for the Mentcare system, with the four actors the slide shows: medical receptionist, nurse, manager, doctor."
            }
          ]
        },
        {
          heading: "The software requirements document",
          define:
            "The **software requirements document** is the official statement of what is required of the system developers.",
          explain:
            "It should include both a definition of user requirements and a specification of the system requirements, so it holds the two levels from the second section in one document. It is **not** a design document: as far as possible it should set out **what** the system should do rather than **how** it should do it.",
          example:
            "The system shall record every dose delivered and the time it was delivered is a requirement. The system shall store the dose log in a MySQL table indexed by patient number is a design decision, and it belongs in the design, not here.",
          connect:
            "This is the document that the specification activity produces, and it is the reason the notations in the previous sections matter: the document is only as good as the notation it is written in."
        },
        {
          heading: "Users of a requirements document",
          define:
            "The requirements document has five kinds of reader, and each one uses it for a different job.",
          explain:
            "The document is written once and read by people with different needs, so it has to serve all of them at once. Customers specify the requirements and read them to check that they meet their needs, and they specify changes to them. Managers use it to plan the system development process. System engineers use it to understand what system is to be developed. System test engineers use it to develop validation tests. System maintenance engineers use it to understand the system and the relationships between its parts.",
          example:
            "One sentence in the document, that a record is found by patient number, is a promise to the customer, a planning input for the manager, a specification for the system engineer, the source of a validation test for the test engineer, and the first thing the maintenance engineer reads when the search has to change.",
          connect:
            "The previous section said the document is not a design document. This section says who is reading it, which is the reason for that rule: five different readers, none of whom can act on a design decision.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["User", "How they use the requirements document"],
              rows: [
                ["Customers", "Specify the requirements and read them to check that they meet their needs. Customers specify changes to the requirements."],
                ["Managers", "To plan the system development process."],
                ["System engineers", "Use the requirements to understand what system is to be developed."],
                ["System test engineers", "Use the requirements to develop validation tests for the system."],
                ["System maintenance engineers", "Use the requirements to understand the system and the relationships between its parts."]
              ],
              caption: "Users of the requirements document and how they use it (slides 13 and 14)."
            }
          ]
        },
        {
          heading: "Requirements document variability",
          define:
            "The information in a requirements document depends on the type of system and the approach to development used.",
          explain:
            "There is no single correct amount of detail. Systems developed incrementally will typically have less detail in the requirements document, because the detail is decided incrementally too. Requirements document standards have been designed, for example the IEEE standard, but these are mostly applicable to the requirements for large systems engineering projects.",
          example:
            "A small web tool built in two-week increments can carry a short list of user requirements and leave the system requirements to each increment. A large systems engineering project with a contract behind it needs the full standard structure, because the document is what the work is judged against.",
          connect:
            "This explains why the next section's structure is a template and not a law: it is the shape for a document at the fuller end of the range."
        },
        {
          heading: "The structure of a requirements document",
          define:
            "The standard structure of a requirements document has ten chapters: preface, introduction, glossary, user requirements definition, system architecture, system requirements specification, system models, system evolution, appendices, and index.",
          explain:
            "Each chapter answers a different question for its reader. The early chapters orient a reader who knows nothing about the project; the middle chapters hold the requirements themselves; the last chapters hold the detail that would clutter the middle and the ways of finding things in the document.",
          example:
            "The glossary is the chapter that is easiest to skip and most often needed: it defines the technical terms used in the document, and the slides are explicit that you should not make assumptions about the experience or expertise of the reader.",
          connect:
            "This is the fuller shape promised by the previous section, and it is the document that the rest of the lecture, validation and management, operates on.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Chapter", "Description"],
              rows: [
                ["Preface", "Define the expected readership of the document. Describe its version history, and a summary of the changes made in each version."],
                ["Introduction", "Describe the need for the system. It should briefly describe the system's functions and explain how it will work with other systems."],
                ["Glossary", "Define the technical terms used in the document. You should not make assumptions about the experience or expertise of the reader."],
                ["User requirements definition", "Describe the services provided for the user. The nonfunctional system requirements should also be described in this section. This description may use natural language, diagrams, or other notations that are understandable to customers."],
                ["System architecture", "Present a high-level overview of the anticipated system architecture, showing the distribution of functions across system modules. Architectural components that are reused should be highlighted."],
                ["System requirements specification", "Describe the functional and nonfunctional requirements in more detail. If necessary, further detail may also be added to the nonfunctional requirements."],
                ["System models", "Include graphical system models showing the relationships between the system components and the system and its environment. Examples of possible models are object models, data-flow models, or semantic data models."],
                ["System evolution", "Describe any anticipated changes due to hardware evolution, changing user needs, and so on."],
                ["Appendices", "Provide detailed, specific information that is related to the application being developed; for example, hardware and database descriptions."],
                ["Index", "Several indexes to the document may be included. As well as a normal alphabetic index, there may be an index of diagrams, an index of functions, and so on."]
              ],
              caption: "The structure of a requirements document (slides 16 to 19)."
            }
          ]
        },
        {
          heading: "Requirements validation",
          define:
            "**Requirements validation** is concerned with demonstrating that the requirements define the system that the customer really wants.",
          explain:
            "It is the third of the four generic activities, and the slides give one blunt reason for it: requirements error costs are high, so validation is very important. A wrong requirement that reaches design has already been paid for by everyone who designed against it.",
          example:
            "A requirement says the report must be printed at the reception desk. Validation with the customer shows the report is printed in the pharmacy, two floors away. Found now, it is one sentence changed; found after release, it is a printer, a network point, and a new interface.",
          connect:
            "Validation is the activity that closes the loop in the first section's figure. It works on what specification produced, and what it finds is fed back into elicitation and specification."
        },
        {
          heading: "Requirements checking: the five checks",
          define:
            "Validation is carried out through five checks on the requirements: **validity**, **consistency**, **completeness**, **realism**, and **verifiability**.",
          explain:
            "Each check asks one question, and a document can pass one and fail another. Validity asks whether the system provides the functions which best support the customer's needs. Consistency asks whether there are any requirements conflicts. Completeness asks whether all functions required by the customer are included. Realism asks whether the requirements can be implemented given the available budget and technology. Verifiability asks whether the requirements can be checked.",
          example:
            "A document can be perfectly consistent and still fail realism: every requirement agrees with every other, and together they need five years of work and a budget for one. Consistency is not enough on its own.",
          connect:
            "This turns the definition of validation into something you can actually do. The next section gives the techniques that carry these five checks out.",
          blocks: [
            {
              type: "list",
              source: "lecture",
              ordered: true,
              items: [
                "**Validity.** Does the system provide the functions which best support the customer's needs?",
                "**Consistency.** Are there any requirements conflicts?",
                "**Completeness.** Are all functions required by the customer included?",
                "**Realism.** Can the requirements be implemented given available budget and technology?",
                "**Verifiability.** Can the requirements be checked?"
              ]
            }
          ]
        },
        {
          heading: "Requirements validation techniques",
          define:
            "There are three validation techniques: **requirements reviews**, **prototyping**, and **test-case generation**.",
          explain:
            "Requirements reviews are a systematic manual analysis of the requirements. Prototyping uses an executable model of the system to check the requirements. Test-case generation develops tests for requirements to check testability, which is how the verifiability check from the previous section is carried out in practice.",
          example:
            "A team building a scheduling screen builds a prototype with two buttons and no database. The customer uses it for ten minutes and says the second button is the one they need. That finding cost an afternoon and would have cost a rewrite if it had been found at test time.",
          connect:
            "Each technique attacks a different one of the five checks: reviews cover all five by reading, prototyping tests validity and realism with a working model, and test-case generation tests verifiability directly."
        },
        {
          heading: "Characteristics of excellent requirements",
          define:
            "An excellent requirement is **correct**, **unambiguous**, **complete**, **consistent**, and **verifiable**.",
          explain:
            "Correct means the requirements reflect the actual needs of the stakeholders. Unambiguous means they cannot be interpreted in different ways by different people. Complete means they include descriptions of all services required. Consistent means they do not conflict with one another. Verifiable means they are written in a way that the completed system could be tested against them.",
          example:
            "The system shall respond quickly is not verifiable, because no test can pass or fail it. The system shall return a patient record within two seconds of the search request is verifiable, and it is also unambiguous, which is not a coincidence: the number that makes it testable is the number that removes the argument about what quickly means.",
          connect:
            "These five are the properties the five checks are looking for, so this section and the two before it describe the same target from three sides: what to look for, how to look, and what a document looks like when it is right."
        },
        {
          heading: "Requirements management",
          define:
            "**Requirements management** is the process of managing changing requirements during the requirements engineering process and system development.",
          explain:
            "New requirements emerge as a system is being developed and after it has gone into use, so the document is never finished. You need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes, and you need to establish a formal process for making change proposals and linking these to system requirements.",
          example:
            "A requirement that the dose log be exported is linked to the requirement that defines the log format. When the format changes, the link is what tells the team that the export requirement has to change too, before someone builds the export against the old format.",
          connect:
            "This is the fourth activity from the first section and the one that keeps the other three honest. It is also why the preface of the requirements document carries a version history: change is expected, so it is recorded."
        },
        {
          heading: "Where the business model pages sit in this file",
          define:
            "Slides 27 to 59 of this file are not about requirements engineering. They introduce the business model and the Business Model Canvas.",
          explain:
            "The same business model material opens the week 6 file, which is Lecture 2 of this subject, so it is taught there in full rather than twice. This lecture keeps to the requirements material, slides 2 to 26, and the Test Yourself block on slides 60 and 61.",
          example:
            "If you are revising requirements for the exam, this lecture is complete on its own. If you are revising the business model canvas, Lecture 2 has the nine building blocks, the pricing strategies and the canvas diagram.",
          connect:
            "This is the one place where the material in this file is not in this lecture, and it is recorded here rather than dropped.",
          blocks: [
            {
              type: "note",
              title: "Cross-reference",
              source: "interpretation",
              text:
                "The business model material on slides 27 to 59 of the week 5 file is identical to slides 2 to 34 of the week 6 file. It is covered in **Lecture 2**, so that the canvas is taught once and in the lecture whose title names it."
            }
          ]
        }
      ],

      keyTerms: [
        { term: "Requirements engineering", definition: "The process of establishing what a system must do: elicitation and analysis, specification, validation, and management of the requirements." },
        { term: "Requirements specification", definition: "The process of writing the user and system requirements in a requirements document." },
        { term: "User requirements", definition: "Requirements written so that end-users and customers without a technical background can understand them." },
        { term: "System requirements", definition: "More detailed requirements that may include more technical information." },
        { term: "Structured specification", definition: "A way of writing requirements in natural language on a standard form, so the writer's freedom is limited and every requirement answers the same fields." },
        { term: "Pre-condition", definition: "A statement of what must be true before a function is called." },
        { term: "Post-condition", definition: "A statement of what is true after a function is called." },
        { term: "Use case", definition: "A kind of scenario in the UML that identifies the actors in an interaction and describes the interaction itself." },
        { term: "Actor", definition: "A person or another system that takes part in an interaction with the system." },
        { term: "Software requirements document", definition: "The official statement of what is required of the system developers, holding both the user requirements definition and the system requirements specification." },
        { term: "Requirements validation", definition: "Demonstrating that the requirements define the system that the customer really wants." },
        { term: "Requirements management", definition: "Managing changing requirements during requirements engineering and system development, including tracking individual requirements and the links between them." }
      ],

      oral: [
        {
          concept: "What are the four generic activities of requirements engineering, and how do they run?",
          answer:
            "They are requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. They are called generic because they are common to all requirements processes. In practice requirements engineering is iterative: the activities are interleaved, so the result of validation or a change request can send the team back to an earlier activity."
        },
        {
          concept: "What is the difference between user requirements and system requirements?",
          answer:
            "User requirements have to be understandable by end-users and customers who do not have a technical background. System requirements are more detailed and may include more technical information. Both are written into the same requirements document, the user requirements as a definition and the system requirements as a specification."
        },
        {
          concept: "What is a structured specification, and when is it a bad choice?",
          answer:
            "A structured specification is an approach to writing requirements where the freedom of the requirements writer is limited and the requirements are written in a standard way, on a form where each field provides information about one aspect of the requirement. It works well for embedded control systems, but it is sometimes too rigid for business system requirements, where the useful information does not fit the fields."
        },
        {
          concept: "What is requirements validation, and which checks does it involve?",
          answer:
            "Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants. It is important because requirements error costs are high. It involves five checks: validity, whether the system provides the functions that best support the customer's needs; consistency, whether requirements conflict; completeness, whether all required functions are included; realism, whether they can be implemented with the available budget and technology; and verifiability, whether they can be checked."
        },
        {
          concept: "What is requirements management, and why is it needed?",
          answer:
            "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. It is needed because new requirements emerge while the system is being developed and after it has gone into use. It keeps track of individual requirements and maintains links between dependent requirements so the impact of a change can be assessed, and it establishes a formal process for change proposals."
        }
      ],

      professorQuestions: [
        {
          question:
            "Software product that developed to be sold to arrange of different customers is: a. Generic Software, b. Customized Software, c. Distributed Software, d. Niched software.",
          answer: null
        },
        {
          question: "User requirements are expressed as ______ in Extreme Programming: a. Implementation tasks, b. Functionalities, c. User stories, d. Use cases.",
          answer: null
        },
        {
          question:
            "Select the option that suits the Manifesto for Agile Software Development: a. Following a plan, b. Customer Collaboration, c. Comprehensive documentation, d. Contract negotiation.",
          answer: null
        },
        {
          question:
            "The system services and constraints that generated during requirements engineering process is: a. Requirements, b. Requirements engineering, c. Requirements managements, d. Requirements elicitation.",
          answer: null
        },
        {
          question: "Which phase of the RUP is used to establish a business case for the system? a. Transition, b. Elaboration, c. Construction, d. Inception.",
          answer: null
        },
        {
          question: "Who is responsible for prioritizing the product backlog in scrum method? a. Developers team, b. Scrum master, c. Product owner, d. Tester.",
          answer: null
        },
        {
          question:
            "Which one of the following attributes not included in agile methods? a. Iteration occurs within activities, b. Iteration occurs across activities, c. Incremental delivery, d. Embrace change.",
          answer: null
        },
        {
          question:
            "The cost of accommodating changing customer requirements reduced in: a. V-model, b. Waterfall model, c. Incremental model, d. W-model.",
          answer: null
        },
        {
          question:
            "Which one of the following models develop a system through building small portions of all the features? a. Incremental model, b. Waterfall model, c. Iterative model, d. Reuse-oriented model.",
          answer: null
        },
        {
          question: "In Brainstorming, the Storm activity concentrates on: a. Generate as many ideas as possible, b. Quality of the ideas, c. Criticism of ideas, d. Review, clarify, improve ideas.",
          answer: null
        }
      ],
      professorNote:
        "These ten questions are the Test Yourself block on slides 60 and 61 of this file. They revise earlier weeks of the course (agile methods, RUP, scrum, process models), not the requirements material of this lecture, so none of them can be answered from this lecture and the page says so rather than guessing. The options are set inline here because this field holds one block of text.",

      recap: [
        "Requirements engineering has four generic activities: elicitation and analysis, specification, validation, management. In practice they are interleaved.",
        "User requirements must be readable by non-technical customers; system requirements are more detailed and may be technical.",
        "Four notations: natural language, structured natural language, graphical notations, mathematical specifications.",
        "A structured specification limits the writer to fixed fields; pre-condition says what holds before the call, post-condition what holds after.",
        "The requirements document is the official statement of what is required, and it says WHAT, not HOW.",
        "Validation asks: valid, consistent, complete, realistic, verifiable.",
        "Validation techniques: requirements reviews, prototyping, test-case generation.",
        "Requirements management tracks changing requirements and the links between them so the impact of a change can be assessed."
      ]
    },
    /* ================================================================ 6 */
    {
      title: "Business models and requirements in context",
      summary:
        "The business model canvas and its nine building blocks, then system modelling: the four perspectives, context models, use cases and sequence diagrams.",
      bigPicture:
        "This lecture has two halves that answer one question: what surrounds the software we are specifying. The first half is the business model, the reasoning behind how an organisation creates, delivers and captures value, which is where the customer's real requirements come from. The second half is system modelling, the abstract models that show a system from four perspectives and fix its boundary and its interactions before the requirements are written.",

      sections: [
        {
          heading: "What a business model is",
          define:
            "A **business model** describes the rationale of how an organization creates, delivers and captures value.",
          explain:
            "The definition names three verbs in order, and the order matters. Creating value is making something someone wants; delivering it is getting it to them; capturing it is keeping part of the value as revenue. A model that does the first two and not the third is a charity, not a business.",
          example:
            "A pharmacy creates value by stocking the medicines a neighbourhood needs, delivers it by opening a counter on the high street, and captures it by selling at a margin. Each of the three is a separate decision, and each can be changed without the other two.",
          connect:
            "This is the sentence the rest of the first half unpacks. The canvas in the next section is simply the nine places where those three verbs are written down.",
          blocks: [
            {
              type: "note",
              title: "Why a canvas at all",
              source: "lecture",
              text:
                "We need a common language to describe, challenge, design and invent new business models more systematically. The Business Model Canvas gives that language in nine building blocks."
            }
          ]
        },
        {
          heading: "The Business Model Canvas and its nine building blocks",
          define:
            "The **Business Model Canvas** is a single page divided into nine **building blocks**: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, and cost structure.",
          explain:
            "Each block has a question attached to it, and the questions are how the canvas is used. Who are the customers? What is compelling about the proposition and why do customers buy or use it? How are the propositions promoted, sold and delivered, and is it working? How do you interact with the customer through their journey of using the product? How does the business earn revenue from the value propositions? What unique strategic assets must the business have to compete? What uniquely strategic things does the business do to deliver its proposition? What can the company not do, so that it can focus on its key activities? What are the business's major cost drivers and how are they linked to revenue?",
          example:
            "A university food delivery service fills the page in one sitting: students on campus, hot food within twenty minutes, ordering through an app, no phone support, a fee per order plus a subscription, three kitchens, cooking and dispatch, a deal with the campus security office, and rent plus driver wages.",
          connect:
            "The nine blocks are the next nine sections, in the canvas order. The canvas itself is the diagram below, and it is worth learning the layout as well as the names, because the left side is cost and the right side is revenue.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the canvas on slide 30.",
              html:
                "<img src=\"assets/software-engineering/lecture-02/fig-01.png\" alt=\"Business model canvas split into key partners, key activities, key resources, value proposition, customer relationships, channels, cost structure and revenue streams, with the left canvas labelled efficiency and the right canvas labelled value\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "The canvas layout. Left of the value proposition is what the business does and spends; right of it is who it serves and earns from."
            },
            {
              type: "table",
              source: "lecture",
              head: ["Building block", "The question it answers"],
              rows: [
                ["Customer segments (CS)", "Who you serve? Who are the customers? What do they think, see, feel, do?"],
                ["Value propositions (VP)", "What is compelling about the proposition? Why do customers buy or use it?"],
                ["Channels (CH)", "How are these propositions promoted, sold and delivered? Why? Is it working?"],
                ["Customer relationships", "How do you interact with the customer through their journey and usage of your product?"],
                ["Revenue streams (R$)", "How does the business earn revenue from the value propositions?"],
                ["Key resources (KR)", "What unique strategic assets must the business have to compete?"],
                ["Key activities (KA)", "What uniquely strategic things does the business do to deliver its proposition?"],
                ["Key partnerships (KP)", "What can the company not do, so that it can focus on its key activities?"],
                ["Cost structure (C$)", "What are the business's major cost drivers? How are they linked to revenue?"]
              ],
              caption: "The nine building blocks with the question each one asks (slides 6 to 28)."
            }
          ]
        },
        {
          heading: "Customer segments",
          define:
            "**Customer segments** is the block that answers who you serve. The slides name four kinds of segment: **mass market**, **niche market**, **segmented**, and **multi-sided platforms**.",
          explain:
            "A mass market treats all customers as having the same problem. A niche market is a group with very particular needs. A segmented business serves several groups whose needs differ, and a multi-sided platform serves different kinds of user at once, each of which needs the other for the platform to be worth anything.",
          example:
            "A phone charger sold in every electronics shop serves a mass market. Software for a specific hospital laboratory serves a niche. A bank that offers current accounts to students and mortgages to families is segmented. A marketplace where restaurants sell to diners is a multi-sided platform: the diners do not come without the restaurants, and the restaurants do not come without the diners.",
          connect:
            "This is the first block on the right of the canvas, and everything to its left exists to serve it. If the segment is wrong, the value proposition is answering the wrong question.",
          blocks: [
            {
              type: "list",
              source: "lecture",
              items: [
                "**Mass market**: one large group with a common need.",
                "**Niche market**: a segment with extremely defined characteristics and very particular needs.",
                "**Segmented**: several segments whose needs and problems differ slightly.",
                "**Multi-sided platforms**: different types of user, where each side needs the other."
              ]
            }
          ]
        },
        {
          heading: "Market segmentation levels",
          define:
            "Market segmentation can be carried out at different levels: **segments**, **niches**, **local areas**, **individuals**, and **mass marketing**.",
          explain:
            "The reason segmentation exists is that consumers have different needs, and good sellers have to satisfy them by designing a separate marketing program for each buyer. Mass marketing is the level where you stop doing that: products and services which target the mass market segment are appealing to, or fulfil the needs of, a wide cross section of the population, and do not discriminate between different customer segments. The value propositions, distribution channels and customer relationships are meant for consumption by a big number of people who have a common problem, and this type of business model is often found in the consumer electronics sector.",
          example:
            "A niche market, at the other end, refers to a customer segment with extremely defined characteristics and very particular needs, and its value propositions, distribution channels and customer relationships are closely defined according to the preferences of that particular customer segment.",
          connect:
            "This is the level of detail behind the customer segments block: choosing the segment is choosing which level of segmentation the whole canvas is written at.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Level", "What it means on the slides"],
              rows: [
                [
                  "Mass marketing",
                  "Products and services that appeal to a wide cross section of the population and do not discriminate between different customer segments. Value propositions, channels and relationships are meant for a big number of people who have a common problem. Often found in consumer electronics."
                ],
                [
                  "Niche marketing",
                  "A customer segment with extremely defined characteristics and very particular needs, where value propositions, distribution channels and customer relationships are closely defined according to the preferences of that particular segment."
                ],
                [
                  "Segments, local areas, individuals",
                  "The intermediate levels named on the slide, between mass marketing and the single buyer for whom a separate marketing program is designed."
                ]
              ],
              caption: "Market segmentation levels (slides 8 and 9)."
            }
          ]
        },
        {
          heading: "Value propositions",
          define:
            "A **value proposition** is what is compelling about the offer: the reason a customer buys or uses the product rather than another.",
          explain:
            "The slides list the most common kinds: **newness**, **performance**, **customization**, **convenience and usability**, **attractive design**, **price**, **risk reduction**, and **accessibility**. They are different answers to the same question, and a product usually leans on one or two of them rather than all eight.",
          example:
            "Two note-taking apps can both be correct software and have different propositions: one sells convenience, because it opens in one tap; the other sells risk reduction, because it keeps an offline copy of everything. The features that matter follow from which one you claim.",
          connect:
            "The value proposition sits in the middle of the canvas, between what the business does and whom it serves. Everything on the left is there to produce it, and everything on the right is there to deliver and charge for it.",
          blocks: [
            {
              type: "list",
              source: "lecture",
              items: [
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
          heading: "Channels",
          define:
            "**Channels** answer how the value is delivered to your customers: how the propositions are promoted, sold and delivered.",
          explain:
            "The slides divide channels into **own direct** and **partner indirect**, and name five channel types: web sales, own stores, partner, stores, and wholesaler. The question attached to the block does not stop at naming them: it also asks why, and whether it is working.",
          example:
            "A bakery that sells from its own counter uses an own direct channel. The same bakery selling through a supermarket uses a partner indirect channel, and it now shares part of the value with the supermarket in exchange for reach.",
          connect:
            "Channels are the physical answer to the value proposition: the proposition says what the customer gets, and the channel says how it reaches them. They also decide part of the cost structure later in the canvas."
        },
        {
          heading: "Customer relationships",
          define:
            "**Customer relationships** are the communication environment with your customers: how you interact with them through their journey and their usage of the product.",
          explain:
            "The slides list six kinds: **personal assistance**, **dedicated personal assistance**, **self-service**, **automated services**, **communities**, and **co-creation**. They run from a person answering you to the customer helping to build the thing, and each one costs a different amount to run.",
          example:
            "A bank with a branch counter offers personal assistance. The same bank with a cash machine offers self-service. A bank with a forum where customers answer each other runs a community. The product is similar in all three; the relationship is the part that changed.",
          connect:
            "This block sits beside channels and answers the other half of the same question: the channel is how the offer travels to the customer, and the relationship is how the two sides talk while it does."
        },
        {
          heading: "Revenue streams",
          define:
            "**Revenue streams** are your revenue sources: the ways the business earns revenue from the value propositions.",
          explain:
            "The slides name seven: **asset sale**, **usage fee**, **subscription fees**, **lending, renting or leasing**, **licensing**, **brokerage fees**, and **advertising**. Each one sells something different: the asset itself, the use of a service, continued access, temporary exclusive rights to an asset, a licence to use content whose copyright the owner keeps, the service of standing between two parties, or attention.",
          example:
            "The same online course can be sold as an asset (buy the video files), by usage (pay per lesson watched), by subscription (a monthly fee for the whole catalogue), or by licensing (a university pays for its students to use it).",
          connect:
            "Revenue streams are the right-hand counterweight to the cost structure at the bottom left. The canvas is read as a balance: what comes in on this block has to cover what goes out on that one.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Revenue stream", "What is sold"],
              rows: [
                ["Asset sale", "Ownership rights are sold of a physical product."],
                ["Usage fee", "Use of a particular service is sold, the amount paid depending on the usage."],
                ["Subscription fees", "Continuous or repeated access to a service is sold."],
                ["Lending / Renting / Leasing", "Granting someone the exclusive right to a particular asset for a fixed period in return for a fee."],
                ["Licensing", "The content owners retain copyright while selling licenses to third parties."],
                ["Brokerage fees", "Derives from an intermediation service performed on behalf of two or more parties."],
                ["Advertising", "Fees for advertising a particular product, service or brand form the basis of this revenue stream."]
              ],
              caption: "Revenue generation (slide 18)."
            },
            {
              type: "p",
              source: "lecture",
              text:
                "There are two **types** of revenue. **Transaction revenues** result from one-time customer payments. **Recurring revenues** result from ongoing payments to either deliver a value proposition to customers or provide post-purchase customer support."
            }
          ]
        },
        {
          heading: "Pricing strategy",
          define:
            "The slides give three pricing strategies: **cost-based pricing**, **value-based pricing**, and **market-based pricing**.",
          explain:
            "Cost-based pricing sets your price as a multiple of cost, or cost plus a determined amount. Value-based pricing bases your price on what your product and service is worth to the buyer. Market-based pricing lets the market determine the price.",
          example:
            "A printing service that charges materials plus forty per cent is pricing on cost. A hospital billing system priced at what the hospital saves in administrative hours is pricing on value. A taxi app whose fare moves with demand is letting the market set the price.",
          connect:
            "This is the last decision inside the revenue block: the seven revenue streams say what you charge for, and the pricing strategy says how the number is arrived at."
        },
        {
          heading: "Key resources",
          define:
            "**Key resources** are the items you need to create your value proposition: the unique strategic assets the business must have to compete.",
          explain:
            "The slides group them as **physical**, **human**, and **financial**. A resource is key when the proposition cannot be produced without it, not merely when the business happens to own it.",
          example:
            "For a delivery kitchen the physical resources are the kitchens and the bikes, the human resource is the cooks and the riders, and the financial resource is the cash to pay both before the orders are paid for.",
          connect:
            "Resources are what the key activities later act on. The canvas puts these two blocks side by side because a business is a set of resources plus the things done with them."
        },
        {
          heading: "Key activities",
          define:
            "**Key activities** are the things you do with those resources: what uniquely strategic things the business does to deliver its proposition.",
          explain:
            "The slides name three: **production**, **problem solving**, and **maintenance**. Production makes the thing, problem solving works out the answer for each customer, and maintenance keeps what already exists working.",
          example:
            "A software company with a support contract runs all three: it produces new versions, it solves each customer's configuration problem, and it maintains the installations already in use.",
          connect:
            "Activities are the verb to the resources' noun. Together they fill the two left-hand blocks above the cost structure, because everything a business does with what it owns eventually shows up as a cost."
        },
        {
          heading: "Key partnerships",
          define:
            "**Key partnerships** are third parties who also perform key activities in order to provide the value proposition.",
          explain:
            "The question on the slide is phrased from the other side: what can the company not do, so that it can focus on its key activities? The slides give two reasons for a partnership: **optimization and economy of scale**, and **reduction of risk and uncertainty**.",
          example:
            "A small online shop uses a courier instead of buying vans. It is cheaper per parcel because the courier already has the scale, which is optimization, and the shop no longer carries the risk of a delivery fleet, which is risk reduction.",
          connect:
            "Partnerships are the outer edge of the left side of the canvas. They are how a business gets the activities it cannot do itself without owning the resources for them."
        },
        {
          heading: "Cost structure",
          define:
            "**Cost structure** is your costs: the business's major cost drivers, and how they are linked to revenue.",
          explain:
            "The slides give four labels: **cost-driven**, **value-driven**, **fixed costs**, and **variable costs**. A cost-driven business competes by keeping costs low; a value-driven one spends to create a premium offer. Fixed costs do not change with volume, and variable costs do.",
          example:
            "A budget airline is cost-driven and works hard to keep every cost variable. A luxury hotel is value-driven and carries large fixed costs, because the building and the staff are what the guest is paying for.",
          connect:
            "This closes the canvas: every resource, activity and partnership from the blocks above ends up as a line here, and the revenue streams on the right have to cover the total."
        },
        {
          heading: "System modelling and its four perspectives",
          define:
            "**System modelling** is the process of developing abstract models of a system, each model presenting a different view or perspective of that system.",
          explain:
            "System modelling has now come to mean representing a system using some kind of graphical notation, which is now almost always based on notations in the **Unified Modeling Language (UML)**. It helps the analyst to understand the functionality of the system, and the models are used to communicate with customers.",
          example:
            "The same clinic system is drawn four times: once with the other systems around it, once with the interactions a receptionist performs, once with the classes that hold patient data, and once with the states a prescription moves through. No single drawing shows all four.",
          connect:
            "The business model half of the lecture said who the customer is and what value they get. This half starts the models that turn that into a system, and the four perspectives below are the four kinds of drawing you will be asked to produce.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Reconstructed from slides 37 to 42, which give each perspective its notation.",
              svg:
                '<svg viewBox="0 0 660 300" role="img" aria-label="Four perspectives of a system: external, interaction, structural, behavioural, each with the model used for it">' +
                '<rect x="230" y="10" width="200" height="44" rx="8" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="330" y="38" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="13" style="fill:var(--ink)">Perspectives of a system</text>' +
                '<line x1="330" y1="54" x2="330" y2="74" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<line x1="80" y1="74" x2="580" y2="74" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<line x1="80" y1="74" x2="80" y2="94" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<line x1="247" y1="74" x2="247" y2="94" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<line x1="414" y1="74" x2="414" y2="94" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<line x1="580" y1="74" x2="580" y2="94" style="stroke:var(--line-strong)" stroke-width="1.6"/>' +
                '<rect x="14" y="94" width="132" height="34" rx="6" style="fill:none;stroke:var(--accent)"/>' +
                '<text x="80" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink)">External</text>' +
                '<rect x="181" y="94" width="132" height="34" rx="6" style="fill:none;stroke:var(--accent)"/>' +
                '<text x="247" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink)">Interaction</text>' +
                '<rect x="348" y="94" width="132" height="34" rx="6" style="fill:none;stroke:var(--accent)"/>' +
                '<text x="414" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink)">Structural</text>' +
                '<rect x="514" y="94" width="132" height="34" rx="6" style="fill:none;stroke:var(--accent)"/>' +
                '<text x="580" y="116" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" style="fill:var(--ink)">Behavioral</text>' +
                '<text x="80" y="152" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">context or environment</text>' +
                '<text x="80" y="170" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--accent)">context model</text>' +
                '<text x="80" y="186" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--accent)">architecture model</text>' +
                '<text x="247" y="152" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">interactions with the</text>' +
                '<text x="247" y="168" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">environment or between</text>' +
                '<text x="247" y="184" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">components</text>' +
                '<text x="247" y="204" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--accent)">use case, sequence</text>' +
                '<text x="414" y="152" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">organization of the system</text>' +
                '<text x="414" y="168" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">or of the data it processes</text>' +
                '<text x="414" y="188" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--accent)">class diagram</text>' +
                '<text x="580" y="152" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">dynamic behaviour and</text>' +
                '<text x="580" y="168" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">response to events</text>' +
                '<text x="580" y="188" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--accent)">activity, state machine</text>' +
                "</svg>",
              caption: "The four perspectives and the notation the slides attach to each."
            }
          ]
        },
        {
          heading: "Context models",
          define:
            "**Context models** are used to illustrate the operational context of a system: they show what lies outside the system boundaries.",
          explain:
            "Architectural models show the system and its relationship with other systems. The distinction is what the drawing is for: a context model answers where this system ends and everything else begins, and an architectural model answers how the system is put together.",
          example:
            "For an ATM, the context is not inside the machine. The auto-teller system talks to a security system, an account database, a branch accounting system, a branch counter system, a usage database, and a maintenance system, and every one of them is outside the boundary.",
          connect:
            "This is the external perspective from the previous section, drawn out. It comes first among the models because you cannot describe interactions until you know which other systems are on the other side of them.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the context of an ATM system on slide 45.",
              html:
                "<img src=\"assets/software-engineering/lecture-02/fig-02.png\" alt=\"Context of an ATM system: the auto-teller system sits between the branch accounting system and the branch counter system, with the security system above, the account database and usage database on the right and the maintenance system below\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The context of an ATM system: six external systems, and the machine in the middle."
            }
          ]
        },
        {
          heading: "Interaction models",
          define:
            "**Interaction models** model the interactions between a system and its environment, or between the components of a system.",
          explain:
            "Modelling user interaction is important because it helps to identify user requirements. Use case diagrams and sequence diagrams may be used for interaction modelling.",
          example:
            "A receptionist transferring a patient's data to an external records system is one interaction. Drawing it shows what the receptionist does, what the system does, and what the external system has to provide, which is three requirements found by drawing rather than by asking.",
          connect:
            "This is the second of the four perspectives, and it is the one that produces the requirements most directly, which is why the next three sections are all interaction models."
        },
        {
          heading: "Use case modelling",
          define:
            "A **use case** represents a discrete task that involves external interaction with a system. The **actors** in a use case may be people or other systems.",
          explain:
            "Use cases were developed originally to support requirements elicitation and are now incorporated into the UML. Each use case is represented diagrammatically, to provide an overview, and in a more detailed textual form. The diagram below shows the two parts of the notation: the actor, the use case, and the line of communication between them.",
          example:
            "In the Mentcare system, a medical receptionist has use cases for registering a patient and viewing personal information, a nurse for viewing and editing records, a doctor for viewing and editing records and setting up a consultation, and a manager for exporting statistics and generating reports.",
          connect:
            "The previous section named use case diagrams as one of the two interaction notations. This is the first of them; the sequence diagram comes at the end of the lecture and adds the order of events that a use case diagram leaves out.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the use case diagram on slide 48.",
              html:
                "<img src=\"assets/software-engineering/lecture-02/fig-03.png\" alt=\"Actor and use case notation: a stick figure actor labelled Patient joined by a communication line to the Make Appointment use case, with the actor, communication and use case parts labelled\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The two parts of a use case diagram: an actor and a use case, joined by a communication line."
            }
          ]
        },
        {
          heading: "A tabular description of a use case",
          define:
            "A use case is described in a table with fixed fields: **actors**, **description**, **data**, **stimulus**, **response**, and **comments**.",
          explain:
            "The diagram gives the overview and the table gives the detail, which is what the slides mean by a high-level graphical model supplemented by a more detailed tabular description. The fields answer who takes part, what happens, what data moves, what starts it, what comes back, and what the reader has to know about the conditions.",
          example:
            "For the transfer-data use case, the actors are the medical receptionist and the patient records system. The stimulus is a user command issued by the medical receptionist, and the response is confirmation that the PRS has been updated. The comments record that the receptionist must have the appropriate security permissions to access the patient information and the PRS.",
          connect:
            "This is the textual half of the use case from the previous section. The table is where the requirement becomes precise enough to test, because stimulus and response are the things a test can actually check.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "MHC-PMS: Transfer data"],
              rows: [
                ["Actors", "Medical receptionist, patient records system (PRS)"],
                [
                  "Description",
                  "A receptionist may transfer data from the Mentcare system to a general patient record database that is maintained by a health authority. The information transferred may either be updated personal information (address, phone number, etc.) or a summary of the patient's diagnosis and treatment."
                ],
                ["Data", "Patient's personal information, treatment summary"],
                ["Stimulus", "User command issued by medical receptionist"],
                ["Response", "Confirmation that PRS has been updated"],
                [
                  "Comments",
                  "The receptionist must have appropriate security permissions to access the patient information and the PRS."
                ]
              ],
              caption: "The tabular description of the Transfer data use case (slide 50)."
            }
          ]
        },
        {
          heading: "Include and extend",
          define:
            "An **include** relationship is used when you have a piece of behaviour that is similar across many use cases: you break it out as a separate use case and let the other ones include it. An **extend** relationship represents the extension of a use case to include optional functionality.",
          explain:
            "The difference is whether the behaviour is always there or only sometimes. Include is the shared part that every including use case needs; extend is the optional part that is added when a condition holds.",
          example:
            "In the bank example on the slide, withdrawing funds and depositing funds both include updating the balance, because neither can happen without it. Calculating a bonus extends depositing funds, and it only happens when the amount is over 10 000 or the customer is over 55. The bank employee is the actor who starts the bonus.",
          connect:
            "This is what stops a use case model from repeating itself: the shared behaviour from the previous sections is factored out once, and the optional behaviour is attached where it belongs instead of being written into every use case that might need it.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the include and extend example on slide 54.",
              html:
                "<img src=\"assets/software-engineering/lecture-02/fig-04.png\" alt=\"Use case diagram with include and extend: a customer and a bank employee actor, open account, deposit funds, withdraw funds, calculate bonus and update balance use cases, with the amount over 10 000 or age over 55 extension\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "Include and extend on the slides' bank example. The dashed arrows carry the stereotype; the dashed box is the condition under which the bonus is calculated."
            }
          ]
        },
        {
          heading: "Sequence diagrams",
          define:
            "**Sequence diagrams** are used to model the interactions between the actors and the objects within a system. A sequence diagram shows the sequence of interactions that take place during a particular use case.",
          explain:
            "They are used to add detail to use cases by showing the sequence of event processing in the system. The objects and actors involved are listed along the top of the diagram, with a dotted line drawn vertically from each. Interactions between objects are indicated by annotated arrows.",
          example:
            "The four parts of the notation work together on one diagram. The **lifelines**, the dotted vertical lines, identify the existence of the object over time. The **activations**, the thin bars on a lifeline, indicate when an object is performing an action. The **messages**, the annotated arrows, indicate the communications between objects. **Sequence** is read from the vertical position: earlier messages appear nearer the top.",
          connect:
            "This is the second interaction notation from the earlier section, and it is the one that supplies what a use case diagram cannot: order. A use case says a receptionist views a patient record; the sequence diagram says which object asks which other object, and in what order.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Reconstructed from the sequence diagram notation on slides 57 to 61.",
              svg:
                '<svg viewBox="0 0 660 320" role="img" aria-label="Sequence diagram notation: an actor and two objects with lifelines, activations, messages and vertical sequence">' +
                '<text x="70" y="34" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">Actors</text>' +
                '<circle cx="70" cy="56" r="9" style="fill:none;stroke:var(--ink)"/>' +
                '<path d="M70 65 v26 M70 72 l-13 9 M70 72 l13 9 M70 91 l-11 20 M70 91 l11 20" style="stroke:var(--ink)" fill="none"/>' +
                '<text x="70" y="134" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">Customer</text>' +
                '<rect x="250" y="30" width="90" height="26" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="295" y="47" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink)">:Object 1</text>' +
                '<rect x="470" y="30" width="90" height="26" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="515" y="47" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink)">:Object 2</text>' +
                '<text x="380" y="24" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="11" style="fill:var(--ink-2)">Objects</text>' +
                '<line x1="70" y1="140" x2="70" y2="290" style="stroke:var(--ink-3)" stroke-width="1.2" stroke-dasharray="4 4"/>' +
                '<line x1="295" y1="56" x2="295" y2="290" style="stroke:var(--ink-3)" stroke-width="1.2" stroke-dasharray="4 4"/>' +
                '<line x1="515" y1="56" x2="515" y2="290" style="stroke:var(--ink-3)" stroke-width="1.2" stroke-dasharray="4 4"/>' +
                '<rect x="290" y="90" width="10" height="90" style="fill:var(--accent);opacity:0.45"/>' +
                '<rect x="510" y="130" width="10" height="60" style="fill:var(--accent);opacity:0.45"/>' +
                '<line x1="76" y1="90" x2="286" y2="90" style="stroke:var(--ink)" stroke-width="1.4" marker-end="url(#seq1)"/>' +
                '<defs><marker id="seq1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" style="fill:var(--ink)"/></marker></defs>' +
                '<text x="180" y="82" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--ink-2)">message</text>' +
                '<line x1="302" y1="130" x2="506" y2="130" style="stroke:var(--ink)" stroke-width="1.4" marker-end="url(#seq1)"/>' +
                '<text x="400" y="122" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--ink-2)">message</text>' +
                '<line x1="506" y1="190" x2="302" y2="190" style="stroke:var(--ink)" stroke-width="1.4" marker-end="url(#seq1)"/>' +
                '<text x="400" y="182" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--ink-2)">message</text>' +
                '<text x="600" y="120" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--accent)">lifelines</text>' +
                '<text x="600" y="160" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--accent)">activations</text>' +
                '<text x="600" y="240" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--accent)">sequence:</text>' +
                '<text x="600" y="256" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="10" style="fill:var(--ink-3)">earlier is higher</text>' +
                "</svg>",
              caption:
                "The notation on one diagram: lifelines, activations, messages, and sequence read downwards."
            }
          ]
        }
      ],

      keyTerms: [
        { term: "Business model", definition: "The rationale of how an organization creates, delivers and captures value." },
        { term: "Business Model Canvas", definition: "A one-page model of a business in nine building blocks, from customer segments and value propositions to cost structure and revenue streams." },
        { term: "Customer segment", definition: "The group or groups of customers the business serves: mass market, niche market, segmented, or multi-sided platform." },
        { term: "Value proposition", definition: "What is compelling about the offer, and the reason customers buy or use it." },
        { term: "Channel", definition: "How the value proposition is promoted, sold and delivered: own direct or partner indirect, through web sales, own stores, partner stores, or a wholesaler." },
        { term: "Revenue stream", definition: "A source of revenue from the value propositions, such as an asset sale, usage fee, subscription, licensing, brokerage fee, or advertising." },
        { term: "Transaction revenue", definition: "Revenue resulting from one-time customer payments." },
        { term: "Recurring revenue", definition: "Revenue resulting from ongoing payments to deliver a value proposition or provide post-purchase support." },
        { term: "Cost structure", definition: "The business's major cost drivers and how they are linked to revenue: cost-driven or value-driven, fixed or variable." },
        { term: "System modelling", definition: "Developing abstract models of a system, each presenting a different view or perspective, usually in a UML-based graphical notation." },
        { term: "Context model", definition: "A model that illustrates the operational context of a system and shows what lies outside its boundaries." },
        { term: "Use case", definition: "A discrete task that involves external interaction with a system, drawn as an actor, a use case, and the communication between them." },
        { term: "Actor", definition: "A participant in a use case, which may be a person or another system." },
        { term: "Include relationship", definition: "A relationship where behaviour that is similar across many use cases is broken out as a separate use case which the others include." },
        { term: "Extend relationship", definition: "A relationship that represents the extension of a use case to include optional functionality." },
        { term: "Sequence diagram", definition: "A diagram that models the interactions between actors and objects during a particular use case, showing the order in which the messages are sent." },
        { term: "Lifeline", definition: "The dotted vertical line in a sequence diagram that identifies the existence of an object over time." },
        { term: "Activation", definition: "The bar on a lifeline in a sequence diagram that indicates when an object is performing an action." }
      ],

      oral: [
        {
          concept: "What is a business model, and what is the canvas for?",
          answer:
            "A business model describes the rationale of how an organization creates, delivers and captures value. The Business Model Canvas gives us a common language to describe, challenge, design and invent new business models more systematically, by dividing the model into nine building blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships and cost structure."
        },
        {
          concept: "Name the nine building blocks and the question each one asks.",
          answer:
            "Customer segments asks who you serve. Value propositions asks what is compelling about the proposition and why customers buy or use it. Channels asks how the propositions are promoted, sold and delivered, and whether it is working. Customer relationships asks how you interact with the customer through their journey. Revenue streams asks how the business earns revenue from the value propositions. Key resources asks what unique strategic assets the business must have to compete. Key activities asks what uniquely strategic things the business does to deliver its proposition. Key partnerships asks what the company cannot do, so that it can focus on its key activities. Cost structure asks what the major cost drivers are and how they are linked to revenue."
        },
        {
          concept: "What is system modelling, and what are the four perspectives?",
          answer:
            "System modelling is the process of developing abstract models of a system, each model presenting a different view or perspective of it. It now means representing a system in a graphical notation, almost always based on the UML, and it helps the analyst understand the functionality of the system and communicate with customers. The four perspectives are external, which models the context or environment; interaction, which models the interactions between the system and its environment or between components; structural, which models the organization of the system or of the data it processes; and behavioral, which models the dynamic behaviour of the system and how it responds to events."
        },
        {
          concept: "What is the difference between an include relationship and an extend relationship?",
          answer:
            "An include relationship is used when a piece of behaviour is similar across many use cases: you break that behaviour out as a separate use case and let the other use cases include it. An extend relationship represents the extension of a use case to include optional functionality, so it applies only when its condition holds. Include is the shared part that always happens; extend is the optional part that sometimes happens."
        },
        {
          concept: "What does a sequence diagram add to a use case?",
          answer:
            "A sequence diagram models the interactions between the actors and the objects within the system, and shows the sequence of interactions that take place during a particular use case. It adds detail to a use case by showing the sequence of event processing. The actors and objects are listed along the top with a dotted lifeline from each, the activations show when an object is performing an action, the annotated arrows are the messages, and the vertical position gives the order, because earlier messages appear nearer the top."
        }
      ],

      recap: [
        "A business model describes the rationale of how an organization creates, delivers and captures value.",
        "The canvas has nine blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, cost structure.",
        "Seven revenue streams, and two types: transaction revenue and recurring revenue. Pricing can be cost-based, value-based or market-based.",
        "System modelling gives four perspectives: external, interaction, structural, behavioral.",
        "Context models show what lies outside the system boundary; architectural models show the system and its relationships with other systems.",
        "A use case is described by a diagram and by a table: actors, description, data, stimulus, response, comments.",
        "Include is shared behaviour that always happens; extend is optional functionality that happens when a condition holds.",
        "In a sequence diagram: lifelines, activations, messages, and order read from top to bottom."
      ]
    },
    /* ================================================================ 7 */
    {
      title: "Architectural Design",
      summary:
        "How a system is organised: architectural decisions, system characteristics, the four classic patterns, and the architectures of transaction processing, information and language processing systems.",
      bigPicture:
        "This lecture is about the overall structure of a software system: which components exist, how they relate, and why one structure is chosen over another. You will learn what architectural design is and why an explicit architecture is worth having, the four architectural patterns the course uses (MVC, layered, repository, client-server, and pipe and filter), and the architectures that recur in transaction processing, information systems and language processing. It matters because architecture is the link between requirements and design: the requirements say what the system must do, and the architecture decides whether it can be done at all.",

      sections: [
        {
          heading: "What architectural design is",
          define:
            "**Architectural design** is concerned with understanding how a software system should be organized and designing the overall structure of that system.",
          explain:
            "It is the critical link between design and requirements engineering, because it identifies the main structural components in a system and the relationships between them. The output of the architectural design process is an **architectural model** that describes how the system is organized as a set of communicating components.",
          example:
            "For a library system, the architectural model names the user interface, the search service, the document store and the authentication service, and says which of them talks to which. It does not say what any of them is written in, and it does not say how the search algorithm works.",
          connect:
            "This is the ground floor for the lecture. Everything that follows is a decision about the structure this section defines: which characteristics to optimise, which pattern to use, and which application architecture the system belongs to."
        },
        {
          heading: "The architecture of a packing robot control system",
          define:
            "A packing robot control system is the lecture's worked example of an architecture: separate sub-systems for vision, object identification, packaging selection, packing, arm control, gripper control and the conveyor, coordinated to pack an object.",
          explain:
            "Read the diagram as a set of components and the arrows between them. The vision system and the object identification system work out what the object is; the packaging selection system chooses what to put it in; the packing system moves it; and the arm controller, gripper controller and conveyor controller carry out the physical actions. No component knows the whole job, and each can be replaced if its interface stays the same.",
          example:
            "If the factory buys a new gripper, the gripper controller changes and the packing system keeps its side of the interface. That is the practical value of the drawing: it shows where a change stops.",
          connect:
            "This is the concrete picture behind the previous section's definition. The next section explains why drawing it explicitly is worth the effort.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the architecture of a packing robot control system on slide 5.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-01.png\" alt=\"Architecture of a packing robot control system: vision system and object identification system feeding an arm controller and gripper controller, with packaging selection system, packing system and conveyor controller below\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "The packing robot control system: seven components, each with one job, joined by the data they pass."
            }
          ]
        },
        {
          heading: "Advantages of explicit architecture",
          define:
            "An explicit architecture gives three advantages: **stakeholder communication**, **system analysis**, and **large-scale reuse**.",
          explain:
            "Stakeholder communication means the architecture may be used as a focus of discussion by system stakeholders. System analysis means that analysis of whether the system can meet its non-functional requirements is possible. Large-scale reuse means the architecture may be reusable across a range of systems, and that product-line architectures may be developed.",
          example:
            "A performance requirement of 200 concurrent users is answered by pointing at the architecture: one web layer, one application server, one database. Whether that can meet the number is an architectural question, and it can only be asked once the structure is written down.",
          connect:
            "This is why the previous section's drawing is worth making. The three advantages are also the three uses of the rest of the lecture: reuse leads to patterns, and analysis leads to the next section on characteristics.",
          blocks: [
            {
              type: "list",
              source: "lecture",
              items: [
                "**Stakeholder communication.** Architecture may be used as a focus of discussion by system stakeholders.",
                "**System analysis.** Means that analysis of whether the system can meet its non-functional requirements is possible.",
                "**Large-scale reuse.** The architecture may be reusable across a range of systems; product-line architectures may be developed."
              ]
            }
          ]
        },
        {
          heading: "Architecture reuse",
          define:
            "Systems in the same domain often have similar architectures that reflect domain concepts, and an **architectural pattern** (or **style**) captures the essence of an architecture so that it can be instantiated in different ways.",
          explain:
            "Application product lines are built around a core architecture with variants that satisfy particular customer requirements. The architecture of a system may be designed around one or more architectural patterns, and those patterns are what make reuse possible without copying a whole system.",
          example:
            "Two hospital systems built by different companies still share a structure: a user interface, a set of record services, and a database. The pattern is the part that transfers; the code is the part that does not.",
          connect:
            "This follows directly from large-scale reuse in the previous section, and it sets up the patterns themselves, which are the next six sections of the lecture."
        },
        {
          heading: "Architecture and system characteristics",
          define:
            "The architecture is where the non-functional requirements are won or lost. The slides tie five characteristics to the architectural decisions that support them: **performance**, **security**, **safety**, **availability**, and **maintainability**.",
          explain:
            "Performance comes from localising critical operations, minimising communications, and using large rather than fine-grain components. Security comes from a layered architecture with critical assets in the inner layers. Safety comes from localising safety-critical features in a small number of sub-systems. Availability comes from including redundant components and mechanisms for fault tolerance. Maintainability comes from fine-grain, replaceable components.",
          example:
            "Notice that performance and maintainability pull in opposite directions: large components reduce communication, which helps performance, while fine-grain components are easier to replace, which helps maintainability. The architecture is the place where that trade is decided, and it cannot be decided everywhere at once.",
          connect:
            "This is the system analysis advantage from two sections back, made concrete. It also explains why the patterns that follow are described with their advantages and disadvantages rather than as answers.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Characteristic", "How the architecture supports it"],
              rows: [
                ["Performance", "Localise critical operations and minimise communications. Use large rather than fine-grain components."],
                ["Security", "Use a layered architecture with critical assets in the inner layers."],
                ["Safety", "Localise safety-critical features in a small number of sub-systems."],
                ["Availability", "Include redundant components and mechanisms for fault tolerance."],
                ["Maintainability", "Use fine-grain, replaceable components."]
              ],
              caption: "Architecture and system characteristics (slide 8)."
            }
          ]
        },
        {
          heading: "Architectural patterns",
          define:
            "An **architectural pattern** is a stylized description of good design practice, which has been tried and tested in different environments.",
          explain:
            "Patterns are a means of representing, sharing and reusing knowledge. They should include information about when they are and when they are not useful, and they may be represented using tabular and graphical descriptions. That is exactly the form the next sections use: a table of name, description, example, when used, advantages and disadvantages, plus a diagram.",
          example:
            "The five patterns in this lecture are described in the same table shape, so they can be compared field by field. That is the point of the table: a pattern you cannot compare is a pattern you cannot choose.",
          connect:
            "This is the form that the pattern sections follow, and the reason they are written as tables rather than prose."
        },
        {
          heading: "The Model-View-Controller (MVC) pattern",
          define:
            "**MVC** separates presentation and interaction from the system data. The system is structured into three logical components that interact with each other: the **Model** manages the system data and the associated operations on that data, the **View** defines and manages how the data is presented to the user, and the **Controller** manages user interaction, such as key presses and mouse clicks, and passes these interactions to the View and the Model.",
          explain:
            "It is used when there are multiple ways to view and interact with data, and also when the future requirements for interaction and presentation of data are unknown. Its advantage is that it allows the data to change independently of its representation and vice versa. Its disadvantage is that it can involve additional code and code complexity when the data model and interactions are simple.",
          example:
            "The slides' web example is the ordinary one: a browser view, a controller that handles the request, and a model that holds the data. The same data can then be shown as a page, a report, or a mobile screen without changing the model.",
          connect:
            "This is the first of the five patterns, and it is the one that deals with presentation and interaction. The next pattern, layered, deals with the structure of the system underneath that presentation.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "MVC"],
              rows: [
                ["Name", "MVC (Model-View-Controller)"],
                [
                  "Description",
                  "Separates presentation and interaction from the system data. The system is structured into three logical components that interact with each other. The Model component manages the system data and associated operations on that data. The View component defines and manages how the data is presented to the user. The Controller component manages user interaction (e.g., key presses, mouse clicks, etc.) and passes these interactions to the View and the Model."
                ],
                ["Example", "The architecture of a web-based application system organized using the MVC pattern."],
                [
                  "When used",
                  "Used when there are multiple ways to view and interact with data. Also used when the future requirements for interaction and presentation of data are unknown."
                ],
                ["Advantages", "Allows the data to change independently of its representation and vice versa."],
                [
                  "Disadvantages",
                  "Can involve additional code and code complexity when the data model and interactions are simple."
                ]
              ],
              caption: "The MVC pattern (slides 11 and 12). The pattern is the basis of interaction management in many web-based systems."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the organization of the Model-View-Controller on slide 14.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-02.png\" alt=\"Model-View-Controller organisation: controller, view and model boxes linked by view selection, user events, state change, change notification and state query arrows\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The three components of MVC and the four kinds of message between them."
            }
          ]
        },
        {
          heading: "Layered architecture",
          define:
            "A **layered architecture** organises the system into a set of layers (or abstract machines), each of which provides a set of services. It is used to model the interfacing of sub-systems.",
          explain:
            "The pattern organises the system into layers with related functionality associated with each layer, and a layer provides services to the layer above it, so the lowest-level layers represent core services that are likely to be used throughout the system. It supports the incremental development of sub-systems in different layers, and when a layer interface changes, only the adjacent layer is affected. However, it is often artificial to structure systems in this way.",
          example:
            "It is used when building new facilities on top of existing systems, when the development is spread across several teams with each team responsible for a layer of functionality, and when there is a requirement for multi-level security. The slides' example is a layered model of a system for sharing copyright documents held in different libraries.",
          connect:
            "Layering is the pattern that the security characteristic from earlier is built on, because critical assets go in the inner layers. It is also the pattern that the information system architectures at the end of the lecture turn out to be.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "Layered architecture"],
              rows: [
                [
                  "Description",
                  "Organizes the system into layers with related functionality associated with each layer. A layer provides services to the layer above it so the lowest-level layers represent core services that are likely to be used throughout the system."
                ],
                ["Example", "A layered model of a system for sharing copyright documents held in different libraries."],
                [
                  "When used",
                  "Used when building new facilities on top of existing systems; when the development is spread across several teams with each team responsibility for a layer of functionality; when there is a requirement for multi-level security."
                ],
                [
                  "Advantages",
                  "Allows replacement of entire layers so long as the interface is maintained. Redundant facilities (e.g., authentication) can be provided in each layer to increase the dependability of the system."
                ],
                [
                  "Disadvantages",
                  "In practice, providing a clean separation between layers is often difficult and a high-level layer may have to interact directly with lower-level layers rather than through the layer immediately below it. Performance can be a problem because of multiple levels of interpretation of a service request as it is processed at each layer."
                ]
              ],
              caption: "The layered architecture pattern (slides 17 and 18)."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the generic layered architecture on slide 19.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-03.png\" alt=\"Generic layered architecture: user interface, user interface management with authentication and authorization, core business logic with system utilities, and system support for the operating system and database\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "A generic layered architecture, with the user interface at the top and system support at the bottom."
            }
          ]
        },
        {
          heading: "Repository architecture",
          define:
            "In a **repository architecture**, all data in a system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository.",
          explain:
            "Sub-systems must exchange data, and there are two ways to do it: shared data is held in a central database or repository and may be accessed by all sub-systems, or each sub-system maintains its own database and passes data explicitly to other sub-systems. When large amounts of data are to be shared, the repository model is most commonly used, because it is an efficient data sharing mechanism.",
          example:
            "The slides' example is an IDE, where the components use a repository of system design information and each software tool generates information that is then available for use by other tools. The UML editor, the code generator, the design analyzer and the report generator never talk to each other; they all read and write the project repository.",
          connect:
            "Where layering organises the system by level of service, a repository organises it around shared data. It is the pattern to reach for when the data is the thing that has to be consistent.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "Repository"],
              rows: [
                [
                  "Description",
                  "All data in a system is managed in a central repository that is accessible to all system components. Components do not interact directly, only through the repository."
                ],
                [
                  "Example",
                  "An IDE where the components use a repository of system design information. Each software tool generates information which is then available for use by other tools."
                ],
                [
                  "When used",
                  "You should use this pattern when you have a system in which large volumes of information are generated that has to be stored for a long time."
                ],
                [
                  "Advantages",
                  "Components can be independent: they do not need to know of the existence of other components. Changes made by one component can be propagated to all components. All data can be managed consistently (e.g., backups done at the same time) as it is all in one place."
                ],
                [
                  "Disadvantages",
                  "The repository is a single point of failure so problems in the repository affect the whole system. Distributing the repository across several computers may be difficult."
                ]
              ],
              caption: "The repository pattern (slides 22 and 23)."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the repository architecture for an IDE on slide 24.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-04.png\" alt=\"Repository architecture for an IDE: the project repository at the centre, with UML editors, code generators, Java editor, Python editor, design analyzer, report generator and design translator around it\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "A repository architecture for an IDE. Every tool touches the repository; no tool touches another tool."
            }
          ]
        },
        {
          heading: "Client-server architecture",
          define:
            "A **client-server architecture** is a distributed system model which shows how data and processing is distributed across a range of components.",
          explain:
            "It is a set of stand-alone **servers** which provide specific services such as printing or data management, a set of **clients** which call on these services, and a **network** which allows clients to access servers. It can be implemented on a single computer. It is used when data in a shared database has to be accessed from a range of locations, and, because servers can be replicated, it may also be used when the load on a system is variable.",
          example:
            "The slides' example is a film and video or DVD library organized as a client-server system: four clients on the internet, and separate servers for the catalogue, the video store, the photo store, and film and photo information.",
          connect:
            "This is the pattern for distributing the system across machines, which is what the previous three patterns do not decide. It is also the pattern that the availability characteristic is easiest to see in, because a server can be replicated.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "Client-server"],
              rows: [
                [
                  "Description",
                  "In a client-server architecture, the functionality of the system is organized into services, with each service delivered from a separate server. Clients are users of these services and access servers to make use of them."
                ],
                ["Example", "A film and video/DVD library organized as a client-server system."],
                [
                  "When used",
                  "Used when data in a shared database has to be accessed from a range of locations. Because servers can be replicated, may also be used when the load on a system is variable."
                ],
                [
                  "Advantages",
                  "The principal advantage of this model is that servers can be distributed across a network. General functionality (e.g., a printing service) can be available to all clients and does not need to be implemented by all services."
                ],
                [
                  "Disadvantages",
                  "Each service is a single point of failure so susceptible to denial of service attacks or server failure. Performance may be unpredictable because it depends on the network as well as the system. May be management problems if servers are owned by different organizations."
                ]
              ],
              caption: "The client-server pattern (slides 26 and 27)."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the client-server architecture for a film library on slide 28.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-05.png\" alt=\"Client-server architecture for a film library: four clients connected through the internet to a catalog server, a video server, a picture server and a web server\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "A client-server architecture for a film library."
            }
          ]
        },
        {
          heading: "Pipe and filter architecture",
          define:
            "In a **pipe and filter** architecture, functional transformations process their inputs to produce outputs: each processing component (a **filter**) is discrete and carries out one type of data transformation, and the data flows, as in a **pipe**, from one component to another for processing.",
          explain:
            "It may be referred to as a pipe and filter model, as in the UNIX shell. Variants of this approach are very common, and when transformations are sequential this is a **batch sequential** model, which is extensively used in data processing systems. It is commonly used in data processing applications, both batch- and transaction-based, where inputs are processed in separate stages to generate related outputs. It is not really suitable for interactive systems.",
          example:
            "The slides' example is a payments system: read issued invoices and identify payments, then either issue receipts or find payments due and issue a payment reminder. Each box does one transformation, and the arrows carry the data.",
          connect:
            "This is the pattern for processing rather than for storing or serving. Where repository keeps data in one place and client-server spreads services over a network, pipe and filter moves data through a sequence of steps, which is why the transaction processing systems at the end of the lecture are organised this way.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Field", "Pipe and filter"],
              rows: [
                [
                  "Description",
                  "The processing of the data in a system is organized so that each processing component (filter) is discrete and carries out one type of data transformation. The data flows (as in a pipe) from one component to another for processing."
                ],
                ["Example", "A pipe and filter system used for processing invoices."],
                [
                  "When used",
                  "Commonly used in data processing applications (both batch- and transaction-based) where inputs are processed in separate stages to generate related outputs."
                ],
                [
                  "Advantages",
                  "Easy to understand and supports transformation reuse. Workflow style matches the structure of many business processes. Evolution by adding transformations is straightforward. Can be implemented as either a sequential or concurrent system."
                ],
                [
                  "Disadvantages",
                  "The format for data transfer has to be agreed upon between communicating transformations."
                ]
              ],
              caption: "The pipe and filter pattern (slides 30 and 31)."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the pipe and filter payments example on slide 34.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-06.png\" alt=\"Pipe and filter architecture for a payments system: read issued invoices, identify payments, issue receipts, find payments due and issue payment reminder, with invoices, payments, receipts and reminders as data stores\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "A pipe and filter architecture used in a payments system."
            },
            {
              type: "code",
              lang: "sh",
              source: "lecture",
              title: "The UNIX shell, the lecture's own example of pipe and filter",
              code: "% ls folder-name | grep -v match-string | more",
              purpose:
                "Show the pipe and filter style in one line: each command is a filter, and the pipe passes the output of one into the next.",
              keyPoints: [
                { code: "ls folder-name", text: "Lists the contents of a folder: this filter produces the data." },
                { code: "grep -v match-string", text: "Removes the lines that match: this filter transforms the data." },
                { code: "more", text: "Displays the result a page at a time: this filter consumes the data." }
              ],
              caption:
                "The slides also give a longer example, `cat access.log | grep 404 | awk ... | sort | uniq -c`, described as counting the number of times a 404 error appears in the server log for each IP address."
            },
            {
              type: "list",
              source: "lecture",
              title: "The style in the slides' own terms",
              items: [
                "**Components:** filters transform input into output.",
                "**Connectors:** pipes carry data streams.",
                "**Example:** UNIX shell commands."
              ]
            }
          ]
        },
        {
          heading: "Application architectures",
          define:
            "**Application architectures** are the architectures that recur across a whole class of applications. The slides name two very widely used generic application architectures: **transaction processing systems** and **language processing systems**.",
          explain:
            "Transaction processing systems are seen in e-commerce systems and reservation systems. Language processing systems are seen in compilers and command interpreters. Knowing which class a system belongs to is a shortcut to its architecture, because the class has already been solved.",
          example:
            "A booking system for a cinema and a booking system for a clinic look unrelated until both are recognised as transaction processing systems, at which point they share the same input, processing and output structure.",
          connect:
            "This is the reuse advantage from the beginning of the lecture, applied at the largest scale. The next three sections are the three classes: transaction processing, information systems, and language processing."
        },
        {
          heading: "Transaction processing systems",
          define:
            "**Transaction processing systems** process user requests for information from a database, or requests to update the database.",
          explain:
            "From a user perspective, a **transaction** is any coherent sequence of operations that satisfies a goal, for example finding the times of flights from London to Paris. Users make asynchronous requests for service, which are then processed by a **transaction manager**. Transaction processing systems may be organized as a pipe and filter architecture, with system components responsible for input, processing, and output.",
          example:
            "The structure the slides give is I/O processing, application logic, transaction manager, and database. The ATM is the worked example: input at the machine gets the customer account id, validates the card and selects the service; processing in the database queries the account and updates the account; output at the machine prints the details, returns the card and dispenses cash.",
          connect:
            "This is the first application architecture, and it is built from the patterns already covered: pipe and filter for the input, processing and output stages, and a database at the end.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the structure of transaction processing applications on slide 38.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-07.png\" alt=\"Structure of transaction processing applications: I/O processing, application logic, transaction manager and database in sequence\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The structure of transaction processing applications."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the software architecture of an ATM system on slide 40.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-08.png\" alt=\"Software architecture of an ATM: input of get customer account id, validate card and select service, process of query account and update account, output of print details, return card and dispense cash, with ATM and database columns\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The software architecture of an ATM system: input, process, output."
            }
          ]
        },
        {
          heading: "Information systems architecture",
          define:
            "An **information system** allows controlled access to a large base of information, such as a library catalog, a flight timetable, or the records of patients in a hospital.",
          explain:
            "All systems that involve interaction with a shared database can be considered to be transaction-based information systems, and information systems are almost always web-based systems, where the user interface is implemented in a web browser. They have a generic architecture that can be organized as a **layered architecture**, and they are transaction-based because interaction with them generally involves database transactions. The layers are the user interface, user communications, information retrieval, and the system database.",
          example:
            "The Mentcare system is drawn as four layers: a web browser at the top, then login, role checking, form and menu manager and data validation, then security management, patient info. manager, data import and export, and report generation, then transaction management and the patient database at the bottom.",
          connect:
            "This is where the layered pattern and the transaction processing class meet. The layering is the pattern from the middle of the lecture; the transaction-based character is the previous section.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the layered information system architecture on slide 43.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-09.png\" alt=\"Layered architecture for an information system: user interface, user communications with authentication and authorization, information retrieval and modification, and transaction management with database\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "Layered information system architecture: the four layers the slides list."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the architecture of the Mentcare system on slide 44.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-10.png\" alt=\"Architecture of the Mentcare system: web browser, login with role checking, form and menu manager and data validation, security management with patient info manager, data import and export and report generation, and transaction management with patient database\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "The architecture of the Mentcare system, as the slides layer it."
            }
          ]
        },
        {
          heading: "Language processing systems",
          define:
            "**Language processing systems** translate one language into an alternative representation of that language and, for programming languages, may also execute the resulting code.",
          explain:
            "Compilers translate a programming language into machine code. Natural language processing systems may translate one natural language to another, for example French to Norwegian. Such a system accepts a natural or artificial language as input and generates some other representation of that language, and it may include an **interpreter** to act on the instructions in the language that is being processed. They are used in situations where the easiest way to solve a problem is to describe an algorithm or describe the system data, and meta-case tools process tool descriptions and method rules and generate tools.",
          example:
            "The architecture the slides give has three stages. The source language instructions define the program to be executed; a translator converts these into instructions for an abstract machine; those instructions are then interpreted by another component that fetches the instructions for execution and executes them using, if necessary, data from the environment. The output of the process is the result of interpreting the instructions on the input data.",
          connect:
            "This is the second application architecture. It is the one where a repository shows up inside the compiler, which the last section of the lecture makes explicit.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the architecture of a language processing system on slide 47.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-11.png\" alt=\"Architecture for a language processing system: source language instructions into a translator that checks syntax and semantics and generates code, abstract machine instructions, an interpreter that fetches and executes, plus data and results\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "A possible architecture for a language processing system for a programming language."
            }
          ]
        },
        {
          heading: "Compiler components",
          define:
            "A compiler is built from six components: a **lexical analyzer**, a **symbol table**, a **syntax analyzer**, a **syntax tree**, a **semantic analyzer**, and a **code generator**.",
          explain:
            "The lexical analyzer takes input language tokens and converts them to an internal form. The symbol table holds information about the names of entities (variables, class names, object names, and so on) used in the text that is being translated. The syntax analyzer checks the syntax of the language being translated. The syntax tree is an internal structure representing the program being compiled. The semantic analyzer uses information from the syntax tree and the symbol table to check the semantic correctness of the input language text. The code generator walks the syntax tree and generates abstract machine code.",
          example:
            "In a one-line program such as a = b + 1, the lexical analyzer produces the tokens, the syntax analyzer checks they form a valid statement, the syntax tree records that the addition is the root, the symbol table knows what a and b are and their types, the semantic analyzer checks that the types allow the addition, and the code generator walks the tree to emit the instructions.",
          connect:
            "These components are what the previous section's three stages are made of, and they are arranged in two different architectures, which is the last section of the lecture.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Component", "What it does"],
              rows: [
                ["Lexical analyzer", "Takes input language tokens and converts them to an internal form."],
                ["Symbol table", "Holds information about the names of entities (variables, class names, object names, etc.) used in the text that is being translated."],
                ["Syntax analyzer", "Checks the syntax of the language being translated."],
                ["Syntax tree", "An internal structure representing the program being compiled."],
                ["Semantic analyzer", "Uses information from the syntax tree and the symbol table to check the semantic correctness of the input language text."],
                ["Code generator", "Walks the syntax tree and generates abstract machine code."]
              ],
              caption: "Compiler components (slides 49 and 50)."
            }
          ]
        },
        {
          heading: "Two compiler architectures: repository and pipe and filter",
          define:
            "A compiler can be built as a **repository architecture**, with the symbol table and syntax tree acting as a central information repository, or as a **pipe and filter** architecture, with the analysis phases organised sequentially, or as a composite of both.",
          explain:
            "In the repository version, the symbol table and syntax tree act as a central information repository, and the grammar definition and the definition of the output format for the program have been taken out of the tools and put into the repository. In the pipe and filter version, the symbol table is a repository for shared data while the phases of lexical, syntactic and semantic analysis are organized sequentially and communicate through the shared symbol table. Alternative architectural patterns may be used in a language processing system, and compilers can be implemented using a composite of a repository and a pipe and filter model.",
          example:
            "The same six components appear in both drawings. The difference is the arrows: in the repository version every analyzer reads and writes the shared centre, and in the pipe and filter version the data moves from lexical to syntactic to semantic to code generation while the symbol table sits above them all.",
          connect:
            "This closes the lecture by putting two of its patterns into one system, which is the honest end point: a real architecture is usually more than one pattern, and the choice is about which relationships you want to be direct.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the repository architecture for a language processing system on slide 51.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-12.png\" alt=\"Repository architecture for a language processing system: lexical, syntax and semantic analyzers, pretty-printer, editor, optimizer and code generator around a repository holding the abstract syntax tree, grammar definition, symbol table and output definition\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "A repository architecture for a language processing system. The grammar definition and the output format have been taken out of the tools and put into the repository."
            },
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the pipe and filter compiler architecture on slide 53.",
              html:
                "<img src=\"assets/software-engineering/lecture-03/fig-13.png\" alt=\"Pipe and filter compiler architecture: lexical analysis, syntactic analysis, semantic analysis and code generation, sharing the symbol table and syntax tree\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "A pipe and filter compiler architecture: the phases are sequential and communicate through the shared symbol table."
            }
          ]
        }
      ],

      keyTerms: [
        { term: "Architectural design", definition: "Understanding how a software system should be organized and designing the overall structure of that system." },
        { term: "Architectural model", definition: "The output of architectural design: a description of how the system is organized as a set of communicating components." },
        { term: "Architectural pattern", definition: "A stylized description of good design practice, tried and tested in different environments, that can be instantiated in different ways." },
        { term: "Model-View-Controller", definition: "A pattern that separates presentation and interaction from the system data, with a Model, a View and a Controller." },
        { term: "Layered architecture", definition: "An organisation into layers, each providing services to the layer above it, with core services in the lowest layers." },
        { term: "Repository architecture", definition: "An architecture in which all data is managed in a central repository that all components access, and components do not interact directly." },
        { term: "Client-server architecture", definition: "A distributed model with stand-alone servers providing services, clients calling on them, and a network between them." },
        { term: "Pipe and filter", definition: "An architecture in which each processing component (filter) performs one data transformation and data flows through pipes between them." },
        { term: "Batch sequential", definition: "A pipe and filter variant in which the transformations are sequential, used extensively in data processing systems." },
        { term: "Transaction", definition: "From the user's perspective, any coherent sequence of operations that satisfies a goal." },
        { term: "Transaction manager", definition: "The component that processes users' asynchronous requests for service in a transaction processing system." },
        { term: "Information system", definition: "A system that allows controlled access to a large base of information, such as a library catalog, a flight timetable, or hospital records." },
        { term: "Language processing system", definition: "A system that translates one language into an alternative representation of it and, for programming languages, may execute the result." },
        { term: "Lexical analyzer", definition: "The compiler component that takes input language tokens and converts them to an internal form." },
        { term: "Symbol table", definition: "The compiler component that holds information about the names of entities used in the text being translated." },
        { term: "Syntax tree", definition: "An internal structure representing the program being compiled." },
        { term: "Semantic analyzer", definition: "The compiler component that uses the syntax tree and the symbol table to check the semantic correctness of the input text." }
      ],

      oral: [
        {
          concept: "What is architectural design, and why is it called the critical link?",
          answer:
            "Architectural design is concerned with understanding how a software system should be organized and designing the overall structure of that system. It is the critical link between design and requirements engineering because it identifies the main structural components in a system and the relationships between them. Its output is an architectural model that describes how the system is organized as a set of communicating components."
        },
        {
          concept: "What are the advantages of an explicit architecture?",
          answer:
            "There are three. Stakeholder communication, because the architecture may be used as a focus of discussion by system stakeholders. System analysis, because it makes it possible to analyse whether the system can meet its non-functional requirements. And large-scale reuse, because the architecture may be reusable across a range of systems, and product-line architectures may be developed."
        },
        {
          concept: "How does the architecture support the non-functional characteristics?",
          answer:
            "Performance is supported by localising critical operations, minimising communications, and using large rather than fine-grain components. Security by a layered architecture with critical assets in the inner layers. Safety by localising safety-critical features in a small number of sub-systems. Availability by redundant components and mechanisms for fault tolerance. Maintainability by fine-grain, replaceable components."
        },
        {
          concept: "What is the MVC pattern, when is it used, and what is its disadvantage?",
          answer:
            "MVC separates presentation and interaction from the system data, structuring the system into a Model that manages the data and the operations on it, a View that defines and manages how the data is presented, and a Controller that manages user interaction and passes it to the View and the Model. It is used when there are multiple ways to view and interact with the data, and when the future requirements for interaction and presentation are unknown. Its advantage is that the data can change independently of its representation and vice versa; its disadvantage is additional code and complexity when the data model and interactions are simple."
        },
        {
          concept: "Compare the repository pattern and the client-server pattern.",
          answer:
            "In a repository architecture all data is managed in a central repository that every component accesses, and components do not interact directly, so components are independent and data can be managed consistently, but the repository is a single point of failure. In a client-server architecture the functionality is organized into services, each delivered from a separate server, and clients access those services over a network, so servers can be distributed and replicated, but each service is a single point of failure and performance depends on the network as well as the system."
        },
        {
          concept: "What is a pipe and filter architecture, and when is it not suitable?",
          answer:
            "In a pipe and filter architecture each processing component, a filter, is discrete and carries out one type of data transformation, and the data flows through pipes from one component to another. It is easy to understand, supports transformation reuse, matches the structure of many business processes, and is easy to evolve by adding transformations, though the data format has to be agreed between the communicating transformations. It is not really suitable for interactive systems."
        }
      ],

      recap: [
        "Architectural design designs the overall structure of the system; its output is an architectural model of communicating components.",
        "An explicit architecture gives stakeholder communication, system analysis, and large-scale reuse.",
        "Performance wants large components, maintainability wants fine-grain ones; the architecture is where that trade is made.",
        "MVC separates data from presentation; layered orders the system by level of service; repository centralises the data; client-server distributes the services; pipe and filter moves data through transformations.",
        "Every pattern is described with when it is used and its disadvantages, because no pattern is always right.",
        "Transaction processing systems are input, application logic, transaction manager, database, and may be organised as pipe and filter.",
        "Information systems are layered: user interface, user communications, information retrieval, system database.",
        "A compiler is a language processing system, and it can be built as a repository, as a pipe and filter, or as a composite of both."
      ]
    },
    /* ================================================================ 8 */
    {
      title: "Software Testing",
      summary:
        "Verification and validation, inspections and testing, the testing process and its terminology, development testing from unit to system, test-driven development, and debugging.",
      bigPicture:
        "This lecture is about how you find out whether a system does what it is supposed to do. It starts from verification and validation, separates static inspection from dynamic testing, then follows testing through its stages: unit, component, system, release and user. It matters because testing is the only stage where the system is actually executed, and because the goal you test with decides what you find.",

      sections: [
        {
          heading: "Where testing sits in the software process",
          define:
            "The **software process** is a structured set of activities required to develop a software system: **specification**, **design and implementation**, **validation**, and **evolution**.",
          explain:
            "Specification is defining what the system should do. Design and implementation is defining the organization of the system and implementing it. Validation is checking that it does what the customer wants. Evolution is changing the system in response to changing customer needs. Testing belongs to validation, and it is the activity the rest of the process is checked by.",
          example:
            "The specification produced the requirements document, design produced the architecture, and now validation has to show that the built system matches both. If the system is later changed, evolution starts the cycle again and validation has to run against the change.",
          connect:
            "This is the map for the lecture. Everything after it is an expansion of the third activity, validation, and the last section returns to evolution, because a change is what makes regression testing necessary."
        },
        {
          heading: "Verification and validation",
          define:
            "**Verification and validation** (V&V) is intended to show that a system conforms to its specification and meets the requirements of the system customer.",
          explain:
            "It involves checking and review processes and system testing. System testing involves executing the system with test cases that are derived from the specification of the real data to be processed by the system. The two words are not synonyms: **verification** asks are we building the product right, and the software should conform to its specification; **validation** asks are we building the right product, and the software should do what the user really requires. Validation is a more general process.",
          example:
            "A payroll system that calculates tax exactly as the specification says is verified. If the specification itself used the wrong tax rate, it is verified and not validated: it does precisely what it was told, and it does the wrong thing.",
          connect:
            "This is the third activity of the process from the previous section, named precisely. The distinction between the two questions is what the rest of the lecture is built on, because inspections and testing answer them differently.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["", "Verification", "Validation"],
              rows: [
                ["The question", "Are we building the product right?", "Are we building the right product?"],
                ["What the software should do", "Conform to its specification.", "Do what the user really requires."],
                ["Note on the slide", "", "Validation is a more general process."]
              ],
              caption: "Verification versus validation (slide 5)."
            }
          ]
        },
        {
          heading: "Static and dynamic verification",
          define:
            "**Software inspections** are concerned with analysis of the static system representation to discover problems, which is **static verification**. **Software testing** is concerned with exercising and observing product behaviour, which is **dynamic verification**.",
          explain:
            "Inspections may be supplemented by tool-based document and code analysis. In testing, the system is executed with test data and its operational behaviour is observed. The difference is whether the program runs: an inspection reads the program, and a test runs it.",
          example:
            "Reading a function and noticing that it uses the wrong variable is inspection. Running the function with an input that produces the wrong answer is testing. The same defect can be found either way, but only one of the two needs the code to compile.",
          connect:
            "These are the two ways of carrying out the V&V from the previous section, and the next two sections take them one at a time."
        },
        {
          heading: "Software inspections",
          define:
            "**Software inspections** involve people examining the source representation with the aim of discovering anomalies and defects.",
          explain:
            "They do not require execution of a system, and they may be applied to any representation of the system: requirements, design, test data, and so on. The slides call them a very effective technique for discovering errors.",
          example:
            "A requirements document can be inspected before a single line of code exists. That is the point of the technique: the defects found there are found at the cheapest possible moment.",
          connect:
            "This is static verification, and it explains why inspections come first in the lecture: they apply to everything, including the documents that testing can never run."
        },
        {
          heading: "Inspections and testing together",
          define:
            "Inspections and testing are **complementary** and not opposing verification techniques, and both should be used during the V&V process.",
          explain:
            "The reason they are both needed is that each has a blind spot. Inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability.",
          example:
            "An inspection can confirm that every field in a form is validated as the specification requires. It cannot tell you that the form takes four seconds to respond on the hospital network, and it cannot tell you that the receptionists find it confusing. Those need the system running.",
          connect:
            "This is the conclusion of the previous two sections: static and dynamic verification are both needed because neither covers the other's blind spot. It is also the figure below, which is the clearest statement in the file of what each one covers.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the inspections and testing figure on slide 8.",
              html:
                "<img src=\"assets/software-engineering/lecture-04/fig-01.png\" alt=\"Inspections and testing: inspections over requirements specification, software architecture, UML design models, database schemas and program, with testing leading from the program back to the system prototype\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption:
                "What each technique covers. Inspections reach the documents; testing needs something that runs."
            }
          ]
        },
        {
          heading: "Program testing: the goal decides the result",
          define:
            "**Testing** is the process of executing a program with the intention of finding errors (G. Myers).",
          explain:
            "Testing achievements depend a lot on what the goals are. If your goal is to show absence of errors, you will not discover many. If you are trying to show the program correct, you will create safe test cases. If your goal is to show presence of errors, you will discover a large percentage of them. Dijkstra's line on the same slide says testing can show the presence of bugs but never their absence.",
          example:
            "A tester asked to prove the login screen works will try the correct password and stop. A tester asked to break it will try an empty password, a password with a quote in it, and two logins at once. The second tester finds more, and the difference is the goal, not the software.",
          connect:
            "This is why testing is defined as an intention rather than an activity. It also explains the next section: the process model is the shape that intention takes when it is planned."
        },
        {
          heading: "A model of the software testing process",
          define:
            "The testing process runs from **design test cases** through **prepare test data**, **run program with test data**, and **compare results to test cases**, with **test cases**, **test data**, **test results** and **test reports** as the things that are produced and used along the way.",
          explain:
            "The figure on the slide is an abstract model of the traditional testing process, as used in plan-driven development. Test cases come first and the comparison at the end is against them, which is what makes the result a result rather than an opinion.",
          example:
            "The sort example later in the lecture follows exactly this path: the test case is designed with an expected output, the test data is the unsorted list, the program is run on it, and the output is compared with the expected output.",
          connect:
            "This is the previous section's intention written as a procedure, and it sets up the terminology that the next section defines.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the model of the software testing process on slide 12.",
              html:
                "<img src=\"assets/software-engineering/lecture-04/fig-02.png\" alt=\"Model of the software testing process: design test cases, prepare test data, run the program with test data and compare results to test cases, with test cases, test data, test results and test reports\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "An abstract model of the traditional testing process, as used in plan-driven development."
            }
          ]
        },
        {
          heading: "Terminology: test case, test data, test scenario, test suite",
          define:
            "A **test case** is a specification of the inputs to the test and the expected output from the system, the test results. **Test data** are the inputs that have been devised to test a system. A **test scenario** is a story to be tested. A **test suite** is a set of test cases for a system.",
          explain:
            "The four words are easy to mix and the slides keep them apart. A test case is the pair of input and expected output, and it is a specification, not the data itself. Test data is the actual input. A scenario is a story rather than a formal pair. A suite is the collection.",
          example:
            "For a sort function, the test data is the list 12, -29, 32 and the expected output is -29, 12, 32. Together those two make one test case. A suite is every test case for the sort function, and a scenario is the story of a user sorting a list of prices.",
          connect:
            "These are the things the previous section's process produces and consumes, and they are the vocabulary the rest of the lecture uses for automated testing."
        },
        {
          heading: "An example test case",
          define:
            "The slides give a worked test case for adding a scheduled report, and a second for sorting.",
          explain:
            "The first is written as a sequence of steps and an expected result: log in to the page as administrator, go to the Reports page, click the Schedule reports button, add reports, update; the expected result is that the report schedule gets added to the report schedule table. The second is written as test data and expected output: test data 12, -29, 32, expected output -29, 12, 32.",
          example:
            "Both forms are legitimate and they test different kinds of thing. The first tests a workflow through a user interface, where the input is a sequence of actions. The second tests a calculation, where the input is a set of values.",
          connect:
            "This is what the definition of a test case looks like in practice, and it is the point where the lecture moves from vocabulary to the sources you design tests from."
        },
        {
          heading: "Sources for test case definition",
          define:
            "Test cases can be defined from the requirements to the program, its specification, a set of scenarios or use cases, a set of sequence diagrams, a state machine, the system itself (the code or the execution of the application), heuristics such as guidelines for testing, and the experience of the tester.",
          explain:
            "The list runs from the most formal source to the least. The specification says what should happen; the code says what does happen; the heuristics and experience fill in what the other sources miss.",
          example:
            "A test derived from the specification checks the promised behaviour. A test derived from the code checks a branch that the specification never mentions, which is exactly where an unintended behaviour hides.",
          connect:
            "This answers the question the previous two sections raise: where the test case comes from. It also sets up the next section, because different stages of testing draw on different sources."
        },
        {
          heading: "Stages of testing",
          define:
            "There are three stages of testing: **development testing**, where the system is tested during development to discover bugs and defects; **release testing**, where a separate testing team tests a complete version of the system before it is released to users; and **user testing**, where users or potential users of a system test the system in their own environment.",
          explain:
            "The stages differ in who tests and what is being tested. During development the people who wrote the code test it. Before release a separate team tests a complete version. In user testing the system leaves the building and meets its actual environment.",
          example:
            "A developer running unit tests on a function is in development testing. A test team running the full system against the release checklist is in release testing. A hospital running the system for a week with two receptionists is in user testing.",
          connect:
            "This is the structure for the rest of the lecture: the next sections take development testing apart into unit, component and system testing, and the automated testing that follows belongs to the first of them."
        },
        {
          heading: "Development testing: unit, component, system",
          define:
            "**Development testing** includes all testing activities that are carried out by the team developing the system: **unit testing**, **component testing**, and **system testing**.",
          explain:
            "Unit testing should focus on testing the functionality of objects or methods. Component testing is where several individual units are integrated to create composite components, and it should focus on testing component interfaces. System testing is where some or all of the components in a system are integrated and the system is tested as a whole, and it should focus on testing component interactions.",
          example:
            "Testing the sum method on its own is unit testing. Testing the class that uses sum and calls three other classes is component testing, and the interfaces are the risk. Testing the whole program with a real login and a real database is system testing.",
          connect:
            "This is the first of the three stages from the previous section, broken into its three levels. The next five sections take the levels in order.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Level", "What is integrated", "What the testing focuses on"],
              rows: [
                ["Unit testing", "A single unit, tested in isolation", "The functionality of objects or methods"],
                ["Component testing", "Several individual units integrated into composite components", "Component interfaces"],
                ["System testing", "Some or all of the components in a system", "Component interactions"]
              ],
              caption: "The three levels of development testing (slide 18)."
            }
          ],
        },
        {
          heading: "Unit testing",
          define:
            "**Unit testing** is the process of testing individual components in isolation. It is a defect testing process.",
          explain:
            "Units may be individual functions or methods within an object, which is the simplest type, or object classes with several attributes and methods. The word isolation is the important one: the unit is tested without the rest of the system, so a failure points at one unit rather than at everything.",
          example:
            "The sum method on the slides is a unit of the simplest type: one method, two integer parameters, one return value. It can be tested without a database, a user interface, or any of the other classes in the program.",
          connect:
            "This is the first of the three levels from the previous section, and it is where the automation in the next section applies first, because a unit test has no dependencies to set up."
        },
        {
          heading: "Automated testing and its three parts",
          define:
            "Whenever possible, unit testing should be **automated** so that tests are run and checked without manual intervention. An automated test has three parts: a **setup** part, where you initialize the system with the test case, namely the inputs and expected outputs; a **call** part, where you call the object or method to be tested; and an **assertion** part, where you compare the result of the call with the expected result.",
          explain:
            "In automated unit testing you make use of a test automation framework, such as JUnit, to write and run your program tests. Unit testing frameworks provide generic test classes that you extend to create specific test cases, and they can then run all of the tests that you have implemented and report, often through some GUI, on the success or otherwise of the tests. The test results are either PASSED, when the expected output is the same as the actual output, or FAILED, when the expected output is different from the actual output.",
          example:
            "If the assertion evaluates to true, the test has been successful; if it is false, then it has failed. That one sentence is the whole mechanism: the framework does not know what correct means, it only knows whether your assertion held.",
          connect:
            "This is how the unit testing of the previous section is done in practice, and the three parts are exactly the three things the next section's JUnit example does."
        },
        {
          heading: "A JUnit example",
          define:
            "The slides' example is a class `Add` with a static method `sum`, and a JUnit test class `TestCase1_add_Junit3` that extends `TestCase` and checks the method with two test methods.",
          explain:
            "The first test method is the three-part structure in order: it creates the object, calls the method, and asserts. The second test method reuses the same class and changes only the data, which is the advantage of automated tests: one more case costs five lines.",
          example:
            "`testAdd` calls `add.sum(3, 2)` and asserts that the result equals 5. The assertion holds, so the test passes. `testAdd_2` calls `add.sum(3, -2)` and asserts that the result equals 5.",
          connect:
            "This is the three parts from the previous section written out in real code, and it is also the reason regression testing at the end of the lecture is cheap when tests are automated.",
          blocks: [
            {
              type: "code",
              lang: "java",
              source: "lecture",
              title: "The class under test",
              code:
                "public class Add {\n" +
                "    public static int sum (int a, int b) {\n" +
                "   return a+b;\n" +
                "  }\n" +
                "}",
              purpose:
                "A single unit with one method, of the simplest type named in the unit testing section.",
              keyPoints: [
                { code: "public static int sum (int a, int b)", text: "Two integer parameters, one integer result, and no dependency on anything else, which is what makes it testable in isolation." },
                { code: "return a+b;", text: "The whole behaviour of the unit: the sum of the two arguments." }
              ],
              caption: "Slide 22."
            },
            {
              type: "code",
              lang: "java",
              source: "lecture",
              title: "Test case 1",
              code:
                "import junit.framework.TestCase;\n" +
                "import math.Add;\n" +
                "\n" +
                "public class TestCase1_add_Junit3\n" +
                "                     extends TestCase {\n" +
                "\n" +
                "public void testAdd() {\n" +
                "   Add add=new Add();\n" +
                "  int sum=add.sum(3, 2);\n" +
                "  assertEquals(5, sum);\n" +
                "  }\n" +
                "\n" +
                "}",
              purpose:
                "Show the setup, call and assertion parts of an automated test in JUnit 3.",
              keyPoints: [
                { code: "extends TestCase", text: "The framework supplies the generic test class; the specific test case extends it." },
                { code: "Add add=new Add();", text: "Setup: the object the test needs is created." },
                { code: "int sum=add.sum(3, 2);", text: "Call: the method under test is invoked with the test data." },
                { code: "assertEquals(5, sum);", text: "Assertion: the actual result is compared with the expected result, and the test passes only if they are equal." }
              ],
              trace: [
                { step: "The framework creates the test case and calls `testAdd`.", vars: "test object created" },
                { step: "`Add add=new Add();` creates the object under test.", vars: "add = new Add()" },
                { step: "`add.sum(3, 2)` runs and returns 5.", vars: "sum = 5" },
                { step: "`assertEquals(5, sum)` compares the expected 5 with the actual 5.", vars: "5 = 5, assertion true" }
              ],
              output: "PASSED",
              why:
                "The expected output and the actual output are the same, which is the definition of PASSED on the automated testing slide.",
              caption: "Slide 22."
            },
            {
              type: "code",
              lang: "java",
              source: "lecture",
              title: "Test case 2",
              code:
                "import junit.framework.TestCase;\n" +
                "import math.Add;\n" +
                "\n" +
                "public class TestCase1_add_Junit3\n" +
                "                     extends TestCase {\n" +
                "\n" +
                "public void testAdd() {… }\n" +
                "\n" +
                "public void testAdd_2() {\n" +
                "   Add add=new Add();\n" +
                "  int sum=add.sum(3, -2);\n" +
                "  assertEquals(5, sum);\n" +
                "  }\n" +
                "\n" +
                "}",
              purpose: "A second test case in the same test class, with different test data.",
              keyPoints: [
                { code: "public void testAdd() {… }", text: "The first test method is unchanged and still runs; adding a test does not replace the old one." },
                { code: "int sum=add.sum(3, -2);", text: "The only change is the data: the second argument is now negative." },
                { code: "assertEquals(5, sum);", text: "The assertion is the same expected value as the first test." }
              ],
              trace: [
                { step: "The framework runs both test methods in the class.", vars: "testAdd, testAdd_2" },
                { step: "`add.sum(3, -2)` runs and returns 1.", vars: "sum = 1" },
                { step: "`assertEquals(5, sum)` compares the expected 5 with the actual 1.", vars: "5 ≠ 1, assertion false" }
              ],
              output: "FAILED",
              why:
                "This is an interpretation, not something the slide states: three plus minus two is one, so an assertion that the result equals five cannot hold, and by the rule on the automated testing slide a false assertion means the test has failed. The slide shows the code without stating the result. If the intended point was that the test should pass, then the expected value in the assertion is wrong; either way it is not corrected here.",
              caption: "Slide 23."
            }
          ]
        },
        {
          heading: "Component testing",
          define:
            "**Component testing** is testing composite components: software components are often made up of several interacting objects, and you access their functionality through the defined component interface.",
          explain:
            "Testing composite components should therefore focus on showing that the component interface behaves according to its specification. You can assume that unit tests on the individual objects within the component have been completed.",
          example:
            "A payment component made of a validator, a ledger and a formatter is tested through the interface it presents to the rest of the system: what it accepts, what it returns, and what it does when the input is invalid.",
          connect:
            "This is the second level of development testing, and the assumption it makes is the reason the levels are ordered: unit tests first, then the interfaces between the units."
        },
        {
          heading: "Interface testing and interface errors",
          define:
            "**Interface testing** has the objective of detecting faults due to interface errors or invalid assumptions about interfaces. The slides name three interface types: **parameter interfaces**, **shared memory interfaces**, and **message passing interfaces**.",
          explain:
            "Parameter interfaces are data passed from one method or procedure to another. Shared memory interfaces are a block of memory shared between components, where data is placed in the memory by one subsystem and retrieved from there by other subsystems; this type is used in embedded systems, where sensors create data that is retrieved and processed by other system components. Message passing interfaces are where sub-systems request services from other sub-systems.",
          example:
            "The three interface errors follow from the three types. **Interface misuse** is a calling component that calls another component and makes an error in its use of the interface, for example parameters in the wrong type. **Interface misunderstanding** is a calling component that embeds assumptions about the behaviour of the called component which are incorrect, for example a binary search method called with an unordered array, where the search would then fail. **Timing errors** occur in real-time systems that use a shared memory or a message-passing interface, where the called and the calling component operate at different speeds and the consumer can access out-of-date information because the producer has not updated the shared interface information.",
          connect:
            "This is the detail behind the previous section's focus on interfaces. Component testing is where these faults are found, and the three types of error explain why an interface can be wrong even when both components are individually correct.",
          blocks: [
            {
              type: "table",
              source: "lecture",
              head: ["Interface type", "What it is"],
              rows: [
                ["Parameter interfaces", "Data passed from one method or procedure to another."],
                ["Shared memory interfaces", "A block of memory is shared between components. Data is placed in the memory by one subsystem and retrieved from there by other subsystems. Used in embedded systems, where sensors create data that is retrieved and processed by other system components."],
                ["Message passing interfaces", "Sub-systems request services from other sub-systems."]
              ],
              caption: "Interface types (slides 26 and 27)."
            },
            {
              type: "table",
              source: "lecture",
              head: ["Interface error", "What it means", "Example"],
              rows: [
                ["Interface misuse", "A calling component calls another component and makes an error in its use of its interface.", "Parameters in the wrong type."],
                ["Interface misunderstanding", "A calling component embeds assumptions about the behaviour of the called component which are incorrect.", "A binary search method called with a parameter that is an unordered array; the search would then fail."],
                ["Timing errors", "Occur in real-time systems that use a shared memory or a message-passing interface, where the called and the calling component operate at different speeds.", "The consumer accesses out-of-date information because the producer has not updated the shared interface information."]
              ],
              caption: "Interface errors (slide 28)."
            }
          ]
        },
        {
          heading: "System testing",
          define:
            "**System testing** during development involves integrating components to create a version of the system and then testing the integrated system.",
          explain:
            "System testing checks that components are compatible, interact correctly, and transfer the right data at the right time across their interfaces. It overlaps with component testing, but the slides give two important differences: during system testing, reusable components that have been separately developed and off-the-shelf systems may be integrated with newly developed components, and the complete system is then tested; and components developed by different team members or sub-teams may be integrated at this stage, so system testing is a collective rather than an individual process. In some companies, system testing may involve a separate testing team with no involvement from designers and programmers.",
          example:
            "A system that uses a bought-in payment library and three components written by three developers is system tested as a whole, because none of the three developers can test the combination on their own.",
          connect:
            "This is the third level of development testing, and the collective character it gains here is what carries into release testing in the next section's stage list."
        },
        {
          heading: "Exhaustive testing is hard",
          define:
            "**Exhaustive testing** is a way of testing which tries to find all errors by using every possible input.",
          explain:
            "The slide makes the point by stating what the technique requires and leaving the conclusion to the reader: to be exhaustive you would have to try every possible input, which for any real program is not a practical amount of work. That is why test cases are selected from the sources listed earlier rather than generated without limit.",
          example:
            "A method that takes two 32-bit integers has more than eighteen quintillion input pairs before any loop is considered. No suite covers that, so the tester chooses the inputs that are most likely to reveal a defect.",
          connect:
            "This is the honest limit on everything from the last four sections: unit, component and system testing all select a finite set of cases, and the selection is the skill."
        },
        {
          heading: "Test-driven development",
          define:
            "**Test-driven development** (TDD) is an approach to program development in which you inter-leave testing and code development.",
          explain:
            "You develop code incrementally, along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test. TDD was introduced as part of agile methods such as Extreme Programming, but it can also be used in plan-driven development processes.",
          example:
            "The cycle on the slide runs: identify new functionality, write the test, run the test, and when it fails implement the functionality and refactor; when it passes, go back and identify the next new functionality. The test exists before the code does, which is the whole idea.",
          connect:
            "This inverts the order of the process model earlier in the lecture, where test cases are designed and the program is run afterwards. Both keep the test case as the thing the result is compared against; they differ in when it is written.",
          blocks: [
            {
              type: "figure",
              source: "lecture",
              sourceNote: "Redrawn from the test-driven development cycle on slide 33.",
              html:
                "<img src=\"assets/software-engineering/lecture-04/fig-03.png\" alt=\"Test-driven development cycle: identify new functionality, write test, run test, and on failure implement functionality and refactor before running the test again\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              caption: "Test-driven development: write the test, watch it fail, then make it pass."
            }
          ]
        },
        {
          heading: "Benefits of test-driven development",
          define:
            "The slides give four benefits of TDD: **code coverage**, **regression testing**, **simplified debugging**, and **system documentation**.",
          explain:
            "Code coverage means every code segment that you write has at least one associated test, so all code written has at least one test, and code is tested as it is written, so defects are discovered early in the development process. Regression testing means a regression test suite is developed incrementally as a program is developed. Simplified debugging means that when a test fails, it should be obvious where the problem lies, because the newly written code needs to be checked and modified. System documentation means the tests themselves are a form of documentation that describe what the code should be doing.",
          example:
            "If the last thing written was a test and the first thing written was a test, then a failure is almost certainly in the small amount of code written since the last pass. That is the whole of simplified debugging.",
          connect:
            "These four are the answer to why anyone writes the test first, and the second of them is the subject of the next section."
        },
        {
          heading: "Regression testing",
          define:
            "Running all your tests after every change is called **regression testing**. Regression testing is testing the system to check that changes have not broken previously working code.",
          explain:
            "In a manual testing process, regression testing is expensive, but with automated testing it is simple and straightforward. All tests are rerun every time a change is made to the program, and tests must run successfully before the change is committed.",
          example:
            "The slide's Arabic note explains the purpose: to make sure that the newly added code has not caused errors in other parts of the code. A new export feature that quietly changes the date format used by the reports is exactly the kind of damage this catches.",
          connect:
            "This is why the automation from earlier in the lecture matters, and why TDD's second benefit is a regression suite. It is also the point where the lecture meets evolution, the fourth activity of the software process."
        },
        {
          heading: "Testing and debugging",
          define:
            "**Defect testing** and **debugging** are distinct processes. Verification and validation is concerned with establishing the existence of defects in a program, and **debugging** is concerned with locating and repairing these errors.",
          explain:
            "Debugging involves formulating a hypothesis about program behaviour and then testing these hypotheses to find the system error. The distinction is the same one the lecture opened with: one activity establishes that something is wrong, and the other works out what and where.",
          example:
            "A failing test tells you that the total is wrong for one input. That is the end of testing's job. Debugging starts by hypothesising that the rounding happens before the discount is applied, and then running a case that separates those two orders.",
          connect:
            "This closes the lecture by separating the activity it has been describing from the one that follows it. Testing produces the evidence; debugging uses it."
        }
      ],

      keyTerms: [
        { term: "Software process", definition: "A structured set of activities required to develop a software system: specification, design and implementation, validation, and evolution." },
        { term: "Verification and validation", definition: "Showing that a system conforms to its specification and meets the requirements of the system customer." },
        { term: "Verification", definition: "Are we building the product right? The software should conform to its specification." },
        { term: "Validation", definition: "Are we building the right product? The software should do what the user really requires. A more general process than verification." },
        { term: "Static verification", definition: "Analysis of the static system representation to discover problems, carried out by software inspections." },
        { term: "Dynamic verification", definition: "Exercising and observing product behaviour by executing the system with test data." },
        { term: "Software inspection", definition: "People examining the source representation with the aim of discovering anomalies and defects, without executing the system." },
        { term: "Test case", definition: "A specification of the inputs to the test and the expected output from the system." },
        { term: "Test data", definition: "The inputs that have been devised to test a system." },
        { term: "Test scenario", definition: "A story to be tested." },
        { term: "Test suite", definition: "A set of test cases for a system." },
        { term: "Development testing", definition: "Testing carried out by the team developing the system: unit testing, component testing and system testing." },
        { term: "Unit testing", definition: "Testing individual components in isolation; a defect testing process." },
        { term: "Component testing", definition: "Testing composite components, focusing on whether the component interface behaves according to its specification." },
        { term: "Interface testing", definition: "Testing whose objective is to detect faults due to interface errors or invalid assumptions about interfaces." },
        { term: "Interface misuse", definition: "A calling component makes an error in its use of another component's interface, such as parameters of the wrong type." },
        { term: "Interface misunderstanding", definition: "A calling component embeds incorrect assumptions about the behaviour of the called component." },
        { term: "System testing", definition: "Integrating components to create a version of the system and testing the integrated system, focusing on component interactions." },
        { term: "Exhaustive testing", definition: "Testing that tries to find all errors by using every possible input." },
        { term: "Test-driven development", definition: "An approach in which testing and code development are inter-leaved, writing a test for each increment before the code and not moving on until it passes." },
        { term: "Regression testing", definition: "Running all your tests after every change, to check that changes have not broken previously working code." },
        { term: "Debugging", definition: "Locating and repairing errors, by formulating a hypothesis about program behaviour and testing it." }
      ],

      oral: [
        {
          concept: "What is the difference between verification and validation?",
          answer:
            "Verification asks are we building the product right, and it means the software should conform to its specification. Validation asks are we building the right product, and it means the software should do what the user really requires. Validation is a more general process than verification, because a system can conform to its specification and still not do what the user needs."
        },
        {
          concept: "What are software inspections, and why are they not enough on their own?",
          answer:
            "Software inspections involve people examining the source representation with the aim of discovering anomalies and defects. They do not require execution of a system and may be applied to any representation, such as requirements, design or test data, and they are a very effective technique for discovering errors. They are not enough because inspections can check conformance with a specification but not conformance with the customer's real requirements, and they cannot check non-functional characteristics such as performance and usability. Inspections and testing are complementary and both should be used."
        },
        {
          concept: "Why does the goal of testing change what testing finds?",
          answer:
            "Because testing achievements depend a lot on what the goals are. If your goal is to show absence of errors you will not discover many; if you are trying to show the program correct you will create safe test cases; if your goal is to show the presence of errors you will discover a large percentage of them. Testing is the process of executing a program with the intention of finding errors, and as Dijkstra said, testing can show the presence of bugs but never their absence."
        },
        {
          concept: "What is the difference between unit testing, component testing and system testing?",
          answer:
            "Unit testing is testing individual components in isolation, and it should focus on the functionality of objects or methods. Component testing is where several individual units are integrated to create composite components, and it should focus on testing component interfaces. System testing is where some or all of the components are integrated and the system is tested as a whole, and it should focus on testing component interactions. System testing differs further because reusable and off-the-shelf components may be integrated at that stage, and because it is a collective rather than an individual process."
        },
        {
          concept: "What is test-driven development, and what does it give you?",
          answer:
            "Test-driven development is an approach to program development in which you inter-leave testing and code development: you develop code incrementally along with a test for that increment, and you do not move on until the code passes its test. It was introduced as part of agile methods such as Extreme Programming but can also be used in plan-driven processes. Its benefits are code coverage, because every segment written has at least one test and defects are found early; regression testing, because the suite is developed incrementally; simplified debugging, because a failure points at the newly written code; and system documentation, because the tests describe what the code should be doing."
        },
        {
          concept: "What is regression testing, and how is testing different from debugging?",
          answer:
            "Regression testing is running all your tests after every change, to check that changes have not broken previously working code. It is expensive in a manual process but simple and straightforward with automated testing, and tests must run successfully before a change is committed. Testing and debugging are distinct: verification and validation establishes the existence of defects, while debugging locates and repairs them, by formulating a hypothesis about program behaviour and then testing that hypothesis to find the system error."
        }
      ],

      recap: [
        "Verification asks are we building the product right; validation asks are we building the right product, and it is the more general process.",
        "Inspections are static verification and need no execution; testing is dynamic verification. They are complementary, not alternatives.",
        "Testing executes a program with the intention of finding errors: it can show the presence of bugs, never their absence.",
        "Development testing has three levels: unit (functionality), component (interfaces), system (component interactions).",
        "An automated test has three parts: setup, call, assertion. PASSED means expected equals actual.",
        "Interface faults: misuse, misunderstanding, timing errors.",
        "TDD writes the test first and does not move on until it passes; benefits are coverage, regression, simpler debugging, documentation.",
        "Regression testing reruns all tests after every change; testing finds defects and debugging locates and repairs them."
      ]
    }
  ]
};
