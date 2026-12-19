## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-08`
- lecture_title: `Dynamic Programming and Greedy - Dr. Amr`

---

## MCQ

### MCQ-001

**Question:**
How many calls does the plain recursive Fibonacci make for F(6)?

**Options:**
- A) 6
- B) 13
- C) 25
- D) 64

**Correct answer:** C

**Explanation:**
The recursion tree drawn in the deck contains 25 calls for a value that needs six additions.

**Difficulty:** Medium

**Topic:** Recursion

**Source:** Lecture 8, slide 10

---

### MCQ-002

**Question:**
Why is plain recursive Fibonacci exponential when there are only n distinct subproblems?

**Options:**
- A) Because the additions are expensive
- B) Because the same subproblems are recomputed many times
- C) Because the recursion depth is n squared
- D) Because the base cases are wrong

**Correct answer:** B

**Explanation:**
F(4) is computed twice and F(3) three times, so the work grows like phi to the n.

**Difficulty:** Easy

**Topic:** Overlapping subproblems

**Source:** Lecture 8, slides 10 and 11

---

### MCQ-003

**Question:**
What does memoization add to a recursive procedure?

**Options:**
- A) A table of stored answers, checked before recomputing
- B) A loop instead of the recursion
- C) A greedy choice
- D) A sorting step

**Correct answer:** A

**Explanation:**
Top-down dynamic programming keeps the recursion and stores each answer the first time it is computed.

**Difficulty:** Easy

**Topic:** Memoization

**Source:** Lecture 8, slide 17

---

### MCQ-004

**Question:**
What is the cost of computing Fibonacci bottom-up?

**Options:**
- A) O(phi to the n)
- B) O(n)
- C) O(n log n)
- D) O(n squared)

**Correct answer:** B

**Explanation:**
Each of the n subproblems is solved once and each solution costs constant time.

**Difficulty:** Easy

**Topic:** Bottom-up DP

**Source:** Lecture 8, slides 18 to 21

---

### MCQ-005

**Question:**
What does a greedy algorithm do?

**Options:**
- A) Tries every possible solution
- B) Makes the choice that looks best at the moment and never revisits it
- C) Stores every subproblem answer
- D) Sorts the input first

**Correct answer:** B

**Explanation:**
Greedy commits to the local best choice, which is only safe when the greedy-choice property holds.

**Difficulty:** Easy

**Topic:** Greedy

**Source:** Lecture 8, slide 22

---

### MCQ-006

**Question:**
With coins of 1, 7 and 10 krons, how many coins does greedy use to pay 15, and what is optimal?

**Options:**
- A) 3 and 3
- B) 6 and 3
- C) 3 and 6
- D) 5 and 4

**Correct answer:** B

**Explanation:**
Greedy takes 10 then five 1s, six coins, while 7 + 7 + 1 uses three.

**Difficulty:** Medium

**Topic:** Greedy fails

**Source:** Lecture 8, slide 25

---

### MCQ-007

**Question:**
In the dynamic-programming solution to change making, what does C[a] hold?

**Options:**
- A) The largest coin at most a
- B) The fewest coins that make amount a
- C) The number of ways to make a
- D) The total value of the coins used

**Correct answer:** B

**Explanation:**
The table is filled for every amount, and C[15] = 1 + min(C[14], C[8], C[5]) = 3.

**Difficulty:** Easy

**Topic:** Dynamic programming

**Source:** Lecture 8, slide 25

---

### MCQ-008

**Question:**
What rule does greedy use for the fractional knapsack?

**Options:**
- A) Take items in input order
- B) Take items in order of value per unit weight, filling the last one partly
- C) Take the lightest items first
- D) Take the most valuable items whole

**Correct answer:** B

**Explanation:**
Because items can be split, the density order can never be a mistake.

**Difficulty:** Easy

**Topic:** Fractional knapsack

**Source:** Lecture 8, slide 31

---

### MCQ-009

**Question:**
For items of value 60, 100 and 120 with weights 10, 20 and 30 and a knapsack of 50, what does the fractional greedy take?

**Options:**
- A) All three items
- B) Items 1 and 2 whole and 20/30 of item 3, for $240
- C) Items 2 and 3 whole, for $220
- D) Item 3 only

**Correct answer:** B

**Explanation:**
Densities are 6, 5 and 4, so items 1 and 2 go in whole and item 3 fills the remaining 20 of capacity.

**Difficulty:** Medium

**Topic:** Fractional knapsack

**Source:** Lecture 8, slide 31

---

### MCQ-010

**Question:**
Why does greedy by density fail for the 0-1 knapsack on the same items?

**Options:**
- A) Because the items are too heavy
- B) Because a high-density item can use capacity that two others would fill better, giving $160 instead of $220
- C) Because the values are equal
- D) Because the knapsack is too large

**Correct answer:** B

**Explanation:**
Items must be taken whole, so the locally best choice can block a better combination.

**Difficulty:** Medium

**Topic:** 0-1 knapsack

**Source:** Lecture 8, slide 33

---

## TRUE_FALSE

### TF-001

**Statement:**
Memoization and the bottom-up table both solve each subproblem once.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Both remove the recomputation, which is why both make Fibonacci O(n).

**Difficulty:** Easy

**Topic:** Dynamic programming

**Source:** Lecture 8, slides 17 to 21

---

### TF-002

**Statement:**
Greedy is optimal for making change with any set of coins.

**Correct answer:** False

**Correction:**
With coins 1, 7 and 10, greedy pays 15 with six coins where three are enough.

**Explanation:**
Greedy needs the greedy-choice property, which that coin system does not have.

**Difficulty:** Easy

**Topic:** Greedy fails

**Source:** Lecture 8, slide 25

---

### TF-003

**Statement:**
Optimal substructure means an optimal solution contains optimal solutions to its subproblems.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That property is what allows a solution to be assembled from smaller ones.

**Difficulty:** Easy

**Topic:** Optimal substructure

**Source:** Lecture 8, slide 6

---

### TF-004

**Statement:**
The fractional knapsack can be solved optimally by taking items in order of value per unit weight.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Because items can be split, the density order is always safe, and the deck's W = 50 example reaches $240.

**Difficulty:** Easy

**Topic:** Fractional knapsack

**Source:** Lecture 8, slide 31

---

### TF-005

**Statement:**
Greedy by density gives the optimal answer for the 0-1 knapsack.

**Correct answer:** False

**Correction:**
It gives $160 where $220 is achievable, because items must be taken whole.

**Explanation:**
That is why the 0-1 problem needs the dynamic-programming table.

**Difficulty:** Medium

**Topic:** 0-1 knapsack

**Source:** Lecture 8, slide 33

---

### TF-006

**Statement:**
A greedy algorithm is always faster than a dynamic-programming solution to the same problem.

**Correct answer:** False

**Correction:**
Greedy is usually cheaper, but it is only usable when the greedy-choice property holds; otherwise the dynamic program is the correct method and the comparison does not arise.

**Explanation:**
Correctness comes before speed, which is the lecture's conclusion.

**Difficulty:** Medium

**Topic:** Greedy against DP

**Source:** Lecture 8, slides 22 to 33

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Why is the plain recursive Fibonacci slow, and what exactly is repeated?

**Model answer:**
Because it recomputes the same subproblems many times. The recursion tree for F(6) contains 25 calls for a value that needs six additions, with F(4) computed twice, F(3) three times and F(2) five times. The number of distinct subproblems is only n, but the number of calls grows like phi to the n, so the work is exponential where the problem is linear.

**Key points:**
- The repeated subproblems in the tree.
- 25 calls for F(6).
- Exponential calls against n subproblems.

**Difficulty:** Easy

**Topic:** Recursion

**Source:** Lecture 8, slide 10

---

### ORAL-002

**Question:**
Compare top-down memoization with bottom-up dynamic programming.

**Model answer:**
Memoization keeps the recursive procedure and stores each answer the first time it is computed, returning the stored value later; it only solves the subproblems actually reached, but pays for the call stack and a lookup on each call. Bottom-up fills a table in an order that guarantees the needed answers exist, with no recursion and no lookup check, so it is usually faster. Both solve each subproblem once, so both take O(n) on Fibonacci.

**Key points:**
- The difference in direction.
- The cost of each approach.
- Same number of solved subproblems.

**Difficulty:** Medium

**Topic:** Dynamic programming

**Source:** Lecture 8, slides 17 to 21

---

### ORAL-003

**Question:**
Give the case that shows greedy is not always optimal for making change.

**Model answer:**
With coins of 1, 7 and 10 krons and an amount of 15, greedy takes the largest coin that fits, 10, then five 1s, using six coins. The optimal answer is 7 + 7 + 1, three coins. So the locally best choice was not part of a globally best solution, which is the failure of the greedy-choice property.

**Key points:**
- The coin system and the amount.
- Greedy's six coins against the optimal three.
- The greedy-choice property as the missing condition.

**Difficulty:** Medium

**Topic:** Greedy fails

**Source:** Lecture 8, slide 25

---

### ORAL-004

**Question:**
Why is greedy optimal for the fractional knapsack but wrong for the 0-1 knapsack?

**Model answer:**
In the fractional problem an item can be split, so taking the highest value per unit weight first can never be a mistake: whatever does not fit is left and the remaining capacity goes to lower densities. In the 0-1 problem an item must be taken whole, so a high-density item can use capacity that two lower-density items would have filled better. The deck's example takes $160 greedily where $220 is achievable.

**Key points:**
- Splitting is what makes greedy safe.
- Whole items break the argument.
- The $160 against $220 example.

**Difficulty:** Medium

**Topic:** Knapsack

**Source:** Lecture 8, slides 31 and 33

---

### ORAL-005

**Question:**
When should you use dynamic programming and when greedy?

**Model answer:**
Use greedy when the greedy-choice property can be proved, since it is cheaper and needs no table; the fractional knapsack and change-making with a well-behaved coin system are the cases the lecture shows. Use dynamic programming when the local choice can be wrong, as in change-making with 1, 7 and 10 krons or the 0-1 knapsack, since it solves every subproblem once and is always correct at the cost of the table's time and space.

**Key points:**
- Greedy needs a proof of the greedy-choice property.
- DP is always correct but costs a table.
- The examples that separate them.

**Difficulty:** Medium

**Topic:** Greedy against DP

**Source:** Lecture 8, slides 22 to 33

---

### ORAL-006

**Question:**
What is optimal substructure, and why does it matter for both paradigms?

**Model answer:**
Optimal substructure is the property that an optimal solution contains optimal solutions to its subproblems. It is what allows a solution to be built from smaller solutions at all, so it is the precondition for dynamic programming, and it is also what a greedy proof uses when it argues that a locally best choice can be extended to a globally best one.

**Key points:**
- The definition.
- It allows building from smaller solutions.
- Both paradigms rely on it.

**Difficulty:** Easy

**Topic:** Optimal substructure

**Source:** Lecture 8, slide 6
