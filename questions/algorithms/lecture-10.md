## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-10`
- lecture_title: `Huffman Coding - Dr. Amr`

---

## MCQ

### MCQ-001

**Question:**
What is a codeword?

**Options:**
- A) A unique binary string that represents one character
- B) The number of bits in a file
- C) A character's frequency
- D) The root of a tree

**Correct answer:** A

**Explanation:**
Encoding a file means concatenating the codewords of its characters.

**Difficulty:** Easy

**Topic:** Codewords

**Source:** Lecture 10, slide 7

---

### MCQ-002

**Question:**
How many bits per symbol does a fixed-length code need for an alphabet of k symbols?

**Options:**
- A) k
- B) ceiling(lg k)
- C) log k squared
- D) 2k

**Correct answer:** B

**Explanation:**
Every codeword has the same length, and that length must distinguish k symbols.

**Difficulty:** Easy

**Topic:** Fixed-length codes

**Source:** Lecture 10, slide 7

---

### MCQ-003

**Question:**
What makes a code a prefix code?

**Options:**
- A) Every codeword has the same length
- B) No codeword is a prefix of another codeword
- C) Every codeword starts with 1
- D) The codewords are sorted by frequency

**Correct answer:** B

**Explanation:**
The property lets the decoder stop as soon as the bits read form a codeword.

**Difficulty:** Easy

**Topic:** Prefix codes

**Source:** Lecture 10, slides 10 and 11

---

### MCQ-004

**Question:**
Why is the code {a: 01, b: 010, d: 1} unusable?

**Options:**
- A) It has no codeword for c
- B) a's codeword is a prefix of b's, so a string such as 010010101 can be read more than one way
- C) The codewords are too long
- D) It is not fixed length

**Correct answer:** B

**Explanation:**
Without the prefix property the encoding is ambiguous, however short the codewords are.

**Difficulty:** Medium

**Topic:** Prefix codes

**Source:** Lecture 10, slide 13

---

### MCQ-005

**Question:**
How does Huffman's algorithm build the tree?

**Options:**
- A) By inserting characters in alphabetical order
- B) By repeatedly merging the two nodes of smallest weight
- C) By splitting the most frequent character first
- D) By sorting the characters by codeword length

**Correct answer:** B

**Explanation:**
Each merge creates a node whose weight is the sum of the two, and the last node is the root.

**Difficulty:** Easy

**Topic:** Huffman tree

**Source:** Lecture 10, slide 19

---

### MCQ-006

**Question:**
Why is merging the two least frequent symbols safe?

**Options:**
- A) Because they are rare, so they do not matter
- B) Because they can always be given the two longest codewords as siblings at the deepest level
- C) Because they are always adjacent in the alphabet
- D) Because the tree must be balanced

**Correct answer:** B

**Explanation:**
That argument is the induction step of the optimality proof.

**Difficulty:** Medium

**Topic:** Huffman tree

**Source:** Lecture 10, slide 21

---

### MCQ-007

**Question:**
How is the cost B(T) of a code tree computed?

**Options:**
- A) The number of leaves times the depth of the root
- B) The sum over characters of frequency times codeword length
- C) The number of internal nodes
- D) The sum of all codeword lengths

**Correct answer:** B

**Explanation:**
It is the size of the encoded file, and it is what the construction minimises.

**Difficulty:** Easy

**Topic:** Cost of a code

**Source:** Lecture 10, slide 22

---

### MCQ-008

**Question:**
In the first example, the fixed-length code needs 300 000 bits. How many does the Huffman code need?

**Options:**
- A) 208 000
- B) 224 000
- C) 240 000
- D) 250 000

**Correct answer:** B

**Explanation:**
224 000 bits is a saving of 25.3% over 300 000.

**Difficulty:** Medium

**Topic:** Worked example

**Source:** Lecture 10, slide 24

---

### MCQ-009

**Question:**
With the code a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100, what does the string 0101100 decode to?

**Options:**
- A) abc
- B) bdeaa
- C) adc
- D) cba

**Correct answer:** A

**Explanation:**
0 is a, 101 is b and 100 is c, and no codeword is a prefix of another so the split is unique.

**Difficulty:** Medium

**Topic:** Decoding

**Source:** Lecture 10, slide 24

---

### MCQ-010

**Question:**
What is the running time of HUFFMAN built with a heap of frequencies, and of HUFFMAN-DECODE on m bits?

**Options:**
- A) O(n lg n) and Theta(m)
- B) O(n) and O(m lg m)
- C) O(n squared) and Theta(m squared)
- D) O(n lg n) and O(m lg n)

**Correct answer:** A

**Explanation:**
Each of the n-1 merges does heap work in O(lg n), and decoding reads each bit once.

**Difficulty:** Medium

**Topic:** Running times

**Source:** Lecture 10, slides 29 and 30

---

## TRUE_FALSE

### TF-001

**Statement:**
A prefix code can be decoded without any separator between codewords.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The decoder stops as soon as the bits form a codeword, since no codeword begins another.

**Difficulty:** Easy

**Topic:** Prefix codes

**Source:** Lecture 10, slides 10 and 11

---

### TF-002

**Statement:**
In a variable-length code the most frequent characters should get the longest codewords.

**Correct answer:** False

**Correction:**
The most frequent characters get the shortest codewords, which is what lowers the file size.

**Explanation:**
The cost sums frequency times length, so the largest frequencies must pair with the smallest lengths.

**Difficulty:** Easy

**Topic:** Variable-length codes

**Source:** Lecture 10, slide 7

---

### TF-003

**Statement:**
The Huffman tree is built from the frequencies of the characters in the file.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The frequencies are the weights of the leaves, and the tree is built by merging the two smallest.

**Difficulty:** Easy

**Topic:** Huffman tree

**Source:** Lecture 10, slide 19

---

### TF-004

**Statement:**
Decoding with a Huffman tree needs backtracking when a codeword fails to match.

**Correct answer:** False

**Correction:**
Decoding walks down the tree one bit per step and never backtracks, because the code is a prefix code.

**Explanation:**
Each bit moves one edge, and reaching a leaf ends a character.

**Difficulty:** Medium

**Topic:** Decoding

**Source:** Lecture 10, slide 27

---

### TF-005

**Statement:**
HUFFMAN-DECODE costs Theta(m) for m bits of input.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Each bit is read once and moves the walk one edge down the tree.

**Difficulty:** Easy

**Topic:** Running times

**Source:** Lecture 10, slide 30

---

### TF-006

**Statement:**
With two queues and frequencies already sorted, building the Huffman tree costs Theta(n).

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The two-queue version avoids the heap, and the deck gives Theta(n) as its cost.

**Difficulty:** Medium

**Topic:** Running times

**Source:** Lecture 10, slide 29

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Compare fixed-length and variable-length codes, and give the bit counts the lecture uses.

**Model answer:**
A fixed-length code gives every character the same number of bits, ceiling(lg k) for k symbols, so it cannot exploit the data. A variable-length code gives frequent characters short codewords and rare ones long ones, which shortens the file but only works if the decoder can split the bits unambiguously. The lecture's example needs 300 000 bits with a fixed 3-bit code for a to f and 224 000 with the Huffman code, a 25.3% saving; another compresses 208 bits to 104.

**Key points:**
- The two kinds of code.
- Why variable length needs unambiguous decoding.
- 300 000 against 224 000 bits.

**Difficulty:** Easy

**Topic:** Codewords

**Source:** Lecture 10, slides 7 and 24

---

### ORAL-002

**Question:**
What is a prefix code and why is it necessary?

**Model answer:**
A prefix code has no codeword that is a prefix of another. That property lets the decoder read bits from the left and stop as soon as they match a codeword, because no shorter codeword can be the beginning of a longer one. Without it the code is ambiguous: with {a: 01, b: 010, d: 1} the string 010010101 can be split in more than one way, so it cannot be decoded.

**Key points:**
- The definition.
- Why decoding becomes a single pass.
- The ambiguous example.

**Difficulty:** Medium

**Topic:** Prefix codes

**Source:** Lecture 10, slides 10 to 13

---

### ORAL-003

**Question:**
Describe Huffman's construction and say why the greedy choice is correct.

**Model answer:**
Create a leaf for each character weighted by its frequency, then repeatedly merge the two smallest-weight nodes into a new node whose weight is their sum, until one node remains. Read each codeword off the path from the root to its leaf. The choice is correct because the two least frequent characters can always be placed as the deepest pair of siblings in an optimal code, so merging them costs nothing; repeating the argument gives optimality by induction.

**Key points:**
- The repeated merge of the two smallest.
- Codewords as root-to-leaf paths.
- The exchange argument behind correctness.

**Difficulty:** Hard

**Topic:** Huffman tree

**Source:** Lecture 10, slides 19 to 22

---

### ORAL-004

**Question:**
Compute the cost of a code tree and use it on the lecture's example.

**Model answer:**
B(T) is the sum over characters of frequency times codeword length. For a = 45 with codeword 0, b = 13 with 101, c = 12 with 100, d = 16 with 111, e = 9 with 1101 and f = 5 with 1100, the total is 45x1 + 13x3 + 12x3 + 16x3 + 9x4 + 5x4 = 224 per hundred characters, which is 224 000 bits for the file, 25.3% below the 300 000 of the fixed-length code.

**Key points:**
- The formula.
- The arithmetic per character.
- The comparison with 300 000.

**Difficulty:** Medium

**Topic:** Cost of a code

**Source:** Lecture 10, slide 24

---

### ORAL-005

**Question:**
How does decoding work, and what does it cost?

**Model answer:**
Start at the root with the output empty; for each bit go to the right child if it is 1 and the left child if it is 0; whenever the current node is a leaf, append its character and return to the root. Because the code is a prefix code the walk never needs to backtrack. Decoding m bits costs Theta(m), since each bit moves the walk one edge.

**Key points:**
- The walk and the reset at each leaf.
- No backtracking, because of the prefix property.
- Theta(m).

**Difficulty:** Easy

**Topic:** Decoding

**Source:** Lecture 10, slide 27

---

### ORAL-006

**Question:**
Give the running times of the Huffman procedures.

**Model answer:**
Building the tree with a heap of frequencies costs O(n lg n), since each of the n-1 merges does heap operations in O(lg n). With two queues and the frequencies already sorted it costs Theta(n). Decoding a string of m bits costs Theta(m), because each bit is read once and moves the walk one edge down the tree.

**Key points:**
- O(n lg n) with a heap.
- Theta(n) with two queues on sorted frequencies.
- Theta(m) to decode.

**Difficulty:** Easy

**Topic:** Running times

**Source:** Lecture 10, slides 29 and 30
