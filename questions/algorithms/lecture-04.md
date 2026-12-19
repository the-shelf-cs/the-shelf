## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-04`
- lecture_title: `Recurrences and the Master Theorem, with Merge Sort - Dr. Elsayed`

---

## MCQ

### MCQ-001

**Question:**
What is the recurrence for merge sort?

**Options:**
- A) T(n) = T(n-1) + Theta(n)
- B) T(n) = 2T(n/2) + Theta(n)
- C) T(n) = T(n/2) + Theta(1)
- D) T(n) = 9T(n/3) + n

**Correct answer:** B

**Explanation:**
Two recursive calls on half the array plus a linear merge, as the effort table on slide 12 shows.

**Difficulty:** Easy

**Topic:** Merge sort

**Source:** Lecture 4, slide 12

---

### MCQ-002

**Question:**
What is a recurrence?

**Options:**
- A) An equation that describes a function in terms of its value on smaller inputs
- B) A loop that runs a fixed number of times
- C) A proof by contradiction
- D) A table of running times

**Correct answer:** A

**Explanation:**
Slide 13 defines it that way and gives T(n) = c for n = 1, 2T(n/2) + cn otherwise as the example.

**Difficulty:** Easy

**Topic:** Recurrences

**Source:** Lecture 4, slide 13

---

### MCQ-003

**Question:**
What are the three methods for solving recurrences named in the lecture?

**Options:**
- A) Guessing, testing, proving
- B) Substitution, iteration, master method
- C) Divide, conquer, combine
- D) Best, average, worst case

**Correct answer:** B

**Explanation:**
Slide 14 lists the substitution method, the iteration method and the master method.

**Difficulty:** Easy

**Topic:** Solving recurrences

**Source:** Lecture 4, slide 14

---

### MCQ-004

**Question:**
The substitution method is also known as what?

**Options:**
- A) The making-a-good-guess method
- B) The cookbook method
- C) The counting method
- D) The tree method

**Correct answer:** A

**Explanation:**
Slide 15 calls it that because you guess the form of the answer and then use induction to find the constants.

**Difficulty:** Easy

**Topic:** Substitution method

**Source:** Lecture 4, slide 15

---

### MCQ-005

**Question:**
For T(n) = 2T(n/2) + bn log n, why does the guess T(n) <= cn log n fail?

**Options:**
- A) Because cn log n is not a function of n
- B) Because substituting gives cn log n - cn + bn log n, which cannot be held below cn log n
- C) Because the recurrence has no solution
- D) Because b must be positive

**Correct answer:** B

**Explanation:**
The substitution leaves a term that grows, so the guess was too small; the book then guesses c n log squared n and succeeds.

**Difficulty:** Hard

**Topic:** Substitution method

**Source:** Chapter 4, section 4.2

---

### MCQ-006

**Question:**
In the iteration method for T(n) = aT(n/b) + cn, what decides which level of the recursion dominates?

**Options:**
- A) The ratio a/b
- B) The value of c
- C) The base of the logarithm
- D) The depth of the tree alone

**Correct answer:** A

**Explanation:**
The bracket becomes a geometric series with ratio a/b, so a < b, a = b and a > b give the three different answers.

**Difficulty:** Medium

**Topic:** Iteration method

**Source:** Lecture 4, slides 19 to 21

---

### MCQ-007

**Question:**
What is the solution of aT(n/b) + cn when a = b?

**Options:**
- A) Theta(n)
- B) Theta(n log n)
- C) Theta(n to the log_b a) with log_b a > 1
- D) Theta(log n)

**Correct answer:** B

**Explanation:**
Every term of the bracket is 1 and there are k + 1 = log_b n + 1 of them, giving Theta(n log n).

**Difficulty:** Medium

**Topic:** Iteration method

**Source:** Lecture 4, slide 19

---

### MCQ-008

**Question:**
For T(n) = 3T(n/4) + cn squared, what does the recursion tree show?

**Options:**
- A) The levels grow, so the answer is exponential
- B) The levels decline by a factor 3/16, so the total is O(n squared)
- C) Every level costs the same
- D) The tree has n levels

**Correct answer:** B

**Explanation:**
The root costs cn squared, the next level (3/16)cn squared, and the series sums to (16/13)cn squared.

**Difficulty:** Hard

**Topic:** Recursion trees

**Source:** Chapter 4, section 4.1

---

### MCQ-009

**Question:**
In the Master Theorem for T(n) = aT(n/b) + f(n), what is compared with f(n)?

**Options:**
- A) log n
- B) n to the log_b a
- C) a times b
- D) the depth of the recursion

**Correct answer:** B

**Explanation:**
The theorem compares the work outside the recursion with the number of leaves, n to the log_b a.

**Difficulty:** Easy

**Topic:** Master Theorem

**Source:** Lecture 4, slide 21

---

### MCQ-010

**Question:**
A divide-and-conquer algorithm splits its input into 7 subproblems of half the size and does cn squared of work to divide and combine. Which recurrence describes it?

*(Appeared in the 2025 midterm paper.)*

**Options:**
- A) 7T(n/2) + cn squared
- B) 2T(n/7) + cn
- C) 7T(n/2) + cn
- D) T(n/2) + cn squared

**Correct answer:** A

**Explanation:**
Seven calls on half the size, with cn squared of extra work at each level.

**Difficulty:** Easy

**Topic:** Recurrences

**Source:** Lecture 4, slides 12 and 14; also on the 2025 midterm paper

---

## TRUE_FALSE

### TF-001

**Statement:**
Merge sort's combine step is the merge, which costs Theta(n).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The merge walks both sorted halves once, which is the Theta(n) term in the recurrence.

**Difficulty:** Easy

**Topic:** Merge sort

**Source:** Lecture 4, slides 9 and 12

---

### TF-002

**Statement:**
If a substitution proof of a guess fails, the guess was too large.

**Correct answer:** False

**Correction:**
If the justification fails the guess may have been too small, and a faster-growing function may be needed; a guess that is justified too easily may be too large.

**Explanation:**
The book states both directions of that rule in section 4.2.

**Difficulty:** Medium

**Topic:** Substitution method

**Source:** Chapter 4, section 4.2

---

### TF-003

**Statement:**
When a is less than b in T(n) = aT(n/b) + cn, the iteration method gives Theta(n).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The bracket is bounded by the constant 1/(1 - a/b), so the total is cn times a constant.

**Difficulty:** Medium

**Topic:** Iteration method

**Source:** Lecture 4, slide 21

---

### TF-004

**Statement:**
The Master Theorem's third case needs the extra condition a f(n/b) <= c f(n) for some c < 1.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That regularity condition is what guarantees the work at the top really does dominate.

**Difficulty:** Medium

**Topic:** Master Theorem

**Source:** Lecture 4, slide 21

---

### TF-005

**Statement:**
T(n) = 9T(n/3) + n is Theta(n squared) by the Master Theorem.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
n to the log_3 9 is n squared, and f(n) = n is polynomially smaller, so case 1 applies.

**Difficulty:** Medium

**Topic:** Master Theorem

**Source:** Lecture 4, slide 22

---

### TF-006

**Statement:**
T(n) = 2T(square root of n) + lg n can be solved by the Master Theorem without any change of variable.

**Correct answer:** False

**Correction:**
It is not in the theorem's form; substituting z = lg n turns it into S(z) = 2S(z/2) + z, which is case 2 and gives O(lg n lg lg n).

**Explanation:**
The book gives it as the example of a recurrence that must be converted first.

**Difficulty:** Hard

**Topic:** Master Theorem

**Source:** Chapter 4, section 4.3

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Describe merge sort and derive its recurrence.

**Model answer:**
MergeSort(A, left, right) computes mid = floor((left + right)/2), sorts A[left..mid] and A[mid+1..right] recursively, then merges the two sorted halves. The divide step is constant work, the two calls cost T(n/2) each, and the merge touches each element once, so it costs Theta(n). Hence T(n) = Theta(1) for n = 1 and 2T(n/2) + Theta(n) for n > 1, written T(n) = 2T(n/2) + cn.

**Key points:**
- The three steps in code.
- Two calls of half the size.
- The merge is linear.

**Difficulty:** Easy

**Topic:** Merge sort

**Source:** Lecture 4, slides 9 to 12

---

### ORAL-002

**Question:**
Prove by substitution that T(n) = 2T(n/2) + cn is O(n log n).

**Model answer:**
Guess T(n) <= c n lg n and assume it holds for n/2. Then T(n) <= 2c(n/2)lg(n/2) + cn = cn lg(n/2) + cn = cn(lg n - 1) + cn = cn lg n. The constant survives unchanged, so the guess holds for all n, and a matching Omega argument gives Theta(n log n).

**Key points:**
- The guess and the inductive hypothesis.
- Substituting and using lg(n/2) = lg n - 1.
- The constant cancels, which is the sign that the guess was right.

**Difficulty:** Hard

**Topic:** Substitution method

**Source:** Lecture 4, slide 15

---

### ORAL-003

**Question:**
Use the iteration method on T(n) = aT(n/b) + cn and state the three cases.

**Model answer:**
Expanding gives T(n) = a to the k T(n/b to the k) + cn(a to the k-1/b to the k-1 + ... + a/b + 1). With k = log_b n the first term is constant and the bracket is a geometric series with ratio a/b. If a = b every term is 1 and there are log_b n + 1 of them, giving Theta(n log n). If a < b the series is bounded by 1/(1 - a/b), giving Theta(n). If a > b the series grows like (a/b) to the k, giving Theta(n to the log_b a).

**Key points:**
- The expansion and the geometric series.
- The three ratios and their answers.
- Merge sort as the a = b case.

**Difficulty:** Hard

**Topic:** Iteration method

**Source:** Lecture 4, slides 17 to 21

---

### ORAL-004

**Question:**
State the Master Theorem and apply it to T(n) = 9T(n/3) + n.

**Model answer:**
For T(n) = aT(n/b) + f(n): if f(n) is polynomially smaller than n to the log_b a then T(n) = Theta(n to the log_b a); if f(n) is the same order then T(n) = Theta(n to the log_b a log n); if f(n) is polynomially larger and a f(n/b) <= c f(n) for some c < 1 then T(n) = Theta(f(n)). For T(n) = 9T(n/3) + n, a = 9, b = 3 and n to the log_3 9 = n squared, while f(n) = n is smaller by a factor n, so case 1 applies and T(n) = Theta(n squared).

**Key points:**
- The three cases with their conditions.
- Computing n to the log_b a first.
- The comparison that picks the case.

**Difficulty:** Hard

**Topic:** Master Theorem

**Source:** Lecture 4, slides 21 and 22

---

### ORAL-005

**Question:**
How do you handle a recurrence that is not in the Master Theorem's form, such as T(n) = 2T(square root of n) + lg n?

**Model answer:**
Change the variable so the recurrence becomes standard. Put z = lg n, so n = 2 to the z and the square root of n is 2 to the z/2. Then T(2 to the z) = 2T(2 to the z/2) + z, that is S(z) = 2S(z/2) + z, which is case 2 with a = 2, b = 2 and f(z) = z, giving S(z) = O(z lg z) and therefore T(n) = O(lg n lg lg n).

**Key points:**
- The substitution z = lg n.
- The converted recurrence and its case.
- Substituting back.

**Difficulty:** Hard

**Topic:** Master Theorem

**Source:** Chapter 4, section 4.3

---

### ORAL-006

**Question:**
What is a recursion tree and how is it used on T(n) = 3T(n/4) + cn squared?

**Model answer:**
A recursion tree carries the cost of one subproblem per node, so summing a level gives the cost of that level and summing the levels gives the total. For T(n) = 3T(n/4) + cn squared the root costs cn squared, the second level costs 3c(n/4) squared = (3/16)cn squared, and the levels form a geometric series with ratio 3/16, so the total is below cn squared times 1/(1 - 3/16) = (16/13)cn squared and T(n) = O(n squared). The tree is used to generate a guess, which the substitution method then proves.

**Key points:**
- One node per subproblem, cost per level.
- The ratio 3/16 and the geometric sum.
- The tree gives the guess, substitution proves it.

**Difficulty:** Hard

**Topic:** Recursion trees

**Source:** Chapter 4, section 4.1
