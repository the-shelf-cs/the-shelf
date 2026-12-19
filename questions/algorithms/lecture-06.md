## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-06`
- lecture_title: `Heap Sort - Dr. Amr`

---

## MCQ

### MCQ-001

**Question:**
Which shape is a heap always stored in?

**Options:**
- A) A perfect binary tree
- B) A complete binary tree
- C) A balanced search tree
- D) A linked list

**Correct answer:** B

**Explanation:**
Completeness is what lets the tree live in an array with no gaps.

**Difficulty:** Easy

**Topic:** Trees

**Source:** Lecture 6, slide 7

---

### MCQ-002

**Question:**
What does complete mean for a binary tree?

**Options:**
- A) Every level is completely filled
- B) All levels are full except possibly the last, which is filled from the left
- C) Every node has two children
- D) The last level is filled from the right

**Correct answer:** B

**Explanation:**
Slide 7 distinguishes perfect (every level full) from complete (last level filled from the left).

**Difficulty:** Easy

**Topic:** Trees

**Source:** Lecture 6, slide 7

---

### MCQ-003

**Question:**
With a 0-based array, where is the left child of the node at index i?

**Options:**
- A) 2i
- B) 2i + 1
- C) 2i + 2
- D) i + 1

**Correct answer:** B

**Explanation:**
The 0-based formulas are parent floor((i-1)/2), left child 2i+1 and right child 2i+2.

**Difficulty:** Easy

**Topic:** Array storage

**Source:** Lecture 6, slides 12 to 14

---

### MCQ-004

**Question:**
What is the height of a heap of n nodes?

**Options:**
- A) n
- B) floor(lg n)
- C) n/2
- D) 2 to the n

**Correct answer:** B

**Explanation:**
The levels above the last are full and the last holds at least one node, so h <= lg n and h is an integer.

**Difficulty:** Medium

**Topic:** Height

**Source:** Lecture 6, slide 17

---

### MCQ-005

**Question:**
What does the max-heap property require?

**Options:**
- A) Every parent is greater than or equal to its children
- B) Every left child is smaller than its right sibling
- C) The root is the smallest element
- D) Every leaf is at the same depth

**Correct answer:** A

**Explanation:**
The property is local, and equality is allowed.

**Difficulty:** Easy

**Topic:** Max-heap property

**Source:** Lecture 6, slide 11

---

### MCQ-006

**Question:**
What does MAX-HEAPIFY assume about node i when it is called?

**Options:**
- A) That the whole tree is a heap
- B) That the two subtrees of i are already max-heaps
- C) That i is the root
- D) That i is a leaf

**Correct answer:** B

**Explanation:**
Only the value at i may be wrong, which is why one recursive call is enough.

**Difficulty:** Medium

**Topic:** MAX-HEAPIFY

**Source:** Lecture 6, slide 22

---

### MCQ-007

**Question:**
What is the recurrence for MAX-HEAPIFY, and what does it solve to?

**Options:**
- A) T(n) <= 2T(n/2) + c, giving O(n)
- B) T(n) <= T(2n/3) + Theta(1), giving O(lg n)
- C) T(n) <= T(n-1) + c, giving O(n)
- D) T(n) <= 9T(n/3) + n, giving O(n squared)

**Correct answer:** B

**Explanation:**
A child subtree holds at most 2n/3 nodes in a complete tree, and one recursive call gives the logarithmic answer.

**Difficulty:** Hard

**Topic:** MAX-HEAPIFY

**Source:** Lecture 6, slides 25 and 26

---

### MCQ-008

**Question:**
Where does BUILD-MAX-HEAP start its loop, and why?

**Options:**
- A) At the root, to fix the largest problem first
- B) At the last internal node, working back to the root, so both subtrees are heaps when a node is processed
- C) At the last leaf
- D) At the middle of the array

**Correct answer:** B

**Explanation:**
Every node after floor(n/2) is a leaf, and processing backwards satisfies MAX-HEAPIFY's assumption.

**Difficulty:** Medium

**Topic:** BUILD-MAX-HEAP

**Source:** Lecture 6, slides 30 to 35

---

### MCQ-009

**Question:**
Why is BUILD-MAX-HEAP linear rather than O(n log n)?

**Options:**
- A) Because MAX-HEAPIFY is constant time
- B) Because most nodes are low in the tree: the cost sums to n times the series h/2 to the h, which converges to 2
- C) Because the array is already a heap
- D) Because the loop runs n/2 times

**Correct answer:** B

**Explanation:**
Counting by height instead of counting every call at lg n gives the convergent series and the linear bound.

**Difficulty:** Hard

**Topic:** BUILD-MAX-HEAP

**Source:** Lecture 6, slide 36

---

### MCQ-010

**Question:**
What does each pass of HEAPSORT do?

**Options:**
- A) Sorts the whole heap again
- B) Exchanges the root with the last heap element, shrinks the heap and restores it
- C) Merges two heaps
- D) Doubles the heap size

**Correct answer:** B

**Explanation:**
Each pass fixes one maximum at the end of the array and leaves the rest a heap.

**Difficulty:** Easy

**Topic:** HEAPSORT

**Source:** Lecture 6, slide 41

---

## TRUE_FALSE

### TF-001

**Statement:**
A heap can be stored in an array with no gaps.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Completeness makes the level-by-level order fill the array from the first index.

**Difficulty:** Easy

**Topic:** Trees

**Source:** Lecture 6, slide 7

---

### TF-002

**Statement:**
The max-heap property forbids equality between a parent and its child.

**Correct answer:** False

**Correction:**
Equality is allowed: the property requires the parent to be greater than or equal to the child.

**Explanation:**
Slide 11 shows a tree with 12 over 8 and 12 marked as holding.

**Difficulty:** Easy

**Topic:** Max-heap property

**Source:** Lecture 6, slide 11

---

### TF-003

**Statement:**
MAX-HEAPIFY may need two recursive calls, one for each child.

**Correct answer:** False

**Correction:**
Only one subtree is disturbed by the swap, so one recursive call is enough.

**Explanation:**
That is what turns the recurrence into a single term.

**Difficulty:** Medium

**Topic:** MAX-HEAPIFY

**Source:** Lecture 6, slide 25

---

### TF-004

**Statement:**
BUILD-MAX-HEAP runs in Theta(n).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The sum of h/2 to the h over the heights converges to 2, so the total is linear.

**Difficulty:** Medium

**Topic:** BUILD-MAX-HEAP

**Source:** Lecture 6, slide 36

---

### TF-005

**Statement:**
HEAPSORT is an in-place sort.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
It needs only the input array and a constant amount of extra space.

**Difficulty:** Easy

**Topic:** HEAPSORT

**Source:** Lecture 6, slide 47

---

### TF-006

**Statement:**
HEAPSORT is a stable sort.

**Correct answer:** False

**Correction:**
It is not stable: equal keys can come out in a different relative order from their input order.

**Explanation:**
The deck states in place, not stable as its verdict.

**Difficulty:** Medium

**Topic:** HEAPSORT

**Source:** Lecture 6, slide 47

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Why can a heap be stored in an array with no gaps?

**Model answer:**
Because a heap is always a complete binary tree: every level is full except possibly the last, and the last is filled from the left. Reading such a tree level by level fills an array from the first index with no holes, so a node at index i has its children at fixed indices and the structure needs no pointers or extra memory.

**Key points:**
- Completeness of the shape.
- Level-by-level filling.
- Fixed index arithmetic replaces pointers.

**Difficulty:** Easy

**Topic:** Trees

**Source:** Lecture 6, slide 7

---

### ORAL-002

**Question:**
Give the array formulas for parent, left child and right child, and the height of a heap.

**Model answer:**
Indexing from 0, the parent of i is floor((i-1)/2), the left child 2i+1 and the right child 2i+2. Indexing from 1, the parent is floor(i/2), the left child 2i and the right child 2i+1. The height of a heap of n nodes is floor(lg n), since the levels above the last are full and the last holds at least one node.

**Key points:**
- Both conventions.
- The height result and its reason.

**Difficulty:** Easy

**Topic:** Array storage

**Source:** Lecture 6, slides 12 to 17

---

### ORAL-003

**Question:**
Describe MAX-HEAPIFY and derive its running time.

**Model answer:**
MAX-HEAPIFY assumes both subtrees of node i are heaps and the value at i may be too small. It compares A[i] with its two children, swaps with the larger if that is bigger, and recurses on that child; otherwise it stops. Only one subtree is disturbed, and a child subtree holds at most 2n/3 nodes, so T(n) <= T(2n/3) + Theta(1), which is O(lg n).

**Key points:**
- The assumption and the comparison.
- One recursive call.
- The 2n/3 bound and the logarithmic answer.

**Difficulty:** Medium

**Topic:** MAX-HEAPIFY

**Source:** Lecture 6, slides 22 to 26

---

### ORAL-004

**Question:**
Why is BUILD-MAX-HEAP linear rather than O(n log n)?

**Model answer:**
Because most nodes are low in the tree and cost almost nothing. Counting n/2 calls at up to lg n each is loose. Counting by height, there are at most n/2 to the (h+1) nodes of height h, so the total is bounded by n times the sum of h/2 to the h, and that sum converges to 2. The loop runs from the last internal node back to the root, so each node's subtrees are heaps before it is processed.

**Key points:**
- Why the naive count is loose.
- Counting by height and the convergent series.
- The order of the loop.

**Difficulty:** Hard

**Topic:** BUILD-MAX-HEAP

**Source:** Lecture 6, slides 30 to 36

---

### ORAL-005

**Question:**
Describe HEAPSORT, its cost, and whether it is in place and stable.

**Model answer:**
HEAPSORT builds a max-heap, then for i from n down to 2 exchanges the root with A[i], decrements the heap size and calls MAX-HEAPIFY on the root. Each pass puts one more maximum in its final position. The build is linear and the n-1 passes cost O(lg n) each, so the total is Theta(n log n). It is in place, using no extra array, and it is not stable.

**Key points:**
- Build then repeated extract.
- Theta(n log n).
- In place, not stable.

**Difficulty:** Medium

**Topic:** HEAPSORT

**Source:** Lecture 6, slides 41 to 47

---

### ORAL-006

**Question:**
Why is the maximum of a max-heap always at the root?

**Model answer:**
Because the property says every parent is greater than or equal to its children. Following any path from the root downwards can only give values that are no larger, so the root is at least as large as every node it can reach, and since the tree is connected that is every node in the heap.

**Key points:**
- The local property.
- Any path from the root only decreases.
- Connectivity covers every node.

**Difficulty:** Easy

**Topic:** Max-heap property

**Source:** Lecture 6, slide 11
