# QUESTIONS FILE

## METADATA

- subject_slug: `software-engineering`
- subject_code: `SE`
- subject_name: `Software Engineering`
- lecture_id: `lecture-06`
- lecture_title: `Software Processes`

---

## MCQ

### MCQ-001

**Question:**
What is a software process model, sometimes called a Software Development Life Cycle or SDLC model?

**Options:**
- A) An abstract representation of a process, presenting a description of it from some particular perspective
- B) A complete list of the code files that make up a software system
- C) The final schedule agreed with the customer before development starts
- D) A set of test cases derived from the system specification

**Correct answer:** A

**Explanation:**
Slide 6 defines a process model as an abstract representation of a process, and says a model presents a description of a process from some particular perspective. The slide then draws the models the lecture covers: the classical phase model, the iterative phase model, the V model, the incremental model, prototyping and the spiral model.

**Difficulty:** Easy

**Topic:** Software process models

**Source:** Slides 6 and 7

---

### MCQ-002

**Question:**
Which of the following is NOT one of the five phases the lecture lists for the waterfall model?

**Options:**
- A) Requirements analysis and definition
- B) Implementation and unit testing
- C) Risk analysis and risk resolution
- D) Operation and maintenance

**Correct answer:** C

**Explanation:**
The five phases on the slide are requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. Risk analysis belongs to the spiral model, not to the waterfall model as this lecture lists it.

**Difficulty:** Easy

**Topic:** The waterfall model

**Source:** Slide 10

---

### MCQ-003

**Question:**
What does the lecture give as the main problem of the waterfall model?

**Options:**
- A) It produces no documentation for the customer
- B) It is difficult to accommodate change after the process is underway
- C) It cannot be used for critical systems
- D) It delivers the system in increments that are hard to integrate

**Correct answer:** B

**Explanation:**
Slide 11 says the difficulty of accommodating change after the process is underway is the main problem, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. For that reason the model is only appropriate when the requirements are well understood and changes will be fairly limited during the design process.

**Difficulty:** Easy

**Topic:** Waterfall model problems and applicability

**Source:** Slide 11

---

### MCQ-004

**Question:**
What does the V-model show?

**Options:**
- A) The cost of each phase of the waterfall model
- B) The software validation activities that correspond to each stage of the waterfall process model
- C) The order in which increments are delivered to the customer
- D) The four phases of the Rational Unified Process

**Correct answer:** B

**Explanation:**
Slide 14 says the V-model shows the software validation activities that correspond to each stage of the waterfall process. When a waterfall process is used, for example for critical systems development, testing is driven by a set of test plans, and an independent team of testers works from those plans, which have been developed from the system specification and design.

**Difficulty:** Medium

**Topic:** The V-model

**Source:** Slide 14

---

### MCQ-005

**Question:**
In incremental development, which activities are interleaved as the system is built in a series of versions?

**Options:**
- A) Specification, development and validation
- B) Specification, testing and maintenance
- C) Design, deployment and retirement
- D) Requirements, architecture and documentation

**Correct answer:** A

**Explanation:**
Slides 16 and 17 state that incremental development interleaves specification, development and validation, and that the system is developed as a series of versions (increments), with each version adding functionality to the previous version.

**Difficulty:** Easy

**Topic:** Incremental development

**Source:** Slides 16 and 17

---

### MCQ-006

**Question:**
Which of the following is listed as a problem of incremental development?

**Options:**
- A) The cost of accommodating changing customer requirements is higher than with the waterfall model
- B) The process is not visible, so managers need regular deliverables to measure progress
- C) Customers cannot give feedback until the final version is delivered
- D) Useful software reaches the customer later than with a waterfall process

**Correct answer:** B

**Explanation:**
The slides give two problems: the process is not visible, because managers need regular deliverables to measure progress, and the system structure tends to degrade as new increments are added unless time and money is spent on refactoring. The other three options contradict the benefits the slides list: reduced cost of change, easier customer feedback, and more rapid delivery of useful software.

**Difficulty:** Medium

**Topic:** Incremental development

**Source:** Slides 18 and 19

---

### MCQ-007

**Question:**
In incremental delivery, which requirements are included in the early increments?

**Options:**
- A) The requirements that are easiest to implement
- B) The requirements that carry the highest priority
- C) The requirements that were written first in the document
- D) The requirements the developers are most confident about

**Correct answer:** B

**Explanation:**
Slide 20 says user requirements are prioritised and the highest priority requirements are included in early increments. One of the stated advantages of incremental delivery follows from this: the highest priority system services tend to receive the most testing.

**Difficulty:** Easy

**Topic:** Incremental delivery

**Source:** Slides 20 and 23

---

### MCQ-008

**Question:**
What is the objective of throw-away prototyping, and which requirements does it start with?

**Options:**
- A) To deliver a working system to end-users, starting with the requirements which are best understood
- B) To validate or derive the system requirements, starting with the requirements which are poorly understood
- C) To replace the waterfall model on critical systems, starting with the safety requirements
- D) To document the architecture, starting with the non-functional requirements

**Correct answer:** B

**Explanation:**
Slide 26 separates the two kinds of prototype by objective. The objective of throw-away prototyping is to validate or derive the system requirements, starting with the requirements which are poorly understood. Delivering a working system to end-users, starting with the best understood requirements, is the objective of evolutionary prototyping.

**Difficulty:** Medium

**Topic:** Evolutionary and throw-away prototyping

**Source:** Slides 26 and 27

---

### MCQ-009

**Question:**
Which of the following is a disadvantage the lecture gives for the reuse-oriented model?

**Options:**
- A) The amount of software to be developed increases
- B) Requirements compromises are inevitable, so the system may not meet the real needs of users
- C) Delivery and deployment of the system are slower
- D) The cost and risks of the project are higher

**Correct answer:** B

**Explanation:**
Slide 34 lists two disadvantages: requirements compromises are inevitable, so the system may not meet the real needs of users, and there is a loss of control over the evolution of reused system elements. Reduced software to develop, reduced cost and risk, and faster delivery are the advantages of the model, so the other three options state the opposite.

**Difficulty:** Medium

**Topic:** The reuse-oriented model

**Source:** Slide 34

---

### MCQ-010

**Question:**
Which RUP phase establishes the business case for the system, and may end with the project being cancelled if the system's contribution to the business is minor?

**Options:**
- A) Inception
- B) Elaboration
- C) Construction
- D) Transition

**Correct answer:** A

**Explanation:**
Slide 40 gives Inception the goal of establishing the business case for the system. It identifies all external entities that will interact with the system and assesses the contribution the system makes to the business, and if that contribution is minor the project may be cancelled after this phase.

**Difficulty:** Easy

**Topic:** RUP phases in detail

**Source:** Slide 40

---

## TRUE_FALSE

### TF-001

**Statement:**
The waterfall model is only appropriate when the requirements are well-understood and changes will be fairly limited during the design process.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Slide 11 reaches exactly this conclusion from the model's main problem: the inflexible partitioning into distinct stages makes it difficult to respond to changing customer requirements.

**Difficulty:** Easy

**Topic:** Waterfall model problems and applicability

**Source:** Slide 11

---

### TF-002

**Statement:**
In the waterfall model, the phases may overlap freely, because a phase does not have to be complete before the next one starts.

**Correct answer:** False

**Correction:**
In principle, a phase has to be complete before moving onto the next phase.

**Explanation:**
The waterfall model has separate and distinct phases of specification and development, and the slide says that in principle a phase has to be complete before moving onto the next phase.

**Difficulty:** Easy

**Topic:** The waterfall model

**Source:** Slides 9 and 10

---

### TF-003

**Statement:**
Evolutionary prototyping starts with the requirements which are best understood.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The objective of evolutionary prototyping is to deliver a working system to end-users, starting with the requirements which are best understood. Throw-away prototyping is the one that starts with the poorly understood requirements.

**Difficulty:** Medium

**Topic:** Evolutionary and throw-away prototyping

**Source:** Slide 27

---

### TF-004

**Statement:**
A throw-away prototype is normally kept and used as the basis of the production system.

**Correct answer:** False

**Correction:**
A throw-away prototype is discarded, and the system is then developed using some other development process, because the prototype is not a good basis for a production system.

**Explanation:**
Slide 29 gives four reasons why a throw-away prototype is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.

**Difficulty:** Easy

**Topic:** Evolutionary and throw-away prototyping

**Source:** Slides 26 and 29

---

### TF-005

**Statement:**
One of the advantages of incremental delivery is a lower risk of overall project failure.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Slide 23 lists three advantages of incremental delivery: early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.

**Difficulty:** Medium

**Topic:** Incremental delivery

**Source:** Slide 23

---

### TF-006

**Statement:**
The Rational Unified Process is normally described from three perspectives: a dynamic perspective, a static perspective and a practice perspective.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Slide 36 gives the three perspectives: the dynamic perspective shows phases over time, the static perspective shows process activities, and the practice perspective suggests good practice.

**Difficulty:** Easy

**Topic:** The Rational Unified Process: overview and perspectives

**Source:** Slide 36

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What is a software process, what activities does it contain, and what is a software process model?

**Model answer:**
A software process is a structured set of activities required to develop a software system, and the generic activities in it are specification, design and implementation, validation and evolution. Specification defines what the system should do, design and implementation define the organization of the system and implement it, validation checks that it does what the customer wants, and evolution changes the system in response to changing customer needs. A software process model, sometimes called a Software Development Life Cycle or SDLC model, is an abstract representation of a process: it presents a description of a process from some particular perspective, which is why the same activities can be drawn as a waterfall, as a V, as increments or as a spiral.

**Key points:**
- A process is a structured set of activities required to develop a software system.
- Four activities: specification, design and implementation, validation, evolution.
- A process model is an abstract representation of a process from a particular perspective.
- Models differ in perspective, not in which activities exist.

**Difficulty:** Easy

**Topic:** Topics covered and the software process

**Source:** Slides 3 to 7

---

### ORAL-002

**Question:**
Explain the waterfall model: its phases, its main problem, and the systems it is used for.

**Model answer:**
The waterfall model has separate and distinct phases of specification and development: requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. In principle a phase has to be complete before moving onto the next phase. The main problem is the difficulty of accommodating change after the process is underway, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. It is therefore only appropriate when the requirements are well-understood and changes will be fairly limited during the design process. In practice it is mostly used for embedded systems where the software has to interface with hardware systems, for critical systems where there is a need for extensive safety and security analysis of the software specification and design, and for large systems engineering projects where a system is developed at several sites.

**Key points:**
- Five phases, from requirements analysis and definition to operation and maintenance.
- A phase is complete before the next begins.
- Main problem: change is hard once the process is underway.
- Appropriate when requirements are well-understood and change is limited.
- Used for embedded systems, critical systems and large systems engineering projects.

**Difficulty:** Medium

**Topic:** The waterfall model

**Source:** Slides 9 to 12

---

### ORAL-003

**Question:**
What is incremental development, and what are its benefits and its problems?

**Model answer:**
Incremental development interleaves specification, development and validation, and the system is developed as a series of versions, called increments, with each version adding functionality to the previous one. The benefits are three: the cost of accommodating changing customer requirements is reduced, because much less analysis and documentation has to be redone than with the waterfall model; it is easier to get customer feedback on the work that has been done, since customers can comment on demonstrations of the software; and more rapid delivery and deployment of useful software to the customer is possible, so customers gain value earlier. The problems are two: the process is not visible, because managers need regular deliverables to measure progress, and if systems are developed quickly it is not cost-effective to produce documents that reflect every version; and the system structure tends to degrade as new increments are added, so unless time and money is spent on refactoring, regular change corrupts the structure and further changes become increasingly difficult and costly.

**Key points:**
- Specification, development and validation are interleaved.
- The system grows as a series of versions, each adding functionality.
- Benefits: cheaper change, easier customer feedback, faster delivery of useful software.
- Problems: the process is not visible, and the structure degrades without refactoring.

**Difficulty:** Medium

**Topic:** Incremental development

**Source:** Slides 16 to 19

---

### ORAL-004

**Question:**
Distinguish incremental development from incremental delivery, and give the advantages of incremental delivery.

**Model answer:**
Incremental development develops the system in increments and evaluates each increment before proceeding to the next; it is the normal approach used in agile methods, and the evaluation is done by a user or a customer proxy. Incremental delivery goes further and deploys an increment for use by end-users, which gives a more realistic evaluation about the practical use of the software. In incremental delivery, user requirements are prioritised and the highest priority requirements are included in early increments. Its advantages are that early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.

**Key points:**
- Incremental development evaluates each increment before the next, as agile methods do.
- Incremental delivery deploys each increment for real end-users, so the evaluation is more realistic.
- Requirements are prioritised, with the highest priority in early increments.
- Advantages: early increments elicit later requirements, lower risk of overall project failure, the highest priority services get the most testing.

**Difficulty:** Medium

**Topic:** Incremental delivery

**Source:** Slides 20 to 23

---

### ORAL-005

**Question:**
Compare evolutionary and throw-away prototyping: what each is for, which requirements each starts with, and why a throw-away prototype is discarded.

**Model answer:**
A prototype is an initial version of a system used to demonstrate concepts and try out design options. Evolutionary prototyping produces an initial prototype and refines it through a number of stages to the final system; its objective is to deliver a working system to end-users, so it starts with the requirements which are best understood. Throw-away prototyping produces a prototype that is usually a practical implementation of the system, used to help discover requirements problems and then discarded, after which the system is developed using some other development process; its objective is to validate or derive the system requirements, so it starts with the requirements which are poorly understood. A throw-away prototype is discarded because it is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.

**Key points:**
- A prototype is an initial version used to demonstrate concepts and try out design options.
- Evolutionary: refined into the final system, starts with the best understood requirements, aims to deliver a working system.
- Throw-away: built to discover requirements problems, starts with the poorly understood requirements, then discarded.
- Discarded because it cannot be tuned for non-functional requirements, is undocumented, has a degraded structure and misses quality standards.

**Difficulty:** Medium

**Topic:** Evolutionary and throw-away prototyping

**Source:** Slides 25 to 29

---

### ORAL-006

**Question:**
Describe the Rational Unified Process: its three perspectives, its four phases with the goal of each, and its good practices.

**Model answer:**
The Rational Unified Process is a modern generic process that brings together aspects of the three generic process models discussed in the lecture. It is normally described from three perspectives: a dynamic perspective that shows phases over time, a static perspective that shows process activities, and a practice perspective that suggests good practice. It has four phases. Inception establishes the business case for the system, identifying all the external entities that will interact with it and assessing its contribution to the business, and if that contribution is minor the project may be cancelled after this phase. Elaboration develops an understanding of the problem domain and the system architecture, and on completion it should have a requirements model, an architectural description and a development plan. Construction is system design, programming and testing, and on completion it should have a working software system and documentation ready for delivery. Transition moves the system from the development community to the user community and makes it work in a real environment. Each phase may be enacted iteratively, which is in-phase iteration, and the whole set of phases may be enacted incrementally, which is cross-phase iteration. The practice perspective lists six good practices: develop software iteratively, manage requirements, use component-based architectures, visually model software, verify software quality, and control changes to software.

**Key points:**
- RUP brings together aspects of the three generic process models.
- Three perspectives: dynamic (phases over time), static (process activities), practice (good practice).
- Four phases: Inception (business case), Elaboration (problem domain and architecture), Construction (design, programming, testing), Transition (move to the user community).
- In-phase iteration inside a phase and cross-phase iteration over the whole set.
- Six good practices, from developing iteratively to controlling changes to software.

**Difficulty:** Hard

**Topic:** The Rational Unified Process

**Source:** Slides 36 to 47

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the lecture has no questions slide, so every question is built from its own definitions, the phase and workflow tables, and the advantages and problems lists on its slides. The figures on slides 7, 9, 14, 16, 22, 27, 33, 37 and 38 are pictures, and no question depends on reading them beyond the descriptions the lecture gives in text.
- Source material used: Software_Engineering_Week2_Amal_Lec.pdf, slides 3 to 47.
- Anything that needs verification: none.
