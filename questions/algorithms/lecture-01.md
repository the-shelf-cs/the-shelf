## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-01`
- lecture_title: `Introduction to Algorithms - Dr. Elsayed`

---

## MCQ

### MCQ-001

**Question:**
The course described on the first slides is best described as which of the following?

**Options:**
- A) A lab or programming course
- B) A rigorous introduction to the design and analysis of algorithms
- C) A mathematics course on discrete structures
- D) A course on programming languages

**Correct answer:** B

**Explanation:**
Slide 2 states the purpose as a rigorous introduction to the design and analysis of algorithms, and adds that it is neither a lab or programming course nor a math course.

**Difficulty:** Easy

**Topic:** The course

**Source:** Lecture 1, slide 2

---

### MCQ-002

**Question:**
What percentage of the final mark is the final exam worth?

**Options:**
- A) 40%
- B) 50%
- C) 60%
- D) 70%

**Correct answer:** C

**Explanation:**
The grading policy on slide 4 is homework and participation 5%, Exam 1 10%, oral exam 10%, practical exam 15% and final 60%.

**Difficulty:** Easy

**Topic:** Grading policy

**Source:** Lecture 1, slide 4

---

### MCQ-003

**Question:**
Which three parts make up a proof by induction as the slides set it out?

**Options:**
- A) Definition, example, conclusion
- B) Basis, inductive hypothesis, step
- C) Assume, contradict, conclude
- D) Divide, conquer, combine

**Correct answer:** B

**Explanation:**
Slide 6 lists the basis (show the formula for n = k), the inductive hypothesis (assume it for an arbitrary n) and the step (show it for n+1).

**Difficulty:** Easy

**Topic:** Proof by induction

**Source:** Lecture 1, slide 6

---

### MCQ-004

**Question:**
Which sum does the Gaussian closed form proved in the lecture evaluate?

**Options:**
- A) 1 + 2 + 3 + ... + n = n(n+1)/2
- B) a^0 + a^1 + ... + a^n = (a^(n+1) - 1)/(a - 1)
- C) 1 + 1/2 + ... + 1/n
- D) 2 + 3 + ... + n = n(n+1)/2 - 1

**Correct answer:** A

**Explanation:**
Slide 7 proves 1 + 2 + ... + n = n(n+1)/2 by induction; the geometric closed form is the separate proof on slide 8.

**Difficulty:** Easy

**Topic:** Proof by induction

**Source:** Lecture 1, slide 7

---

### MCQ-005

**Question:**
In the RAM model used for analysis, which two things are charged differently from ordinary unit-time instructions?

**Options:**
- A) Array indexing and assignment
- B) Function calls and explicit bit manipulations
- C) Loops and conditionals
- D) Input and output

**Correct answer:** B

**Explanation:**
Slide 17 says all reasonable instructions take unit time except function calls, and the word size is constant unless bits are being manipulated explicitly.

**Difficulty:** Medium

**Topic:** The RAM model

**Source:** Lecture 1, slide 17

---

### MCQ-006

**Question:**
For a sorting problem, the input size is measured by which quantity?

**Options:**
- A) The number of bits in the largest element
- B) The number of input items
- C) The number of comparisons the algorithm makes
- D) The size of the machine word

**Correct answer:** B

**Explanation:**
Slide 18 gives sorting as number of input items, multiplication as total number of bits and graph algorithms as number of nodes and edges.

**Difficulty:** Easy

**Topic:** Input size

**Source:** Lecture 1, slide 18

---

### MCQ-007

**Question:**
What does the worst case of an algorithm give you?

**Options:**
- A) The expected running time over random inputs
- B) An upper bound on running time, an absolute guarantee
- C) A lower bound on running time
- D) The average of the best and worst cases

**Correct answer:** B

**Explanation:**
Slide 20 defines the worst case as an upper bound on running time and an absolute guarantee; the average case is the expected running time.

**Difficulty:** Easy

**Topic:** Worst and average case

**Source:** Lecture 1, slide 20

---

### MCQ-008

**Question:**
In InsertionSort as the lecture writes it, the outer loop runs `for i = 2 to n` and the inner loop runs while `j > 0` and `A[j] > key`. What does the inner loop do?

**Options:**
- A) Sorts the whole array again
- B) Moves each element larger than key one place to the right
- C) Finds the smallest element and swaps it to the front
- D) Compares the array with itself

**Correct answer:** B

**Explanation:**
The body `A[j+1] = A[j]` followed by `j = j - 1` shifts each larger element right, creating the hole that `key` finally fills.

**Difficulty:** Medium

**Topic:** Insertion sort

**Source:** Lecture 1, slide 21

---

### MCQ-009

**Question:**
In the effort table for insertion sort, what does the quantity T count?

**Options:**
- A) The number of elements
- B) The number of while-expression evaluations over the whole sort
- C) The number of swaps only
- D) The number of times the outer loop runs

**Correct answer:** B

**Explanation:**
Slide 55 defines T = t2 + t3 + ... + tn, where ti is the number of while-expression evaluations on the i-th pass.

**Difficulty:** Medium

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slide 55

---

### MCQ-010

**Question:**
From T(n) = c8T + c9n + c10, why is the best case of insertion sort linear?

**Options:**
- A) Because T becomes n squared
- B) Because the inner loop body is never executed, so ti = 1 for every i
- C) Because the constants c8, c9 and c10 are small
- D) Because n is small in the best case

**Correct answer:** B

**Explanation:**
Slide 56 says the best case is when the inner loop body is never executed, so each while test fails immediately, ti = 1 and T(n) is linear.

**Difficulty:** Medium

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slide 56

---

## TRUE_FALSE

### TF-001

**Statement:**
Strong induction assumes S(k) for every k <= n before proving S(n+1).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Slide 9 defines strong induction with the hypothesis that S(k) holds for arbitrary k <= n.

**Difficulty:** Easy

**Topic:** Proof by induction

**Source:** Lecture 1, slide 9

---

### TF-002

**Statement:**
In the RAM model, accessing any memory location is assumed to cost the same.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
One of the model's assumptions is that all memory is equally expensive to access.

**Difficulty:** Easy

**Topic:** The RAM model

**Source:** Lecture 1, slide 17

---

### TF-003

**Statement:**
The average case of insertion sort is fully determined by T(n) = c8T + c9n + c10.

**Correct answer:** False

**Correction:**
The expression is determined, but the average value of T is not: the slide leaves the average case as ??? because it depends on which inputs are called equally likely.

**Explanation:**
Best and worst cases fix T; the average case needs a distribution first.

**Difficulty:** Medium

**Topic:** Worst and average case

**Source:** Lecture 1, slide 56

---

### TF-004

**Statement:**
The geometric closed form proved in the lecture requires a to be different from 1.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The formula is (a^(n+1) - 1)/(a - 1), whose denominator would be zero at a = 1, which is why the slide states a != 1.

**Difficulty:** Easy

**Topic:** Proof by induction

**Source:** Lecture 1, slide 8

---

### TF-005

**Statement:**
Insertion sort's worst case happens when the inner loop body is executed for all previous elements, giving ti = i.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Slide 56 states exactly that, and it is what makes the worst case a quadratic function of n.

**Difficulty:** Medium

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slide 56

---

### TF-006

**Statement:**
The lecture counts the assignment `A[j+1] = key` as executing n times.

**Correct answer:** False

**Correction:**
It executes n-1 times, once per pass of the outer loop, and the effort table charges c7(n-1).

**Explanation:**
The outer loop runs from 2 to n, which is n-1 passes.

**Difficulty:** Medium

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slide 55

---

## ORAL_ESSAY

### ORAL-001

**Question:**
State the principle of mathematical induction and its three parts.

**Model answer:**
If S(k) is true for a fixed constant k, often 0, and S(n) implies S(n+1) for all n >= k, then S(n) is true for all n >= k. The proof has three parts: the basis shows the formula is true when n = k; the inductive hypothesis assumes the formula for an arbitrary n; and the step shows the formula is then true for n+1.

**Key points:**
- The two premises: the fixed case and the implication.
- Basis, hypothesis, step in that order.
- The hypothesis must be for an arbitrary n, and the step must use it.

**Difficulty:** Easy

**Topic:** Proof by induction

**Source:** Lecture 1, slides 5 and 6

---

### ORAL-002

**Question:**
Prove by induction that 1 + 2 + ... + n = n(n+1)/2.

**Model answer:**
Basis: for n = 0 both sides are 0. Hypothesis: assume the claim for an arbitrary n. Step: 1 + 2 + ... + n + (n+1) = n(n+1)/2 + (n+1) = [n(n+1) + 2(n+1)]/2 = (n+1)(n+2)/2, which is the claim with n replaced by n+1. So the formula holds for all n >= 0.

**Key points:**
- Basis at n = 0.
- Add the next term to both sides rather than starting again.
- End with (n+1)((n+1)+1)/2.

**Difficulty:** Medium

**Topic:** Proof by induction

**Source:** Lecture 1, slide 7

---

### ORAL-003

**Question:**
What does the RAM model assume, and why are its simplifications useful?

**Model answer:**
It assumes a generic uniprocessor random-access machine: all memory equally expensive to access, no concurrent operations, all reasonable instructions taking unit time except function calls, and a constant word size unless bits are manipulated explicitly. The simplifications are what make counting possible, since a line of code becomes a constant and a loop becomes a count, and the two exceptions are charged separately because they break the model.

**Key points:**
- The four assumptions.
- Why equal-cost memory and unit-time instructions allow the counting.
- Function calls and bit operations as the exceptions.

**Difficulty:** Medium

**Topic:** The RAM model

**Source:** Lecture 1, slide 17

---

### ORAL-004

**Question:**
Why is the input size measured differently for sorting, multiplication and graph algorithms?

**Model answer:**
Because the cost follows the quantity that actually drives the work. For sorting, the number of items decides how many comparisons and moves are needed. For multiplication, the work grows with the number of bits, so two 1000-bit numbers are a much bigger input than two small ones. For graph algorithms, the work depends on both the vertices and the edges. Choosing the wrong measure hides the difficulty of the problem.

**Key points:**
- Items for sorting, bits for multiplication, nodes and edges for graphs.
- The measure must match what the cost grows with.
- A wrong measure makes the analysis meaningless.

**Difficulty:** Medium

**Topic:** Input size

**Source:** Lecture 1, slide 18

---

### ORAL-005

**Question:**
Derive T(n) = c8T + c9n + c10 for insertion sort and say what T is.

**Model answer:**
Charge each line its own constant: the for line c1 n, the three single statements c2(n-1), c3(n-1) and c7(n-1), the while test c4 T and the two body statements c5(T-(n-1)) and c6(T-(n-1)). Adding gives c1n + c2(n-1) + c3(n-1) + c4T + c5(T-(n-1)) + c6(T-(n-1)) + c7(n-1), which collects into c8T + c9n + c10. T is t2 + t3 + ... + tn, where ti is the number of while-expression evaluations on the i-th pass.

**Key points:**
- Every line gets a constant and a count.
- The while body runs T-(n-1) times because the test runs once more per pass.
- T is the only quantity that depends on the input order.

**Difficulty:** Hard

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slides 55 and 56

---

### ORAL-006

**Question:**
From T(n) = c8T + c9n + c10, explain the best case and the worst case, and why the average case is left open.

**Model answer:**
In the best case the inner loop body never runs, so each while test fails at once, ti = 1 for every i, T = n-1 and T(n) is linear. In the worst case the inner loop body runs for every earlier element, so ti = i, T = 2 + 3 + ... + n = n(n+1)/2 - 1 and T(n) is quadratic. The average case needs a distribution over inputs before T has a value, and the slide leaves it as ??? for that reason.

**Key points:**
- Best: ti = 1, linear.
- Worst: ti = i, quadratic.
- Average: undefined until a distribution is chosen.

**Difficulty:** Medium

**Topic:** Analysing insertion sort

**Source:** Lecture 1, slide 56
