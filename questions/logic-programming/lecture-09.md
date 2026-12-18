# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-09`
- lecture_title: `Prolog Program Execution: Unification, Backtracking, Cut and Negation`

---

## MCQ

### MCQ-001

**Question:**
What is unification in Prolog?

**Options:**
- A) Copying a value into a variable, as in assignment
- B) Comparing two finished values for equality
- C) Matching two terms and assigning values to variables to make them identical
- D) Converting a clause into clausal form

**Correct answer:** C

**Explanation:**
The lecture defines unification as the process by which Prolog attempts to match two terms, facts, rules or queries, and assign values to variables to make them identical. It is structural matching, which is why it is more powerful than assignment or equality checking.

**Difficulty:** Easy

**Topic:** Unification

**Source:** "Unification and Backtracking" slide

---

### MCQ-002

**Question:**
Two structures unify only if they have the same predicate name and the same arity. What is the third condition?

**Options:**
- A) All corresponding arguments are identical atoms
- B) All corresponding arguments recursively unify
- C) The structures contain no variables
- D) The arguments are of the same type

**Correct answer:** B

**Explanation:**
The lecture's third unification rule for structures requires the same functor, the same arity, and that all corresponding arguments recursively unify. The arguments need not be identical atoms, which is exactly how a variable in a goal picks up a value from a fact.

**Difficulty:** Medium

**Topic:** Unification rules

**Source:** "Unification-Example" slide

---

### MCQ-003

**Question:**
Against the facts `parent(pam, bob).` and `parent(tom, bob).`, what does the query `parent(tom, Child)` return?

**Options:**
- A) `false.`, because the first clause fails
- B) `Child = pam`
- C) `Child = bob`
- D) Two answers, `Child = bob` and `Child = pam`

**Correct answer:** C

**Explanation:**
The first clause fails on `tom` against `pam`, so Prolog backtracks to `parent(tom, bob)`, where the predicate names unify, `tom` unifies with `tom`, and `Child` unifies with `bob`. The final answer is `Child = bob`.

**Difficulty:** Medium

**Topic:** Backtracking

**Source:** "Unification and Backtracking - Example" slide

---

### MCQ-004

**Question:**
What does the built-in predicate `fail/0` do?

**Options:**
- A) It always succeeds and stops the search
- B) It always fails and forces backtracking to the previous choice point
- C) It prints an error and halts the program
- D) It prevents backtracking to earlier goals

**Correct answer:** B

**Explanation:**
The lecture states that `fail/0` is a goal that always fails, and that when Prolog encounters it, it immediately stops trying to satisfy the current clause and forces backtracking to the previous choice point.

**Difficulty:** Easy

**Topic:** fail

**Source:** "Controlling the Search for Solutions ( FAIL )" slide

---

### MCQ-005

**Question:**
In `print_all_colors`, what is the role of the bodyless clause `print_all_colors.` that follows the clause ending in `fail`?

**Options:**
- A) It is the generator that finds the first colour
- B) It is the stopper, reached only after `fail` has exhausted every possibility
- C) It prints the final message
- D) It prevents backtracking into the colour facts

**Correct answer:** B

**Explanation:**
The slide labels the parts of the program: `color(C)` is the generator, `writeln(C)` the action, `fail` the controller, and the bare clause is the stopper, reached only after `fail` fails all possibilities. It is what lets the predicate succeed and the query answer `true.`

**Difficulty:** Medium

**Topic:** Fail-driven loop

**Source:** "Controlling the Search for Solutions ( FAIL ) - Example" slide

---

### MCQ-006

**Question:**
Which choice points does a cut remove?

**Options:**
- A) The goals to its right in the same clause body
- B) The remaining clauses of the predicate and the choice points of the goals to its left
- C) Every clause of every predicate in the program
- D) Only the clauses that have already failed

**Correct answer:** B

**Explanation:**
The cut prevents Prolog from trying other clauses or re-satisfying goals to the left of the cut. The goals to its right are untouched and can still be redone, which is what distinguishes the cut from a plain failure.

**Difficulty:** Medium

**Topic:** Cut

**Source:** "Controlling the Search for Solutions ( CUT )" slides

---

### MCQ-007

**Question:**
Why is the cut in `max(X, Y, X) :- X >= Y, !.` classified as a green cut?

**Options:**
- A) Because it changes the set of solutions the predicate returns
- B) Because it removes a branch that can only fail, leaving the solutions unchanged
- C) Because it appears in the first clause of the predicate
- D) Because it replaces the second clause entirely

**Correct answer:** B

**Explanation:**
The slide's comment reads "With Green Cut: Efficient and Correct": if `X >= Y` succeeds, the cut commits and prevents checking `X < Y`, because logically `X < Y` is already false. A green cut removes wasted search without changing the set of solutions, which is the definition the lecture gives for that category.

**Difficulty:** Hard

**Topic:** Green cut

**Source:** "Green Cut" slide

---

### MCQ-008

**Question:**
What distinguishes an external goal from an internal goal?

**Options:**
- A) An external goal is written in the clauses section; an internal goal is written in the goal section
- B) An external goal is called from outside the program with one or more instantiated variables to find values for; an internal goal is called from within a clause with all arguments already instantiated, to verify them
- C) An external goal always fails; an internal goal always succeeds
- D) An external goal uses `fail`; an internal goal uses the cut

**Correct answer:** B

**Explanation:**
The lecture defines an external goal as one called from outside the program, where one or more arguments are instantiated variables, so the goal is asked to find values. An internal goal is called from within a clause, from the goal section, where all arguments are already instantiated, so it is asked to verify or test those values.

**Difficulty:** Medium

**Topic:** Internal and external goals

**Source:** "Internal Goal vs. External Goal" slide

---

### MCQ-009

**Question:**
What does `\+ G` mean in Prolog?

**Options:**
- A) Classical negation: G is false in the logical model
- B) Negation as failure: `\+ G` succeeds if G fails and fails if G succeeds
- C) That G must be proved twice
- D) That G is a built-in predicate

**Correct answer:** B

**Explanation:**
The lecture states that `not` (or `\+`) is not logical negation in the classical sense but negation as failure: `not(G)` succeeds if G fails, and fails if G succeeds.

**Difficulty:** Easy

**Topic:** Not-predicate

**Source:** "Not- Predicate" slides

---

### MCQ-010

**Question:**
Why can `\+ dog(X)` not be used with `X` unbound?

**Options:**
- A) Because `dog/1` is not a declared predicate
- B) Because `dog(X)` succeeds for some binding, so the negation fails, and a negation can never bind a variable
- C) Because `\+` only works with numbers
- D) Because `\+` needs a cut after it

**Correct answer:** B

**Explanation:**
The slide's answer is that you cannot use `\+` with unbound variables expecting them to be bound by negation. Prolog tries `dog(X)`, which succeeds with `X = spike`, so `\+ dog(X)` fails and the binding is discarded. The hint is to instantiate the variable first, or to collect the candidates with `findall` and then test membership.

**Difficulty:** Hard

**Topic:** Not-predicate

**Source:** "Not- Predicate" slides

---

## TRUE_FALSE

### TF-001

**Statement:**
Unification in Prolog is the same operation as assignment in an imperative language.

**Correct answer:** False

**Correction:**
Unification is structural matching, not assignment. It matches two terms and assigns values to variables to make them identical, and the lecture says explicitly that it is more powerful than simple assignment or equality checking.

**Explanation:**
Assignment copies a value into a variable that has no structure to match against. Unification compares the shape of two terms and works in both directions.

**Difficulty:** Easy

**Topic:** Unification

**Source:** "Unification and Backtracking" slide

---

### TF-002

**Statement:**
When fulfilling a goal, Prolog searches the clauses section from the top.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The lecture's slide states that Prolog will search from the top of the CLAUSES section, which is why clause order is part of how a program behaves.

**Difficulty:** Easy

**Topic:** Backtracking

**Source:** "Unification and Backtracking" slide

---

### TF-003

**Statement:**
A cut can be undone by backtracking into the goals that appear to its left in the same clause body.

**Correct answer:** False

**Correction:**
The cut prevents re-satisfying the goals to its left. Once the cut is reached, those choice points are discarded, and the remaining clauses of the predicate are discarded with them.

**Explanation:**
That is the whole purpose of the cut: it prunes the branches of the search tree so that no alternative path to the left is ever tried. Only the goals to its right can still be redone.

**Difficulty:** Medium

**Topic:** Cut

**Source:** "Controlling the Search for Solutions ( CUT )" slides

---

### TF-004

**Statement:**
`fail/0` is used to force backtracking so that a predicate can generate all possible solutions.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The lecture says the most common use of `fail` is to force a predicate to generate all possible solutions and perform a side effect for each one, the pattern it calls the fail-driven loop or generate-and-test.

**Difficulty:** Easy

**Topic:** fail

**Source:** "Controlling the Search for Solutions ( FAIL )" slide

---

### TF-005

**Statement:**
In the program with `Print(X, Y) :- num(X), letter(Y), write(X, "   ", Y, "\n").` and an internal goal `Print(X, Y)`, the output shows all four combinations.

**Correct answer:** False

**Correction:**
The internal goal gives one solution, the single line `10   a`. The four combinations appear only once `fail` is added after the `write`, or when the goal is external and Prolog reports all possible solutions with their bindings.

**Explanation:**
The internal goal runs the clause once and reports the first solution it finds. The slide's note adds that Prolog will not display the results of the variables unless explicitly instructed, which is why the output is the printed line and not a set of bindings.

**Difficulty:** Medium

**Topic:** Internal and external goals

**Source:** "Internal Goal" and "Internal Goal with fail" slides

---

### TF-006

**Statement:**
The answer `true.` to `\+ cat(jerry)` proves that jerry is not a cat.

**Correct answer:** False

**Correction:**
It proves only that `cat(jerry)` cannot be satisfied from the clauses present. The slide's own comment says we do not know jerry isn't a cat, but `cat(jerry)` fails.

**Explanation:**
This is negation as failure, not classical negation. The system reports that the goal could not be proved, which under the closed-world assumption is treated as false, but that is weaker than a proof of the negative.

**Difficulty:** Hard

**Topic:** Not-predicate

**Source:** "Not- Predicate" slides

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain unification and state the three unification rules with an example of each.

**Model answer:**
Unification is the process by which Prolog matches two terms, facts, rules or queries, and assigns values to variables to make them identical. It is structural matching, so it is more powerful than assignment or equality checking, and the lecture calls it the matching engine of the language. The three rules cover the three kinds of term. Atom and number unification: two identical atoms or numbers unify if and only if they are exactly the same, so `pam` unifies with `pam` and fails with `bob`. Variable unification: a variable unifies with anything, so `X` unifies with `pam` and becomes bound to it, and `X` unifies with `Y` with the two linked or mutually bound. Structure unification: two structures unify if they have the same predicate name, the same arity, and all corresponding arguments recursively unify, as when `parent(X, bob)` unifies with `parent(Y, bob)` giving `X = Y`.

**Key points:**
- Unification makes two terms identical by binding variables; it is structural, not assignment or equality.
- Atoms and numbers unify only if identical.
- A variable unifies with anything, including another unbound variable.
- Structures need the same functor, the same arity, and recursively unifying arguments.
- The third rule is recursive, so the three rules together cover every term.

---

### ORAL-002

**Question:**
Trace the query `parent(tom, Child)` against the facts `parent(pam, bob).` and `parent(tom, bob).`, and say where backtracking happens and why.

**Model answer:**
Prolog goes to the `parent/2` clauses from the top. Against `parent(pam, bob)` the predicate names unify, since both are `parent` with arity two, but the first arguments `tom` and `pam` are different atoms, so unification fails. That failure forces backtracking to the next available clause. Against `parent(tom, bob)` the names unify, `tom` unifies with `tom` under the atom rule, and `Child`, a variable, unifies with `bob` under the variable rule, binding `Child` to `bob`. The final answer is `Child = bob`. The backtracking happened once, after a constant failed against a constant, and not because of the variable.

**Key points:**
- Prolog matches predicate name and arity first, then the arguments in order.
- `tom` against `pam` fails under atom unification.
- Backtracking moves to the next clause for the same goal.
- The second clause binds `Child = bob`.
- The answer is a binding because the query contained a variable.

---

### ORAL-003

**Question:**
Describe the fail-driven loop, using `print_all_colors`, and explain why the stopper clause is necessary.

**Model answer:**
`fail/0` is a goal that always fails, and when Prolog reaches it, it stops satisfying the current clause and backtracks to the previous choice point. That is used to visit every solution: `print_all_colors :- color(C), writeln(C), fail.` has a generator, `color(C)`, that finds the first solution, an action, `writeln(C)`, that prints it, and a controller, `fail`, that immediately fails and sends control back for the next one. The lecture labels these three roles and calls the pattern the fail-driven loop or generate-and-test. Because the clause always ends in failure, it can never succeed on its own, so a bodyless clause `print_all_colors.` follows it as the stopper: it is reached only after `fail` has exhausted every colour, and it is what lets the query answer `true.` Without it the predicate would have no successful clause at all.

**Key points:**
- `fail` always fails and forces backtracking to the previous choice point.
- Generator, action, controller: `color(C)`, `writeln(C)`, `fail`.
- No explicit recursion; the engine's backtracking does the enumeration.
- The clause never succeeds, so a stopper clause is required.
- The stopper is reached only after all solutions are exhausted, and gives `true.`

---

### ORAL-004

**Question:**
What does the cut do, and how do a green cut and a red cut differ? Use the lecture's `max/3` example.

**Model answer:**
The cut, `!`, is a control flow predicate that influences the search for solutions by pruning branches of the search tree and preventing backtracking. It stops Prolog from trying other clauses of the predicate, or re-satisfying the goals to its left, when you are already certain that no alternative path will lead to a new correct solution. The lecture classifies cuts by their effect on the declarative meaning of the program. A green cut is used when certain possibilities will never give meaningful solutions, so looking for alternatives is a waste of time; the solutions are unchanged. A red cut is one the logic of the program demands, to prevent consideration of alternate sub-goals, and it does change the set of solutions or the declarative meaning. In `max(X, Y, X) :- X >= Y, !.` with `max(X, Y, Y) :- X < Y.`, once `X >= Y` has succeeded the test `X < Y` is already logically false, so the cut only removes a branch that could never produce a new answer. That makes it green: the slide calls it efficient and correct.

**Key points:**
- The cut prunes the search tree and prevents backtracking.
- It discards the remaining clauses and the choice points to its left, not the goals to its right.
- Classification is by effect on the declarative meaning.
- Green cut: no change to the solutions, only less wasted search.
- Red cut: the logic depends on it, and the set of solutions changes.
- `max/3`: the cut after `X >= Y` makes the second clause's test unnecessary.

---

### ORAL-005

**Question:**
Using the `num`, `Letter` and `Print` program, explain the difference between an internal goal and an external goal, with the output each produces.

**Model answer:**
An external goal is called from outside the program, or from another predicate, with one or more arguments that are instantiated variables, and it is asked to find values for those variables. An internal goal is called from within a clause, from the goal section, where all arguments are already instantiated to specific values, and it is asked to verify or test those values. In the program, `num(10).`, `num(20).`, `Letter('a').` and `Letter('b').` give four combinations, and `Print(X, Y) :- num(X), letter(Y), write(X, "   ", Y, "\n").` prints them. With the internal goal `Print(X, Y)` in the goal section the program runs once and prints a single line, `10   a`, which the slide labels one solution; the slide notes that Prolog will not display the results of the variables unless explicitly instructed. Adding `fail` after the `write` makes it print all four lines, `10 a`, `10 b`, `20 a`, `20 b`, because the failure forces backtracking. Written as an external goal, `print(X, Y)`, the same program gives all possible solutions and reports the bindings, `X = 10, Y = a` and so on for the four combinations.

**Key points:**
- External: unbound arguments, asked to find values, reports bindings.
- Internal: all arguments instantiated, asked to verify or test.
- Internal goal in the goal section: one solution, `10   a`, printed by `write`.
- Adding `fail` gives all four lines.
- External goal: all possible solutions with the bindings shown.

---

### ORAL-006

**Question:**
What is the not-predicate, and why can it not be used with unbound variables? Give the lecture's remedy.

**Model answer:**
The not-predicate, written `not` or `\+`, is not logical negation in the classical sense but negation as failure: `not(G)` succeeds if `G` fails, and fails if `G` succeeds. Prolog tests it by attempting `G`. With `cat(tom)` in the knowledge base, `?- cat(tom).` answers `true.` and `?- \+ cat(tom).` answers `false.`; `?- cat(jerry).` answers `false.` and `?- \+ cat(jerry).` answers `true.`, which shows only that `cat(jerry)` could not be proved, not that jerry is not a cat. The restriction appears with an unbound variable: `?- dog(X).` gives `X = spike.`, but `?- \+ dog(X).` cannot be executed, because `dog(X)` succeeds for a binding, so the negation fails, and a negation can never bind a variable for you. The lecture's rule is to instantiate the variable first, as in `?- \+ dog(tom).` which answers `true.`, or to collect the candidates first with `findall`, as in `?- findall(X, dog(X), Dogs), \+ member(spike, Dogs).` which answers `false.` because spike is the only dog.

**Key points:**
- `\+` is negation as failure, not classical negation.
- It succeeds when the goal fails and fails when the goal succeeds.
- `\+ cat(jerry)` answers `true.` because the goal cannot be proved, not because jerry is known not to be a cat.
- With an unbound variable the goal succeeds, so the negation fails and no binding is produced.
- Instantiate first, or collect with `findall` and test membership.
