# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-02`
- lecture_title: `Propositional Logic: Syntax and Semantics`

---

## MCQ

### MCQ-001

**Question:**
What are the fundamental building blocks of propositional logic?

**Options:**
- A) Predicates and quantifiers
- B) Entire propositions, declarative statements that can be either true or false
- C) Functions and variables
- D) Clauses and literals

**Correct answer:** B

**Explanation:**
Propositional logic's building blocks are entire propositions combined with logical operators, and it treats each proposition as an indivisible unit.

**Difficulty:** Easy

**Topic:** Propositional logic definition

**Source:** Slide 3

---

### MCQ-002

**Question:**
Which connective is represented by the symbol →?

**Options:**
- A) Conjunction, AND
- B) Disjunction, OR
- C) Implication, IF...THEN
- D) Biconditional, IF AND ONLY IF

**Correct answer:** C

**Explanation:**
The connectives table gives implication as →, meaning IF...THEN, with the example "If it is raining, then the ground is wet" as P → Q.

**Difficulty:** Easy

**Topic:** Connectives

**Source:** Slide 4

---

### MCQ-003

**Question:**
According to the syntax rules, which of these is a well-formed formula?

**Options:**
- A) pqr
- B) ¬pv
- C) ¬pv¬p
- D) (p&q)v(p¬&q)

**Correct answer:** C

**Explanation:**
The lecture's check table marks ¬pv¬p as wff, and marks pqr, ¬pv and (p&q)v(p¬&q) as not wff.

**Difficulty:** Medium

**Topic:** Syntax

**Source:** Slide 10

---

### MCQ-004

**Question:**
How many truth assignments does a sentence with three distinct statement letters have?

**Options:**
- A) 3
- B) 6
- C) 8
- D) 9

**Correct answer:** C

**Explanation:**
If a wff has n distinct statement letters the number of possible assignments is 2^n, so for three letters it is 2^3 = 8.

**Difficulty:** Easy

**Topic:** Semantics

**Source:** Slide 18

---

### MCQ-005

**Question:**
Under what single condition is the implication P → Q false?

**Options:**
- A) P is true and Q is false
- B) P is false and Q is true
- C) Both are false
- D) Both are true

**Correct answer:** A

**Explanation:**
Implication is defined to be false only when P is true and Q is false; the slide's way of remembering it is "a true promise cannot be broken".

**Difficulty:** Easy

**Topic:** Truth tables

**Source:** Slide 16

---

### MCQ-006

**Question:**
What is satisfaction, as the lecture defines it?

**Options:**
- A) Determining the truth value of a compound sentence given an assignment
- B) Beginning with one or more compound sentences and finding which truth assignments satisfy them
- C) Replacing a formula by a shorter equivalent one
- D) Assigning letters to atomic propositions

**Correct answer:** B

**Explanation:**
Satisfaction is the opposite of evaluation: we begin with one or more compound sentences and try to figure out which truth assignments satisfy those sentences.

**Difficulty:** Medium

**Topic:** Semantics

**Source:** Slide 18

---

### MCQ-007

**Question:**
Which formula is the lecture's example of a tautology?

**Options:**
- A) P ∧ ¬P
- B) P ∨ ¬P
- C) P ∧ Q
- D) ¬(P ∧ Q)

**Correct answer:** B

**Explanation:**
The table gives P ∨ ¬P, the Law of Excluded Middle, as the tautology, and P ∧ ¬P, the Law of Non-Contradiction, as the self-contradiction.

**Difficulty:** Easy

**Topic:** Logical properties

**Source:** Slide 22

---

### MCQ-008

**Question:**
In PL', how is conjunction (α & β) defined using only negation and implication?

**Options:**
- A) ¬α → β
- B) ¬(α → ¬β)
- C) ¬α → ¬β
- D) α → ¬β

**Correct answer:** B

**Explanation:**
The lecture defines AND as ¬(α → ¬β): "φ and ψ" is equivalent to "It is not true that if φ then not ψ", and the equivalence table confirms the two columns match.

**Difficulty:** Medium

**Topic:** PL' (reduced language)

**Source:** Slides 25, 26

---

### MCQ-009

**Question:**
The sign '|' in PL'' is called the Sheffer stroke and is equivalent to which operator?

**Options:**
- A) NOR
- B) XOR
- C) NAND
- D) Biconditional

**Correct answer:** C

**Explanation:**
The slide states that '|' is the Sheffer stroke and is equivalent to NAND; '↓' is the Sheffer dagger and is equivalent to NOR.

**Difficulty:** Easy

**Topic:** PL'' (single operator)

**Source:** Slides 30, 32

---

## TRUE_FALSE

### TF-001

**Statement:**
Propositional logic focuses on the internal structure of statements, such as their subject and predicate.

**Correct answer:** False

**Correction:**
Propositional logic focuses on the relationships between whole statements, not the internal structure of those statements; it treats each proposition as an indivisible unit.

**Explanation:**
The definition slide says exactly that it treats each proposition as an indivisible unit, which is why it is the simplest form of formal logic.

**Difficulty:** Easy

**Topic:** Propositional logic definition

**Source:** Slide 3

---

### TF-002

**Statement:**
A statement letter is any lower-case letter written with or without a numerical subscript, so p, q, p2 and p14 are all statement letters.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the note on the syntax slide, with the same examples.

**Difficulty:** Easy

**Topic:** Syntax

**Source:** Slide 6

---

### TF-003

**Statement:**
Negation has the lowest precedence of the five logical operators.

**Correct answer:** False

**Correction:**
Negation has the highest precedence; the order from highest to lowest is negation, conjunction, disjunction, implication, biconditional.

**Explanation:**
The precedence slide lists negation first, then conjunction, disjunction, implication and biconditional.

**Difficulty:** Easy

**Topic:** Precedence

**Source:** Slide 14

---

### TF-004

**Statement:**
PL has no simple sign for "or" in the exclusive sense, but exclusive or can be represented by negating the biconditional.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide states that (α ↔ β) can be used to represent the exclusive or relation by negating it, and its table shows ¬(P ↔ Q) true exactly when the two differ.

**Difficulty:** Medium

**Topic:** Semantics

**Source:** Slide 20

---

### TF-005

**Statement:**
The advantage of PL' and PL'' is that they conform better with our ordinary reasoning and thinking habits.

**Correct answer:** False

**Correction:**
That is the advantage of PL. The advantage of PL' and PL'' is that they simplify the logical language, which makes the work of the deductive systems easier.

**Explanation:**
The comparison slide gives ordinary reasoning habits to PL and simpler deductive work to PL' and PL''.

**Difficulty:** Medium

**Topic:** PL versus PL' and PL''

**Source:** Slide 34

---

## ORAL_ESSAY

### ORAL-001

**Question:**
State the syntax rules of propositional logic and use them to show that ¬p ∧ (q → s) is a well-formed formula.

**Model answer:**
The rules are: any statement letter is a WFF; if α is a WFF then (α) is a WFF; if α is a WFF then ¬α is a WFF; if α and β are WFFs then α & β, α v β, α → β and α ↔ β are WFFs; and nothing that cannot be built by these rules is a WFF. For ¬p ∧ (q → s): p, q and s are WFFs by rule 1; ¬p is a WFF by rule 3; q → s is a WFF by rule 4; (q → s) is a WFF by rule 2; and since ¬p and (q → s) are both WFFs, ¬p ∧ (q → s) is a WFF by rule 4.

**Key points:**
- The five syntax rules, in order.
- Atoms first, then negation, then the implication, then the parentheses.
- The final step joins two WFFs with a binary connective.

**Difficulty:** Medium

**Topic:** Syntax

**Source:** Slides 7-9

---

### ORAL-002

**Question:**
Explain the truth tables of the five connectives and why implication is defined as it is.

**Model answer:**
Negation gives the opposite truth value. Conjunction is true only when both parts are true. Disjunction is true when at least one part is true, in the inclusive sense. Implication is false only when the antecedent is true and the consequent false, and true in the other three rows. The biconditional is true only when the two parts have the same truth value. Implication is defined that way because a promise is only broken when the condition holds and the result does not; if the antecedent is false, nothing was promised, so the implication is not false.

**Key points:**
- Negation flips; conjunction needs both; disjunction needs one.
- Implication false only in the T-F row.
- Biconditional is equality of truth values.
- "A true promise cannot be broken" is the lecture's memory aid.

**Difficulty:** Medium

**Topic:** Truth tables

**Source:** Slides 15-16

---

### ORAL-003

**Question:**
What is the difference between evaluation and satisfaction, and how many assignments does a formula with n letters need?

**Model answer:**
Evaluation determines the truth values of compound sentences given a truth assignment for the truth values of the propositional constants, so it substitutes known values and reduces the formula. Satisfaction is the opposite: we begin with one or more compound sentences and try to figure out which truth assignments satisfy them. A wff with n distinct statement letters has 2^n possible assignments, which is why a formula such as (p & q) → ¬r with three letters needs eight rows.

**Key points:**
- Evaluation: assignment known, formula's value computed.
- Satisfaction: formula known, assignments that make it true found.
- Number of assignments is 2^n.

**Difficulty:** Medium

**Topic:** Semantics

**Source:** Slides 17-19

---

### ORAL-004

**Question:**
Define tautology, self-contradiction, contingency and logical equivalence, with an example of each from the lecture.

**Model answer:**
A tautology is a wff that is true in every possible interpretation, so every row of its truth table is T, for example P ∨ ¬P, the Law of Excluded Middle. A self-contradiction is false in every interpretation, for example P ∧ ¬P, the Law of Non-Contradiction. A contingency is true in some interpretations and false in others, for example P ∧ Q. Two wffs are logically equivalent when they have the same truth value in every possible assignment, for example p → q and ¬p ∨ q, or ¬(P ∧ Q) ≡ ¬P ∨ ¬Q by De Morgan's Law.

**Key points:**
- Tautology: always true, P ∨ ¬P.
- Self-contradiction: always false, P ∧ ¬P.
- Contingency: mixed, P ∧ Q.
- Equivalence: identical tables, p → q ≡ ¬p ∨ q.

**Difficulty:** Medium

**Topic:** Logical properties

**Source:** Slide 22

---

### ORAL-005

**Question:**
What is PL'', and how can all the operators of PL be defined using a single operator?

**Model answer:**
PL'' reduces all logical operators down to a single primitive operator. The Sheffer stroke '|' is equivalent to NAND, and the Sheffer dagger '↓' is equivalent to NOR. One operator is enough because negation comes free: α | α is the negation of α. From negation plus the stroke, conjunction is (α | β) | (α | β), disjunction is (α | α) | (β | β), implication is α | (β | β), and the biconditional is ((α | α) | (β | β)) | (α | β). The lecture's advantage of this form is that simplifying the logical language makes the work of deductive systems easier.

**Key points:**
- PL'': one primitive operator.
- '|' is NAND (Sheffer stroke), '↓' is NOR (Sheffer dagger).
- α | α gives negation, and the rest follow.
- Simpler language, easier deductive systems.

**Difficulty:** Hard

**Topic:** PL'' (single operator)

**Source:** Slides 30-34

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: all questions built from the lecture slides only.
- Source material used: `Lecture 2 - Logic Programming - Dr. Zeinab Awad.pdf`, 36 pages.
- Anything that needs verification: no professor's questions appear in the deck; the biconditional symbol and slide 23's consistency example do not extract as text from the PDF and were read from the rendered page.
