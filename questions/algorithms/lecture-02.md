## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-02`
- lecture_title: `Sorting Algorithms - Dr. Elsayed`

---

## MCQ

### MCQ-001

**Question:**
What does each stage of bubble sort do?

**Options:**
- A) Compares each element with the middle element
- B) Compares each element except the last with its right neighbour, swapping when out of order
- C) Inserts each element into a sorted prefix
- D) Splits the array and merges the halves

**Correct answer:** B

**Explanation:**
That is slide 3's definition of a stage, and it puts the largest element at the end.

**Difficulty:** Easy

**Topic:** Bubble sort

**Source:** Lecture 2, slide 3

---

### MCQ-002

**Question:**
Why can stage 2 stop one element earlier than stage 1?

**Options:**
- A) The array is shorter
- B) The last element is already in its correct and final place
- C) The largest element is at the front
- D) The inner loop counts down

**Correct answer:** B

**Explanation:**
Stage 1 parks the largest element at the end, and no later comparison can move it.

**Difficulty:** Easy

**Topic:** Bubble sort

**Source:** Lecture 2, slide 3

---

### MCQ-003

**Question:**
How many comparisons does bubble sort make on n elements?

**Options:**
- A) n
- B) n log n
- C) n(n-1)/2
- D) n squared / 2 plus n

**Correct answer:** C

**Explanation:**
The inner loop runs n-1, then n-2, down to 1 time, and that sum is n(n-1)/2.

**Difficulty:** Medium

**Topic:** Bubble sort

**Source:** Lecture 2, slide 4

---

### MCQ-004

**Question:**
In the insertion sort code of slide 8, when does the inner loop stop?

**Options:**
- A) When j reaches size
- B) When the element to the left is not larger than the item
- C) When the array is sorted
- D) After exactly i steps

**Correct answer:** B

**Explanation:**
The body runs while item < A[j] and the else break exits as soon as that fails.

**Difficulty:** Medium

**Topic:** Insertion sort

**Source:** Lecture 2, slide 8

---

### MCQ-005

**Question:**
The trace on slide 9 ends 9, 7, 6, 5, 4, 2, 2, 1. What does it show?

**Options:**
- A) The array is not sorted
- B) The comparison is reversed there, so the sort comes out descending
- C) The input was already descending
- D) The loop bounds are wrong

**Correct answer:** B

**Explanation:**
Slide 9 tests item > A[j] instead of item < A[j], so the array is ordered in the wrong direction.

**Difficulty:** Medium

**Topic:** Insertion sort

**Source:** Lecture 2, slide 9

---

### MCQ-006

**Question:**
Why does the analysis keep only the highest-order term?

**Options:**
- A) Lower terms are usually negative
- B) The analysis is asymptotic and the high-order term dominates as n grows
- C) The constants are always 1
- D) Lower terms cannot be computed

**Correct answer:** B

**Explanation:**
Slide 19 says statement costs are ignored and order of growth is what matters at large n.

**Difficulty:** Easy

**Topic:** Order of growth

**Source:** Lecture 2, slide 19

---

### MCQ-007

**Question:**
When is f(n) = O(g(n)) according to the definition?

**Options:**
- A) There exist positive c and n0 with f(n) <= c g(n) for all n >= n0
- B) There exist positive c and n0 with c g(n) <= f(n) for all n >= n0
- C) f(n) equals g(n) for all n
- D) f(n) < g(n) for every n

**Correct answer:** A

**Explanation:**
Slide 20 gives the upper-bound definition with c and n0; the form in B is Omega.

**Difficulty:** Easy

**Topic:** Big-O

**Source:** Lecture 2, slide 20

---

### MCQ-008

**Question:**
Is insertion sort O(n cubed)?

**Options:**
- A) No, a quadratic cannot be bounded by a cubic
- B) Yes, since n squared is O(n cubed), a looser bound still holds
- C) Only on sorted input
- D) Only if the constants are positive

**Correct answer:** B

**Explanation:**
The question on slide 21 shows that O states a bound, not the tightest bound.

**Difficulty:** Medium

**Topic:** Big-O

**Source:** Lecture 2, slide 21

---

### MCQ-009

**Question:**
What invariant does binary search maintain?

**Options:**
- A) a[lo] <= value <= a[hi]
- B) the array is sorted
- C) lo < hi
- D) value is in the array

**Correct answer:** A

**Explanation:**
The value stays inside the window while the window shrinks.

**Difficulty:** Easy

**Topic:** Binary search

**Source:** Lecture 2, slide 15

---

### MCQ-010

**Question:**
What is the worst-case number of calls binary search makes on n items?

**Options:**
- A) n
- B) log2 n + 1
- C) n/2
- D) n log n

**Correct answer:** B

**Explanation:**
The recurrence T(n) <= T(n/2) + c gives the smallest m with n/2^m < 1, which is m = log2 n + 1.

**Difficulty:** Medium

**Topic:** Binary search

**Source:** Lecture 2, slide 21

---

## TRUE_FALSE

### TF-001

**Statement:**
Binary search uses the divide and conquer technique.

*(Appeared in the 2025 midterm paper.)*

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
It divides the window, conquers one half recursively, and needs no combine step.

**Difficulty:** Easy

**Topic:** Binary search

**Source:** Lecture 2, slides 15 and 21

---

### TF-002

**Statement:**
The bubble sort code on slide 4 stops early when a whole sweep makes no swaps.

**Correct answer:** False

**Correction:**
The outer loop counts down to stage = 1 regardless, and there is no test of whether a sweep made a swap.

**Explanation:**
Early stopping needs an extra flag, which that code does not have.

**Difficulty:** Medium

**Topic:** Bubble sort

**Source:** Lecture 2, slide 4

---

### TF-003

**Statement:**
Insertion sort is O(n) on an already sorted array.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The inner loop breaks on its first comparison for every element.

**Difficulty:** Medium

**Topic:** Insertion sort

**Source:** Lecture 2, slides 8 and 9

---

### TF-004

**Statement:**
Theta(g(n)) is a weaker statement than O(g(n)).

**Correct answer:** False

**Correction:**
Theta is stronger: it needs both an upper and a lower bound, so Theta(g(n)) is a subset of O(g(n)).

**Explanation:**
Slide 27's theorem makes f Theta(g) exactly when it is both O(g) and Omega(g).

**Difficulty:** Medium

**Topic:** Theta

**Source:** Lecture 2, slide 27

---

### TF-005

**Statement:**
Simple text search runs in O(mn) for a pattern of length m and a text of length n.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Each of the n positions may start a comparison of up to m characters.

**Difficulty:** Easy

**Topic:** Text searching

**Source:** Lecture 2, slide 24

---

### TF-006

**Statement:**
In the definition of little-oh the inequality must hold for every positive constant c.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
o(g(n)) requires f(n) < c g(n) for every c > 0 once n is large enough, which makes it strict.

**Difficulty:** Medium

**Topic:** Little-oh

**Source:** Lecture 2, slide 30

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Describe bubble sort stage by stage and explain why each stage can stop one element earlier.

**Model answer:**
Stage 1 compares each element except the last with its right neighbour and swaps when out of order, carrying the largest element to the end and making that position final. Stage 2 stops two from the end, stage 3 three from the end, and so on until nothing unsorted remains on the left. Each stage stops earlier because the elements already parked at the end are final: every element still to be compared is smaller than they are.

**Key points:**
- The sweep and the swap condition.
- One element fixed per stage.
- The fixed tail cannot change.

**Difficulty:** Easy

**Topic:** Bubble sort

**Source:** Lecture 2, slide 3

---

### ORAL-002

**Question:**
Write the bubble sort loops and give the exact number of comparisons.

**Model answer:**
The outer loop is for (stage = a.length - 1; stage > 0; stage--) and the inner is for (inner = 0; inner < stage; inner++), with a swap inside when a[inner] > a[inner + 1] using a temporary variable. The inner loop runs n-1 times, then n-2, down to 1, so the comparisons total (n-1) + (n-2) + ... + 1 = n(n-1)/2, which is quadratic.

**Key points:**
- Both loops and their bounds.
- The swap needs a temporary.
- The sum n(n-1)/2.

**Difficulty:** Medium

**Topic:** Bubble sort

**Source:** Lecture 2, slide 4

---

### ORAL-003

**Question:**
Explain the single insertion step that insertion sort is built from.

**Model answer:**
Compare x with the last element A[k-1]. If x >= A[k-1], put A[k] = x, since x is the largest. If x < A[k-1], move A[k-1] to A[k] to create a hole and compare x with A[k-2], continuing leftwards. x moves left until it meets A[i] with x >= A[i], and no further comparison is needed because everything at or before A[i] is smaller than x. Then x goes into the hole.

**Key points:**
- Compare with the last element first.
- The hole created by the shift.
- The stopping condition and why nothing more is needed.

**Difficulty:** Medium

**Topic:** Insertion sort

**Source:** Lecture 2, slide 5

---

### ORAL-004

**Question:**
State the definition of big-O and prove that insertion sort is O(n squared).

**Model answer:**
f(n) is O(g(n)) if there exist positive c and n0 with f(n) <= c g(n) for all n >= n0. Suppose the run time is an squared + bn + c, replacing any negative constant by its absolute value. Then an squared + bn + c <= (a+b+c)n squared + (a+b+c)n + (a+b+c) <= 3(a+b+c)n squared for n >= 1, since n <= n squared. So c' = 3(a+b+c) and n0 = 1 satisfy the definition.

**Key points:**
- The definition with c and n0.
- Replacing each term to leave one term.
- Choosing c' and n0.

**Difficulty:** Hard

**Topic:** Big-O

**Source:** Lecture 2, slide 21

---

### ORAL-005

**Question:**
State the binary search invariant, trace a search, and derive its bound.

**Model answer:**
The invariant is a[lo] <= value <= a[hi]. Searching for 33 in 6, 13, 14, 25, 33, 43, 51, 53, 64, 72, 84, 93, 95, 96, 97: mid 7 holds 53 so hi becomes 6; mid 3 holds 25 so lo becomes 4; mid 5 holds 43 so hi becomes 4; mid 4 holds 33 and the search ends after four comparisons. The recurrence is T(n) <= c for n < 2 and T(n/2) + c otherwise, and the number of calls is the smallest m with n/2^m < 1, so m = log2 n + 1.

**Key points:**
- The invariant and why each step keeps it.
- The trace with lo, hi and mid.
- The recurrence and m = log2 n + 1.

**Difficulty:** Hard

**Topic:** Binary search

**Source:** Lecture 2, slides 15 to 21

---

### ORAL-006

**Question:**
Why does simple text search cost O(mn), and what does the lecture say about doing better?

**Model answer:**
For each of the n positions in the text the algorithm may compare up to m characters before a mismatch or a match, so the worst case multiplies the two lengths. For large documents and long patterns the slide calls this really slow and asks whether it can be done better, which is what the Knuth-Morris-Pratt, Boyer-Moore, Rabin-Karp and regular expression methods on the same slide answer.

**Key points:**
- One placement per text position, up to m comparisons each.
- The slide's verdict and its question.
- The named alternatives.

**Difficulty:** Medium

**Topic:** Text searching

**Source:** Lecture 2, slides 22 to 24
