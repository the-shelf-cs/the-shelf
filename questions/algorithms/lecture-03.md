## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-03`
- lecture_title: `Growth Functions and Asymptotic Performance - Dr. Elsayed`

---

## MCQ

### MCQ-001

**Question:**
Which definition is the tight bound Theta(g(n))?

**Options:**
- A) f(n) <= c g(n) for all n >= n0
- B) c1 g(n) <= f(n) <= c2 g(n) for all n >= n0
- C) c g(n) <= f(n) for all n >= n0
- D) f(n) < c g(n) for every positive c

**Correct answer:** B

**Explanation:**
Theta traps f between two constant multiples of g from n0 onward, which is what makes the bound tight.

**Difficulty:** Easy

**Topic:** Theta notation

**Source:** Chapter 3, section 3.2

---

### MCQ-002

**Question:**
Why must every function used inside Theta notation be asymptotically nonnegative?

**Options:**
- A) Otherwise the set Theta(g(n)) would be empty
- B) Negative values break the arithmetic of the constants
- C) Running times are always positive
- D) The logarithm of a negative number is undefined

**Correct answer:** A

**Explanation:**
The chapter says g(n) itself must be asymptotically nonnegative, or the set is empty, so all functions used are assumed so.

**Difficulty:** Medium

**Topic:** Theta notation

**Source:** Chapter 3, section 3.2

---

### MCQ-003

**Question:**
Which constants verify 1/2 n squared - 3n = Theta(n squared)?

**Options:**
- A) c1 = 1/2, c2 = 1, n0 = 1
- B) c1 = 1/14, c2 = 1/2, n0 = 7
- C) c1 = 3, c2 = 14, n0 = 2
- D) c1 = 1/2, c2 = 3, n0 = 0

**Correct answer:** B

**Explanation:**
Dividing by n squared gives c1 <= 1/2 - 3/n <= c2, true with c2 = 1/2 for n > 1 and c1 = 1/14 from n0 = 7.

**Difficulty:** Medium

**Topic:** Worked examples

**Source:** Chapter 3, section 3.2

---

### MCQ-004

**Question:**
What is the lower-bound half of the proof that lg n! = Theta(n lg n)?

**Options:**
- A) lg(n!) >= (n/4) lg n for n >= 4
- B) lg(n!) >= n squared
- C) lg(n!) >= 2 to the n
- D) lg(n!) >= n

**Correct answer:** A

**Explanation:**
Keeping the terms from lg n down to lg(n/2) gives at least (n/2)(lg n - 1), which is at least (n/4) lg n since lg n >= 2.

**Difficulty:** Hard

**Topic:** Worked examples

**Source:** Chapter 3, section 3.2

---

### MCQ-005

**Question:**
Why is 10 to the 100 times n = O(n) a caution rather than a comfort?

**Options:**
- A) The statement is false
- B) Against a 10n log n algorithm we should still prefer the n log n one
- C) n to the 100 is not linear
- D) The constant makes it quadratic

**Correct answer:** B

**Explanation:**
The notation hides a constant so large that the linear algorithm loses on every input that fits in a machine.

**Difficulty:** Medium

**Topic:** Cautions

**Source:** Chapter 3, section 3.2

---

### MCQ-006

**Question:**
What does f(n) = Theta(g(n)) imply?

**Options:**
- A) Nothing about O
- B) It implies f(n) = O(g(n)), since Theta is the stronger notion
- C) It contradicts O(g(n))
- D) It holds only for polynomials

**Correct answer:** B

**Explanation:**
Set-theoretically Theta(g(n)) is a subset of O(g(n)), so one proof gives both statements.

**Difficulty:** Easy

**Topic:** Cautions

**Source:** Chapter 3, section 3.2

---

### MCQ-007

**Question:**
How is Theta(n) read inside an equation such as 2n squared + 3n + 1 = 2n squared + Theta(n)?

**Options:**
- A) As the exact function 3n + 1
- B) As some anonymous function in the set Theta(n)
- C) As the number of terms
- D) As a zero error term

**Correct answer:** B

**Explanation:**
The chapter reads it as an unnamed function of that order, one per occurrence of the notation.

**Difficulty:** Medium

**Topic:** Notation in equations

**Source:** Chapter 3, section 3.3

---

### MCQ-008

**Question:**
What is the upper bound in the proof that a nonnegative polynomial of degree k is Theta(n to the k)?

**Options:**
- A) f(n) <= n to the k times the sum of the absolute values of the coefficients
- B) f(n) <= k n
- C) f(n) <= 2 to the n
- D) f(n) <= log n

**Correct answer:** A

**Explanation:**
For n >= 1 every lower power is at most n to the k, so the whole polynomial becomes a constant times n to the k.

**Difficulty:** Medium

**Topic:** Polynomials

**Source:** Chapter 3, section 3.3

---

### MCQ-009

**Question:**
To show 12n squared + 6n is o(n cubed), which n0 does the chapter take for a given c?

**Options:**
- A) n0 = c/12
- B) n0 = 18/c
- C) n0 = 1
- D) n0 = c squared

**Correct answer:** B

**Explanation:**
With n0 = 18/c we get 18 <= c n and hence f(n) < c n cubed; c/12 is the choice used for the omega(n) half.

**Difficulty:** Hard

**Topic:** Little-oh and little-omega

**Source:** Chapter 3, section 3.3

---

### MCQ-010

**Question:**
What does the potential function Phi represent in amortized analysis?

**Options:**
- A) The number of operations left
- B) The current energy state of the system, whose changes pay for expensive operations
- C) The worst-case cost of one operation
- D) The average cost of all operations

**Correct answer:** B

**Explanation:**
The amortized cost of an operation is its actual time plus the net change in Phi.

**Difficulty:** Medium

**Topic:** Amortized analysis

**Source:** Chapter 3, section 3.5

---

## TRUE_FALSE

### TF-001

**Statement:**
5n squared + 5n = Theta(n cubed).

*(Appeared in the 2025 midterm paper.)*

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The upper bound holds, since the expression is below a constant times n cubed; the tight statement is Theta(n squared).

**Difficulty:** Medium

**Topic:** Notation in equations

**Source:** Chapter 3, section 3.3; also on the 2025 midterm paper

---

### TF-002

**Statement:**
Changing the base of a logarithm changes the Theta class of the function.

**Correct answer:** False

**Correction:**
log_b n = Theta(log_a n) for a, b > 1, so the base changes only the constant.

**Explanation:**
The chapter states the base-change fact and says the base does not matter as long as it exceeds 1.

**Difficulty:** Easy

**Topic:** Logarithms

**Source:** Chapter 3, section 3.3

---

### TF-003

**Statement:**
Writing f(n) = O(g(n)) claims the bound is as tight as possible.

**Correct answer:** False

**Correction:**
It claims only that some constant multiple of g(n) is an upper bound, with no claim about tightness.

**Explanation:**
That is why a quadratic can honestly be called O(n cubed).

**Difficulty:** Easy

**Topic:** Cautions

**Source:** Chapter 3, section 3.2

---

### TF-004

**Statement:**
In the definition of little-oh the inequality must hold for every constant c > 0.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
o(g(n)) requires f(n) < c g(n) for every c > 0 once n is large enough.

**Difficulty:** Medium

**Topic:** Little-oh and little-omega

**Source:** Chapter 3, section 3.3

---

### TF-005

**Statement:**
f(n) = Theta(g(n)) if and only if f(n) = O(g(n)) and f(n) = Omega(g(n)).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The two halves of the Theta corridor are exactly the upper and lower bounds.

**Difficulty:** Easy

**Topic:** Theta notation

**Source:** Chapter 3, section 3.2

---

### TF-006

**Statement:**
The amortized cost of an operation is always at least its actual cost.

**Correct answer:** False

**Correction:**
The amortized cost is the actual cost plus the net change in potential, which may be negative, so an expensive operation can have a small amortized cost.

**Explanation:**
That is how cheap operations pay forward for the expensive one.

**Difficulty:** Medium

**Topic:** Amortized analysis

**Source:** Chapter 3, section 3.5

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Why does the course keep the order of growth and throw away the exact running time?

**Model answer:**
Because for large enough inputs the multiplicative constants and lower-order terms are dominated by the effect of the input size, so the extra precision is not usually worth computing. The order of growth gives a simple characterization of efficiency, lets alternative algorithms be compared, and usually identifies the best choice for all but very small inputs. Constants depend on the machine and the compiler; the order of growth does not.

**Key points:**
- Dominance of the input size at large n.
- Comparing algorithms is the purpose.
- Constants do not travel between machines.

**Difficulty:** Easy

**Topic:** Order of growth

**Source:** Chapter 3, section 3.1

---

### ORAL-002

**Question:**
Give the formal definition of Theta and explain why it needs two constants.

**Model answer:**
Theta(g(n)) is the set of functions f(n) for which there exist positive constants c1, c2 and n0 with 0 <= c1 g(n) <= f(n) <= c2 g(n) for all n >= n0. Two constants are needed because the bound is tight in both directions: c2 holds f below a multiple of g and c1 holds it above another, so f equals g to within a constant factor past n0. Every member must also be asymptotically nonnegative, or the set is empty.

**Key points:**
- The definition with c1, c2 and n0.
- Tightness needs both directions.
- The nonnegativity requirement.

**Difficulty:** Medium

**Topic:** Theta notation

**Source:** Chapter 3, section 3.2

---

### ORAL-003

**Question:**
Show from the definition that 1/2 n squared - 3n = Theta(n squared).

**Model answer:**
The definition needs c1 n squared <= 1/2 n squared - 3n <= c2 n squared for all n >= n0. Divide by n squared to get c1 <= 1/2 - 3/n <= c2. The upper inequality holds for n > 1 with c2 = 1/2, and the lower one holds for n >= 7 with c1 <= 1/14, since at n = 7 the expression equals 1/14. So c1 = 1/14, c2 = 1/2 and n0 = 7 verify the claim.

**Key points:**
- Write the inequality the definition demands.
- Divide by the dominant term.
- Choose the constants and read off n0.

**Difficulty:** Hard

**Topic:** Worked examples

**Source:** Chapter 3, section 3.2

---

### ORAL-004

**Question:**
Prove that lg n! = Theta(n lg n).

**Model answer:**
For the upper bound, lg is increasing so every term of lg n + lg(n-1) + ... + lg 1 is at most lg n, giving lg(n!) <= n lg n. For the lower bound, for n >= 4 keep only the terms from lg n down to lg(n/2), each at least lg(n/2), giving lg(n!) >= (n/2)(lg n - 1) >= (n/4) lg n since lg n >= 2. So lg(n!) is both O(n lg n) and Omega(n lg n), hence Theta(n lg n).

**Key points:**
- Term-by-term upper bound.
- Dropping small terms for the lower bound.
- The two halves together give Theta.

**Difficulty:** Hard

**Topic:** Worked examples

**Source:** Chapter 3, section 3.2

---

### ORAL-005

**Question:**
Explain how asymptotic notation behaves inside an equation, with an example.

**Model answer:**
It stands for an anonymous function of that order, and the number of anonymous functions equals the number of occurrences. So 2n squared + 3n + 1 = 2n squared + Theta(n) means the expression is 2n squared + f(n) with f(n) = 3n + 1 in Theta(n). Chains work by containment: 2n squared + 3n + 1 = 2n squared + Theta(n) = Theta(n squared). The equality is one-way, because the left side carries more detail.

**Key points:**
- One anonymous function per occurrence.
- The worked example with 3n + 1.
- Chaining by containment.

**Difficulty:** Medium

**Topic:** Notation in equations

**Source:** Chapter 3, section 3.3

---

### ORAL-006

**Question:**
Define little-oh and little-omega and show that 12n squared + 6n is o(n cubed) and omega(n).

**Model answer:**
f(n) is o(g(n)) if for every c > 0 there is an n0 with f(n) < c g(n) for n >= n0, and f(n) is omega(g(n)) if for every c > 0 there is an n0 with g(n) < c f(n). For o(n cubed), given c take n0 = 18/c so 18 <= cn; then 12n squared + 6n < 18n squared < c n cubed. For omega(n), given c take n0 = c/12 so 12n > c; then 12n squared + 6n >= 12n > c n. So the function sits strictly between n and n cubed.

**Key points:**
- The two definitions, with every constant.
- The choice of n0 in each half.
- Strictly above n and strictly below n cubed.

**Difficulty:** Hard

**Topic:** Little-oh and little-omega

**Source:** Chapter 3, section 3.3
