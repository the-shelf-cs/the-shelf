# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-06`
- lecture_title: `Relational Resolution: Substitution, Unification and CNF`

---

## MCQ

### MCQ-001

**Question:**
Which rule is unsound?

**Options:**
- A) Modus Ponens
- B) Modus Tollens
- C) Affirming the consequent: from `R → W` and `W`, conclude `R`
- D) Disjunctive Syllogism

**Correct answer:** C

**Explanation:**
The lecture's unsound example is affirming the consequent. The streets could be wet for other reasons, such as sprinklers or street cleaning, so the premises can be true while the conclusion is false.

**Difficulty:** Easy

**Topic:** Soundness

**Source:** "Introduction - Soundness" slide

---

### MCQ-002

**Question:**
Why is a system with only modus ponens incomplete?

**Options:**
- A) Because modus ponens is not validity-preserving
- B) Because some true formulas, such as the tautology `P v ¬P`, cannot be derived with it
- C) Because modus ponens cannot be applied twice
- D) Because modus ponens needs a negated premise

**Correct answer:** B

**Explanation:**
Modus ponens needs an implication and its antecedent. `P v ¬P` has neither, so the proof cannot even start, even though the formula is always true. That is what makes the system incomplete.

**Difficulty:** Medium

**Topic:** Completeness

**Source:** "Introduction - Incompleteness" slide

---

### MCQ-003

**Question:**
For the substitution `{X ← a, Y ← b, Z ← v}`, what are the domain and the range?

**Options:**
- A) Domain {a, b, v}, range {X, Y, Z}
- B) Domain {X, Y, Z}, range {a, b, v}
- C) Domain {X, Y, Z, a, b, v}, range empty
- D) Domain {a}, range {X}

**Correct answer:** B

**Explanation:**
The variables being replaced constitute the domain, and the terms replacing them constitute the range, so the domain is {X, Y, Z} and the range is {a, b, v}.

**Difficulty:** Easy

**Topic:** Substitution

**Source:** "Substitution" slides

---

### MCQ-004

**Question:**
Which substitution is impure?

**Options:**
- A) `{X ← a, Y ← b, Z ← v}`
- B) `{X ← a, Y ← b, Z ← x}`
- C) `{X ← c}`
- D) `{Y ← F(a)}`

**Correct answer:** B

**Explanation:**
A substitution is impure if a term in its range contains a variable from its domain. Here x is a domain variable and appears in the range, so the substitution is impure. Option A is the lecture's pure example.

**Difficulty:** Easy

**Topic:** Pure vs impure substitution

**Source:** "Pure vs. Impure Substitution" slide

---

### MCQ-005

**Question:**
Why is a pure substitution idempotent?

**Options:**
- A) Because it maps every variable to a constant
- B) Because its range contains none of its domain variables, so applying it again changes nothing
- C) Because it has an empty domain
- D) Because it is always composable with itself

**Correct answer:** B

**Explanation:**
Applying a pure substitution leaves no domain variable in the result, so a second application has nothing to replace. An impure substitution can reintroduce a domain variable, as when `{X ← a, Y ← b, Z ← x}` produces an X that a second application then replaces.

**Difficulty:** Medium

**Topic:** Idempotence

**Source:** "Substitution - Idempotent" slide

---

### MCQ-006

**Question:**
Two substitutions σ and τ are composable if and only if:

**Options:**
- A) Their domains are identical
- B) The domain of σ and the range of τ are disjoint
- C) Both are pure
- D) Their ranges are identical

**Correct answer:** B

**Explanation:**
The lecture defines composability as disjointness of the domain of one and the range of the other, which ensures preservation of purity. `{x ← a, y ← b, z ← v}` with `{u ← d, v ← x}` is noncomposable because the second range contains x.

**Difficulty:** Medium

**Topic:** Composition

**Source:** "Composition of Substitution" slides

---

### MCQ-007

**Question:**
Which pair of expressions is NOT unifiable?

**Options:**
- A) `Loves(X,Y)` and `Loves(a,b)`
- B) `Loves(X,Y)` and `Loves(Z,W)`
- C) `Loves(a,b)` and `Loves(a,c)`
- D) `p(X,Y)` and `p(a,Z)`

**Correct answer:** C

**Explanation:**
Constants can only be unified if they are identical. b and c are different constants, so no substitution makes the two atomic formulas the same. The other three pairs unify by the variable rules.

**Difficulty:** Easy

**Topic:** Unification

**Source:** "Unification with Predicates" slide

---

### MCQ-008

**Question:**
How is `∀x ∃y Mother(y, x)` converted at the Existentials-out step?

**Options:**
- A) `∀x Mother(a, x)` with a new constant a
- B) `∀x Mother(mother_of(x), x)` with a new function
- C) `∃y Mother(y, x)`
- D) `Mother(mother_of, x)`

**Correct answer:** B

**Explanation:**
Because the existential sits inside a universal, the witness for y may depend on x, so a Skolem function of x is used. A constant would be right only if no universal enclosed the existential, as with `∃x King(x)` becoming `King(Arthur)`.

**Difficulty:** Medium

**Topic:** Skolemization

**Source:** "Converting FOL to CNF" slides

---

### MCQ-009

**Question:**
In the predicate resolution rule, what role does σ play?

**Options:**
- A) It renames the clauses so they can be stored
- B) It is the unifier for the two complementary literals, and it is applied to the resolvent
- C) It removes duplicate clauses
- D) It converts the resolvent back to CNF

**Correct answer:** B

**Explanation:**
The rule infers `{φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ` where σ is the unifier for φ and ¬ψ, so σ both enables the cancellation and applies to the remaining literals.

**Difficulty:** Medium

**Topic:** Predicate resolution

**Source:** "Predicate Resolution" slide

---

### MCQ-010

**Question:**
In the answer-extraction example, what does the final clause `{goal(art)}` mean?

**Options:**
- A) That the proof failed
- B) That the answer to the question `P(Z, jon)` is art
- C) That goal is a new premise
- D) That Z is still unbound

**Correct answer:** B

**Explanation:**
The negated goal carries `goal(Z)`, and the refutation succeeds only with Z bound to art, so `{goal(art)}` records that art is the value satisfying the question.

**Difficulty:** Medium

**Topic:** Answer extraction

**Source:** "Propositional Resolution" slides (answer extraction example)

---

## TRUE_FALSE

### TF-001

**Statement:**
An inference rule is complete if every conclusion it derives is true.

**Correct answer:** False

**Correction:**
That is soundness. Completeness means that if something is logically implied by the premises, the rule can derive it.

**Explanation:**
The lecture separates the two properties: soundness is about derived conclusions being true, completeness is about all true conclusions being derivable.

**Difficulty:** Easy

**Topic:** Soundness and completeness

**Source:** "Introduction" slides

---

### TF-002

**Statement:**
`q(X,X)` under the substitution `{X ← a, Y ← b}` becomes `q(a,a)`.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Every occurrence of a domain variable is replaced, so both occurrences of X become a. The Y pair has no effect because Y does not occur in the expression.

**Difficulty:** Easy

**Topic:** Applying a substitution

**Source:** "Substitution" slides

---

### TF-003

**Statement:**
The composition of two impure substitutions is always impure.

**Correct answer:** False

**Correction:**
The composition of two impure substitutions may be pure, and vice versa. That problem does not occur when the substitutions are composable.

**Explanation:**
This is stated on the composition slide, which is why composability is defined as a condition that ensures preservation of purity.

**Difficulty:** Medium

**Topic:** Composition

**Source:** "Composition of Substitution" slides

---

### TF-004

**Statement:**
A substitution σ is a unifier for φ and ψ when φσ = ψσ.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That is the lecture's definition. If two expressions have a unifier they are unifiable, otherwise nonunifiable.

**Difficulty:** Easy

**Topic:** Unification

**Source:** "Unification" slide

---

### TF-005

**Statement:**
At the Alls-out step, the universal quantifiers are dropped because the remaining variables are universally quantified, so no ambiguity is introduced.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is the lecture's justification for step 5. It is safe only because step 4 already removed the existential quantifiers.

**Difficulty:** Medium

**Topic:** FOL to CNF

**Source:** "Converting FOL to CNF" slides

---

### TF-006

**Statement:**
In predicate resolution, several complementary pairs may be resolved in a single step if one unifier covers them all.

**Correct answer:** False

**Correction:**
Only one pair of literals may be resolved at a time. Resolving `{P(X,Y), q(Z,W)}` with `{¬P(a,b), ¬q(c,d)}` to get `{ }` is wrong; it must be done in two steps.

**Explanation:**
The lecture's resolvent slides show the two legal single-pair resolvents and mark the combined step Wrong.

**Difficulty:** Medium

**Topic:** Predicate resolution

**Source:** "Propositional Resolution" slides

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Define soundness and completeness, and give the lecture's counterexample for each.

**Model answer:**
Soundness means any conclusion derived from the premises is true according to the relationships specified in the logic; a rule is unsound if it can derive a false or invalid conclusion from true premises. The lecture's example is affirming the consequent: from R → W and W, concluding R, when the streets could be wet for other reasons such as sprinklers or street cleaning. Completeness means that if something is logically implied by the premises, the process can derive it. The lecture's example is trying to prove P v ¬P with only modus ponens: modus ponens needs an implication and its antecedent, neither of which is present, so the proof cannot start although the formula is always true.

**Key points:**
- Soundness: derived conclusions are true.
- Unsound example: affirming the consequent.
- Completeness: all logical consequences are derivable.
- Incomplete example: P v ¬P with modus ponens only.

**Difficulty:** Medium

**Topic:** Soundness and completeness

---

### ORAL-002

**Question:**
Explain substitution, its domain and range, purity, and why purity gives idempotence.

**Model answer:**
A substitution is a finite mapping of variables to terms, such as {X ← a, Y ← b, Z ← v}. The variables being replaced form the domain and the terms replacing them form the range, so the domain is {X, Y, Z} and the range is {a, b, v}. It is pure if the range terms are free of the domain variables, and impure otherwise. A pure substitution is idempotent: applying it to q(X,X,Y,W,Z) gives q(a,a,b,W,v), which contains no domain variable, so applying it again changes nothing. An impure substitution such as {X ← a, Y ← b, Z ← x} leaves an X in the result, so a second application replaces that X too and the outcome differs.

**Key points:**
- Substitution: finite mapping of variables to terms.
- Domain: variables replaced; range: terms used.
- Pure: no domain variable in the range.
- Pure substitutions are idempotent; impure ones are not.

**Difficulty:** Medium

**Topic:** Substitution

---

### ORAL-003

**Question:**
How is a substitution composed, and what does composability guarantee?

**Model answer:**
To compose σ with τ, apply τ to the range of σ, then adjoin to σ all pairs from τ whose domain variables are different. Composing {x ← a, y ← f(u), z ← f(y), u ← d, v ← e, z ← g} with {u ← d, v ← e, z ← g} gives {x ← a, y ← f(d), z ← e, u ← d, v ← e}. Two substitutions are composable when the domain of the first and the range of the second are disjoint, and noncomposable otherwise. Composability guarantees preservation of purity, because with no overlap the composition cannot reintroduce a domain variable.

**Key points:**
- Compose in two steps: apply the second to the first's range, then adjoin new pairs.
- Composable: first domain and second range disjoint.
- Noncomposable example: {x ← a, y ← b, z ← v} with {u ← d, v ← x}.
- Composability preserves purity.

**Difficulty:** Hard

**Topic:** Composition

---

### ORAL-004

**Question:**
What is unification, what is a unifier, and how do the three unification cases work?

**Model answer:**
Unification is determining whether two expressions can be made identical by appropriate substitutions, which is essential to resolution. A substitution σ is a unifier for φ and ψ when φσ = ψσ. For predicates: a constant unifies with a free variable by substituting the variable with the constant, so Loves(X,Y) and Loves(a,b) unify to X ← a, Y ← b; a free variable unifies with a free variable by substituting one for the other, so Loves(X,Y) and Loves(Z,W) unify to X ← Z, Y ← W; and constants unify only when identical, so Loves(a,b) unifies with Loves(a,b) but not with Loves(a,c).

**Key points:**
- Unification: making two expressions identical by substitution.
- Unifier: σ with φσ = ψσ.
- Variable takes a constant; variable takes a variable; constant matches only itself.

**Difficulty:** Medium

**Topic:** Unification

---

### ORAL-005

**Question:**
Give the eight FOL-to-CNF steps and explain Skolemization with the lecture's examples.

**Model answer:**
The steps are INSEADOR: implications out, negations in, standardize variables, existentials out, alls out, distribution, operators, rename variables. Skolemization replaces each existentially quantified variable with a Skolem constant when no universal encloses it, or with a Skolem function of the enclosing universal variables when one does. So ∃x King(x) becomes King(Arthur); ∀x ∃y Mother(y, x) becomes ∀x Mother(mother_of(x), x), because the witness for y may depend on x; and ∃x ∀y Loves(x, y) becomes ∀y Loves(God, y), because the witness does not depend on y. Then the universal quantifiers can be dropped, the formula distributed into an AND of ORs, read off as clauses, and the variables renamed so none appears in two clauses.

**Key points:**
- INSEADOR in order.
- Skolem constant when the existential is outermost.
- Skolem function of the universals when it sits inside one.
- Alls out is safe only after existentials are gone.

**Difficulty:** Hard

**Topic:** FOL to CNF

---

### ORAL-006

**Question:**
State the predicate resolution rule, explain its restrictions, and work the proof of `∀x[p(X) ⇒ r(X)]` from the two implications.

**Model answer:**
From {φ₁, ..., φ, ..., φₘ} and {ψ₁, ..., ¬ψ, ..., ψₙ} infer {φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ where σ is the unifier for φ and ¬ψ. Only one complementary pair may be resolved per step, and the unifier applies to the whole resolvent. The premises become {¬p(X), q(X)} and {¬q(Y), r(Y)}, and the negated goal supplies {P(a)} and {¬r(a)}. Resolving 2 and 4 on r with {Y/a} gives {¬q(a)}; resolving 1 and 5 on q with {X/a} gives {¬p(a)}; resolving 3 and 6 gives { }. The empty clause proves the conclusion, with the unifier {Y/a, X/a}.

**Key points:**
- Rule: cancel one complementary pair under a unifier, keep the rest with σ applied.
- One pair per step.
- Clause set: {¬p(X), q(X)}, {¬q(Y), r(Y)}, {P(a)}, {¬r(a)}.
- Steps: {¬q(a)}, {¬p(a)}, { }.

**Difficulty:** Hard

**Topic:** Predicate resolution

---

### ORAL-007

**Question:**
What is answer extraction, and how does it produce the answer art to the question "who is Jon's parent?"

**Model answer:**
Answer extraction adds a goal literal carrying the asked variable to the negated goal. With the premises F(art, jon), F(bob, kim) and ∀x∀y[F(X,Y) → P(X,Y)], the question P(Z, jon) gives the negated goal {¬P(Z, jon), goal(Z)}. Resolving the rule {¬F(X,Y), P(X,Y)} with it under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving that with {F(art, jon)} under {Z/art} gives {goal(art)}. The refutation only succeeds with Z bound to art, so the answer is art.

**Key points:**
- The goal literal records what is being asked.
- Resolve the rule with the negated goal, then with the fact.
- The unifier binds Z to art.
- The final clause {goal(art)} is the answer.

**Difficulty:** Hard

**Topic:** Answer extraction

---

## AUTHOR NOTES (OPTIONAL)

- Items cover soundness and completeness, substitution and its properties, composition, unification, the eight CNF steps with Skolemization, predicate resolution and its one-pair restriction, and answer extraction.
- Slide 29's caption contradicts its own derivation; the questions follow the printed derivation. See the lecture's Needs Checking.
- Slide 35's fill-in-the-blank derivation is the deck's only exercise-style item; no question depends on cells the slide leaves blank.
