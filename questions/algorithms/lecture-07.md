## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-07`
- lecture_title: `Linear Time Sorting - Dr. Amr`

---

## MCQ

### MCQ-001

**Question:**
What makes a sort stable?

**Options:**
- A) It never moves an element more than once
- B) Equal keys appear in the output in the same relative order as in the input
- C) It uses no extra memory
- D) It always runs in linear time

**Correct answer:** B

**Explanation:**
The output 1, 3b, 3a, 4a, 4b is sorted but not stable, because the two 3s were reversed.

**Difficulty:** Easy

**Topic:** Stability

**Source:** Lecture 7, slide 5

---

### MCQ-002

**Question:**
Why does radix sort need a stable digit sort?

**Options:**
- A) To save memory
- B) So each pass preserves the order established by the digits already sorted
- C) To avoid counting
- D) To make the keys smaller

**Correct answer:** B

**Explanation:**
Without stability, a later pass on a higher digit would destroy the work of the earlier passes.

**Difficulty:** Medium

**Topic:** Radix sort

**Source:** Lecture 7, slide 27

---

### MCQ-003

**Question:**
What is the lower bound for any comparison sort?

**Options:**
- A) Omega(n)
- B) Omega(n log n)
- C) Omega(n squared)
- D) Omega(log n)

**Correct answer:** B

**Explanation:**
The n! orderings need a comparison tree of height at least lg(n!), which is Theta(n log n).

**Difficulty:** Easy

**Topic:** Comparison sorting

**Source:** Lecture 7, slides 11 to 13

---

### MCQ-004

**Question:**
Why can counting sort beat the comparison bound?

**Options:**
- A) Because it uses fewer comparisons
- B) Because it never compares two elements: it uses the keys as array indices
- C) Because it sorts fewer elements
- D) Because it uses recursion

**Correct answer:** B

**Explanation:**
The bound applies only to algorithms that learn about the input through comparisons.

**Difficulty:** Medium

**Topic:** Counting sort

**Source:** Lecture 7, slides 15 to 21

---

### MCQ-005

**Question:**
What does the prefix-sum step of COUNTING-SORT produce?

**Options:**
- A) The number of elements equal to each key
- B) The number of elements at most each key, which is the last position that key occupies
- C) The sorted array itself
- D) The largest key

**Correct answer:** B

**Explanation:**
After the prefix sums, C[x] is the last output position of the value x, which is what the placement pass uses.

**Difficulty:** Medium

**Topic:** Counting sort

**Source:** Lecture 7, slide 19

---

### MCQ-006

**Question:**
Why does COUNTING-SORT walk the input from the last element to the first?

**Options:**
- A) To save time
- B) To keep the sort stable
- C) To avoid the prefix sums
- D) To handle negative keys

**Correct answer:** B

**Explanation:**
Placing equal keys from right to left preserves their original relative order.

**Difficulty:** Medium

**Topic:** Counting sort

**Source:** Lecture 7, slide 21

---

### MCQ-007

**Question:**
What is the running time of COUNTING-SORT on n elements with keys from 0 to k?

**Options:**
- A) Theta(n log n)
- B) Theta(n + k)
- C) Theta(nk)
- D) Theta(k squared)

**Correct answer:** B

**Explanation:**
One pass to count, one over the range to prefix-sum, one to place.

**Difficulty:** Easy

**Topic:** Counting sort

**Source:** Lecture 7, slide 21

---

### MCQ-008

**Question:**
Which digit does radix sort sort first?

**Options:**
- A) The most significant
- B) The least significant
- C) The middle one
- D) Any digit, in any order

**Correct answer:** B

**Explanation:**
Starting from the least significant digit and relying on stability, after d passes the keys are sorted on all d digits.

**Difficulty:** Easy

**Topic:** Radix sort

**Source:** Lecture 7, slide 27

---

### MCQ-009

**Question:**
What does bucket sort assume about its input?

**Options:**
- A) The keys are integers in a small range
- B) The keys are uniform real numbers in [0, 1)
- C) The keys are already sorted
- D) The keys are all distinct

**Correct answer:** B

**Explanation:**
The uniform spread is what makes the expected bucket size 1 and the total cost linear.

**Difficulty:** Easy

**Topic:** Bucket sort

**Source:** Lecture 7, slide 31

---

### MCQ-010

**Question:**
What is bucket sort's worst case, and why?

**Options:**
- A) Theta(n log n), because of the sort of each bucket
- B) O(n squared), when all keys land in one bucket and the insertion sort inside it becomes quadratic
- C) Theta(n), because the buckets are small
- D) Theta(2 to the n)

**Correct answer:** B

**Explanation:**
The expected linear cost depends on the uniform distribution; without it one bucket can hold everything.

**Difficulty:** Medium

**Topic:** Bucket sort

**Source:** Lecture 7, slides 35 to 38

---

## TRUE_FALSE

### TF-001

**Statement:**
A sort that returns 1, 3b, 3a, 4a, 4b from 4a, 1, 3a, 4b, 3b is stable.

**Correct answer:** False

**Correction:**
It is sorted but not stable, because the two 3s and the two 4s changed their relative order.

**Explanation:**
Stability is about equal keys keeping their input order.

**Difficulty:** Easy

**Topic:** Stability

**Source:** Lecture 7, slide 5

---

### TF-002

**Statement:**
Counting sort compares each element with its neighbours.

**Correct answer:** False

**Correction:**
It never compares two elements; it counts occurrences of each key and uses the keys as indices.

**Explanation:**
That is why the Omega(n log n) comparison bound does not apply to it.

**Difficulty:** Easy

**Topic:** Counting sort

**Source:** Lecture 7, slides 15 to 21

---

### TF-003

**Statement:**
Radix sort costs O(d(n + k)) for d digits in base k.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
It is one counting sort per digit, and each counting sort costs Theta(n + k).

**Difficulty:** Medium

**Topic:** Radix sort

**Source:** Lecture 7, slide 29

---

### TF-004

**Statement:**
Bucket sort is Theta(n) in the worst case.

**Correct answer:** False

**Correction:**
Its worst case is O(n squared); the Theta(n) is the expected cost under a uniform distribution.

**Explanation:**
An uneven spread puts everything in one bucket.

**Difficulty:** Medium

**Topic:** Bucket sort

**Source:** Lecture 7, slides 35 to 38

---

### TF-005

**Statement:**
The Omega(n log n) bound applies to every sorting algorithm.

**Correct answer:** False

**Correction:**
It applies to comparison sorts; counting, radix and bucket sort avoid comparisons and are linear on suitable inputs.

**Explanation:**
The bound comes from counting the orderings distinguished by pairwise comparisons.

**Difficulty:** Easy

**Topic:** Comparison sorting

**Source:** Lecture 7, slides 11 to 13

---

### TF-006

**Statement:**
In radix sort the ties at each pass keep the order of the previous pass.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That is exactly the stability the method relies on, and the deck's example notes it under the table.

**Difficulty:** Medium

**Topic:** Radix sort

**Source:** Lecture 7, slide 27

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What does it mean for a sort to be stable, and why does stability matter here?

**Model answer:**
Equal keys keep the same relative order in the output as they had in the input. It matters because radix sort depends on it: each digit pass is a stable counting sort, so the order established by the lower digits survives the pass on the next digit. Without stability radix sort would destroy the work of its own earlier passes.

**Key points:**
- The definition.
- Radix sort's dependence on it.
- What would go wrong without it.

**Difficulty:** Easy

**Topic:** Stability

**Source:** Lecture 7, slide 5

---

### ORAL-002

**Question:**
State the lower bound for comparison sorting and give the argument.

**Model answer:**
Any comparison sort needs Omega(n log n) comparisons in the worst case. There are n! possible orderings of n distinct keys and each must be distinguished, while a comparison tree of height h has at most 2 to the h leaves. So h >= lg(n!), and lg(n!) is Theta(n log n). The bound applies only to sorts that use comparisons, which is why counting, radix and bucket sort can beat it.

**Key points:**
- n! orderings and 2 to the h leaves.
- h >= lg(n!) = Theta(n log n).
- The restriction to comparison sorts.

**Difficulty:** Medium

**Topic:** Comparison sorting

**Source:** Lecture 7, slides 11 to 13

---

### ORAL-003

**Question:**
Describe COUNTING-SORT, including why it walks the input backwards.

**Model answer:**
It counts occurrences of each key in the range 0 to k, prefix-sums the counts so C[x] holds the number of elements at most x, then places each element into B at index C[A[i]] and decrements that count. Walking the input from the last element to the first keeps equal keys in their original order, which makes the sort stable. The cost is Theta(n + k), one pass for each of the three loops.

**Key points:**
- The three passes.
- Prefix sums as last positions.
- Backwards placement gives stability.

**Difficulty:** Medium

**Topic:** Counting sort

**Source:** Lecture 7, slides 15 to 21

---

### ORAL-004

**Question:**
Why does radix sort work from the least significant digit, and what does it cost?

**Model answer:**
Because each pass is stable, so sorting on a higher digit does not disturb the ordering already established on the lower digits. By induction, after t passes the keys are correctly ordered by their last t digits, and after d passes by all of them. It costs one counting sort per digit, so O(d(n + k)) where k is the base, which is linear when d and k are constants.

**Key points:**
- The induction on passes.
- Stability as the reason.
- O(d(n + k)).

**Difficulty:** Medium

**Topic:** Radix sort

**Source:** Lecture 7, slide 27

---

### ORAL-005

**Question:**
Describe BUCKET-SORT and explain when it is linear and when it is quadratic.

**Model answer:**
It assumes the keys are uniform real numbers in [0, 1), puts each key into bucket floor(n A[i]), sorts each bucket with insertion sort and concatenates the buckets. When the keys are uniform the expected bucket size is 1, and the expected square E[n_i squared] keeps the total at expected Theta(n). When the keys are not spread evenly one bucket can hold everything, and the insertion sort inside it costs O(n squared).

**Key points:**
- The distribution step and the bucket index.
- The uniform case and E[n_i squared].
- The uneven case and O(n squared).

**Difficulty:** Medium

**Topic:** Bucket sort

**Source:** Lecture 7, slides 31 to 38

---

### ORAL-006

**Question:**
What does each linear-time sort give up to get its speed?

**Model answer:**
Counting sort needs integer keys in a small range 0 to k, since the array C has size k. Radix sort needs a fixed number of digits and pays a pass per digit. Bucket sort needs the keys to be uniformly distributed over a known interval. Each precondition is what lets the algorithm use the keys as data rather than comparing them, and each is where the Omega(n log n) comparison bound is evaded.

**Key points:**
- The precondition of each sort.
- Using keys as data instead of comparing.
- The bound applies only to comparisons.

**Difficulty:** Medium

**Topic:** Summary

**Source:** Lecture 7, slides 40 to 44
