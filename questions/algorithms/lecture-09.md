## METADATA

- subject_slug: `algorithms`
- subject_code: `CS332`
- subject_name: `Algorithms`
- lecture_id: `lecture-09`
- lecture_title: `Minimum Spanning Trees - Dr. Amr`

---

## MCQ

### MCQ-001

**Question:**
For a simple undirected graph, what is the largest number of edges in terms of the vertices?

**Options:**
- A) V
- B) V squared / 2
- C) 2V
- D) V log V

**Correct answer:** B

**Explanation:**
Every pair of vertices gives at most one edge, so |E| is O(V squared), which is why lg E = O(lg V).

**Difficulty:** Easy

**Topic:** Graph vocabulary

**Source:** Lecture 9, slide 8

---

### MCQ-002

**Question:**
Which representation uses Theta(V + E) space?

**Options:**
- A) Adjacency matrix
- B) Adjacency list
- C) Incidence matrix
- D) Edge list sorted by weight

**Correct answer:** B

**Explanation:**
An adjacency list stores each vertex's neighbours; a matrix always costs Theta(V squared).

**Difficulty:** Easy

**Topic:** Representations

**Source:** Lecture 9, slide 12

---

### MCQ-003

**Question:**
What does FIND-SET(x) return?

**Options:**
- A) The weight of x's cheapest edge
- B) The set containing x
- C) The parent of x in the tree
- D) The number of elements in x's set

**Correct answer:** B

**Explanation:**
Kruskal uses it to test whether two endpoints are already connected.

**Difficulty:** Easy

**Topic:** Disjoint sets

**Source:** Lecture 9, slide 15

---

### MCQ-004

**Question:**
What does union by rank do?

**Options:**
- A) Attaches the shorter tree under the taller one
- B) Sorts the elements of the set
- C) Compresses every path to the root
- D) Merges the two largest sets first

**Correct answer:** A

**Explanation:**
It keeps the trees shallow, giving O(m lg n) for m operations before path compression is added.

**Difficulty:** Medium

**Topic:** Disjoint sets

**Source:** Lecture 9, slide 17

---

### MCQ-005

**Question:**
What is the running time of m disjoint-set operations with union by rank and path compression?

**Options:**
- A) O(m squared)
- B) O(m alpha(n)), effectively linear
- C) O(m log n) and no better
- D) O(n)

**Correct answer:** B

**Explanation:**
alpha(n) is the inverse Ackermann function, at most 4 for any practical n.

**Difficulty:** Medium

**Topic:** Disjoint sets

**Source:** Lecture 9, slide 19

---

### MCQ-006

**Question:**
How many edges does a spanning tree of a graph on |V| vertices have?

**Options:**
- A) |V|
- B) |V| - 1
- C) |E| - 1
- D) |V| + 1

**Correct answer:** B

**Explanation:**
Every spanning tree of a connected graph has exactly |V| - 1 edges, so only the choice of edges varies.

**Difficulty:** Easy

**Topic:** Spanning trees

**Source:** Lecture 9, slide 20

---

### MCQ-007

**Question:**
What is a light edge for a cut?

**Options:**
- A) Any edge crossing the cut
- B) A minimum-weight edge among those crossing the cut
- C) An edge inside one side of the cut
- D) An edge already in A

**Correct answer:** B

**Explanation:**
The cut theorem says a light edge across a cut that respects A is safe for A.

**Difficulty:** Easy

**Topic:** Cuts

**Source:** Lecture 9, slide 26

---

### MCQ-008

**Question:**
How does Kruskal's algorithm decide whether to add an edge?

**Options:**
- A) It adds every edge that does not create a cycle, checking with FIND-SET
- B) It adds the edge leaving the current tree with the smallest key
- C) It adds the edge with the largest weight
- D) It adds edges in input order

**Correct answer:** A

**Explanation:**
Edges are sorted by weight, and an edge is taken only when its endpoints are in different sets.

**Difficulty:** Easy

**Topic:** Kruskal

**Source:** Lecture 9, slide 28

---

### MCQ-009

**Question:**
What is the running time of Kruskal's algorithm?

**Options:**
- A) O(V squared)
- B) O(E lg E), often written O(E lg V)
- C) O(E)
- D) O(V lg V)

**Correct answer:** B

**Explanation:**
The sort dominates, and lg E = O(lg V) for a connected graph.

**Difficulty:** Medium

**Topic:** Kruskal

**Source:** Lecture 9, slide 31

---

### MCQ-010

**Question:**
How does Prim's algorithm choose the next edge?

**Options:**
- A) The cheapest edge in the whole graph
- B) The cheapest edge leaving the current tree, found by extracting the smallest key
- C) The edge that closes no cycle, in sorted order
- D) A random edge

**Correct answer:** B

**Explanation:**
Each vertex outside the tree keeps a key and a parent, and the smallest key is extracted each step.

**Difficulty:** Easy

**Topic:** Prim

**Source:** Lecture 9, slide 33

---

## TRUE_FALSE

### TF-001

**Statement:**
lg E = O(lg V) for a connected undirected graph.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
E is at most V squared / 2, and the logarithm turns the square into a factor of two.

**Difficulty:** Medium

**Topic:** Graph vocabulary

**Source:** Lecture 9, slide 8

---

### TF-002

**Statement:**
An adjacency matrix answers an edge test in constant time but costs Theta(V squared) space.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That is the trade the deck describes against the adjacency list.

**Difficulty:** Easy

**Topic:** Representations

**Source:** Lecture 9, slide 12

---

### TF-003

**Statement:**
A minimum spanning tree of a graph with distinct edge weights is unique.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
With equal weights different choices can give different trees of the same cost; distinct weights remove the tie.

**Difficulty:** Medium

**Topic:** Spanning trees

**Source:** Lecture 9, slides 20 and 23

---

### TF-004

**Statement:**
A spanning tree of a graph with a cycle has exactly one edge fewer than the graph.

**Correct answer:** False

**Correction:**
A spanning tree always has |V| - 1 edges, whatever the graph's edge count; a graph with one cycle loses one edge to become a tree.

**Explanation:**
The count of edges in a spanning tree depends on the vertices, not on |E|.

**Difficulty:** Medium

**Topic:** Spanning trees

**Source:** Lecture 9, slide 20

---

### TF-005

**Statement:**
Kruskal's algorithm builds one tree from a root, adding the cheapest edge that leaves it.

**Correct answer:** False

**Correction:**
That is Prim's algorithm; Kruskal builds a forest, taking the cheapest edge that joins two different components.

**Explanation:**
Kruskal uses disjoint sets, Prim uses a priority queue of keys.

**Difficulty:** Easy

**Topic:** Kruskal against Prim

**Source:** Lecture 9, slides 28 and 33

---

### TF-006

**Statement:**
Prim's algorithm runs in O(E lg V) with a binary heap.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Each vertex is extracted once and each edge causes at most one key update, each in O(lg V).

**Difficulty:** Medium

**Topic:** Prim

**Source:** Lecture 9, slide 38

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Compare adjacency lists and adjacency matrices, and say which to use when.

**Model answer:**
An adjacency list stores each vertex's neighbours and uses Theta(V + E) space, which suits a sparse graph; testing whether an edge exists means scanning one list. An adjacency matrix is a V by V table using Theta(V squared) space whatever the graph, but an edge test is constant time, which suits a dense graph. For a connected graph lg E = O(lg V), which is why the algorithms' running times are usually written in terms of V.

**Key points:**
- Space and edge-test cost of each.
- Sparse against dense.
- The lg E = O(lg V) identity.

**Difficulty:** Easy

**Topic:** Representations

**Source:** Lecture 9, slide 12

---

### ORAL-002

**Question:**
What does a disjoint-set structure do, and why does Kruskal need one?

**Model answer:**
It maintains a collection of disjoint sets with MAKE-SET, FIND-SET and UNION. Kruskal needs to know, for each edge it considers, whether its two endpoints are already connected, because if they are the edge would close a cycle and must be rejected. FIND-SET answers that in near-constant time once union by rank and path compression are used, giving O(m alpha(n)) for m operations.

**Key points:**
- The three operations.
- The cycle test Kruskal needs.
- The near-constant cost.

**Difficulty:** Medium

**Topic:** Disjoint sets

**Source:** Lecture 9, slides 15 to 19

---

### ORAL-003

**Question:**
Define a spanning tree, its cost, and a minimum spanning tree.

**Model answer:**
A spanning tree of a connected undirected graph is a subgraph that is a tree and contains every vertex; it always has exactly |V| - 1 edges. Its cost is the sum of the weights of its edges. A minimum spanning tree is a spanning tree whose cost is the smallest among all spanning trees of the graph, and it is unique when all edge weights are distinct.

**Key points:**
- Tree plus every vertex.
- |V| - 1 edges.
- Cost as the sum of weights, minimum over all trees.

**Difficulty:** Easy

**Topic:** Spanning trees

**Source:** Lecture 9, slides 20 and 23

---

### ORAL-004

**Question:**
Define a cut, a crossing edge, a light edge and a safe edge, and state the theorem that uses them.

**Model answer:**
A cut is a partition of the vertices into two sets; an edge crosses it when its endpoints are on different sides; a light edge is a minimum-weight crossing edge. An edge is safe for a set A if A plus that edge is still contained in some minimum spanning tree. The theorem: if A is contained in some minimum spanning tree and a cut respects A, then a light edge crossing that cut is safe for A. GENERIC-MST follows by repeatedly adding such an edge.

**Key points:**
- The four definitions.
- The cut theorem.
- GENERIC-MST as its consequence.

**Difficulty:** Medium

**Topic:** Cuts

**Source:** Lecture 9, slides 26 and 27

---

### ORAL-005

**Question:**
Describe Kruskal's algorithm and give its running time.

**Model answer:**
Make a set for each vertex, sort all edges by weight, then walk the sorted list: if an edge's endpoints are in different sets, add it to A and union the sets; otherwise discard it because it would close a cycle. Stop when A has |V| - 1 edges. The sort dominates, giving O(E lg E), often written O(E lg V), with the disjoint-set operations adding only a near-constant factor each.

**Key points:**
- The sort and the walk.
- The FIND-SET cycle test.
- O(E lg E) = O(E lg V).

**Difficulty:** Medium

**Topic:** Kruskal

**Source:** Lecture 9, slides 28 and 31

---

### ORAL-006

**Question:**
Describe Prim's algorithm and compare it with Kruskal's.

**Model answer:**
Prim grows one tree from a root. Each vertex outside the tree has a key, the cheapest known edge to the tree, and a parent. Each step extracts the smallest key, adds that vertex and edge, and relaxes the edges leaving it. With a binary heap it costs O(E lg V). Kruskal builds a forest, sorts all edges and uses disjoint sets; it is simpler and better on sparse graphs, while Prim is better on dense graphs because it never sorts every edge. Both return a minimum spanning tree.

**Key points:**
- The key and parent, and the extraction.
- O(E lg V).
- Which is better on sparse and on dense graphs.

**Difficulty:** Medium

**Topic:** Prim

**Source:** Lecture 9, slides 33 to 38
