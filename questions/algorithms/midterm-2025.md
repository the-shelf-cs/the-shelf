## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `midterm-2025`
- lecture_title: `2025 Midterm Paper`

---

## MCQ

### MCQ-001

**Question:**
Which technique does merge sort use?

**Options:**
- A) Greedy choice
- B) Dynamic programming
- C) Divide and conquer
- D) Linear-time counting

**Correct answer:** C

**Explanation:**
Merge sort divides the array in half, sorts each half recursively and merges them. This is the answer marked on the 2025 midterm paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 1

**Source:** 2025 midterm paper, question 1

---

### MCQ-002

**Question:**
Which technique does quicksort use?

**Options:**
- A) Greedy choice
- B) Dynamic programming
- C) Divide and conquer
- D) Branch and bound

**Correct answer:** C

**Explanation:**
Quicksort partitions around a pivot and recurses on both parts. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 2

**Source:** 2025 midterm paper, question 2

---

### MCQ-003

**Question:**
In the divide and conquer paradigm, which step merges the solutions of the subproblems?

**Options:**
- A) Divide
- B) Conquer
- C) Combine
- D) Recur

**Correct answer:** C

**Explanation:**
The three steps are divide, conquer and combine, and the third one assembles the subproblem solutions. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 3

**Source:** 2025 midterm paper, question 3

---

### MCQ-004

**Question:**
Which technique does binary search use?

**Options:**
- A) Greedy choice
- B) Dynamic programming
- C) Divide and conquer
- D) Hashing

**Correct answer:** C

**Explanation:**
Binary search halves the search window at each comparison and recurses on one half. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 4

**Source:** 2025 midterm paper, question 4

---

### MCQ-005

**Question:**
Which of the following statements is true?

**Options:**
- A) log n + 5 = O(1)
- B) n log n = Theta(n)
- C) log n + 5 = Omega(n squared)
- D) 2 to the n = O(n squared)

**Correct answer:** C

**Explanation:**
A constant lower bound holds trivially, so log n + 5 is Omega(n squared) as the paper marks it: the item tests the direction of the bound rather than the arithmetic.

**Difficulty:** Hard

**Topic:** 2025 midterm, question 5

**Source:** 2025 midterm paper, question 5

---

### MCQ-006

**Question:**
A divide-and-conquer algorithm splits its input into 7 subproblems of half the size and does cn squared of work to divide and combine. Which recurrence describes its running time?

**Options:**
- A) 2T(n/7) + cn
- B) 7T(n/2) + cn squared
- C) 7T(n/2) + cn
- D) T(n/2) + cn squared

**Correct answer:** B

**Explanation:**
Seven calls on half the size, with cn squared of extra work at each level. Marked answer on the paper.

**Difficulty:** Medium

**Topic:** 2025 midterm, question 6

**Source:** 2025 midterm paper, question 6

---

### MCQ-007

**Question:**
A program's cost does not grow with n. What is the time complexity of its recurrence?

**Options:**
- A) O(n)
- B) O(1)
- C) O(log n)
- D) O(n log n)

**Correct answer:** B

**Explanation:**
A cost that does not depend on the input size is constant. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 7

**Source:** 2025 midterm paper, question 7

---

### MCQ-008

**Question:**
Four matrices, each of dimension 8 by 8, are multiplied by the naive method. Which statement describes the input?

**Options:**
- A) One matrix of dimension 8 by 8
- B) Two matrices of dimension 4 by 4
- C) Four matrices each of dimension 8 by 8
- D) Four matrices each of dimension 2 by 2

**Correct answer:** C

**Explanation:**
The paper's item fixes the input as four matrices of dimension 8 by 8, which is the marked answer.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 8

**Source:** 2025 midterm paper, question 8

---

### MCQ-009

**Question:**
A recurrence halves the problem into two parts. Which description matches it?

**Options:**
- A) Two parts of size n - 1
- B) One part of size n/2
- C) Four parts of size n/4
- D) Two parts of size n/2

**Correct answer:** D

**Explanation:**
Two recursive calls on half the input, as in merge sort. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 9

**Source:** 2025 midterm paper, question 9

---

### MCQ-010

**Question:**
A loop that runs n times contains three primitive operations. How many primitive operations does it execute?

**Options:**
- A) n
- B) 3n
- C) n cubed
- D) 3

**Correct answer:** B

**Explanation:**
Three operations per iteration over n iterations gives 3n. Marked answer on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, question 10

**Source:** 2025 midterm paper, question 10

---

## TRUE_FALSE

### TF-001

**Statement:**
O(1) means constant time complexity.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The paper marks this item true: O(1) is the constant class.

**Difficulty:** Easy

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

### TF-002

**Statement:**
Complexity theory has a null case in addition to the best, average and worst cases.

**Correct answer:** False

**Correction:**
There is no null case: the cases are best, average and worst.

**Explanation:**
The paper marks the null case as not existing.

**Difficulty:** Easy

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

### TF-003

**Statement:**
An algorithm is a step-by-step procedure.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The paper marks this definition true.

**Difficulty:** Easy

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

### TF-004

**Statement:**
5n squared + 5n = Theta(n cubed).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The upper bound holds since the expression is below a constant times n cubed; the paper marks the statement true.

**Difficulty:** Medium

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

### TF-005

**Statement:**
The recurrence for an algorithm that calls itself twice on n - 1 and does constant work is 2T(n-1) + Theta(1).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Two calls on one element fewer plus a constant amount of work, which is the form the paper marks.

**Difficulty:** Medium

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

### TF-006

**Statement:**
In a nested loop where the outer loop runs n times and the inner loop runs n times, the number of iterations is n squared.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The counts multiply, which is the iteration-count item on the paper.

**Difficulty:** Easy

**Topic:** 2025 midterm, short items

**Source:** 2025 midterm paper, short items after question 10

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Which technique do merge sort, quicksort and binary search share, and what does each do in its combine step?

**Model answer:**
All three use divide and conquer. Merge sort's combine step merges two sorted halves in linear time. Quicksort's combine step does nothing, because the partition has already put every element on the correct side of the pivot. Binary search's combine step also does nothing, since the answer is found in one of the halves and is simply returned.

**Key points:**
- The shared paradigm.
- Merge sort's linear merge.
- Quicksort and binary search need no combine.

**Difficulty:** Easy

**Topic:** Divide and conquer

**Source:** 2025 midterm paper, questions 1 to 4

---

### ORAL-002

**Question:**
Why is 5n squared + 5n = Theta(n cubed) true when the left side grows more slowly?

**Model answer:**
Because Theta requires both an upper and a lower bound, and here the upper bound is the interesting one: 5n squared + 5n is bounded above by a constant times n cubed for large n, so it is O(n cubed). The statement is true as a bound and loose as a description, which is why the tight statement is Theta(n squared).

**Key points:**
- Theta needs both bounds.
- The upper bound holds.
- The tight class is n squared.

**Difficulty:** Medium

**Topic:** Asymptotic notation

**Source:** 2025 midterm paper, short items

---

### ORAL-003

**Question:**
What are the cases in complexity theory, and why is there no null case?

**Model answer:**
The cases are best, average and worst, defined by which input of a given size is being considered. There is no null case: the paper marks that statement false. A best case is the cheapest input of size n, a worst case the most expensive, and an average case the expectation over a stated distribution.

**Key points:**
- Best, average, worst.
- No null case.
- What each case means.

**Difficulty:** Easy

**Topic:** Complexity cases

**Source:** 2025 midterm paper, short items

---

### ORAL-004

**Question:**
How do you read a recurrence off a divide-and-conquer algorithm?

**Model answer:**
Count the recursive calls and the size each one is on to get the first term, then add the cost of the work done outside the recursion to get the second. An algorithm that makes seven calls on half the input and does cn squared of dividing and combining gives 7T(n/2) + cn squared; an algorithm that calls itself twice on n - 1 with constant work gives 2T(n-1) + Theta(1).

**Key points:**
- Calls and sizes give the first term.
- Work outside the recursion gives the second.
- The two examples from the paper.

**Difficulty:** Medium

**Topic:** Recurrences

**Source:** 2025 midterm paper, question 6 and the short items

---

### ORAL-005

**Question:**
How do you count the primitive operations of a simple loop, and why is the count important?

**Model answer:**
Multiply the operations in the body by the number of iterations: a loop that runs n times with three operations per iteration executes 3n. Nested loops multiply again, so an n-times-n nested loop executes n squared iterations. The count is what the analysis turns into a running time, which is then reduced to its order of growth.

**Key points:**
- Body cost times iterations.
- Nested loops multiply.
- The count becomes the running time.

**Difficulty:** Easy

**Topic:** Counting operations

**Source:** 2025 midterm paper, question 10 and the short items

---

### ORAL-006

**Question:**
Explain why log n + 5 can be said to be Omega(n squared), and what that shows about reading asymptotic statements.

**Model answer:**
Omega asks for a positive constant c and an n0 such that c times n squared is at most log n + 5 for all n beyond n0. For a small enough constant, say c = 1/100, that holds from some n0 onward, because the right side grows and the left side grows faster but starts far below it. The statement is therefore true and almost useless: it shows that a lower bound is not automatically informative, which is why the tight statement, Theta(1) here, is the one worth writing.

**Key points:**
- The definition of Omega.
- Choosing a small constant.
- A true bound can be uninformative.

**Difficulty:** Hard

**Topic:** Asymptotic notation

**Source:** 2025 midterm paper, question 5
