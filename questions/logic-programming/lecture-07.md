# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-07`
- lecture_title: `Predicate Resolution: The Procedure and Its Proofs`

---

## MCQ

### MCQ-001

**Question:**
In the predicate resolution rule, what is σ?

**Options:**
- A) The clause that is added to the premise set
- B) The unifier for Φ and Φ', the substitution that makes the two literals identical
- C) The set of all variables in the two clauses
- D) The negated goal

**Correct answer:** B

**Explanation:**
The rule resolves a clause containing Φ with a clause containing ¬Φ' where σ is the unifier for Φ and Φ'. The deck's one-line statement of the whole idea is that unification is a step in the resolution process.

**Difficulty:** Easy

**Topic:** The resolution rule

**Source:** "Predicate Resolution" slides

---

### MCQ-002

**Question:**
What are the deck's four steps of a resolution step, in order?

**Options:**
- A) Unification, resolution process, empty clause, performing resolution
- B) Resolution process, unification, performing resolution, empty clause
- C) Performing resolution, empty clause, unification, resolution process
- D) Negated goal, distribution, resolution process, unification

**Correct answer:** B

**Explanation:**
The slide lists Step 1: Resolution Process, Step 2: Unification, Step 3: Performing Resolution, Step 4: Empty Clause, on the {P(x)} and {¬P(a)} example that resolves to {} under {X←a}.

**Difficulty:** Easy

**Topic:** The resolution procedure

**Source:** "Predicate Resolution" slide

---

### MCQ-003

**Question:**
Why is resolving `{P(b)}` against `{¬P(a)}` to `{}` marked Wrong?

**Options:**
- A) Because the two clauses contain too many literals
- B) Because a and b are constants that do not match, so the pair has no unifier
- C) Because the resolvent should keep both literals
- D) Because the goal must be negated first

**Correct answer:** B

**Explanation:**
The slide's reason is that the terms a and b are constants and do not match; unification cannot make the literals identical, so no resolution step is available. Its closing line is that unification is used before a step to make sure the literals really match.

**Difficulty:** Medium

**Topic:** Failed resolution steps

**Source:** "Predicate Resolution" slide

---

### MCQ-004

**Question:**
Resolving `{P(X, Y), q(X, g)}` with `{¬P(c, b)}` gives which resolvent, and under which unifier?

**Options:**
- A) `{q(X, g)}` with no substitution
- B) `{q(c, g)}` with `{X←c, Y←b}`
- C) `{}` with `{X←c, Y←b}`
- D) `{P(c, b), q(c, g)}` with `{X←c, Y←b}`

**Correct answer:** B

**Explanation:**
The unifier {X←c, Y←b} makes P(X, Y) identical to P(c, b), the complementary pair cancels, and the substitution applies to the whole resolvent, so q(X, g) comes through as q(c, g).

**Difficulty:** Medium

**Topic:** Resolvents

**Source:** "Predicate Resolution" slide

---

### MCQ-005

**Question:**
Resolving `{P(X,Y), q(Z,W)}` with `{¬P(a,b), ¬q(c,d)}` in a single step to `{}` is marked Wrong because:

**Options:**
- A) The unifier is missing
- B) Only one pair of literals may be resolved at a time
- C) The clauses are not in clausal form
- D) Constants cannot appear in resolvents

**Correct answer:** B

**Explanation:**
The slide states the restriction directly: only one pair of literals may be resolved at a time. The corrected slide gives two resolvents, {q(Z,W), ¬q(c,d)} and {P(X,Y), ¬p(a,b)}, one per choice of pair.

**Difficulty:** Medium

**Topic:** Failed resolution steps

**Source:** "Predicate Resolution" slide

---

### MCQ-006

**Question:**
In the proof of `∀x[p(X) ⇒ r(X)]` from the two implications, why does the negated goal need two clauses?

**Options:**
- A) Because both premises are universally quantified
- B) Because negating the universal gives an existential, Skolemized to the constant a, and p(a) ∧ ¬r(a) splits into two clauses
- C) Because resolution requires at least four clauses
- D) Because the goal contains two variables

**Correct answer:** B

**Explanation:**
The proof lists {P(a)} and {¬r(a)} as the two parts of the negated goal, which is the Skolemized negation of ∀x[p(X) ⇒ r(X)] split at its conjunction.

**Difficulty:** Hard

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

### MCQ-007

**Question:**
In that same proof, what is the unifier the deck prints for the whole derivation?

**Options:**
- A) {X/a}
- B) {Y/a, X/a}
- C) {X/Y}
- D) {a/X, a/Y}

**Correct answer:** B

**Explanation:**
Line 5 uses {Y/a} to resolve lines 2 and 4, line 6 uses {X/a} to resolve lines 1 and 5, and the deck closes with "The unifier is {Y/a, X/a}".

**Difficulty:** Medium

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

### MCQ-008

**Question:**
In the Art and Jon proof, why is the premise `{F(bob, kim)}` never used?

**Options:**
- A) Because it contradicts the rule clause
- B) Because the goal concerns only Art and Jon, and a refutation may leave premises unused
- C) Because it is not in clausal form
- D) Because Bob is not a parent

**Correct answer:** B

**Explanation:**
The derivation runs from {F(art,jon)} and the rule to {P(art,jon)} and then to {}. The Bob and Kim fact is there to show the rule is general, not to contribute to this particular refutation.

**Difficulty:** Medium

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

### MCQ-009

**Question:**
What does the extra `goal(Z)` literal in the negated goal `{¬P(Z, jon), goal(Z)}` accomplish?

**Options:**
- A) It makes the proof shorter by skipping unification
- B) It carries the binding through the derivation, so the last line is {goal(art)} and the answer is art
- C) It prevents the empty clause from being derived
- D) It converts the clause to Horn form

**Correct answer:** B

**Explanation:**
Without the extra literal the derivation would close on {} and say only that somebody is Jon's parent. With it, the derivation ends on {goal(art)} and the answer is the term Z was bound to.

**Difficulty:** Hard

**Topic:** Answer extraction

**Source:** "Predicate Resolution" slide

---

### MCQ-010

**Question:**
What do the last four slides of this deck add?

**Options:**
- A) Four new proofs not seen earlier in the deck
- B) The same four proofs with the unifier column filled in and highlighted
- C) A conversion of FOL to CNF
- D) The definition of soundness and completeness

**Correct answer:** B

**Explanation:**
The final four slides repeat the goal(Z) question, the Art and Jon proof, the p ⇒ r proof and the two-resolvent example, adding the unifiers {X/Z, Y/jon}, {Z/art}, {X/art, Y/jon}, {Y/a}, {X/a} and the full four-variable substitution.

**Difficulty:** Easy

**Topic:** The deck's structure

**Source:** "Predicate Resolution" slides

---

## TRUE_FALSE

### TF-001

**Statement:**
This lecture and Lecture 6 carry the same chapter, and Lecture 6 should be read first.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
Both decks are Chapter -6-, with the same outline of substitution, unification, conjunctive normal form and predicate resolution. Lecture 6 works the foundations in full and this deck is the practice copy with the answer key at the end.

**Difficulty:** Easy

**Topic:** The deck's structure

**Source:** Title slide and outline slide of both decks

---

### TF-002

**Statement:**
In a predicate resolution step, the substitution is applied only to the two literals being cancelled.

**Correct answer:** False

**Correction:**
The substitution is applied to the whole resolvent, which is why {P(X,Y), q(X,g)} and {¬P(c,b)} give {q(c,g)} and not {q(X,g)}.

**Explanation:**
The unifier binds the variables of both clauses, and every literal of both clauses carries those bindings into the resolvent.

**Difficulty:** Medium

**Topic:** Resolvents

**Source:** "Predicate Resolution" slide

---

### TF-003

**Statement:**
`{P(X, Y)}` and `{¬P(c, b)}` resolve to `{}` under the unifier `{X←c, Y←b}`.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The predicates are the same and the signs differ, and the substitution makes the arguments identical, so the complementary pair cancels and the resolvent is empty. The slide's caption argues otherwise and is the deck's own error.

**Difficulty:** Medium

**Topic:** Resolvents

**Source:** "Predicate Resolution" slide

---

### TF-004

**Statement:**
When two clauses contain two independently resolvable pairs of literals, one resolution step produces the empty clause.

**Correct answer:** False

**Correction:**
One step cancels exactly one pair, so two resolvable pairs give two resolvents, one per choice, as the corrected slide shows.

**Explanation:**
The failed attempt writes {} and is marked Wrong with the rule "only one pair of literals may be resolved at a time".

**Difficulty:** Medium

**Topic:** Failed resolution steps

**Source:** "Predicate Resolution" slides

---

### TF-005

**Statement:**
In the goal(Z) proof, the last line is `{goal(art)}` rather than `{}`.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The goal literal is carried through the derivation so the binding survives, and the deck's conclusion is "Which mean that the answer is art".

**Difficulty:** Easy

**Topic:** Answer extraction

**Source:** "Predicate Resolution" slide

---

### TF-006

**Statement:**
In the p ⇒ q, q ⇒ r proof, the two premises are written with different variables, X and Y, so the first step can bind Y to a without touching X.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
Clause 1 is {¬p(X), q(X)} and clause 2 is {¬q(Y), r(Y)}; the step from 2 and 4 binds Y to a, and the step from 1 and 5 then binds X to a. Standardizing variables is what makes that possible.

**Difficulty:** Hard

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

## ORAL_ESSAY

### ORAL-001

**Question:**
State the predicate resolution rule, and explain why unification is part of it.

**Model answer:**
From a clause containing Φ and a clause containing ¬Φ', with σ the unifier for Φ and Φ', the resolvent is the union of the two clauses with Φσ and ¬Φ'σ removed. Unification is part of the rule because at predicate level the two literals need not be identical, only unifiable: P(X, Y) and ¬P(c, b) become a complementary pair under {X←c, Y←b}. The substitution is applied to the whole resolvent, so literals that were not cancelled carry the bindings too. The deck's summary is that unification is a step in the resolution process.

**Key points:**
- The rule and the role of σ
- Unifiable rather than identical literals
- The substitution applies to the whole resolvent
- Unification as a step in the process

**Difficulty:** Medium

**Topic:** The resolution rule

**Source:** "Predicate Resolution" slides

---

### ORAL-002

**Question:**
Give the four steps of a resolution step and work the deck's example.

**Model answer:**
Step 1, the resolution process: choose the two clauses and the complementary pair. Step 2, unification: find the substitution that makes the two literals identical. Step 3, performing resolution: apply the substitution and cancel. Step 4, the empty clause: the derivation closes on {}. On the deck's example, {P(x)} and {¬P(a)} are chosen, unified under {X←a}, the pair is cancelled, and the result is {}. The order matters because cancelling before unifying is what produces a false empty clause, as in the failed P(b) against ¬P(a) attempt.

**Key points:**
- The four steps in order
- {P(x)} and {¬P(a)} with {X←a} giving {}
- Why the order matters

**Difficulty:** Easy

**Topic:** The resolution procedure

**Source:** "Predicate Resolution" slide

---

### ORAL-003

**Question:**
Describe the two ways a resolution step can fail, using the deck's examples.

**Model answer:**
First, a pair with no unifier: {P(b)} against {¬P(a)} is written as resolving to {} and marked Wrong, because a and b are constants that do not match, so no substitution can make the literals identical. Unification must establish the match before the step is taken. Second, cancelling two pairs in one step: {P(X,Y), q(Z,W)} against {¬P(a,b), ¬q(c,d)} is written as {} under {X←a, Y←b, Z←c, W←d} and marked Wrong, because only one pair may be resolved at a time; the correct version yields two resolvents, {q(Z,W), ¬q(c,d)} and {P(X,Y), ¬p(a,b)}.

**Key points:**
- Constants that do not match: P(b) against ¬P(a)
- Unification must come before cancelling
- Two pairs at once is illegal
- The two legal single steps

**Difficulty:** Medium

**Topic:** Failed resolution steps

**Source:** "Predicate Resolution" slides

---

### ORAL-004

**Question:**
Work the proof of ∀x[p(X) ⇒ r(X)] from ∀x[p(X) ⇒ q(X)] and ∀x[q(X) ⇒ r(X)].

**Model answer:**
The clauses are 1) {¬p(X), q(X)} premise, 2) {¬q(Y), r(Y)} premise, 3) {P(a)} negated goal, 4) {¬r(a)} negated goal. The negated goal takes two clauses because negating the universal gives an existential, Skolemized to the constant a, and p(a) ∧ ¬r(a) splits. Line 5 resolves 2 with 4 under {Y/a} to give {¬q(a)}. Line 6 resolves 1 with 5 under {X/a} to give {¬p(a)}. Line 7 resolves 3 with 6 to give {}. The unifier for the derivation is {Y/a, X/a}.

**Key points:**
- The four clauses and where the negated goal comes from
- {Y/a} then {X/a}
- Closing on {}
- The printed unifier {Y/a, X/a}

**Difficulty:** Hard

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

### ORAL-005

**Question:**
Work the Art and Jon proof and explain the unused premise.

**Model answer:**
The premises are 1) {F(art,jon)}, 2) {F(bob,kim)}, and 3) {¬F(X,Y), P(X,Y)} for "fathers are parents"; the negated goal is 4) {¬P(art, jon)}. Line 5 resolves 1 with 3 under {X/art, Y/jon} to give {P(art, jon)}. Line 6 resolves 4 with 5 to give {}. The Bob and Kim fact is never used because the goal concerns only Art and Jon, and a refutation may leave premises unused; it is there to show that the rule applies to anyone, not just to Art.

**Key points:**
- The three premises in clause form
- Line 5 with {X/art, Y/jon}
- Line 6 closing the refutation
- Unused premises are allowed

**Difficulty:** Medium

**Topic:** Proofs

**Source:** "Predicate Resolution" slide

---

### ORAL-006

**Question:**
Explain answer extraction with goal(Z), and say how this lecture relates to Lecture 6.

**Model answer:**
To ask about Jon's parent the deck negates the question p(Z, jon), giving {¬P(Z, jon), goal(Z)}. The extra goal(Z) literal is carried through so the derivation does not end on {}: resolving with {¬F(X,Y), P(X,Y)} under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving with {F(art, jon)} under {Z/art} gives {goal(art)}, so the answer is art. Because Z is unbound in the negated goal, the answer comes out of the proof. As for the relation between the lectures: both decks are the same chapter, Chapter -6-, so Lecture 6 should be read first for substitution, purity, composition, the unifier and the eight CNF steps. This deck is the practice copy, adding the four-step procedure, the two failure modes, and four extra slides that repeat the proofs with the unifiers filled in as an answer key.

**Key points:**
- The negated question and the goal literal
- {X/Z, Y/jon} then {Z/art}, answer art
- Same chapter as Lecture 6, read that first
- What this deck adds: procedure, failures, answer key

**Difficulty:** Hard

**Topic:** Answer extraction

**Source:** "Predicate Resolution" slides

---

## AUTHOR NOTES (OPTIONAL)

- This deck is the same chapter as Lecture 6, so the questions deliberately test what its own slides emphasise: the four-step procedure, the two failure modes, the four proofs, and the filled-in answer key at the end. Foundations that Lecture 6 owns (substitution, purity, composition, the eight CNF steps) are not tested here.
- TF-003 follows the deck's derivation, not its caption: the slide resolves {P(X,Y)} with {¬P(c,b)} to {} under {X←c, Y←b} and then adds a caption claiming unification is impossible. The caption is the deck's error and is recorded in the lecture's Needs Checking, where the same fault is noted for Lecture 6.
- MCQ-010 and ORAL-006 cover the four extra slides (36-39) that Lecture 6 does not have.
- The fill-in-the-blank derivation on slides 35-36 is recorded in the lecture's Professor's Questions section with the deck's own completed answer from slide 36.
