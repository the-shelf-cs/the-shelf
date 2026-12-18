# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-01`
- lecture_title: `Declarative vs Imperative Programming, Logic and Reasoning`

---

## MCQ

### MCQ-001

**Question:**
In imperative programs, how are WHAT is to be computed and HOW it is to be computed related?

**Options:**
- A) WHAT is separated from HOW, and the interpreter decides HOW
- B) The description of WHAT is intertwined with HOW, which involves organizing data and sequencing instructions
- C) HOW is left entirely to the compiler and never appears in the program
- D) WHAT is expressed as predicates and HOW as constraints

**Correct answer:** B

**Explanation:**
The lecture defines imperative programs as those where the description of WHAT is to be computed is intertwined with HOW it is to be computed, the latter involving organization of data and sequencing of instructions in one module or more.

**Difficulty:** Easy

**Topic:** Imperative vs declarative programming

**Source:** Slide 3

---

### MCQ-002

**Question:**
In declarative programming, who is responsible for HOW the computation is carried out?

**Options:**
- A) The programmer
- B) The interpreter or compiler
- C) The operating system scheduler
- D) The database administrator

**Correct answer:** B

**Explanation:**
Declarative programs separate WHAT from HOW: the former is the programmer's responsibility, whereas the latter is the interpreter's or compiler's responsibility, like Prolog and Visual Prolog.

**Difficulty:** Easy

**Topic:** Imperative vs declarative programming

**Source:** Slide 3

---

### MCQ-003

**Question:**
According to the comparison table, which statement describes control flow in declarative programming?

**Options:**
- A) Explicit control flow using loops, conditionals and function calls
- B) Control flow is impossible to express
- C) Implicit control flow: the language runtime determines the order of execution
- D) Control flow is written by the programmer in assembly

**Correct answer:** C

**Explanation:**
The table lists declarative control flow as implicit, with the language runtime determining the order of execution, while imperative control flow is explicit using loops, conditionals and function calls.

**Difficulty:** Easy

**Topic:** Comparison of the two paradigms

**Source:** Slide 4

---

### MCQ-004

**Question:**
Which group lists only declarative paradigm examples as given in the lecture?

**Options:**
- A) Procedural programming, object-oriented programming
- B) Functional programming, logic programming, database query languages
- C) Structured programming, modular programming
- D) Assembly, machine code

**Correct answer:** B

**Explanation:**
The table gives functional programming, logic programming and database query languages as declarative paradigm examples, and procedural and object-oriented programming on the imperative side.

**Difficulty:** Easy

**Topic:** Comparison of the two paradigms

**Source:** Slide 5

---

### MCQ-005

**Question:**
In the declarative style, what does a variable stand for?

**Options:**
- A) A memory location that can be reassigned
- B) An arbitrary value, used to abbreviate an infinite collection of equations
- C) A pointer to another variable
- D) A loop counter

**Correct answer:** B

**Explanation:**
The slide states that in declarative style a variable stands for an arbitrary value and is used to abbreviate an infinite collection of equations, as in `for all x : 0 + x = x`.

**Difficulty:** Medium

**Topic:** Role of variables and immutability

**Source:** Slide 7

---

### MCQ-006

**Question:**
The lecture describes a declarative variable as which of the following?

**Options:**
- A) An assign-only-once imperative variable
- B) A variable that can be assigned any number of times
- C) A constant with no value
- D) A function of time

**Correct answer:** A

**Explanation:**
The slide states that a declarative variable can be viewed as an assign-only-once imperative variable, because it is not a location whose contents are replaced.

**Difficulty:** Medium

**Topic:** Role of variables and immutability

**Source:** Slide 7

---

### MCQ-007

**Question:**
How does the lecture define logic?

**Options:**
- A) A programming language for databases
- B) A means of formalizing the human thought process, the science of reasoning
- C) A method of measuring the complexity of algorithms
- D) A branch of mathematics concerned only with numbers

**Correct answer:** B

**Explanation:**
The definition on the slide is that logic means a means of formalizing the human thought process, that is, it is the science of reasoning, or the study of correct reasoning.

**Difficulty:** Easy

**Topic:** Logic definition

**Source:** Slide 8

---

### MCQ-008

**Question:**
Which statement about informal logic is correct according to the lecture?

**Options:**
- A) It uses deductive reasoning and requires premises that must be true
- B) It is what is typically used in daily reasoning and may yield incorrect conclusions
- C) It replaces ambiguous words with the symbols ∧, ∨ and →
- D) It is the broader category that contains formal logic

**Correct answer:** B

**Explanation:**
Informal logic is the reasoning used in personal exchanges; it teaches quick methods for detecting bad reasoning and may yield incorrect conclusions, as in the penicillin example.

**Difficulty:** Easy

**Topic:** Logic types

**Source:** Slide 10

---

### MCQ-009

**Question:**
What is the relationship between formal logic and symbolic logic?

**Options:**
- A) They are unrelated subjects
- B) Symbolic logic is the broader category and formal logic is one of its types
- C) Formal logic is the broader category, and symbolic logic is a type of formal logic that uses symbols as its primary tool
- D) Formal logic uses only natural language and symbolic logic uses only arithmetic

**Correct answer:** C

**Explanation:**
The slide states that formal logic is the broader category, the study of reasoning using formal systems with precise rules, and that symbolic logic is a type of formal logic, the specific implementation that uses symbols as its primary tool.

**Difficulty:** Medium

**Topic:** Logic types

**Source:** Slide 15

---

### MCQ-010

**Question:**
"The grass is wet. The most likely explanation is that it rained." Which type of reasoning does the lecture use this example for?

**Options:**
- A) Deductive reasoning
- B) Inductive reasoning
- C) Abductive reasoning
- D) Reasoning by analogy

**Correct answer:** C

**Explanation:**
Abductive reasoning begins with an observation and seeks the simplest and most likely explanation, which provides the best prediction; the wet grass example is the slide's example of it.

**Difficulty:** Medium

**Topic:** Reasoning types

**Source:** Slide 17

---

## TRUE_FALSE

### TF-001

**Statement:**
Declarative programming avoids or minimizes mutable state and emphasizes immutability.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the "State" row of the lecture's comparison table.

**Difficulty:** Easy

**Topic:** Comparison of the two paradigms

**Source:** Slide 4

---

### TF-002

**Statement:**
The lecture lists "harder to parallelize" among the advantages of imperative programming.

**Correct answer:** False

**Correction:**
The lecture lists "harder to parallelize" among the disadvantages (cons) of imperative programming; easier parallelization is an advantage of declarative programming.

**Explanation:**
The pros and cons slide places "harder to parallelize" under imperative cons and "easier to parallelize (due to immutability)" under declarative pros.

**Difficulty:** Easy

**Topic:** Pros and cons

**Source:** Slide 6

---

### TF-003

**Statement:**
Formal logic eliminates natural-language difficulties by using a formal language for encoding information.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide states exactly this, and gives propositional logic and predicate logic as examples of formal logic.

**Difficulty:** Easy

**Topic:** Logic types

**Source:** Slide 11

---

### TF-004

**Statement:**
Symbolic logic was developed before logic was ever studied using natural language.

**Correct answer:** False

**Correction:**
Before the development of symbolic logic, logic was studied primarily using natural language, which is often ambiguous.

**Explanation:**
The slide says logic was studied primarily using natural language before symbolic logic was developed.

**Difficulty:** Easy

**Topic:** Logic types

**Source:** Slide 13

---

### TF-005

**Statement:**
An inductive conclusion is certain when the premises are true.

**Correct answer:** False

**Correction:**
An inductive conclusion is probabilistic; it is deductive reasoning that reaches a certain conclusion when the premises are true.

**Explanation:**
The reasoning-types diagram labels deductive conclusions "(Certain)" and inductive conclusions "(Probabilistic)".

**Difficulty:** Medium

**Topic:** Reasoning types

**Source:** Slide 16

---

### TF-006

**Statement:**
The lecture gives program verification and proving properties as uses of the logic of computation.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Under uses of logic, the slide lists logic of computation as program verification and proving properties, and computational logic as the direct use of logic as a programming tool.

**Difficulty:** Easy

**Topic:** Logic definition

**Source:** Slide 8

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the difference between declarative and imperative programming, with an example of the same task in both.

**Model answer:**
In imperative programming the description of what is to be computed is intertwined with how it is to be computed: the programmer organizes the data and sequences the instructions, as in structured or object-oriented programming. In declarative programming the what is separated from the how: the programmer states the logic, and the interpreter or compiler determines the order of execution, as in Prolog. To sum a list, the imperative programmer writes a counter and a loop over the elements, while the declarative programmer writes `sum(list)` or a relation and leaves the traversal to the engine.

**Key points:**
- Imperative: WHAT and HOW intertwined, programmer controls the sequence.
- Declarative: WHAT separated from HOW, runtime decides execution order.
- Same example in both styles, for instance summing or filtering a list.

**Difficulty:** Medium

**Topic:** Imperative vs declarative programming

**Source:** Slides 3-5

---

### ORAL-002

**Question:**
What are the types of logic, and how do they differ?

**Model answer:**
Logic is divided into formal, informal and symbolic. Informal logic is the reasoning used in daily life and personal exchanges; it teaches quick methods for detecting bad reasoning but may yield incorrect conclusions. Formal logic uses deductive reasoning with premises that must be true, and eliminates natural-language difficulties through a formal language; propositional logic and predicate logic are examples of it. Symbolic logic is the use of symbolic notation and a calculus of mechanical rules, and it is a type of formal logic, the specific implementation that uses symbols as its primary tool.

**Key points:**
- Three types: formal, informal, symbolic.
- Informal: daily reasoning, may be incorrect.
- Formal: deductive, premises must be true, formal language.
- Symbolic: symbols plus a calculus; a type of formal logic.

**Difficulty:** Medium

**Topic:** Logic types

**Source:** Slides 9-15

---

### ORAL-003

**Question:**
Name the types of reasoning and give the lecture's example of each.

**Model answer:**
Deductive reasoning starts with a general rule and applies it to a specific situation: all men are mortal, Socrates is a man, therefore Socrates is mortal. Inductive reasoning draws a general conclusion from specific observations: every swan I have seen is white, therefore all swans are white. Abductive reasoning begins with an observation and seeks the most likely explanation: the grass is wet, so it most likely rained. The lecture also names reasoning by analogy, which reasons from the similarity of two situations, as when wires are treated like pipes and the current is concluded to be proportional to the diameter.

**Key points:**
- Deductive: general rule to certain specific conclusion.
- Inductive: specific observations to probable general conclusion.
- Abductive: observation to most likely explanation.
- Analogy: similarity of two situations.

**Difficulty:** Medium

**Topic:** Reasoning types

**Source:** Slides 17-18

---

### ORAL-004

**Question:**
What does the lecture mean by immutability, and how does it explain the difference between a declarative and an imperative variable?

**Model answer:**
In declarative style a variable stands for an arbitrary value and is used to abbreviate an infinite collection of equations, so `for all x : 0 + x = x` describes every value of x at once and is never updated. In imperative style a variable is a location that can hold a value and can be changed through an assignment such as `x := x + 1`. That is why a declarative variable can be viewed as an assign-only-once imperative variable, and why declarative programs emphasize immutability and are easier to parallelize.

**Key points:**
- Declarative variable: name for any value, abbreviates infinitely many equations.
- Imperative variable: a location changed by assignment.
- Declarative variable equals an assign-only-once imperative variable.
- Immutability is why declarative code parallelizes more easily.

**Difficulty:** Medium

**Topic:** Role of variables and immutability

**Source:** Slides 4, 6, 7

---

### ORAL-005

**Question:**
Why is logic important for computer science? Give the applications the lecture lists.

**Model answer:**
Logic formalizes human reasoning, so it allows us to reason about the correctness of programs and to represent problems and solve them. The lecture separates the logic of computation, which is program verification and proving properties, from computational logic, which is the direct use of logic as a programming tool. It applies logic in artificial intelligence, mathematics, where automated reasoning programs can check and even produce proofs, software analysis, where properties such as correctness, termination and complexity are verified, law and business through expert systems, hardware engineering for simulation, configuration, simplification and diagnosis, and databases.

**Key points:**
- Logic gives a formal basis for reasoning about programs.
- Logic of computation: verification and proving properties.
- Computational logic: logic as a programming tool.
- Applications: AI, mathematics, software analysis, law and business, hardware engineering, databases.

**Difficulty:** Easy

**Topic:** Applications of logic

**Source:** Slides 8, 19-21

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: questions written only from the lecture slides; no external facts added.
- Source material used: `Lecture 1 - Logic Programming - Dr. Zeinab Awad.pdf`, 22 pages.
- Anything that needs verification: the deck contains no professor's questions, so all questions here are practice questions built from the slide content.
