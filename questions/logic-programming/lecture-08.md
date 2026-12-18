# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-08`
- lecture_title: `Horn Clauses and Prolog Programs`

---

## MCQ

### MCQ-001

**Question:**
What is a Horn clause?

**Options:**
- A) A clause with at most one negative literal
- B) A clause with at most one positive literal
- C) A clause with exactly two positive literals
- D) Any disjunction of literals

**Correct answer:** B

**Explanation:**
The lecture defines a Horn clause as a special type of clause, a disjunction of literals, with at most one positive literal. That single restriction is what separates Horn clauses from general clauses.

**Difficulty:** Easy

**Topic:** Horn clauses

**Source:** "Horn Clause" slides

---

### MCQ-002

**Question:**
Which clause is a negated goal?

**Options:**
- A) `{Father(ali, ahmed)}`
- B) `{¬father(X,Y), parent(X,Y)}`
- C) `{¬male(X), ¬Father(ali,X)}`
- D) `{ }`

**Correct answer:** C

**Explanation:**
A negated goal has no positive literal and one or more negative literals. Option A is a fact, option B is a rule (one positive literal), and option D is the null clause.

**Difficulty:** Easy

**Topic:** Horn clause categories

**Source:** "Horn Clause Forms" slide

---

### MCQ-003

**Question:**
By the lecture's literal count, how many positive and negative literals does a rule have?

**Options:**
- A) 0 positive, 1 or more negative
- B) 1 positive, 0 negative
- C) 1 positive, 1 or more negative
- D) 0 positive, 0 negative

**Correct answer:** C

**Explanation:**
A rule has one positive literal and one or more negative literals, as in {¬father(X,Y), parent(X,Y)}. The other counts describe a negated goal, a fact and the null clause respectively.

**Difficulty:** Easy

**Topic:** Horn clause categories

**Source:** "Horn Clause Forms" slide

---

### MCQ-004

**Question:**
After whom are Horn clauses named, and when were their properties first studied?

**Options:**
- A) Davis and Putnam, 1960
- B) Alfred Horn, 1951
- C) Alan Turing, 1936
- D) Robinson, 1965

**Correct answer:** B

**Explanation:**
The lecture states they are named after Alfred Horn, who first studied their properties in 1951.

**Difficulty:** Easy

**Topic:** Horn clauses

**Source:** "Horn Clause" slide

---

### MCQ-005

**Question:**
Which equivalence converts the Horn clause `¬A ∨ ¬B ∨ ¬C ∨ D` into implication form?

**Options:**
- A) `(A ∧ B ∧ C) → D`
- B) `D → (A ∧ B ∧ C)`
- C) `(A ∨ B ∨ C) → D`
- D) `¬D → (A ∧ B ∧ C)`

**Correct answer:** A

**Explanation:**
The conversion rule is ¬A ∨ ¬B ∨ ¬C ∨ D ≡ (A ∧ B ∧ C) → D: the negative literals become the antecedent and the single positive literal the consequent.

**Difficulty:** Easy

**Topic:** Implication form

**Source:** "Horn Clause" slide

---

### MCQ-006

**Question:**
Why is the resolvent of two Horn clauses always a Horn clause?

**Options:**
- A) Because resolution deletes all negative literals
- B) Because the positive literal of one clause resolves against a negative literal in the other, so at most one positive literal survives
- C) Because Horn clauses never contain variables
- D) Because resolution only combines facts

**Correct answer:** B

**Explanation:**
This is the lecture's argument: each parent has at most one positive literal and one is consumed by the resolution step, so the only positive literal left is the one from the other clause, if any.

**Difficulty:** Medium

**Topic:** Resolution of Horn clauses

**Source:** "Horn Clause" slides

---

### MCQ-007

**Question:**
Which of these is NOT one of the four reasons the lecture gives for the importance of Horn clauses?

**Options:**
- A) Computational efficiency: Horn clause logic is decidable
- B) Foundation of logic programming: Prolog is a Horn clause interpreter
- C) Basis for database query languages: Datalog
- D) Horn clauses make every query return a single answer

**Correct answer:** D

**Explanation:**
The four reasons are efficiency, logic programming, database query languages and expert systems. Nothing in the deck claims Horn clauses limit a query to one answer; the worked example's `male(X)` returns three.

**Difficulty:** Medium

**Topic:** Importance of Horn clauses

**Source:** "Why Are Horn Clauses So Important?" slides

---

### MCQ-008

**Question:**
Which Prolog clause corresponds to the Horn clause `¬P ∨ ¬Q ∨ R`?

**Options:**
- A) `p.`
- B) `r :- p, q.`
- C) `?- p, q.`
- D) `q :- r, p.`

**Correct answer:** B

**Explanation:**
The rule form `¬P ∨ ¬Q ∨ R` is `(P ∧ Q) → R`, written `r :- p, q.` in Prolog. `p.` is the fact P, and `?- p, q.` is the goal ¬P ∨ ¬Q.

**Difficulty:** Easy

**Topic:** Prolog syntax

**Source:** "Prolog" slide

---

### MCQ-009

**Question:**
What is the anonymous variable in Prolog, and what does it do?

**Options:**
- A) A capital-letter name that stores a value
- B) A single underscore that matches anything and never gets a value
- C) A predicate with no arguments
- D) A constant written in lower case

**Correct answer:** B

**Explanation:**
The lecture defines the anonymous variable as a single underscore: it can ignore values you do not need, it never gets a value, and it matches anything.

**Difficulty:** Easy

**Topic:** Variables

**Source:** "Anonymous Variables" slide

---

### MCQ-010

**Question:**
In the worked program, which goal is a yes/no question?

**Options:**
- A) `male(X)`
- B) `father(X,Y)`
- C) `male(ali)`
- D) `brother(X,Y)`

**Correct answer:** C

**Explanation:**
A yes/no question has no variables in the goal, and the lecture's example is `male(ali)`, answered yes. The other three contain variables and are fill-in-the-blank questions.

**Difficulty:** Easy

**Topic:** Prolog queries

**Source:** "Prolog Program - Example" slides

---

## TRUE_FALSE

### TF-001

**Statement:**
A fact is a Horn clause with one positive literal and no negative literals.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the lecture's first category, illustrated by {Father(ali, ahmed)}, and it is also one of the three forms listed for Horn clauses.

**Difficulty:** Easy

**Topic:** Horn clause categories

**Source:** "Horn Clause Forms" slide

---

### TF-002

**Statement:**
The null clause contains no positive literal and one negative literal.

**Correct answer:** False

**Correction:**
The null clause contains no literals at all, 0 positive and 0 negative, written { }, and it is the clause that appears at the end of a resolution proof.

**Explanation:**
The four-category table gives the null clause as 0 positive and 0 negative; a clause with no positive and one or more negative literals is a negated goal.

**Difficulty:** Easy

**Topic:** Horn clause categories

**Source:** "Horn Clause Forms" slide

---

### TF-003

**Statement:**
Prolog resolves with the set of support strategy, so no resolution step ever resolves two premise clauses together.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture states that Prolog adopts Horn clause resolution with the set of support strategy, in which every resolution step combines a negated goal with a fact or rule from the premises.

**Difficulty:** Medium

**Topic:** Prolog resolution

**Source:** "Why Are Horn Clauses So Important?" slides

---

### TF-004

**Statement:**
In Prolog, a variable name may begin with a lower-case letter.

**Correct answer:** False

**Correction:**
A variable name must begin with a capital letter or an underscore. A lower-case name is a constant, which is why constants in facts are written in lower case.

**Explanation:**
The lecture's variables slide states the naming rule, and the facts slides state that constants are lower case.

**Difficulty:** Easy

**Topic:** Variables

**Source:** "Variables" slide

---

### TF-005

**Statement:**
In Prolog you can store information by giving a value to a variable.

**Correct answer:** False

**Correction:**
You cannot store information by giving a value to a variable. Variables get their values by being matched to constants in facts or rules through unification, and they are used to express general rules and to ask questions.

**Explanation:**
This is stated directly on the variables slide, and it is why Prolog variables are not variables in the imperative sense.

**Difficulty:** Medium

**Topic:** Variables

**Source:** "Variables" slide

---

### TF-006

**Statement:**
An internal goal is written in the goal section inside the program and cannot be changed during execution.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The goal section slide distinguishes the two kinds: an internal goal runs automatically and cannot be changed during execution, while an external goal is written outside the program and can be changed each time it runs.

**Difficulty:** Easy

**Topic:** Prolog program sections

**Source:** "Goal Section" slide

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Define a Horn clause, give its three forms and the four categories by literal count, and explain the implication conversion.

**Model answer:**
A Horn clause is a clause with at most one positive literal. Its three forms are the fact P, a single positive literal; the rule ¬P ∨ ¬Q ∨ ... ∨ ¬R ∨ S, equivalent to (P ∧ Q ∧ ... ∧ R) → S; and the goal ¬P ∨ ¬Q ∨ ... ∨ ¬R, equivalent to ¬(P ∧ Q ∧ ... ∧ R). Counting literals gives four categories: fact 1 positive and 0 negative, negated goal 0 positive and one or more negative, null clause 0 and 0, and rule 1 positive with one or more negative. Every Horn clause converts to implication form by ¬A ∨ ¬B ∨ ¬C ∨ D ≡ (A ∧ B ∧ C) → D, so the negative literals become the antecedent and the positive literal the consequent, which is why Prolog rules read as if-then statements.

**Key points:**
- At most one positive literal.
- Three forms: fact, rule, goal.
- Four categories by count, including the null clause.
- Implication conversion: negatives to the antecedent, positive to the consequent.

**Difficulty:** Medium

**Topic:** Horn clauses

---

### ORAL-002

**Question:**
Prove that the resolvent of two Horn clauses is a Horn clause, and explain why that property makes Prolog possible.

**Model answer:**
Each Horn clause has at most one positive literal. In a resolution step, a literal is cancelled against its negation. If the positive literal of the first clause is cancelled, the only positive literal that can remain in the resolvent is the second clause's, if it has one; if the first clause's positive literal is not the one cancelled, then the second clause's positive literal was cancelled and only the first's remains. Either way at most one positive literal survives, so the resolvent is a Horn clause. The property makes Prolog possible because the clause set never leaves the Horn fragment: general first order logic is semi-decidable and a search may not terminate, while Horn clause logic is decidable and always terminates for queries, which is what allows a language to answer queries by resolution.

**Key points:**
- At most one positive literal per parent.
- One literal is consumed per step, so at most one positive survives.
- The clause set stays inside the Horn fragment.
- That is why Horn logic is decidable and Prolog queries terminate.

**Difficulty:** Hard

**Topic:** Resolution of Horn clauses

---

### ORAL-003

**Question:**
Give the four reasons the lecture gives for the importance of Horn clauses, and explain Prolog's resolution discipline.

**Model answer:**
The four reasons are computational efficiency, because general FOL is semi-decidable while Horn clause logic is decidable and always terminates for queries; foundation of logic programming, because Prolog is essentially a Horn clause interpreter and every Prolog program is a set of Horn clauses; basis for database query languages, because Datalog uses Horn clauses for queries in deductive databases; and expert systems, because rule-based systems use Horn clause logic and if-then rules are naturally expressed as Horn clauses. Prolog's discipline is Horn clause resolution with the set of support strategy: no resolution ever involves resolving two clauses from the premises together, and every step combines a negated goal with a fact or rule.

**Key points:**
- Efficiency, logic programming, database queries, expert systems.
- Prolog is a Horn clause interpreter.
- Set of support: never two premises together.
- Every step uses the negated goal plus a fact or rule.

**Difficulty:** Medium

**Topic:** Importance of Horn clauses

---

### ORAL-004

**Question:**
Contrast imperative and declarative languages and explain where logic programming fits.

**Model answer:**
Imperative languages, also called procedural, are about how a problem is solved: the programmer gives all the steps and must know an algorithm, as with C, C++, VB, C# and Java, and the lecture's example is finding an average by inputting numbers, computing the total, dividing by the count and printing. Declarative languages are about what the problem is: the programmer describes the problem without control flow and the system solves it, and must know the relations between objects rather than an algorithm, as with Prolog and Lisp. Logic programming is declarative programming with facts and rules that define relationships between entities, from which the system derives conclusions, and it is used in AI for natural language processing, expert systems, games and knowledge representation.

**Key points:**
- Imperative: how, steps, algorithm required.
- Declarative: what, relations, no algorithm required.
- Logic programming is declarative: facts and rules, system derives conclusions.
- Uses: NLP, expert systems, games, knowledge representation.

**Difficulty:** Easy

**Topic:** Programming paradigms

---

### ORAL-005

**Question:**
Describe the sections of a Prolog program, including what the domains and predicates sections do and the two kinds of goal.

**Model answer:**
The sections are database, to declare a database of facts; domains, to declare the domains of variables, which gives meaningful names to domains and declares data structures not defined by the standard domains; constants, for symbolic constants declared as <id> = <value>, such as pi = 3.14159; predicates, listing each predicate with the domains of its arguments, with no period after the name and argument types that may be standard or user-defined; clauses, the body of the program containing facts and rules; and goal, for what runs. A goal is internal when written in the goal section inside the program: it runs automatically and cannot be changed during execution. It is external when written outside the program, and it can be changed each time the program is executed.

**Key points:**
- Six sections: database, domains, constants, predicates, clauses, goal.
- Domains names types and declares new data structures.
- Predicates lists signatures, no period after the name.
- Internal goal is fixed; external goal is typed at run time.

**Difficulty:** Medium

**Topic:** Prolog program sections

---

### ORAL-006

**Question:**
Explain Prolog variables, the anonymous variable, compound objects and functors, using the worked program and its queries.

**Model answer:**
A variable name begins with a capital letter or an underscore, and variables get their values by being matched to constants in facts or rules through unification; you cannot store information by assigning to a variable, and variables are used to write general rules and to ask questions. The anonymous variable is a single underscore: it matches anything, never gets a value, and ignores values you do not need. In the worked program, male(ali) is a yes/no question answered yes, male(muhammad) is answered no, male(X) returns X = ali, X = ahmed and X = sleem, father(X,Y) returns the two father pairs, father(_,Y) returns only the Y values because the father is ignored, and brother(X,Y) returns X = ali, Y = ahmed through the rule. A compound data object treats several pieces of information as one item that can be taken apart again, declared as a domain such as date_cmp = myDate(string, integer, integer) and used as Person(ali, myDate("October", 4, 1993)); the functor myDate is the name that identifies the compound object and holds its arguments together.

**Key points:**
- Variables start with a capital letter or underscore; values come from unification, not assignment.
- `_` matches anything and never takes a value.
- Yes/no questions have no variables; fill-in-the-blank questions do.
- Compound objects group values under a functor and can be taken apart.

**Difficulty:** Hard

**Topic:** Variables and compound objects

---

## AUTHOR NOTES (OPTIONAL)

- Items cover the Horn clause definition, forms and categories, the naming and implication conversion, the closure property of Horn resolution, the four reasons for their importance, Prolog syntax, the program sections, variables, the anonymous variable, operators, compound objects and the worked query series.
- The deck prints several slides twice (installation instructions, the sections table, the clauses slide, the fill-in-the-blank male(X) slide). No question depends on the duplicated copies.
- The deck uses both <> and \= for not-equal; the lecture content records both as printed, and no question tests the symbol.
