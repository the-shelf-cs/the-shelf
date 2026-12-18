# QUESTIONS FILE

## METADATA

- subject_slug: `software-engineering`
- subject_code: `SE`
- subject_name: `Software Engineering`
- lecture_id: `lecture-08`
- lecture_title: `Requirements Engineering: Types, Elicitation and Specification`

---

## MCQ

### MCQ-001

**Question:**
Which of the following is a non-functional requirement?

**Options:**
- A) The system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day
- B) A user shall be able to search the appointments lists for all clinics
- C) The system shall be available to all clinics during normal working hours (Monday to Friday, 08.30 to 17.30)
- D) Each staff member using the system shall be uniquely identified by his or her 8-digit employee number

**Correct answer:** C

**Explanation:**
Functional requirements are the specific services or functions the system must provide: searching the appointments lists, generating the daily list, and identifying each staff member are all services or rules the software must implement. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, and availability during normal working hours is one of those product requirements.

**Difficulty:** Easy

**Topic:** Functional and non-functional requirements

**Source:** Slides 8, 10 and 12

---

### MCQ-002

**Question:**
The MHC-PMS requirement that users shall authenticate themselves using their health authority identity card belongs to which group of non-functional requirement?

**Options:**
- A) Product requirement
- B) Organizational requirement
- C) External requirement
- D) Functional requirement

**Correct answer:** B

**Explanation:**
Non-functional requirements are classified as product, organizational and external requirements. The identity-card requirement is the lecture's example of an organizational requirement. Availability during working hours is its product requirement example, and implementing the patient privacy provisions of HStan-03-2006-priv is its external requirement example.

**Difficulty:** Medium

**Topic:** Types of non-functional requirements

**Source:** Slides 11 and 12

---

### MCQ-003

**Question:**
Which pair of measures does the lecture give for the reliability of a system?

**Options:**
- A) Training time and number of help frames
- B) Processed transactions per second and user or event response time
- C) Mean time to failure and rate of failure occurrence
- D) Time to restart after failure and probability of data corruption on failure

**Correct answer:** C

**Explanation:**
The metrics table gives reliability as mean time to failure and rate of failure occurrence. Training time and number of help frames measure ease of use, transactions per second and response time measure speed, and time to restart and probability of data corruption measure robustness.

**Difficulty:** Medium

**Topic:** Metrics for specifying non-functional requirements

**Source:** Slide 13

---

### MCQ-004

**Question:**
Which list gives the four stakeholder types named in the lecture?

**Options:**
- A) End users, system managers, system owners and external stakeholders
- B) Customers, developers, testers and maintainers
- C) Patients, doctors, nurses and receptionists
- D) Product owners, Scrum masters, developers and users

**Correct answer:** A

**Explanation:**
A stakeholder is any person or organization who is affected by the system in some way and so has a legitimate interest, and the lecture names four types: end users, system managers, system owners and external stakeholders. Patients, doctors, nurses and receptionists are the specific Mentcare stakeholders listed later, not the four types.

**Difficulty:** Medium

**Topic:** System stakeholders

**Source:** Slide 23

---

### MCQ-005

**Question:**
Which of the following is NOT one of the problems of requirements elicitation given in the lecture?

**Options:**
- A) Stakeholders don't know what they really want
- B) Stakeholders express requirements in their own terms
- C) Different stakeholders may have conflicting requirements
- D) Stakeholders refuse to read the requirements document

**Correct answer:** D

**Explanation:**
The four problems are that stakeholders don't know what they really want, that they express requirements in their own terms, that different stakeholders may have conflicting requirements, and that the requirements change during the analysis process. Refusing to read the document is not one of them.

**Difficulty:** Medium

**Topic:** Problems of requirements elicitation

**Source:** Slide 32

---

### MCQ-006

**Question:**
Ethnography is particularly effective for which two types of requirement?

**Options:**
- A) Requirements for the user interface, and requirements for data storage
- B) Requirements derived from the way that people actually work, and requirements derived from cooperation and awareness of other people's activities
- C) Requirements stated in a contract, and requirements imposed by legislation
- D) Requirements that are easy to interview for, and requirements that are already documented

**Correct answer:** B

**Explanation:**
Ethnography is an observational technique in which a social scientist spends considerable time observing and analysing how people actually work. The lecture says it is particularly effective for requirements derived from the way that people actually work, and for requirements derived from cooperation and awareness of other people's activities.

**Difficulty:** Medium

**Topic:** Ethnography

**Source:** Slides 35 and 36

---

### MCQ-007

**Question:**
Which of these is one of the rules the lecture gives for the Storm phase of a brainstorming session?

**Options:**
- A) Only the most experienced participants may speak
- B) Quantity and not quality is the goal, and criticism is absolutely forbidden
- C) Ideas are ranked by priority as they are suggested
- D) Every idea must be written in the organisation's standard template

**Correct answer:** B

**Explanation:**
The Storm is the idea-generating phase, and its rules are that quantity and not quality is the goal, that criticism is absolutely forbidden, that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see. Ranking the list by priority belongs to the Calm, the consolidation phase.

**Difficulty:** Medium

**Topic:** Brainstorming

**Source:** Slides 50 and 51

---

### MCQ-008

**Question:**
For which situation does the lecture recommend questionnaires as the elicitation technique?

**Options:**
- A) When the team needs to observe how people actually carry out their work
- B) When requirements must be gathered from stakeholders in remote locations, or from dozens, hundreds or thousands of people
- C) When a small group needs to invent completely new ways of doing things
- D) When a single stakeholder must be questioned in depth

**Correct answer:** B

**Explanation:**
Questionnaires are much more informal than other techniques and are good tools to gather requirements from stakeholders in remote locations. They can also be used when you have to gather input from dozens, hundreds or thousands of people. Observing how people work is ethnography, inventing new ways in a small group is brainstorming, and questioning one stakeholder in depth is an interview.

**Difficulty:** Easy

**Topic:** Questionnaires

**Source:** Slides 55 and 56

---

### MCQ-009

**Question:**
Which notation for a system requirements specification uses UML use case and sequence diagrams, supplemented by text annotations?

**Options:**
- A) Natural language
- B) Structured natural language
- C) Graphical notations
- D) Mathematical specifications

**Correct answer:** C

**Explanation:**
Graphical models, supplemented by text annotations, define the functional requirements, and UML use case and sequence diagrams are commonly used. Natural language writes numbered sentences, structured natural language writes on a standard form, and mathematical specifications are based on concepts such as finite-state machines or sets.

**Difficulty:** Easy

**Topic:** Ways of writing a system requirements specification

**Source:** Slides 59 and 60

---

### MCQ-010

**Question:**
Why does the lecture say individual requirements must be tracked and links kept between dependent requirements?

**Options:**
- A) So that the requirements document can be printed in a fixed order
- B) So that the impact of requirements changes can be assessed
- C) So that each requirement can be assigned to one developer
- D) So that the number of requirements can be counted at the end of the project

**Correct answer:** B

**Explanation:**
Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge while the system is being developed and after it has gone into use, and you need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes, with a formal process for making change proposals and linking these to system requirements.

**Difficulty:** Medium

**Topic:** Requirements management

**Source:** Slide 81

---

## TRUE_FALSE

### TF-001

**Statement:**
Non-functional requirements may be more critical than functional requirements, because if they are not met the system may be useless.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide on non-functional requirements says exactly this. A system with every function but an unusable response time is the example of a system that fails a non-functional requirement and so fails as a whole.

**Difficulty:** Easy

**Topic:** Non-functional requirements

**Source:** Slide 10

---

### TF-002

**Statement:**
Non-functional requirements are classified into three groups: product requirements, organizational requirements and external requirements.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The tree on the slide branches non-functional requirements into product, organizational and external. Product requirements lead to usability, efficiency, reliability and portability, organizational requirements to delivery, implementation and standards, and external requirements to interoperability, ethical and legislative requirements.

**Difficulty:** Easy

**Topic:** Types of non-functional requirements

**Source:** Slide 11

---

### TF-003

**Statement:**
A scenario needs to describe only the normal flow of events.

**Correct answer:** False

**Correction:**
A scenario should include a description of the starting situation, a description of the normal flow of events, a description of what can go wrong, information about other concurrent activities, and a description of the state when the scenario finishes.

**Explanation:**
A scenario is a structured form of user story, and the lecture lists five things it should include, of which the normal flow is only one.

**Difficulty:** Medium

**Topic:** Stories and scenarios

**Source:** Slide 38

---

### TF-004

**Statement:**
A use case is a kind of scenario included in the UML, which identifies the actors in an interaction and describes the interaction itself.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the lecture's definition. It adds that a set of use cases should describe all possible interactions with the system, that the model is high-level and graphical and supplemented by a more detailed tabular description, and that UML sequence diagrams may be used to add detail by showing the sequence of event processing.

**Difficulty:** Easy

**Topic:** Use cases

**Source:** Slide 65

---

### TF-005

**Statement:**
In the Storm phase of brainstorming, quantity and not quality is the goal and criticism is absolutely forbidden.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
These are two of the rules of the Storm. The others are that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see.

**Difficulty:** Easy

**Topic:** Brainstorming

**Source:** Slide 51

---

### TF-006

**Statement:**
Questionnaires are effective and efficient when stakeholders are not located in one place, but questions can be misinterpreted.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Both statements are on the advantages and disadvantages slide: questionnaires are effective and efficient when stakeholders are not located at one place, and questions can be misinterpreted, which is why other techniques such as interviews can be used as follow-ups.

**Difficulty:** Easy

**Topic:** Questionnaires

**Source:** Slide 56

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the two ways this lecture classifies requirements: functional against non-functional, and user against system.

**Model answer:**
Requirements are the descriptions of the system services and constraints that are generated during the requirements engineering process. The first classification splits them into functional and non-functional. Functional requirements are the specific services or functions the system must provide, the software functionality the developers must build in so that users can accomplish their tasks. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, they may also cover process requirements such as the platform, the programming language or the development method, and they may be more critical than functional requirements because if they are not met the system may be useless. They are grouped as product, organizational and external requirements. The second classification splits requirements specification into user requirements, which are abstract statements of the services and constraints that are readable by everybody, and system requirements, which are a more detailed description, precise and covering all cases, useful for design and development.

**Key points:**
- Functional: the specific services or functions the system must provide.
- Non-functional: properties and constraints such as performance, reliability, security and usability, plus process requirements.
- Non-functional requirements may be more critical than functional ones.
- They are grouped as product, organizational and external.
- User requirements are abstract and readable by everybody; system requirements are detailed, precise and cover all cases.

**Difficulty:** Medium

**Topic:** Types of requirements

**Source:** Slides 5 to 12 and 20 to 22

---

### ORAL-002

**Question:**
What is requirements elicitation, what problems does it face, and which techniques does the lecture give for it?

**Model answer:**
Requirements elicitation and analysis, sometimes called requirements elicitation or requirements discovery, involves technical staff working with customers to find out about the application domain, the services that the system should provide and the system's operational constraints. It may involve end-users, managers, engineers involved in maintenance and domain experts, who are the stakeholders. The process runs as a cycle of requirements discovery, requirements classification and organization, requirements prioritization and negotiation, and requirements specification. It faces four problems: stakeholders don't know what they really want, stakeholders express requirements in their own terms, different stakeholders may have conflicting requirements, and the requirements change during the analysis process. The eight techniques the lecture gives are brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, and questionnaire.

**Key points:**
- Elicitation is technical staff working with customers to learn the application domain, the services and the operational constraints.
- The process cycles through discovery, classification and organization, prioritization and negotiation, and specification.
- Four problems: stakeholders don't know what they want, they use their own terms, they conflict, and requirements change during analysis.
- Eight techniques: brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, questionnaire.

**Difficulty:** Medium

**Topic:** Requirements elicitation

**Source:** Slides 29 to 32

---

### ORAL-003

**Question:**
How does the lecture turn a goal into a verifiable non-functional requirement?

**Model answer:**
A goal is a general intention of the user, such as ease of use, and it cannot be marked pass or fail. A verifiable non-functional requirement is a statement using some measure that can be objectively tested. The lecture gives the same requirement in both forms: the manager's goal is that the system should be easy to use by medical staff and organized in such a way that user errors are minimized, and the verifiable form is that medical staff shall be able to use all the system functions after four hours of training, and that after this training the average number of errors made by experienced users shall not exceed two per hour of system use. The measures come from the metrics the lecture gives: speed is processed transactions per second and user or event response time, ease of use is training time and number of help frames, reliability is mean time to failure and rate of failure occurrence, and robustness is time to restart after failure, percentage of events causing failure, and probability of data corruption on failure.

**Key points:**
- A goal is a general intention such as ease of use and cannot be tested.
- A verifiable requirement uses a measure that can be objectively tested.
- Example: four hours of training, and no more than two errors per hour.
- Metrics: speed, ease of use, reliability and robustness, each with its measures.

**Difficulty:** Medium

**Topic:** Goals and verifiable non-functional requirements

**Source:** Slides 13 and 14

---

### ORAL_004

**Question:**
What are the ways of writing a system requirements specification, and what is the strength and weakness of each?

**Model answer:**
There are four. Natural language is written using numbered sentences in natural language, each sentence expressing one requirement; it is used because it is expressive and universal, which means the requirements can be understood by users and customers. Structured natural language is written in natural language on a standard form or template, where each field provides information about an aspect of the requirement; the freedom of the writer is limited, which works well for some types of requirements such as an embedded control system, but it is sometimes too rigid for writing business system requirements. Graphical notations are graphical models supplemented by text annotations that define the functional requirements, and UML use case and sequence diagrams are commonly used. Mathematical specifications are based on mathematical concepts such as finite-state machines or sets; they are unambiguous, but most customers do not understand a formal specification. The requirements may be part of a contract for the system development, which is why they have to be as complete as possible.

**Key points:**
- Four ways: natural language, structured natural language, graphical notations, mathematical specifications.
- Natural language: expressive and universal, understood by users and customers.
- Structured: limits the writer's freedom, good for embedded control systems, sometimes too rigid for business systems.
- Graphical: UML use case and sequence diagrams, supplemented by text.
- Mathematical: unambiguous, but most customers do not understand a formal specification.
- Requirements may be part of a contract, so completeness matters.

**Difficulty:** Hard

**Topic:** Ways of writing a system requirements specification

**Source:** Slides 58 to 60

---

### ORAL_005

**Question:**
What is requirements validation, what does it check, and which techniques does it use?

**Model answer:**
Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants, and it is very important because requirements error costs are high. It runs five checks. Validity asks whether the system provides the functions that best support the customer's needs. Consistency asks whether there are any requirements conflicts. Completeness asks whether all functions required by the customer are included. Realism asks whether the requirements can be implemented given the available budget and technology. Verifiability asks whether the requirements can be checked. It uses three techniques: requirements reviews, which are a systematic manual analysis of the requirements; prototyping, which uses an executable model of the system to check the requirements; and test-case generation, which develops tests for the requirements in order to check testability.

**Key points:**
- Validation demonstrates that the requirements define the system the customer really wants.
- Five checks: validity, consistency, completeness, realism, verifiability.
- Three techniques: requirements reviews, prototyping, test-case generation.
- Requirements error costs are high, which is why validation matters.

**Difficulty:** Medium

**Topic:** Requirements validation

**Source:** Slides 76 to 78

---

### ORAL_006

**Question:**
What is requirements management, and why does the lecture insist on links between requirements?

**Model answer:**
Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge as a system is being developed and after it has gone into use, so the work does not stop when the document is written. You need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes: when one requirement changes, the links show which other requirements depend on it and what else has to be revisited. You also need to establish a formal process for making change proposals and linking these to system requirements.

**Key points:**
- Requirements management manages changing requirements during requirements engineering and development.
- New requirements emerge during development and after the system is in use.
- Track individual requirements and the links between dependent ones.
- The links let you assess the impact of a change.
- A formal process handles change proposals and links them to system requirements.

**Difficulty:** Medium

**Topic:** Requirements management

**Source:** Slide 81

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the lecture has no questions slide, so every question is built from its own definitions, the requirement tables on slides 8 to 14, the elicitation technique slides, the specification notation table on slides 59 and 60, and the validation and management slides. Nothing is taken from outside the lecture.
- Source material used: Lecture 4 - Software Engineering.pdf, slides 3 to 81.
- Anything that needs verification: none. The figures on slides 6, 11, 20, 22, 28, 30, 39, 63, 64 and 66 are pictures, and no question depends on reading them beyond the descriptions the lecture gives in text.
