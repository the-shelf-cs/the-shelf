# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-04`
- lecture_title: `First Order Logic: Predicates, Quantifiers and Reasoning`

---

## MCQ

### MCQ-001

**Question:**
Which of the following is NOT one of the drawbacks of propositional logic listed in the lecture?

**Options:**
- A) Inability to represent the internal structure of propositions
- B) Inability to express quantifiers
- C) Combinatorial explosion
- D) Inability to assign truth values to connectives

**Correct answer:** D

**Explanation:**
The lecture's list of drawbacks is: inability to represent internal structure, inability to express quantifiers, combinatorial explosion, cannot model relations, and inefficient reasoning. PL does assign truth values to connectives perfectly well; that is what its truth tables do.

**Difficulty:** Easy

**Topic:** Propositional logic drawbacks

**Source:** "Propositional Logic Drawbacks" slides

---

### MCQ-002

**Question:**
In the formula `give(ahmed, book, ali)`, what is the arity of the predicate?

**Options:**
- A) 1
- B) 2
- C) 3
- D) 4

**Correct answer:** C

**Explanation:**
The predicate has three arguments (ahmed, book, ali), so it is a ternary predicate with arity 3.

**Difficulty:** Easy

**Topic:** Predicates and arity

**Source:** "Predicates" slides, ternary predicate example

---

### MCQ-003

**Question:**
Why is `x > 1` not a proposition?

**Options:**
- A) Because it uses a relation rather than a predicate
- B) Because the variable x has no assigned value or quantifier, so it has no truth value
- C) Because it is not written with an uppercase variable
- D) Because comparisons cannot appear in first order logic

**Correct answer:** B

**Explanation:**
The lecture states that a predicate with variables is not a proposition, and that for `x > 1` to be a proposition either a value must be assigned to the variable or the variable must be quantified.

**Difficulty:** Easy

**Topic:** Predicates and propositions

**Source:** "Quantifiers" slide

---

### MCQ-004

**Question:**
Over a universe that can be listed, `∀x P(X)` is equivalent to which formula?

**Options:**
- A) `P(x₁) ∨ P(x₂) ∨ ... ∨ P(xₙ)`
- B) `P(x₁) & P(x₂) & ... & P(xₙ)`
- C) `¬P(x₁) & ¬P(x₂) & ... & ¬P(xₙ)`
- D) `P(x₁) → P(x₂) → ... → P(xₙ)`

**Correct answer:** B

**Explanation:**
The universal quantifier behaves like a conjunction over the universe: `∀x P(X)` is equivalent to `P(x₁) & P(x₂) & P(x₃) & ... P(xₙ)`.

**Difficulty:** Easy

**Topic:** Universal quantifier

**Source:** "Universal Quantifier" slide

---

### MCQ-005

**Question:**
Which formula correctly translates "Some integers are odd", with `I(X)`: x is an integer and `O(X)`: x is odd?

**Options:**
- A) `∃X[I(X) → O(X)]`
- B) `∃X[I(X) & O(X)]`
- C) `∀X[I(X) → O(X)]`
- D) `∀X[I(X) & O(X)]`

**Correct answer:** B

**Explanation:**
"Some" takes the existential quantifier with a conjunction, so the formula says there is an object that is both an integer and odd. Option A would be true for any non-integer, because the implication would have a false antecedent.

**Difficulty:** Medium

**Topic:** Translation

**Source:** Translation slides

---

### MCQ-006

**Question:**
In the formula `∀x[∃y P(x,y) v Q(x,y)]`, which variable is free?

**Options:**
- A) x, because it is bound by ∀x only inside the brackets
- B) The y in `P(x,y)`
- C) The y in `Q(x,y)`
- D) No variable is free

**Correct answer:** C

**Explanation:**
The scope of `∃y` is only `P(x,y)`, so the y inside P is bound. The y in `Q(x,y)` is outside that scope and no other quantifier binds it, so it is free. The x is bound by `∀x`, whose scope is the whole bracket.

**Difficulty:** Hard

**Topic:** Bound and free variables

**Source:** "Scope of a Quantifier" slide

---

### MCQ-007

**Question:**
The WFF `∀x P(X)`, with `P(X)` meaning "x is positive", is false under which interpretation?

**Options:**
- A) Universe {1, 2, 3}
- B) Universe {-1, 3, 5}
- C) Universe {2, 4, 6}
- D) Universe {7}

**Correct answer:** B

**Explanation:**
Over {-1, 3, 5} the instance for -1 is false, so the conjunction of instances is false. The other three universes contain only positive numbers, so every instance is true.

**Difficulty:** Medium

**Topic:** Interpretation

**Source:** "Interpretation" slide

---

### MCQ-008

**Question:**
For a language with m relations of arity k and a universe of n objects, how many facts can a binary relation have at most?

**Options:**
- A) m × n
- B) m × n²
- C) m × n³
- D) m + n²

**Correct answer:** B

**Explanation:**
The maximum-facts table gives m × n^k for a k-ary relation. For a binary relation k = 2, so the maximum is m × n².

**Difficulty:** Medium

**Topic:** Satisfaction and number of facts

**Source:** "Satisfaction" slides

---

### MCQ-009

**Question:**
Which rule allows the step from `∃x P(x)` to `P(c)`?

**Options:**
- A) Universal Instantiation
- B) Universal Generalization
- C) Existential Generalization
- D) Existential Instantiation

**Correct answer:** D

**Explanation:**
Existential instantiation goes from an existential statement to an instance with a new constant. Universal instantiation needs a universal premise, and existential generalization goes in the opposite direction.

**Difficulty:** Easy

**Topic:** Quantifier rules

**Source:** "Axioms" slides

---

### MCQ-010

**Question:**
Which of these is equivalent to `¬∀x P(x)`?

**Options:**
- A) `∀x ¬P(x)`
- B) `∃x ¬P(x)`
- C) `¬∃x P(x)`
- D) `∃x P(x)`

**Correct answer:** B

**Explanation:**
Negating a universal statement flips the quantifier to existential and moves the negation onto the body: `¬∀x P(x) ≡ ∃x ¬P(x)`. Option A is stronger ("everything is not P"), and option C is the negation of the existential.

**Difficulty:** Easy

**Topic:** Negation of quantified statements

**Source:** "Negation of Quantified Statements" slides

---

## TRUE_FALSE

### TF-001

**Statement:**
A predicate with variables, such as `P(X)`, is a proposition.

**Correct answer:** False

**Correction:**
A predicate with variables is an atomic formula, not a proposition; it becomes a proposition only when its variables are assigned values or quantified.

**Explanation:**
The lecture states explicitly that a predicate with variables is not a proposition, which is why quantification or assignment is needed.

**Difficulty:** Easy

**Topic:** Predicates

**Source:** "Quantifiers" slide

---

### TF-002

**Statement:**
The universal quantifier distributes over conjunction, so `∀x[P(x) & Q(x)]` is equivalent to `∀x P(x) & ∀x Q(x)`.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This equivalence is listed on the equivalence slide and is the one the first reasoning example relies on. The universal quantifier does not distribute over disjunction.

**Difficulty:** Medium

**Topic:** Quantifier equivalences

**Source:** Equivalence slides

---

### TF-003

**Statement:**
The scope of a quantifier, when no square brackets are used, is the whole formula that follows it.

**Correct answer:** False

**Correction:**
Without square brackets the scope is understood to be the smallest WFF following the quantifier, not the whole formula.

**Explanation:**
The lecture defines the scope as the extent of the quantifier's effect, indicated by brackets, and otherwise as the smallest WFF following the quantifier.

**Difficulty:** Medium

**Topic:** Scope

**Source:** "Scope of a Quantifier" slide

---

### TF-004

**Statement:**
A formula is valid when at least one interpretation and variable assignment makes it true.

**Correct answer:** False

**Correction:**
That is satisfiability. A formula is valid when every interpretation and variable assignment makes it true.

**Explanation:**
The lecture distinguishes the two: satisfiable needs some interpretation, valid needs all of them, unsatisfiable needs none.

**Difficulty:** Easy

**Topic:** Satisfiability and validity

**Source:** Satisfiability slides

---

### TF-005

**Statement:**
Universal generalization requires that the constant being generalized is arbitrary, with no special assumption made about it.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
UG moves from `P(c)` to `∀x P(x)`, which is only sound if c could have been any object. If c were special, the universal conclusion would not follow.

**Difficulty:** Medium

**Topic:** Quantifier rules

**Source:** "Axioms" slides

---

### TF-006

**Statement:**
`¬∃x P(x)` is equivalent to `∀x ¬P(x)`.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is one of the four negation rules: "nothing is P" is the same as "everything is not P".

**Difficulty:** Easy

**Topic:** Negation of quantified statements

**Source:** "Negation of Quantified Statements" slides

---

## ORAL_ESSAY

### ORAL-001

**Question:**
List the drawbacks of propositional logic and explain how predicates and quantifiers address them.

**Model answer:**
The lecture gives five drawbacks: PL cannot represent the internal structure of propositions, cannot express quantifiers, suffers combinatorial explosion, cannot model relations, and reasons inefficiently because truth tables grow exponentially. Predicates fix the first and the fourth: "is blue" becomes `blue(x)` and "Ahmed is the parent of Ali" becomes `parent(ahmed, ali)`, so objects and relations are visible. Quantifiers fix the second: `∀x (Student(x) → Passed(x))` says something about all students in one formula instead of one letter per student. Together they fix the third and fifth, because one quantified rule replaces many separate propositions and the reasoning no longer needs enumeration over every letter.

**Key points:**
- Five drawbacks: internal structure, quantifiers, combinatorial explosion, relations, inefficient reasoning.
- Predicates expose properties and relations, with arity for the number of arguments.
- Quantifiers express "for all" and "for some" over a universe.
- One FOL formula replaces many PL letters, which is why reasoning becomes manageable.

**Difficulty:** Medium

**Topic:** Motivation for FOL

---

### ORAL-002

**Question:**
Explain the universal and existential quantifiers, including the connective each pairs with, and why that pairing is correct.

**Model answer:**
`∀x P(X)` says P holds for every object in the universe; over a listable universe it equals the conjunction of all instances. `∃x P(X)` says P holds for at least one object; it equals the disjunction of all instances. Because of this, "all integers are even" is `∀x[I(x) → E(x)]`, not `∀x[I(x) & E(x)]`: the conjunction version would claim every object in the universe is an integer and even, which is stronger than the sentence. "Some integers are odd" is `∃x[I(x) & O(x)]`, because the object must satisfy both properties at once; with an implication, any non-integer would make the statement true for the wrong reason.

**Key points:**
- ∀ is a long AND, ∃ is a long OR.
- All + implication: `∀x[I(x) → E(x)]`.
- Some + conjunction: `∃x[I(x) & O(x)]`.
- Using the wrong connective changes the meaning and the truth conditions.

**Difficulty:** Medium

**Topic:** Quantifiers and translation

---

### ORAL-003

**Question:**
Define bound and free variables and the scope of a quantifier, and illustrate with `∀x[∃y P(x,y) v Q(x,y)]`.

**Model answer:**
A variable is bound if a value is assigned to it or it is quantified, and free otherwise. The scope of a quantifier is the part of the formula it governs, marked by square brackets, or, without brackets, the smallest WFF that follows the quantifier. In `∀x[∃y P(x,y) v Q(x,y)]` the outer quantifier's scope is the whole bracket, so the x is bound. Inside, `∃y` governs only `P(x,y)`, so the y in P is bound while the y in `Q(x,y)` lies outside that scope and is free.

**Key points:**
- Bound: assigned a value or quantified. Free: neither.
- Scope marked by brackets; without brackets, the smallest following WFF.
- x bound by ∀x over the whole bracket.
- y in P(x,y) bound by ∃y; y in Q(x,y) free.

**Difficulty:** Hard

**Topic:** Bound and free variables

---

### ORAL-004

**Question:**
What is an interpretation, and how does evaluation use it? Illustrate with `∀x [p(X) → q(X,X)]` over the universe {a, b}.

**Model answer:**
An interpretation fixes the universe of discourse and assigns values to the free variables, turning a WFF into a proposition. Evaluation then computes the truth value: over a finite universe, a universal formula becomes the conjunction of its instances and an existential formula the disjunction. With `p(a): T`, `p(b): F`, `q(a,a): T`, `q(b,b): F`, the formula becomes `[p(a) → q(a,a)] & [p(b) → q(b,b)]`, then `(T → T) & (F → F)`, then `T & T`, which is true.

**Key points:**
- Interpretation = universe + assignment to free variables.
- Universal quantifier expands to a conjunction over the universe.
- `(T → T) = T` and `(F → F) = T`, so both instances are true.
- The conjunction of true instances is true.

**Difficulty:** Medium

**Topic:** Interpretation and evaluation

---

### ORAL-005

**Question:**
State the four quantifier rules with their restrictions, and explain why the restrictions on UG and EI matter.

**Model answer:**
UI: from `∀x P(x)` infer `P(c)` for any object c. UG: from `P(c)` infer `∀x P(x)`, where c must be arbitrary, with no special assumption made about it. EG: from `P(c)` infer `∃x P(x)`. EI: from `∃x P(x)` infer `P(c)`, where c must be a new name. The UG restriction matters because generalizing from a special object would prove more than the premises support: from "Socrates is mortal" one may not conclude that everything is mortal. The EI restriction matters because the existential statement only says some object exists; reusing an existing name would silently assume that the known object is that one, which the premises do not say.

**Key points:**
- UI: ∀x P(x) ∴ P(c), any c.
- UG: P(c) ∴ ∀x P(x), c arbitrary.
- EG: P(c) ∴ ∃x P(x).
- EI: ∃x P(x) ∴ P(c), c new.
- UG restriction prevents over-generalizing; EI restriction prevents identifying an unknown object with a named one.

**Difficulty:** Hard

**Topic:** Quantifier rules

---

### ORAL-006

**Question:**
Reconstruct the check argument and explain each rule used in it.

**Model answer:**
The premises are that this check is a check (`C(this_check)`), that it has not been cashed within 30 days (`¬T(this_check)`), that any check not cashed within 30 days is void (`∀X[[C(X)&¬T(X)] → V(X)]`), and that any void check cannot be cashed (`∀X[[C(X)&V(X)] → ¬S(X)]`). Conjoining the two facts gives the antecedent of the first universal, and universal instantiation plus modus ponens give `V(this_check)`. Conjoining that with `C(this_check)` gives the antecedent of the second universal, and again UI plus modus ponens give `¬S(this_check)`. Conjunction with the original fact gives a check that cannot be cashed, and existential generalization gives `∃X[C(X)&¬S(X)]`.

**Key points:**
- Four premises; two universal implications.
- Conjunction builds each antecedent, UI instantiates the premise, MP yields the consequent.
- Final step is EG from the instance.
- The conclusion is the existential statement the argument asks for.

**Difficulty:** Hard

**Topic:** Reasoning in FOL

---

## AUTHOR NOTES (OPTIONAL)

- All items are drawn from the Lecture 4 deck: the drawbacks table, predicates and arity, quantifiers and their connective pairings, reading quantified formulas, translation, scope, syntax rules, interpretation, evaluation, the maximum-facts table, satisfiability/validity, equivalences, the quantifier rules, negation, and the two worked proofs.
- The deck states no exercise for the student; the two proofs are printed as worked examples. MCQ-009 and ORAL-005 test the quantifier rules as stated on the axioms slides.
- The satisfaction slide's full truth table is an image that did not extract; no question depends on its individual rows.
