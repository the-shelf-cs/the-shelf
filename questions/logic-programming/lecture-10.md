# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-10`
- lecture_title: `Recursion, Tail Recursion and List Processing`

---

## MCQ

### MCQ-001

**Question:**
Which key characteristic of a recursive predicate requires the arguments to progress toward the base case?

**Options:**
- A) Self-reference
- B) Problem reduction
- C) Termination guarantee
- D) Result composition

**Correct answer:** C

**Explanation:**
The lecture lists four characteristics: self-reference, problem reduction, termination guarantee and result composition. Termination guarantee is the one stated as "arguments must progress toward base case", which is what stops the recursion.

**Difficulty:** Easy

**Topic:** Recursion

**Source:** "Recursion" slide

---

### MCQ-002

**Question:**
What is the role of the base case in a recursive predicate?

**Options:**
- A) It calls the same predicate with modified arguments
- B) It is the simplest case, solved directly, and it prevents infinite recursion
- C) It holds the accumulator's initial value
- D) It combines the results of the recursive calls

**Correct answer:** B

**Explanation:**
The base case is the simplest case that can be solved directly, it prevents infinite recursion, and it usually involves the smallest or simplest input. Option A describes the recursive case, and option D describes result composition.

**Difficulty:** Easy

**Topic:** Recursion

**Source:** "Recursion in Prolog" slide

---

### MCQ-003

**Question:**
In the ordinary recursive factorial, what is pending while the call `factorial(2, F1)` waits for `factorial(1, F2)`?

**Options:**
- A) Nothing, the call is the last operation
- B) `F1 is 2 * F2`
- C) `F3 = 1`
- D) `F is 3 * F1`

**Correct answer:** B

**Explanation:**
The lecture's stack table pairs each frame with its pending operation: `factorial(3, F)` leaves `F is 3 * F1` pending, `factorial(2, F1)` leaves `F1 is 2 * F2` pending, and `factorial(1, F2)` leaves `F2 is 1 * F3` pending.

**Difficulty:** Medium

**Topic:** Call stack

**Source:** "Recursion- Stack Over-Flow Problem" slide

---

### MCQ-004

**Question:**
Why does ordinary recursion risk a stack overflow?

**Options:**
- A) Because Prolog cannot multiply large numbers
- B) Because each level stays on the stack while it waits for the level below, so the stack grows with the depth of the recursion
- C) Because the base case is always tried last
- D) Because backtracking re-runs every clause

**Correct answer:** B

**Explanation:**
Each frame has an unfinished operation and cannot be discarded until the call below returns, so memory grows with depth. The slide's conclusion is that recursion eats memory, and the solution is tail recursion optimization.

**Difficulty:** Medium

**Topic:** Call stack

**Source:** "Recursion- Stack Over-Flow Problem" slide

---

### MCQ-005

**Question:**
When is a predicate tail recursive?

**Options:**
- A) When the recursive call is the first goal in the clause
- B) When the recursive call is the last operation in the predicate
- C) When the predicate has no base case
- D) When the predicate returns a list

**Correct answer:** B

**Explanation:**
Tail recursion occurs when the recursive call is the last operation in the predicate, which lets Prolog optimize it to constant stack space. The lecture's key differences add that no computation happens after the call and there are no backtracking points in the clause.

**Difficulty:** Easy

**Topic:** Tail recursion

**Source:** "Tail Recursion" slide

---

### MCQ-006

**Question:**
What is the job of the interface predicate `factorial(N, Result) :- factorial(N, 1, Result).`?

**Options:**
- A) It performs the multiplications
- B) It hides the accumulator argument by calling the tail-recursive helper with its initial value
- C) It is the base case of the recursion
- D) It counts the depth of the recursion

**Correct answer:** B

**Explanation:**
The interface predicate is what the user calls; it supplies the initial accumulator value, here 1, which is the identity for multiplication, and calls the helper that carries the extra argument. This is one of the lecture's key points for writing tail recursion.

**Difficulty:** Medium

**Topic:** Tail recursion

**Source:** "Tail Recursion-Example" slide

---

### MCQ-007

**Question:**
What does the list pattern `[X|Y]` bind when unified with `[1,2,3]`?

**Options:**
- A) `X=1`, `Y=2`
- B) `X=1`, `Y=[2,3]`
- C) `X=[1]`, `Y=[2,3]`
- D) `X=1`, `Y=3`

**Correct answer:** B

**Explanation:**
The bar separates the head from the tail, and the tail is always a list. The lecture's binding table gives `[1,2,3]` against `[X|Y]` as `X=1`, `Y=[2,3]`.

**Difficulty:** Easy

**Topic:** Lists

**Source:** "List Processing" slides

---

### MCQ-008

**Question:**
In the lecture's exercise, what is the output of `copy([1,2,3,4], X)` when the clause `copy([],[])` is commented out?

**Options:**
- A) `X=[1,2,3,4]`
- B) `X=[1,1,2,2,3,3,4,4]`
- C) No Solution
- D) `X=[]`

**Correct answer:** C

**Explanation:**
Without the base case the recursion has no clause for the empty list, so every branch ends at `copy([],_)` and fails, and the query has no solution. With the base case restored the same program gives `X=[1,1,2,2,3,3,4,4]`, because its destination pattern is `[H,H|T2]`.

**Difficulty:** Medium

**Topic:** Recursion

**Source:** "Analyze the Program and Determine Its Output" slide

---

### MCQ-009

**Question:**
What does `findall(Age, person(_, Age), L)` return for the clauses `Person("ali",20).`, `Person("omar",28).` and `Person("ali",25).`?

**Options:**
- A) `L=20`
- B) `L=[20,28,25]`
- C) `L=[20,25]`
- D) `L=[\"ali\",\"omar\",\"ali\"]`

**Correct answer:** B

**Explanation:**
`findall` collects all solutions of the goal into a single list, in search order, keeping duplicates. The first argument is the variable collected, the second the predicate, the third the resulting list, so the ages come back as `[20,28,25]`.

**Difficulty:** Easy

**Topic:** findall

**Source:** "Collect List Elements at Once" slides

---

### MCQ-010

**Question:**
In the membership predicate `member(Element, [Element|_]).` and `member(Element, [_|Tail]) :- member(Element, Tail).`, why is the first clause not the empty list?

**Options:**
- A) Because the element can be found at any depth, so the search stops when the head matches
- B) Because the empty list cannot be matched in Prolog
- C) Because the tail of a list is not a list
- D) Because the element must be a list

**Correct answer:** A

**Explanation:**
Membership stops as soon as the head equals the element being sought, so the terminating clause is the head match rather than the empty list. The execution tree shows exactly this: clause 1 fails on `apple`, clause 2 recurses, and clause 1 succeeds on the next level.

**Difficulty:** Hard

**Topic:** Lists

**Source:** "List Element Membership" slides

---

## TRUE_FALSE

### TF-001

**Statement:**
Prolog provides a loop construct for repetition, so recursion is optional.

**Correct answer:** False

**Correction:**
Prolog has no loop construct. Repetition comes from backtracking, controlled by fail and cut, or from recursion, which is either non-tail or tail.

**Explanation:**
The lecture's repetition diagram splits repetition into those two branches only, and recursion is the technique used to walk structures of unknown length such as lists.

**Difficulty:** Easy

**Topic:** Recursion

**Source:** "Recursion-Repetition" slide

---

### TF-002

**Statement:**
In a tail-recursive predicate, no computation happens after the recursive call.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The lecture lists it as one of the key differences of tail recursion: the recursive call is the last operation, no computation happens after it, and there are no backtracking points in the clause, which is what allows constant stack space.

**Difficulty:** Easy

**Topic:** Tail recursion

**Source:** "Tail Recursion" slide

---

### TF-003

**Statement:**
The tail of a list is always a list.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The lecture states it directly when defining the two parts of a list. Its table confirms it: the tail of `['a','b','c']` is `['b','c']`, and the tail of `['a']` is `[]`.

**Difficulty:** Easy

**Topic:** Lists

**Source:** "List Processing" slide

---

### TF-004

**Statement:**
`findall` returns only the first solution of the goal it is given.

**Correct answer:** False

**Correction:**
`findall` collects all of the solutions of the goal into a single list, gathering them through backtracking.

**Explanation:**
Its third argument is the list of values collected through backtracking, which is why `findall(Age, person(_, Age), L)` returns all three ages rather than the first one.

**Difficulty:** Easy

**Topic:** findall

**Source:** "Collect List Elements at Once" slides

---

### TF-005

**Statement:**
In the tail-recursive factorial, the base case `factorial(0, Acc, Acc).` returns the accumulated result.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The same variable appears in both argument positions, so the clause succeeds only when the two are already identical, and it hands the accumulator back as the result. Nothing is computed on the return path, which is why all three returns in the slide's trace print `Result = 6`.

**Difficulty:** Medium

**Topic:** Tail recursion

**Source:** "Tail Recursion-Example" and "Tail Recursion-Stack Growth Visualization" slides

---

### TF-006

**Statement:**
A semicolon in a Prolog clause body means OR, and the lecture's advice is to name the disjunction as a separate rule and call it from the ANDing rule.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The lecture says that to combine ANDing and ORing sub-goals you should create a separate rule for the ORing sub-goal and include that rule within the ANDing rule, as in `or_goal :- subgoal(1); subgoal(2).` and `parent_goal :- subgoal(3), subgoal(4), or_goal.`

**Difficulty:** Medium

**Topic:** AND and OR sub-goals

**Source:** "Combining AND , OR Sub-Goals" slide

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Define a recursive predicate, give its four key characteristics, and explain why Prolog needs recursion.

**Model answer:**
A predicate P is recursive if its definition contains a goal that invokes P itself, either directly or through intermediate predicates, with modified arguments that eventually satisfy the base case conditions. Its four key characteristics are self-reference, that the predicate calls itself; problem reduction, that each call works on a smaller problem through the recursive case; termination guarantee, that the arguments must progress toward the base case; and result composition, that it combines the results from the recursive calls. Prolog needs recursion because it has no loop construct: repetition comes only from backtracking, controlled by fail and cut, or from recursion, and recursion is what lets a predicate walk a structure whose length is not known in advance, such as a list.

**Key points:**
- Recursive: a goal in the definition invokes the predicate itself, directly or through intermediate predicates, with modified arguments.
- Self-reference, problem reduction, termination guarantee, result composition.
- No loops in Prolog; repetition is backtracking or recursion.
- Recursion breaks a problem into smaller sub-problems.
- The argument modification is what makes the base case reachable.

---

### ORAL-002

**Question:**
Explain the two essential components of a recursive predicate and what the lecture's copy program shows when one is missing.

**Model answer:**
Every recursive predicate has a base case and a recursive case. The base case, or termination condition, is the simplest case that can be solved directly; it prevents infinite recursion and usually involves the smallest or simplest input. The recursive case, or inductive step, breaks the problem into smaller sub-problems, calls the same predicate with modified arguments, and progresses toward the base case. In the lecture's exercise, the copy program with the base case `copy([],[])` commented out answers No Solution for `copy([1,2,3,4], X)`, because the recursion eventually reaches `copy([],_)` and there is no clause that succeeds there. With the base case restored the same program answers `X=[1,1,2,2,3,3,4,4]`, its destination pattern `[H,H|T2]` placing each element twice.

**Key points:**
- Base case: simplest case, solved directly, prevents infinite recursion.
- Recursive case: smaller sub-problem, same predicate, modified arguments, toward the base case.
- Missing base case: every branch fails, so No Solution.
- Restored base case: `X=[1,1,2,2,3,3,4,4]` with the doubling destination pattern.
- The two clauses together define the predicate; neither works alone.

---

### ORAL-003

**Question:**
Trace `factorial(3, Result)` with the ordinary recursive program, and explain the stack overflow problem it shows.

**Model answer:**
The base case is `factorial(0, 1).` and the recursive case is `factorial(N, Result) :- N > 0, N1 is N - 1, factorial(N1, PartialResult), Result is N * PartialResult.` For the goal `factorial(3, Result)`, the frame `factorial(3, F)` leaves `F is 3 * F1` pending and calls `factorial(2, F1)`, which leaves `F1 is 2 * F2` pending and calls `factorial(1, F2)`, which leaves `F2 is 1 * F3` pending and calls `factorial(0, F3)`. That matches the base case `factorial(0, 1)`, so `F3 = 1`. The pending operations then run in reverse: `F2 = 1 * 1 = 1`, `F1 = 2 * 1 = 2`, `F = 3 * 2 = 6`. Each level has to be remembered while it waits for the level below it, so the stack grows with the depth of the recursion. The lecture's conclusion is that recursion's big drawback is that it eats memory, and the solution is tail recursion optimization.

**Key points:**
- Four frames deep before the base case is reached.
- Each frame holds an unfinished multiplication.
- Unwinding computes `1`, `2`, `6` in that order.
- Stack depth grows with the recursion, not with the amount of work.
- Drawback: eats memory; solution: tail recursion optimization.

---

### ORAL-004

**Question:**
Write the tail-recursive factorial with its interface predicate, trace it, and state the benefits of tail recursion optimization.

**Model answer:**
The interface predicate is `factorial(N, Result) :- factorial(N, 1, Result).` and the helper has the base case `factorial(0, Acc, Acc).` and the recursive case `factorial(N, Acc, Result) :- N > 0, NewAcc is N * Acc, N1 is N - 1, factorial(N1, NewAcc, Result).` The goal `factorial(3, Result)` runs `factorial(3,1,Result)` with `Acc = 1`, then `factorial(2,3,Result)` with `Acc = 3`, then `factorial(1,6,Result)` with `Acc = 6`, then `factorial(0,6,Result)`, which matches `factorial(0,6,6)` and binds `Result = 6`. All three returns print `Result = 6` because nothing is left to compute on the way back. Tail recursion occurs when the recursive call is the last operation, so Prolog can optimize it to constant stack space. The benefits the lecture lists are memory efficiency through constant stack space, performance because Prolog can optimize tail calls, and prevention of stack overflow, which is essential for large inputs. The key points are to identify tail position, use accumulators to build results incrementally, provide interface predicates, and test with large inputs.

**Key points:**
- Interface supplies the initial accumulator 1.
- Accumulator goes 1, 3, 6 down the recursion; the base case returns it.
- Recursive call is the last operation, so nothing is pending.
- Benefits: memory efficiency, performance, no stack overflow.
- Key points: tail position, accumulators, interfaces, test with large inputs.

---

### ORAL-005

**Question:**
Explain how a list is represented and processed in Prolog, using the membership predicate and its execution tree.

**Model answer:**
A list is an object that contains an arbitrary number of other objects; unlike an array it needs no size declared before use, and it is declared in the domains section as `list_name = data_type *`, for example `list = integer*`. A list has a head, the first element, and a tail, all the subsequent elements, and the tail is always a list. The two are separated with the vertical bar, so `[1,2,3]` against `[X|Y]` binds `X=1` and `Y=[2,3]`. To process a list, you iterate through its elements until you reach the empty list, which has no head and no tail and is therefore the base case. Membership is the smallest example: the base case `member(Element, [Element|_]).` succeeds when the head matches, and the recursive case `member(Element, [_|Tail]) :- member(Element, Tail).` moves on to the tail. For `member(banana, [apple, banana, cherry])` the execution tree shows clause 1 failing because banana is not apple, clause 2 recursing on `[banana, cherry]`, and clause 1 succeeding there, with no need to try clause 2.

**Key points:**
- List: arbitrary number of objects, no size declared, declared as `data_type *`.
- Head is the first element; tail is all the rest and is always a list.
- `[Head|Tail]` unifies with any non-empty list; `[]` has neither and is the base case.
- Membership terminates on a head match, not on the empty list.
- The execution tree shows clause order as search order and failure as the move to the next clause.

---

### ORAL-006

**Question:**
What is findall, and how do you combine AND and OR sub-goals? Illustrate with the diagnosis program.

**Model answer:**
`findall` is a built-in predicate that takes a goal as one of its arguments and collects all of the solutions to that goal into a single list. It takes three arguments: the variable to be collected, the predicate from which values are collected, and the list of values collected through backtracking. With `Person("ali",20).`, `Person("omar",28).` and `Person("ali",25).`, the goal `findall(Age, person(_, Age), L)` gives `L=[20,28,25]`. For AND and OR, the comma is AND and the semicolon is OR, and the lecture's advice is to create a separate rule for the ORing sub-goal and include that rule within the ANDing rule, as in `or_goal :- subgoal(1); subgoal(2).` and `parent_goal :- subgoal(3), subgoal(4), or_goal.` The medical diagnosis program uses the same structure: `diagnose(Patient, flu)` needs `has_fever` and `has_cough` and then either `has_headache` or `has_body_aches`, written inline in parentheses, and the cold rule needs `has_cough` and `has_runny_nose` and `\\+ has_fever`, which is the AND NOT combination.

**Key points:**
- `findall(Var, Goal, List)` collects all solutions into one list, in search order, keeping duplicates.
- Comma is AND, semicolon is OR.
- Name the ORing sub-goal as its own rule, then include it in the ANDing rule.
- Parenthesised disjunctions appear inline in the diagnosis rules.
- `\\+` supplies the AND NOT in the cold rule.

---

## AUTHOR NOTES (OPTIONAL)

- The deck prints the recursion definitions twice (slides 4/6 and 5/7) and carries a captured page with its own internal page number on the list slide.
- Slide 29's diagnosis program is cut off at the bottom of the slide, so the symptom predicates below `has_fever` are not shown. Questions here stay within the code visible on the slide.
- The predicates section spells `Person` while the findall goal calls `person`; questions use the slide's spelling and do not test case sensitivity.
