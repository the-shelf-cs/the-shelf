# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-03`
- lecture_title: `Natural Deduction: Inference Rules, Replacement Rules and Reasoning Procedures`

---

## MCQ

### MCQ-001

**Question:**
What is the main goal of natural deduction?

**Options:**
- A) To enumerate every truth assignment of a formula
- B) To prove the validity of arguments by mirroring the way humans naturally reason
- C) To translate formulas into Prolog programs
- D) To compute the complexity of a proof

**Correct answer:** B

**Explanation:**
Natural deduction is a formal system of logic for proving the validity of arguments, and its main goal is to mirror the way humans naturally reason and construct arguments.

**Difficulty:** Easy

**Topic:** Natural deduction

**Source:** Slide 3

---

### MCQ-002

**Question:**
Which rule has the form P → Q, ¬Q ∴ ¬P?

**Options:**
- A) Modus Ponens
- B) Disjunctive Syllogism
- C) Modus Tollens
- D) Hypothetical Syllogism

**Correct answer:** C

**Explanation:**
Modus Tollens, "the mode of denying", says that from a conditional and the denial of its consequent you may conclude the denial of the antecedent.

**Difficulty:** Easy

**Topic:** Rules of inference

**Source:** Slide 10

---

### MCQ-003

**Question:**
"Either my phone is broken, or the network is down. If my phone is broken, then I need to buy a new one. If the network is down, then I need to find a Wi-Fi spot. Therefore, either I need to buy a new phone, or I need to find a Wi-Fi spot." Which rule does this illustrate?

**Options:**
- A) Absorption
- B) Constructive Dilemma, standard form
- C) Addition
- D) Simplification

**Correct answer:** B

**Explanation:**
Constructive Dilemma's standard form is (P ∨ Q), (P → R), (Q → S) ∴ (R ∨ S), which is exactly the shape of this argument.

**Difficulty:** Medium

**Topic:** Rules of inference

**Source:** Slides 19-20

---

### MCQ-004

**Question:**
What distinguishes rules of replacement from rules of inference?

**Options:**
- A) Replacement rules work only on whole lines and only in one direction
- B) Replacement rules substitute a logically equivalent expression anywhere in a proof, in either direction
- C) Replacement rules are used only in indirect proofs
- D) Replacement rules derive new conclusions from premises

**Correct answer:** B

**Explanation:**
Replacement rules allow a logical expression to be replaced with a perfectly equivalent one anywhere in a proof, even part of a larger expression, and they are two-way and based on logical equivalence.

**Difficulty:** Medium

**Topic:** Rules of replacement

**Source:** Slides 23-27

---

### MCQ-005

**Question:**
Which replacement rule states that (P → Q) :: (¬Q → ¬P)?

**Options:**
- A) Material Implication
- B) Exportation
- C) Transposition
- D) Distribution

**Correct answer:** C

**Explanation:**
The replacement table lists Transposition as (P → Q) :: (¬Q → ¬P).

**Difficulty:** Easy

**Topic:** Rules of replacement

**Source:** Slide 24

---

### MCQ-006

**Question:**
In the lecture's conditional proof example, what is assumed on line 4?

**Options:**
- A) ¬p
- B) p, the antecedent of the conclusion p → r
- C) r
- D) q ∨ r

**Correct answer:** B

**Explanation:**
Line 4 assumes p as the antecedent, because the conclusion to prove is the conditional p → r; the proof then derives r and closes with CP.

**Difficulty:** Medium

**Topic:** Conditional proof

**Source:** Slides 32-35

---

### MCQ-007

**Question:**
In an indirect proof, what form must the derived contradiction take?

**Options:**
- A) α → ¬α
- B) α & ¬α
- C) α ∨ ¬α
- D) ¬α

**Correct answer:** B

**Explanation:**
The lecture says that if on the basis of the assumption we can demonstrate an obvious contradiction, a statement of the form α & ¬α, we conclude that the assumed statement must be false.

**Difficulty:** Easy

**Topic:** Indirect proof

**Source:** Slide 36

---

### MCQ-008

**Question:**
In the lecture's second direct deduction, which rule produces line 6 (d) from lines 1 (c ∨ d) and 5 (¬c)?

**Options:**
- A) Modus Ponens
- B) Modus Tollens
- C) Disjunctive Syllogism
- D) Conjunction

**Correct answer:** C

**Explanation:**
Line 6 applies DS to the disjunction c ∨ d and the denial of one disjunct, leaving d.

**Difficulty:** Medium

**Topic:** Direct deduction

**Source:** Slides 28-29

---

### MCQ-009

**Question:**
What does the lecture say about the number of derivations for a given conclusion from a given set of premises?

**Options:**
- A) There is exactly one
- B) There is no unique derivation
- C) There are at most two
- D) A derivation exists only for conditionals

**Correct answer:** B

**Explanation:**
The lecture gives a second solution to the same example and states that there is no unique derivation for a given conclusion from a given set of premises.

**Difficulty:** Easy

**Topic:** Direct deduction

**Source:** Slide 30

---

## TRUE_FALSE

### TF-001

**Statement:**
An inference rule is validity-preserving when, if the premises are true, the conclusion must be true.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the characteristic of inference rules given on the reasoning-procedures slide.

**Difficulty:** Easy

**Topic:** Rules of inference

**Source:** Slide 7

---

### TF-002

**Statement:**
Addition allows you to infer P from P ∨ Q.

**Correct answer:**
False

**Correction:**
Addition allows you to infer P ∨ Q from P; going the other way is not valid, because a disjunction does not say which disjunct is true.

**Explanation:**
The rule is P ∴ P ∨ Q, as in "It is Tuesday, therefore it is either Tuesday or Wednesday".

**Difficulty:** Easy

**Topic:** Rules of inference

**Source:** Slide 12

---

### TF-003

**Statement:**
Constructive Dilemma in its common consequence form concludes R from (P ∨ Q), (P → R) and (Q → R).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture's "heads I win, tails you lose" example uses exactly this form and concludes R.

**Difficulty:** Medium

**Topic:** Rules of inference

**Source:** Slide 19

---

### TF-004

**Statement:**
A direct deduction may contain an assumption that is discharged later in the same derivation.

**Correct answer:** False

**Correction:**
A direct deduction is an ordered sequence in which each line is a premise or is derived from earlier lines by an inference or replacement rule; assumptions that are later discharged belong to conditional proof and indirect proof.

**Explanation:**
The definition of DD lists premises and derived lines only, with the conclusion as the final step; CP and IP are the procedures that use sub-derivations.

**Difficulty:** Medium

**Topic:** Reasoning procedures

**Source:** Slides 26-29

---

### TF-005

**Statement:**
In an indirect proof, the sub-derivation begins by assuming the opposite of the WFF that is being proved.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide says we begin by assuming the opposite of that which we are trying to prove, and conclude that the assumed statement must be false when it leads to a contradiction.

**Difficulty:** Easy

**Topic:** Indirect proof

**Source:** Slide 36

---

## ORAL_ESSAY

### ORAL-001

**Question:**
State the rules of inference Modus Ponens, Modus Tollens and Disjunctive Syllogism with their forms, and explain why each is valid.

**Model answer:**
Modus Ponens: from P → Q and P, infer Q; it is valid because the only row where a conditional is false is the row where the antecedent is true and the consequent false, and P rules that row out. Modus Tollens: from P → Q and ¬Q, infer ¬P; if P were true the consequent would have to be true, contradicting ¬Q, so P must be false. Disjunctive Syllogism: from P ∨ Q and ¬P, infer Q; a disjunction needs at least one true disjunct, and ¬P removes the first, leaving the second.

**Key points:**
- MP: P → Q, P ∴ Q.
- MT: P → Q, ¬Q ∴ ¬P.
- DS: P ∨ Q, ¬P ∴ Q.
- Each is validity-preserving: true premises force a true conclusion.

**Difficulty:** Medium

**Topic:** Rules of inference

**Source:** Slides 9-11

---

### ORAL-002

**Question:**
Explain the difference between rules of inference and rules of replacement, using the lecture's comparison.

**Model answer:**
A rule of inference derives a new conclusion from premises, is applied to entire lines of a proof, is one-way from premises to conclusion, and rests on argument validity; it is like a chess move, where a piece goes to a new square. A rule of replacement substitutes an expression with a perfectly equivalent one, may be applied to whole lines or to parts of a line, is reversible in both directions, and rests on logical equivalence written with the double colon; it is like an algebraic identity, where x + y is rewritten as y + x.

**Key points:**
- Inference: new conclusion, whole lines, one-way, validity.
- Replacement: equivalent substitution, any part of a line, two-way, equivalence.
- Chess move versus algebraic identity.

**Difficulty:** Medium

**Topic:** Rules of replacement

**Source:** Slide 27

---

### ORAL-003

**Question:**
Prove by conditional proof: from p → (q ∨ r), p → ¬s and s ↔ q, derive p → r.

**Model answer:**
Assume p as the antecedent. By MP on lines 1 and 4 we get q ∨ r, and by MP on lines 2 and 4 we get ¬s. From s ↔ q, Material Equivalence gives (s → q) & (q → s), and Simplification gives q → s. With ¬s, Modus Tollens gives ¬q. From q ∨ r and ¬q, Disjunctive Syllogism gives r, which is the consequent. The sub-derivation is then closed by CP to give p → r, with the assumption discharged.

**Key points:**
- Assume the antecedent p.
- Use MP twice, then Equiv and Simp.
- MT gives ¬q, and DS gives r.
- CP closes lines 4 to 10 as p → r.

**Difficulty:** Hard

**Topic:** Conditional proof

**Source:** Slides 32-35

---

### ORAL-004

**Question:**
Prove by indirect proof: from p → q and p → (q → ¬p), derive ¬p.

**Model answer:**
Assume p, the negation of the conclusion. By MP on line 1 we get q, and by MP on line 2 we get q → ¬p. Applying MP to those two gives ¬p. Conjoining the assumption and its negation gives p & ¬p, which is the contradiction. Since the assumption leads to a contradiction, the assumption is false, so ¬p is proved by indirect proof.

**Key points:**
- Assume the opposite of the goal.
- Two applications of MP produce q and q → ¬p.
- A third MP gives ¬p, which contradicts the assumption.
- The contradiction licenses the negation of the assumption.

**Difficulty:** Hard

**Topic:** Indirect proof

**Source:** Slides 37-38

---

### ORAL-005

**Question:**
Explain direct deduction and give the lecture's first example in full.

**Model answer:**
A direct deduction of a conclusion from a set of premises is an ordered sequence of WFFs in which each line is a premise, or is derived from earlier lines by an inference rule, or is derived from an earlier line by a replacement rule, and the conclusion is the final step. In the lecture's example the premises are t ∨ w, ¬d and w → d, and the goal is t. Modus Tollens on lines 2 and 3 gives ¬w, and Disjunctive Syllogism on lines 1 and 4 gives t, which is the conclusion.

**Key points:**
- Definition: ordered sequence of WFFs, each justified, conclusion last.
- MT on ¬d and w → d gives ¬w.
- DS on t ∨ w and ¬w gives t.
- No assumptions are used inside a direct deduction.

**Difficulty:** Medium

**Topic:** Direct deduction

**Source:** Slides 29-30

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the professor's exercise from the last slide is recorded verbatim in the lecture's Professor's Questions section with no answer, because the deck does not solve it. The questions here are practice questions built from the slide content.
- Source material used: `Logic_lecture 3_Zeinab-Awad.pdf`, 38 pages.
- Anything that needs verification: several derivation slides are images with no text layer; they were read from the rendered pages.
