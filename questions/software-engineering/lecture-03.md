# QUESTIONS FILE

## METADATA

- subject_slug: `software-engineering`
- subject_code: `SE`
- subject_name: `Software Engineering`
- lecture_id: `lecture-03`
- lecture_title: `Architectural Design`

---

## MCQ

### MCQ-001

**Question:**
Architectural design is the critical link between design and which other activity?

**Options:**
- A) Testing
- B) Requirements engineering
- C) Maintenance
- D) Project management

**Correct answer:** B

**Explanation:**
The slide says architectural design is the critical link between design and requirements engineering, as it identifies the main structural components in a system and the relationships between them.

**Difficulty:** Easy

**Topic:** Architectural design

**Source:** Slide 4

---

### MCQ-002

**Question:**
Which of the following is NOT listed as an advantage of an explicit architecture?

**Options:**
- A) Stakeholder communication
- B) System analysis
- C) Large-scale reuse
- D) Automatic code generation

**Correct answer:** D

**Explanation:**
The three advantages on the slide are stakeholder communication, system analysis, and large-scale reuse. Automatic code generation is not one of them.

**Difficulty:** Easy

**Topic:** Advantages of explicit architecture

**Source:** Slide 6

---

### MCQ-003

**Question:**
To support performance, what does the slide recommend for the architecture?

**Options:**
- A) Localise critical operations and minimise communications, using large rather than fine-grain components
- B) Use fine-grain, replaceable components
- C) Use a layered architecture with critical assets in the inner layers
- D) Include redundant components and mechanisms for fault tolerance

**Correct answer:** A

**Explanation:**
Performance is supported by localising critical operations and minimising communications, and by using large rather than fine-grain components. Fine-grain components support maintainability, inner layers support security, and redundancy supports availability.

**Difficulty:** Medium

**Topic:** Architecture and system characteristics

**Source:** Slide 8

---

### MCQ-004

**Question:**
What is the stated disadvantage of the MVC pattern?

**Options:**
- A) The data cannot change independently of its representation
- B) It can involve additional code and code complexity when the data model and interactions are simple
- C) It cannot be used in web-based systems
- D) It always requires a separate database server

**Correct answer:** B

**Explanation:**
The disadvantage on the slide is that MVC can involve additional code and code complexity when the data model and interactions are simple. Its advantage is the opposite of option A: it allows the data to change independently of its representation and vice versa.

**Difficulty:** Medium

**Topic:** The MVC pattern

**Source:** Slide 12

---

### MCQ-005

**Question:**
In which pattern do components not interact directly, but only through a central store of data?

**Options:**
- A) MVC
- B) Layered architecture
- C) Repository
- D) Pipe and filter

**Correct answer:** C

**Explanation:**
In the repository pattern all data in a system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository.

**Difficulty:** Easy

**Topic:** Repository architecture

**Source:** Slide 22

---

### MCQ-006

**Question:**
For which kind of system is the pipe and filter architecture described as not really suitable?

**Options:**
- A) Batch data processing systems
- B) Interactive systems
- C) Transaction-based data processing systems
- D) Compilers

**Correct answer:** B

**Explanation:**
The slide states that the pipe and filter model is not really suitable for interactive systems. It is commonly used in data processing applications, both batch- and transaction-based.

**Difficulty:** Medium

**Topic:** Pipe and filter architecture

**Source:** Slides 29 and 30

---

### MCQ-007

**Question:**
How may transaction processing systems be organized, according to the slides?

**Options:**
- A) As a pipe and filter architecture, with components for input, processing and output
- B) As an MVC architecture only
- C) As a repository with no transaction manager
- D) As a client-server architecture with no database

**Correct answer:** A

**Explanation:**
The slide says transaction processing systems may be organized as a pipe and filter architecture, with system components responsible for input, processing, and output.

**Difficulty:** Medium

**Topic:** Transaction processing systems

**Source:** Slide 39

---

### MCQ-008

**Question:**
Which of the following is NOT one of the layers the slides list for information systems?

**Options:**
- A) The user interface
- B) User communications
- C) Information retrieval
- D) Advertising

**Correct answer:** D

**Explanation:**
The layers listed are the user interface, user communications, information retrieval, and the system database. Advertising is a revenue stream in the business model lecture, not a layer here.

**Difficulty:** Easy

**Topic:** Information systems architecture

**Source:** Slide 42

---

### MCQ-009

**Question:**
In a compiler, which component walks the syntax tree and generates abstract machine code?

**Options:**
- A) The lexical analyzer
- B) The semantic analyzer
- C) The code generator
- D) The symbol table

**Correct answer:** C

**Explanation:**
The code generator walks the syntax tree and generates abstract machine code. The lexical analyzer converts tokens to an internal form, the semantic analyzer checks semantic correctness, and the symbol table holds information about names.

**Difficulty:** Easy

**Topic:** Compiler components

**Source:** Slide 50

---

### MCQ-010

**Question:**
What is the stated disadvantage of the client-server pattern?

**Options:**
- A) Servers cannot be distributed across a network
- B) Each service is a single point of failure, and performance may be unpredictable because it depends on the network
- C) General functionality has to be implemented by every client
- D) It cannot be used when the load on a system is variable

**Correct answer:** B

**Explanation:**
The disadvantages on the slide are that each service is a single point of failure, so it is susceptible to denial of service attacks or server failure, that performance may be unpredictable because it depends on the network as well as the system, and that there may be management problems if servers are owned by different organizations.

**Difficulty:** Medium

**Topic:** Client-server architecture

**Source:** Slide 27

---

## TRUE_FALSE

### TF-001

**Statement:**
The output of the architectural design process is an architectural model that describes how the system is organized as a set of communicating components.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the slide's own statement of what architectural design produces.

**Difficulty:** Easy

**Topic:** Architectural design

**Source:** Slide 4

---

### TF-002

**Statement:**
In a layered architecture, a layer provides services to the layer below it.

**Correct answer:** False

**Correction:**
A layer provides services to the layer above it, so the lowest-level layers represent core services that are likely to be used throughout the system.

**Explanation:**
The direction matters: services go upwards, and the lowest layers hold the core services.

**Difficulty:** Easy

**Topic:** Layered architecture

**Source:** Slide 17

---

### TF-003

**Statement:**
In the repository pattern, the repository is a single point of failure, so problems in the repository affect the whole system.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the first disadvantage listed on the slide, together with the difficulty of distributing the repository across several computers.

**Difficulty:** Easy

**Topic:** Repository architecture

**Source:** Slide 23

---

### TF-004

**Statement:**
An architectural pattern should include information about when it is and when it is not useful.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide states that patterns should include information about when they are and when they are not useful, and that they may be represented using tabular and graphical descriptions.

**Difficulty:** Easy

**Topic:** Architectural patterns

**Source:** Slide 10

---

### TF-005

**Statement:**
Fine-grain components are recommended when maintainability is the characteristic the architecture must support.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide gives fine-grain, replaceable components for maintainability, while large rather than fine-grain components are given for performance.

**Difficulty:** Medium

**Topic:** Architecture and system characteristics

**Source:** Slide 8

---

### TF-006

**Statement:**
Compilers can be implemented using a composite of a repository and a pipe and filter model.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide says alternative architectural patterns may be used in a language processing system, and that compilers can be implemented using a composite of a repository and a pipe and filter model, with the symbol table as a repository for shared data.

**Difficulty:** Medium

**Topic:** Compiler architectures

**Source:** Slide 52

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What is architectural design, and what are the advantages of an explicit architecture?

**Model answer:**
Architectural design is concerned with understanding how a software system should be organized and designing the overall structure of that system. It is the critical link between design and requirements engineering, because it identifies the main structural components in a system and the relationships between them, and its output is an architectural model describing the system as a set of communicating components. An explicit architecture gives three advantages: stakeholder communication, because it may be used as a focus of discussion by system stakeholders; system analysis, because it makes it possible to analyse whether the system can meet its non-functional requirements; and large-scale reuse, because the architecture may be reusable across a range of systems and product-line architectures may be developed.

**Key points:**
- Architectural design designs the overall structure of the system.
- It is the critical link between design and requirements engineering.
- Output: an architectural model of communicating components.
- Advantages: stakeholder communication, system analysis, large-scale reuse.

**Difficulty:** Easy

**Topic:** Architectural design

**Source:** Slides 4 and 6

---

### ORAL-002

**Question:**
How does the architecture support the non-functional characteristics of a system?

**Model answer:**
The architecture is where the non-functional characteristics are decided. For performance you localise critical operations, minimise communications, and use large rather than fine-grain components. For security you use a layered architecture with critical assets in the inner layers. For safety you localise safety-critical features in a small number of sub-systems. For availability you include redundant components and mechanisms for fault tolerance. For maintainability you use fine-grain, replaceable components. Notice that performance and maintainability pull in opposite directions, which is why the choice has to be made at the architecture rather than everywhere at once.

**Key points:**
- Performance: localise critical operations, minimise communications, large components.
- Security: layered, critical assets in inner layers.
- Safety: localise safety-critical features in a few sub-systems.
- Availability: redundancy and fault tolerance.
- Maintainability: fine-grain, replaceable components.

**Difficulty:** Medium

**Topic:** Architecture and system characteristics

**Source:** Slide 8

---

### ORAL-003

**Question:**
Describe the MVC pattern: what it separates, when it is used, and its advantages and disadvantages.

**Model answer:**
MVC separates presentation and interaction from the system data. The system is structured into three logical components that interact with each other: the Model manages the system data and the associated operations on that data, the View defines and manages how the data is presented to the user, and the Controller manages user interaction such as key presses and mouse clicks and passes these interactions to the View and the Model. It is used when there are multiple ways to view and interact with data, and also when the future requirements for interaction and presentation of data are unknown. Its advantage is that it allows the data to change independently of its representation and vice versa, and its disadvantage is that it can involve additional code and code complexity when the data model and interactions are simple.

**Key points:**
- Separates presentation and interaction from the system data.
- Model manages data, View presents it, Controller handles interaction.
- Used with multiple views, or when future presentation requirements are unknown.
- Advantage: data and representation change independently. Disadvantage: extra code for simple cases.

**Difficulty:** Medium

**Topic:** The MVC pattern

**Source:** Slides 11 and 12

---

### ORAL-004

**Question:**
Compare the repository pattern with the client-server pattern.

**Model answer:**
In a repository architecture all data in the system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository. It is used when large volumes of information are generated that have to be stored for a long time. Its advantages are that components can be independent, changes made by one component can be propagated to all components, and all data can be managed consistently because it is in one place. Its disadvantages are that the repository is a single point of failure, and that distributing the repository across several computers may be difficult. In a client-server architecture the functionality of the system is organized into services, with each service delivered from a separate server, and clients access those servers over a network. It is used when data in a shared database has to be accessed from a range of locations, and because servers can be replicated it may also be used when the load is variable. Its advantage is that servers can be distributed across a network and general functionality can be available to all clients, and its disadvantages are that each service is a single point of failure, performance depends on the network as well as the system, and there may be management problems if servers are owned by different organizations.

**Key points:**
- Repository: one central store, components do not talk to each other.
- Repository advantages: independence, propagation of changes, consistent data.
- Repository disadvantages: single point of failure, hard to distribute.
- Client-server: services on servers, clients over a network.
- Client-server disadvantages: single point of failure per service, unpredictable performance, ownership problems.

**Difficulty:** Hard

**Topic:** Repository and client-server patterns

**Source:** Slides 22, 23, 26 and 27

---

### ORAL-005

**Question:**
What is the pipe and filter architecture, and what are its advantages and disadvantages?

**Model answer:**
In a pipe and filter architecture, functional transformations process their inputs to produce outputs. Each processing component, a filter, is discrete and carries out one type of data transformation, and the data flows through pipes from one component to another for processing. It is commonly used in data processing applications, both batch- and transaction-based, where inputs are processed in separate stages to generate related outputs, and when the transformations are sequential it is called a batch sequential model. It is not really suitable for interactive systems. Its advantages are that it is easy to understand and supports transformation reuse, its workflow style matches the structure of many business processes, evolution by adding transformations is straightforward, and it can be implemented as either a sequential or a concurrent system. Its disadvantage is that the format for data transfer has to be agreed upon between communicating transformations.

**Key points:**
- Filters transform data, pipes carry it between them.
- Used in data processing, batch and transaction based.
- Not suitable for interactive systems.
- Advantages: easy to understand, reuse, matches business workflows, easy to evolve, sequential or concurrent.
- Disadvantage: the data format must be agreed between transformations.

**Difficulty:** Medium

**Topic:** Pipe and filter architecture

**Source:** Slides 29, 30 and 31

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: questions use only the architecture file. Diagrams were read from the rendered pages where the file had no text.
- Source material used: Architecture design.pdf, slides 3 to 53.
- Anything that needs verification: none. The figures without readable labels (LIBSYS on slide 20, web MVC on slide 15) are not used by any question.
