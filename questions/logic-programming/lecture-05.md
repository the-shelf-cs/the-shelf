# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-05`
- lecture_title: `Propositional Resolution and Clausal Form`

---

## MCQ

### MCQ-001

**Question:**
What is a literal?

**Options:**
- A) A disjunction of statement letters
- B) A statement letter or a negation of a statement letter
- C) A conjunction of clauses
- D) The empty clause

**Correct answer:** B

**Explanation:**
The lecture defines a literal as either a statement letter or a negation of a statement letter, such as P or ¬P. A disjunction of literals is a clause expression, not a literal.

**Difficulty:** Easy

**Topic:** Clausal form

**Source:** "Clausal Form" slide

---

### MCQ-002

**Question:**
What does the empty clause `{ }` represent?

**Options:**
- A) A clause that is always true
- B) A clause with one literal
- C) Contradiction (False)
- D) A formula that has not been converted yet

**Correct answer:** C

**Explanation:**
The lecture states that contradiction (False) is represented by the empty clause { } or □. A clause with one literal is a unit clause.

**Difficulty:** Easy

**Topic:** Clausal form

**Source:** "Clausal Form" slide

---

### MCQ-003

**Question:**
Which of these formulas is in conjunctive normal form?

**Options:**
- A) `P → Q`
- B) `¬(P & Q)`
- C) `(P v Q) & (¬R v S)`
- D) `P ↔ Q`

**Correct answer:** C

**Explanation:**
CNF requires only v, & and ¬, with negation applied only to letters, in an AND of ORs. Option C meets all three conditions; A and D use arrows, and B applies negation to a conjunction.

**Difficulty:** Easy

**Topic:** CNF

**Source:** "Converting PL to CNF" slides

---

### MCQ-004

**Question:**
Which conversion rule turns `α → β` into `¬α v β`?

**Options:**
- A) Implications (I)
- B) Negations (N)
- C) Distribution (D)
- D) Operators (O)

**Correct answer:** A

**Explanation:**
The I group removes implications, with α → β ≡ ¬α v β and α ↔ β ≡ (¬α v β) & (α v ¬β). It is applied first, before negations are pushed inward.

**Difficulty:** Easy

**Topic:** Conversion to CNF

**Source:** "Converting PL to CNF" slides

---

### MCQ-005

**Question:**
Resolving `{p, q}` with `{¬p, r}` on p gives which clause?

**Options:**
- A) `{q, r}`
- B) `{p, q, r}`
- C) `{q}`
- D) `{ }`

**Correct answer:** A

**Explanation:**
The resolvent contains all the literals of both clauses except the complementary pair, so p and ¬p are removed and q and r remain.

**Difficulty:** Easy

**Topic:** Resolution rule

**Source:** "Propositional Resolution" slides

---

### MCQ-006

**Question:**
Why is resolving `{p, q}` with `{¬p, ¬q}` to get `{ }` in one step wrong?

**Options:**
- A) Because the two clauses have no complementary literals
- B) Because only one pair of literals may be resolved at a time
- C) Because the resolvent must contain at least one literal
- D) Because q and ¬q cannot appear in the same clause set

**Correct answer:** B

**Explanation:**
The lecture states that only one pair of literals may be resolved at a time even when several resolvable pairs exist. The correct proof resolves on p first, then on q.

**Difficulty:** Medium

**Topic:** Resolution rule

**Source:** "Propositional Resolution" slides

---

### MCQ-007

**Question:**
In a resolution refutation, what is the first thing done with the conclusion you want to prove?

**Options:**
- A) It is converted to CNF and added to the premises as it is
- B) It is negated, converted to CNF, and added to the premises
- C) It is removed from the clause set
- D) It is used as the root of the proof tree

**Correct answer:** B

**Explanation:**
Resolution refutation is proof by contradiction: convert the premises to CNF, negate the conclusion, add it, and resolve until the empty clause appears. If { } is derived, the original argument is valid.

**Difficulty:** Easy

**Topic:** Resolution refutation

**Source:** "Resolution Refutation" slide

---

### MCQ-008

**Question:**
In a resolution proof tree, what does the root represent?

**Options:**
- A) The first premise
- B) The negated goal
- C) The empty clause { }
- D) The largest clause in the set

**Correct answer:** C

**Explanation:**
The lecture defines the graph with clauses as nodes, resolution steps as edges, the original clauses as leaves, and the empty clause as the root.

**Difficulty:** Easy

**Topic:** Resolution proof tree

**Source:** "Resolution Proof Tree" slide

---

### MCQ-009

**Question:**
Why does unit preference tend to produce shorter clauses?

**Options:**
- A) Because it deletes clauses from the set
- B) Because resolving with a one-literal clause removes that literal and leaves only the other clause's remaining literals
- C) Because it always resolves on the negated goal
- D) Because it converts clauses back to CNF

**Correct answer:** B

**Explanation:**
A unit clause has one literal, so a resolution step with it removes that literal from the other clause. Since the target is the zero-length clause, shorter clauses move toward the contradiction.

**Difficulty:** Medium

**Topic:** Resolution strategies

**Source:** "Unit Preference" slides

---

### MCQ-010

**Question:**
Which strategy is complete, so that a contradiction can always be found with it if one exists?

**Options:**
- A) Unit preference
- B) Set of support
- C) Resolving the first two clauses in the list
- D) Resolving only unit clauses

**Correct answer:** B

**Explanation:**
The lecture states that resolution with the set of support strategy is complete. Unit preference is explicitly not complete, as the (q v r), (q v ¬q), (¬q v q) example shows.

**Difficulty:** Medium

**Topic:** Resolution strategies

**Source:** "Set of Support" slide

---

## TRUE_FALSE

### TF-001

**Statement:**
A clause is the set of literals in a clause expression.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The clause expression (P v q) corresponds to the clause {P, q}: the expression is the written formula, the clause is its set of literals.

**Difficulty:** Easy

**Topic:** Clausal form

**Source:** "Clausal Form" slide

---

### TF-002

**Statement:**
In CNF, a negation may be applied to a compound formula such as `(P & Q)`.

**Correct answer:** False

**Correction:**
In CNF the negation applies only to statement letters; ¬(P & Q) must be rewritten as ¬P v ¬Q by the negation rules.

**Explanation:**
One of the three conditions for CNF is that the ¬ operator applies only to statement letters, which is why the N rules are applied before distribution.

**Difficulty:** Medium

**Topic:** CNF

**Source:** "Converting PL to CNF" slides

---

### TF-003

**Statement:**
When two clauses share a literal, the two occurrences are merged into one in the resolvent.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture's "multiple occurrences" slide states that shared literals are merged, so resolving {p, q} with {p, r} does not produce two copies of p.

**Difficulty:** Easy

**Topic:** Resolution rule

**Source:** "Propositional Resolution" slides

---

### TF-004

**Statement:**
Two clauses can have more than one resolvent, depending on which complementary pair is chosen.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture states that if two clauses resolve, they may have more than one resolvent, as with {p, q} and {¬p, ¬q}, which give {q, ¬q} on p or {p, ¬p} on q.

**Difficulty:** Medium

**Topic:** Resolution rule

**Source:** "Propositional Resolution" slides

---

### TF-005

**Statement:**
If a resolution refutation derives the empty clause from the premises plus the negated conclusion, the original argument is valid.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the last step of the refutation strategy as the lecture states it: deriving { } shows the premises with the negated conclusion are inconsistent, so the conclusion follows.

**Difficulty:** Easy

**Topic:** Resolution refutation

**Source:** "Resolution Refutation" slide

---

### TF-006

**Statement:**
Unit resolution is complete, so it can always find a contradiction if one exists.

**Correct answer:** False

**Correction:**
Unit resolution is not complete. When no clause in the set is a unit clause, unit resolution cannot even start, though a contradiction may still exist.

**Explanation:**
The lecture's counterexample uses the premises (q v r), (q v ¬q) and (¬q v q), none of which contains a unit clause.

**Difficulty:** Medium

**Topic:** Resolution strategies

**Source:** "Unit Preference" slides

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Define literal, clause expression, clause, unit clause and empty clause, and explain why resolution is stated over sets of literals.

**Model answer:**
A literal is a statement letter or a negation of a statement letter. A clause expression is a literal or a disjunction of literals, such as (P) or (P v q). A clause is the set of literals of a clause expression, so (P v q) gives {P, q}. A unit clause has one literal, and the empty clause { }, written □, represents contradiction. Sets are used because resolution only deletes a complementary pair and unions the rest, and in a set the order and repetition of literals do not matter, so the rule can be stated as a simple operation on sets.

**Key points:**
- Literal: letter or negated letter.
- Clause expression: a literal or a disjunction of literals.
- Clause: the set of literals.
- Unit clause: one literal; empty clause: contradiction.
- Sets make merging of repeated literals automatic.

**Difficulty:** Easy

**Topic:** Clausal form

---

### ORAL-002

**Question:**
Give the four groups of CNF conversion rules with their formulas, and explain why they are applied in that order.

**Model answer:**
Implications (I): α → β ≡ ¬α v β and α ↔ β ≡ (¬α v β) & (α v ¬β). Negations (N): ¬¬α ≡ α, ¬(α & β) ≡ ¬α v ¬β, ¬(α v β) ≡ ¬α & ¬β. Distribution (D): α v (β & γ) ≡ (α v β) & (α v γ). Operators (O): a disjunction of literals becomes one clause, a conjunction becomes a set of clauses. The order matters because implications must go before anything else can apply, negations must be pushed onto letters before distribution would copy them, distribution produces the AND of ORs shape, and only then can the formula be read off as clauses.

**Key points:**
- I removes arrows; N pushes negation to letters; D multiplies out; O reads off clauses.
- Arrows first because the other rules do not mention them.
- Negation before distribution, or the negation would be duplicated.
- O is bookkeeping on the finished CNF formula.

**Difficulty:** Medium

**Topic:** Conversion to CNF

---

### ORAL-003

**Question:**
State the resolution rule, give an example, and list the three restrictions on applying it.

**Model answer:**
Given a clause containing a literal and another containing its negation, infer the clause of all literals of both clauses without the complementary pair: from {p, q} and {¬p, r} infer {q, r}. The three restrictions are: repeated literals are merged into one occurrence; only one complementary pair may be resolved per step, even if several are available; and two clauses may have more than one resolvent because the pair to resolve can be chosen in more than one way, as {p, q} and {¬p, ¬q} give {q, ¬q} or {p, ¬p}.

**Key points:**
- Rule: drop the complementary pair, union the rest.
- Merge duplicate literals.
- One pair per step; resolving two pairs at once is invalid.
- Multiple resolvents are possible from the same two clauses.

**Difficulty:** Medium

**Topic:** Resolution rule

---

### ORAL-004

**Question:**
Explain resolution refutation step by step, and work the argument P → Q, Q → R, P ∴ R.

**Model answer:**
The strategy is: convert every formula to CNF, negate the conclusion, add it to the premises, resolve repeatedly until the empty clause appears, and conclude the argument is valid when { } is derived. For P → Q, Q → R, P ∴ R the clause set is {¬P, Q}, {¬Q, R}, {P} and the negated conclusion {¬R}. Resolving {¬P, Q} with {P} on P gives {Q}; resolving {Q} with {¬Q, R} on Q gives {R}; resolving {R} with {¬R} on R gives { }. Since the premises together with the negation of the conclusion are unsatisfiable, the argument is valid.

**Key points:**
- Five steps: CNF, negate, add, resolve, read the empty clause.
- Clause set: {¬P, Q}, {¬Q, R}, {P}, {¬R}.
- Three resolutions: {Q}, {R}, { }.
- The empty clause proves validity by contradiction.

**Difficulty:** Medium

**Topic:** Resolution refutation

---

### ORAL-005

**Question:**
What is a resolution proof tree, and why does deriving the empty clause prove a clause set unsatisfiable?

**Model answer:**
A resolution graph, also called a proof tree or refutation graph, is a directed acyclic graph of the resolution process: nodes are clauses, edges are resolution steps, the leaves are the original clauses, and the root is the empty clause. A set of clauses is unsatisfiable when no interpretation makes all of them true at once. The empty clause contains no literals, so no assignment can satisfy it; if it is derivable by a sound rule from the original clauses, then any assignment satisfying the originals would satisfy it too, which is impossible. So the original set has no model.

**Key points:**
- Nodes are clauses, edges are steps, leaves are the premises, root is { }.
- Empty clause is unsatisfiable under every assignment.
- Resolution is sound, so the empty clause transfers unsatisfiability to the premises.
- Therefore the clause set has no model.

**Difficulty:** Hard

**Topic:** Resolution proof tree

---

### ORAL-006

**Question:**
Compare unit preference, set of support and the Davis-Putnam Procedure as resolution strategies.

**Model answer:**
All three answer the question of which pair of clauses to resolve next, because the order strongly affects how long the search takes. Unit preference chooses a step involving a unit clause, preferring clauses not yet used, since that shortens the clause and the goal is the zero-length clause; it is not complete, as the premises (q v r), (q v ¬q) and (¬q v q) show, since none is a unit clause. Set of support resolves only with the negated goal or clauses derived from it, on the grounds that those are the relevant clauses, and it is complete. The Davis-Putnam Procedure is the third strategy named on the strategies slide; its detail slides are an image in the deck and are not reproduced here.

**Key points:**
- The strategies control the order of resolution, which affects search time.
- Unit preference: unit clause, shorter clauses, incomplete.
- Set of support: negated goal and its descendants, complete.
- DPP is the third named strategy; the deck's DPP slides did not extract.

**Difficulty:** Hard

**Topic:** Resolution strategies

---

## AUTHOR NOTES (OPTIONAL)

- Items cover clausal form, CNF conditions and conversion rules, the resolution rule with its three restrictions, resolution against DS/HS/MT, refutation, proof trees, and the strategies. All are traceable to the deck's slides.
- The Davis-Putnam slides (36-37) are images with no extractable text; no question tests DPP beyond its place among the three strategies.
- The unit-preference worked example is reproduced in the lecture content; MCQ-009 tests the reason it shortens clauses rather than the derivation itself.
