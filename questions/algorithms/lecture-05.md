## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-05`
- lecture_title: `Quicksort and Selection - Dr. Elsayed`

---

## MCQ

### MCQ-001

**Question:**
Which technique does quicksort use?

*(Appeared in the 2025 midterm paper.)*

**Options:**
- A) Greedy choice
- B) Divide and conquer
- C) Dynamic programming
- D) Linear-time counting

**Correct answer:** B

**Explanation:**
It divides by partitioning, conquers by recursing on both sides, and needs no combine step.

**Difficulty:** Easy

**Topic:** Quicksort

**Source:** Chapter 5, section 5.1; also on the 2025 midterm paper

---

### MCQ-002

**Question:**
What does PARTITION do?

**Options:**
- A) Sorts each half completely
- B) Rearranges the range so that elements at most the pivot come first, the pivot follows, and larger elements come last
- C) Finds the median of the array
- D) Merges two sorted halves

**Correct answer:** B

**Explanation:**
The pivot ends in its final position, which is why quicksort needs no combine step.

**Difficulty:** Easy

**Topic:** Partition

**Source:** Chapter 5, section 5.2

---

### MCQ-003

**Question:**
In the plain version, which element does PARTITION use as the pivot?

**Options:**
- A) The first element
- B) The middle element
- C) The last element
- D) A random element

**Correct answer:** C

**Explanation:**
The code sets x = A[r], so the last element of the range is the pivot unless the randomized version is used.

**Difficulty:** Easy

**Topic:** Partition

**Source:** Chapter 5, section 5.2

---

### MCQ-004

**Question:**
Which of these is part of the partition loop invariant?

**Options:**
- A) All elements from p to i are at most the pivot
- B) The array is sorted
- C) i is always equal to j
- D) The pivot is at the front

**Correct answer:** A

**Explanation:**
The invariant describes four regions: at most the pivot, greater than it, the pivot at r, and the unexamined rest.

**Difficulty:** Medium

**Topic:** Partition

**Source:** Chapter 5, section 5.2

---

### MCQ-005

**Question:**
What is quicksort's worst case?

**Options:**
- A) Theta(n log n)
- B) Theta(n squared), when the split is one element against n-1 at every level
- C) Theta(n)
- D) Theta(log n)

**Correct answer:** B

**Explanation:**
The recurrence is T(n) = T(n-1) + O(n), whose sum is Theta(n squared); it happens on a sorted array with the last element as pivot.

**Difficulty:** Medium

**Topic:** Worst case

**Source:** Chapter 5, section 5.2

---

### MCQ-006

**Question:**
Why does a 9-to-1 split still give O(n log n)?

**Options:**
- A) Because 9 and 1 add to 10
- B) Because each level costs at most cn and the depth is bounded by a logarithm
- C) Because the pivot is random
- D) Because the smaller side is ignored

**Correct answer:** B

**Explanation:**
The tree is unbalanced but its depth is Theta(log n), so the total stays O(n log n) with a larger constant.

**Difficulty:** Hard

**Topic:** Balanced splits

**Source:** Chapter 5, section 5.2

---

### MCQ-007

**Question:**
What does randomized quicksort do differently?

**Options:**
- A) It sorts the array before partitioning
- B) It chooses the pivot uniformly at random
- C) It uses two pivots
- D) It stops when the array is small

**Correct answer:** B

**Explanation:**
The random pivot makes the expected running time O(n log n) on every input, rather than only on average inputs.

**Difficulty:** Easy

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### MCQ-008

**Question:**
What does Lemma 5.1 state?

**Options:**
- A) The probability that zi is compared with zj is 2/(j - i + 1)
- B) The pivot is always the median
- C) Quicksort is stable
- D) The expected depth of the recursion is log n

**Correct answer:** A

**Explanation:**
Two elements are compared exactly when one of them is the first pivot chosen among zi to zj.

**Difficulty:** Medium

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### MCQ-009

**Question:**
How is the expected number of comparisons in randomized quicksort bounded?

**Options:**
- A) By n squared
- B) By 2n times the harmonic sum H(n), which is O(n log n)
- C) By 2 to the n
- D) By n log squared n

**Correct answer:** B

**Explanation:**
Summing 2/(j-i+1) over all pairs and grouping by distance gives at most 2n H(n).

**Difficulty:** Medium

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### MCQ-010

**Question:**
How does RANDOMIZED-SELECT differ from quicksort?

**Options:**
- A) It recurses into both sides
- B) It recurses into one side only
- C) It never partitions
- D) It sorts the array first

**Correct answer:** B

**Explanation:**
It follows only the side containing the i-th smallest element, which is why it is linear in expectation.

**Difficulty:** Easy

**Topic:** Selection

**Source:** Chapter 5, section 5.3

---

## TRUE_FALSE

### TF-001

**Statement:**
Quicksort's combine step does nothing.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
After the partition and the two recursive calls the array is already sorted, so no merge is needed.

**Difficulty:** Easy

**Topic:** Quicksort

**Source:** Chapter 5, section 5.1

---

### TF-002

**Statement:**
PARTITION costs Theta(n) on a range of n elements.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
It examines each element once, so the per-level cost in the recurrence is linear.

**Difficulty:** Easy

**Topic:** Partition

**Source:** Chapter 5, section 5.2

---

### TF-003

**Statement:**
Quicksort is Theta(n log n) in the worst case.

**Correct answer:** False

**Correction:**
Its worst case is Theta(n squared), when every partition splits off a single element.

**Explanation:**
The balanced case gives Theta(n log n); the worst case is the chain.

**Difficulty:** Easy

**Topic:** Worst case

**Source:** Chapter 5, section 5.2

---

### TF-004

**Statement:**
Randomized quicksort has an expected running time of O(n log n) whatever the input order.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The expectation is over the algorithm's own random choices, not over the inputs.

**Difficulty:** Medium

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### TF-005

**Statement:**
Two adjacent elements in sorted order are always compared by randomized quicksort.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
For adjacent zi and zi+1 the probability 2/(j-i+1) is 2/2 = 1, so the comparison always happens.

**Difficulty:** Medium

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### TF-006

**Statement:**
RANDOMIZED-SELECT sorts the whole array before returning the i-th smallest element.

**Correct answer:** False

**Correction:**
It partitions and follows one side only, so it finds the element without sorting either part fully.

**Explanation:**
That is why its expected cost is linear rather than n log n.

**Difficulty:** Easy

**Topic:** Selection

**Source:** Chapter 5, section 5.3

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Describe quicksort's three divide-and-conquer steps and say which one costs the time.

**Model answer:**
Divide by partitioning around a pivot so the left part holds elements at most the pivot and the right part elements at least it. Conquer by sorting both parts recursively. Combine by doing nothing, since the pivot is already in its final position. The time goes into the divide step, the partition, which costs Theta(n) per range.

**Key points:**
- The three steps.
- The empty combine step.
- The partition is linear per level.

**Difficulty:** Easy

**Topic:** Quicksort

**Source:** Chapter 5, section 5.1

---

### ORAL-002

**Question:**
State the partition loop invariant and explain the four regions.

**Model answer:**
At the start of each iteration, for p <= k <= i the element A[k] is at most the pivot x; for i+1 <= k <= j-1 it is greater than x; at k = r it is the pivot; and for j <= k <= r-1 the relation is unrestricted. So the array holds a known-small block, a known-large block, the pivot and an unexamined block. Each pass examines one element and either swaps it into the small block or leaves it in the large one, and the final swap puts the pivot between the two blocks.

**Key points:**
- The four ranges.
- What each pass does to them.
- The final swap places the pivot.

**Difficulty:** Medium

**Topic:** Partition

**Source:** Chapter 5, section 5.2

---

### ORAL-003

**Question:**
Derive quicksort's worst case and best case.

**Model answer:**
The worst case splits off one element at a time, so T(n) = T(n-1) + O(n), and summing the levels gives n + (n-1) + ... + 1 = Theta(n squared); it happens on a sorted array when the pivot is the last element. The best case splits into two parts of at most n/2, so T(n) = 2T(n/2) + O(n) = Theta(n log n) by the Master Theorem.

**Key points:**
- The chain recurrence and its sum.
- When the worst case happens.
- The balanced recurrence and its answer.

**Difficulty:** Medium

**Topic:** Worst case

**Source:** Chapter 5, section 5.2

---

### ORAL-004

**Question:**
Why does a 9-to-1 split still give O(n log n)?

**Model answer:**
Because the tree's depth stays logarithmic even though it is unbalanced. Every level costs at most cn, since the parts at one level cover the array once, and the depth is bounded by log to the 10/9 of n, which is Theta(log n). So the total is O(n log n), with a larger constant than the balanced case but the same order of growth.

**Key points:**
- Each level still costs cn.
- The depth is bounded by a logarithm.
- Same order, bigger constant.

**Difficulty:** Hard

**Topic:** Balanced splits

**Source:** Chapter 5, section 5.2

---

### ORAL-005

**Question:**
State Lemma 5.1 and use it to show randomized quicksort is O(n log n) in expectation.

**Model answer:**
Lemma 5.1 says the probability that zi and zj are compared is 2/(j - i + 1), because they are compared exactly when one of them is the first pivot chosen among zi to zj. Summing over all pairs gives at most 2n times the harmonic sum H(n) = 1 + 1/2 + ... + 1/n, and the harmonic sum is O(log n), so the expected number of comparisons is O(n log n).

**Key points:**
- The lemma and its reason.
- The sum over pairs.
- The harmonic sum is O(log n).

**Difficulty:** Hard

**Topic:** Randomized quicksort

**Source:** Chapter 5, section 5.3

---

### ORAL-006

**Question:**
How does RANDOMIZED-SELECT differ from quicksort, and why is it linear?

**Model answer:**
It partitions around a random pivot but recurses into only one side, the side containing the i-th smallest element. Because the pivot is random, the expected size of the part actually searched is a constant fraction of the current size, so the work forms a geometric series n + n/2 + n/4 + ... which is O(n) in expectation, rather than the n log n of sorting both sides.

**Key points:**
- One recursive call instead of two.
- The expected size of the searched part.
- The geometric series sums to O(n).

**Difficulty:** Medium

**Topic:** Selection

**Source:** Chapter 5, section 5.3
