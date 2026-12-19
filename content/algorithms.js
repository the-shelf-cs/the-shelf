/* ==========================================================================
   ALGORITHMS
   Ten lectures in the professors' order, then the 2025 midterm paper kept as
   a practice page. Written to the rules in AUTHORING.md. Slide numbers are the
   PDF page numbers, counting the title page as page 1.

     Lecture 1   Lecture 1 - Algorithm - Dr. Elsayed.pdf          56 slides
     Lecture 2   Lecture2_2027.pdf                                 31 slides
     Lecture 3   Chapter 3 - Algorithms D&A - Dr. Elsayed.pdf      book chapter
     Lecture 4   lecture3_2027.pdf                                 22 slides
     Lecture 5   Chapter 5 - Algorithms D&A - Dr. Elsayed.pdf      book chapter
     Lecture 6   Algorithms_Lec1_HeapSort.pdf                      52 slides
     Lecture 7   Algorithms_Lecture2_LinearTimeSort.pdf            49 slides
     Lecture 8   Algorithms_Lecture3_DP_Greedy_v2.pdf              48 slides
     Lecture 9   Algorithms_Lecture4_MST_Phoenix.pdf               46 slides
     Lecture 10  Algorithms_Lecture5_Huffman_Phoenix.pdf           32 slides
     Practice    2025 Midterm Paper                                the paper
   ========================================================================== */
window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["algorithms"] = {
  slug: "algorithms",
  title: "Algorithms",
  subtitle: "Analysis, sorting, recurrences, dynamic programming, greedy algorithms, graphs and Huffman coding.",
  kicker: "Faculty of Computers and Information",
  accent: "#8c3141",
  description:
    "Ten lectures from the Algorithms course, taught by Dr. Elsayed Radwan and Dr. Amr. Analysis and proof by induction, the sorting algorithms with their costs, growth functions and the asymptotic notation, recurrences with merge sort and the Master Theorem, quicksort and selection, heap sort, sorting in linear time, dynamic programming against greedy algorithms, minimum spanning trees, and Huffman coding. Each lecture follows the professor's own order and keeps his wording for his own questions, and the book chapters are used to support the slides rather than replace them. The 2025 midterm paper is available separately as a practice page with the answers marked on the paper.",
  order: 5,

  lectures: [
    /* ================================================================ 1 */
    {
      "title": "Introduction to Algorithms - Dr. Elsayed",
      "summary": "What the course is and how it is graded, proof by induction with the Gaussian and geometric closed forms, the RAM model, input size, running time, worst and average case, and a full cost count of insertion sort that ends at T(n) = c8T + c9n + c10.",
      "bigPicture": "This is the first lecture of the course, taught by Dr. Elsayed Radwan. It does three things: it says what the course is for and how it is graded, it puts the mathematical tool the course leans on all term, proof by induction, in front of you with two worked proofs, and it starts the habit the whole course runs on, counting the primitive steps an algorithm executes and asking how that count grows with the input size. The counting is done once, in full, on insertion sort, and the answer is an expression, T(n) = c8T + c9n + c10, whose shape depends on how many times the inner loop runs. Every later lecture, growth functions, recurrences, quicksort, heaps, sorting in linear time, dynamic programming and greedy, graphs and Huffman coding, is that same question asked about a different algorithm.",
      "sections": [
        {
          "heading": "The course: purpose, textbook, instructor and grading",
          "define": "The course is a **rigorous introduction to the design and analysis of algorithms**. The slides are explicit about what it is not: **not a lab or programming course**, and **not a math course, either**. The textbook is **Introduction to Algorithms** by Cormen, Leiserson, Rivest and Stein, which the slides call the **Big White Book**, with the note that the second edition is now the **Smaller Green Book** and that it is an excellent reference you should own.",
          "explain": "The instructor is **Elsayed Radwan**, with the e-mail address given on slide 3 and office hours on Monday. The grading policy on slide 4 splits the mark into five pieces: **Homework and Participation 5%, Exam 1 10%, Oral Exam 10%, Practical Exam 15%, Final 60%**. Read that list as a statement about where the effort goes: the final alone is worth more than everything else together, so the two mid-course exams and the oral are there to keep you working before it, not to decide the grade on their own.",
          "example": "A student who does no homework, scores 6 out of 10 on Exam 1, 6 on the oral and 9 on the practical carries 0 + 6 + 6 + 13.5 = 25.5 marks into the final out of 40, so the final's 60 marks decide the rest. The 5% for homework is small, but it is the only part of the mark that is free.",
          "connect": "The grading slide is the last administrative slide. From slide 5 onward the lecture is technical, and it begins with the proof technique the course uses whenever it has to show that a claimed running time or a claimed closed form is right.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Component", "Weight"],
              "rows": [
                ["Homework and Participation", "5%"],
                ["Exam 1", "10%"],
                ["Oral Exam", "10%"],
                ["Practical Exam", "15%"],
                ["Final", "60%"]
              ],
              "caption": "The grading policy exactly as slide 4 lists it."
            }
          ]
        },
        {
          "heading": "Proof by induction",
          "define": "Induction rests on two facts. Suppose **S(k) is true for a fixed constant k**, often k = 0, and suppose that **S(n) implies S(n+1) for all n >= k**. Then **S(n) is true for all n >= k**. To prove a claim that S(n) holds for all n >= k, the slides lay out three parts: the **basis**, show the formula is true when n = k; the **inductive hypothesis**, assume the formula is true for an arbitrary n; and the **step**, show the formula is then true for n+1.",
          "explain": "The basis is the seed and the step is the engine. The step never proves any single case by itself; it proves that one true case drags the next one behind it. Because the basis makes case k true and the step turns k into k+1, then k+1 into k+2 and so on without end, every case from k upward is covered. Two rules keep the proof honest: the hypothesis must be assumed for an arbitrary n, not for a particular number, and the step must use that assumption. A step that proves n+1 without ever using the hypothesis is not an induction step.",
          "example": "The course's two proofs are the Gaussian closed form and the geometric closed form. The Gaussian one proves 1 + 2 + 3 + ... + n = n(n+1)/2. The geometric one proves a^0 + a^1 + ... + a^n = (a^(n+1) - 1)/(a - 1) for all a not equal to 1. Both are worked in full below, because both sums come back later: the Gaussian sum is what a loop that runs i times per iteration costs in total, and the geometric sum is what a heap of height h costs when each level is half the size of the one above it.",
          "connect": "Every recurrence solved later in the course is proved correct by induction on n, and the substitution method for recurrences is induction with a guessed answer. The two closed forms proved here are the two sums that appear most often in those proofs.",
          "blocks": [
            {
              "type": "note",
              "title": "Weak induction, strong induction, and the two-base variation",
              "source": "lecture",
              "text": "Slide 9 names three forms. What the two proofs above use is **weak induction**: basis S(k), hypothesis S(n), step to S(n+1). **Strong induction** changes the hypothesis: basis S(0), hypothesis that **S(k) holds for arbitrary k <= n**, step that S(n+1) follows. The third form uses **two bases**, S(0) and S(1), assumes **S(n) and S(n+1)** and proves **S(n+2)**. The third form is the one that fits recurrences such as T(n) = T(n-1) + T(n-2) + c, which is why it is on the slide."
            },
            {
              "type": "formula",
              "title": "Gaussian closed form",
              "source": "lecture",
              "formula": "1 + 2 + 3 + ... + n = n(n + 1) / 2",
              "symbols": [
                { "symbol": "n", "meaning": "The largest integer in the sum; the claim is for every n >= 0." },
                { "symbol": "n(n + 1) / 2", "meaning": "The closed form: the same sum written without the dots." }
              ],
              "measures": "The total of the first n integers, which is also the number of times the body of a doubly nested loop runs when the inner loop runs i times at step i.",
              "when": "Whenever a loop's work per iteration grows by one each time, and whenever a recurrence has to be summed.",
              "example": {
                "steps": [
                  { "text": "Basis. Put n = 0 on both sides.", "math": "0 = 0(0 + 1) / 2 = 0" },
                  { "text": "Inductive hypothesis. Assume the claim holds for an arbitrary n.", "math": "1 + 2 + ... + n = n(n + 1) / 2" },
                  { "text": "Step. Add the next term to both sides.", "math": "1 + 2 + ... + n + (n+1) = n(n+1)/2 + (n+1)" },
                  { "text": "Put the right-hand side over the common denominator 2.", "math": "[n(n+1) + 2(n+1)] / 2" },
                  { "text": "Factor out (n+1).", "math": "(n+1)(n+2) / 2 = (n+1)((n+1) + 1) / 2" }
                ],
                "result": "The last line is the claim with n replaced by n+1, so the step holds and the formula is true for all n >= 0."
              }
            },
            {
              "type": "formula",
              "title": "Geometric closed form",
              "source": "lecture",
              "formula": "a^0 + a^1 + ... + a^n = (a^(n+1) - 1) / (a - 1), for all a != 1",
              "symbols": [
                { "symbol": "a", "meaning": "The constant ratio between consecutive terms; the slide requires a != 1 or the denominator is zero." },
                { "symbol": "n", "meaning": "The highest power in the sum." }
              ],
              "measures": "The total of a geometric series, which is what a recursion tree costs when each level is a fixed fraction of the level above it.",
              "when": "Whenever the number of items per level shrinks or grows by a constant factor, as in the level-by-level cost of a heap or of a divide-and-conquer tree.",
              "example": {
                "steps": [
                  { "text": "Basis. Put n = 0 on both sides.", "math": "a^0 = 1 = (a^1 - 1) / (a - 1)" },
                  { "text": "Inductive hypothesis. Assume the claim holds for an arbitrary n.", "math": "a^0 + a^1 + ... + a^n = (a^(n+1) - 1)/(a - 1)" },
                  { "text": "Step. Add the next power to both sides.", "math": "a^0 + ... + a^n + a^(n+1) = (a^(n+1) - 1)/(a - 1) + a^(n+1)" },
                  { "text": "Put the two terms over a - 1 and collect.", "math": "[a^(n+1) - 1 + a^(n+1)(a - 1)] / (a - 1) = (a^(n+2) - 1)/(a - 1)" }
                ],
                "result": "The last line is the claim with n replaced by n+1, so the step holds."
              }
            }
          ]
        },
        {
          "heading": "Asymptotic performance and the model analysis uses",
          "define": "**Asymptotic performance** is how an algorithm behaves **as the problem size gets very large**, measured in **running time**, **memory and storage requirements**, and also **bandwidth, power requirements and logic gates**. Analysis is performed **with respect to a computational model**, and the course uses a **generic uniprocessor random-access machine (RAM)**, in which **all memory is equally expensive to access**, there are **no concurrent operations**, **all reasonable instructions take unit time except function calls**, and the **word size is constant** unless bits are being manipulated explicitly.",
          "explain": "The RAM model is a deliberate simplification, and the simplifications are what make the arithmetic possible. If reading any memory cell costs the same, an array element and a variable cost the same and no cache has to be modelled. If all reasonable instructions take unit time, a line of code becomes a constant c and a loop becomes a count. The two exceptions are the ones that break the model: a function call is charged separately because of the work behind it, and a bit-level operation is charged separately because the constant word size no longer applies.",
          "example": "The slides give three statements as examples of the same rough cost: `y = m*x + b`, `c = 5/9 * (t - 32)` and `z = f(x) + g(y)`. The first two are unit-cost arithmetic. The third is the exception: the additions and assignments are unit cost, but the two function calls `f` and `g` are not, so its cost is the two calls plus a constant, not one step.",
          "connect": "The model fixes what is being counted. The next question is what the count is a function of, and that is the input size, which is not the same measure for every problem.",
          "blocks": [
            {
              "type": "figure",
              "caption": "An algorithm as the middle of a pipe: an input goes in on the left, the algorithm does the work, and an output comes out on the right. Dr. Elsayed's slide 11.",
              "source": "lecture",
              "sourceNote": "Lecture 1 - Algorithm - Dr. Elsayed, slide 11",
              "html": "<img src=\"assets/algorithms/lecture-01/fig-01.png\" alt=\"An orange labelled Input, a set of gears labelled Algorithm, and a glass of juice labelled Output, with arrows between them\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Input size, running time, worst case and average case",
          "define": "Time and space complexity are **generally a function of the input size**, and **how the input size is characterized depends on the problem**: for **sorting it is the number of input items**, for **multiplication it is the total number of bits**, and for **graph algorithms it is the number of nodes and edges**. **Running time** is the **number of primitive steps that are executed**, and except for the time of executing a function call **most statements roughly require the same amount of time**. The **worst case** gives **an upper bound on running time**, an **absolute guarantee**; the **average case** gives **the expected running time** and is **very useful, but treat with care**, because what is \"average\" depends on the inputs: **random, equally likely inputs** or **real-life inputs**.",
          "explain": "The input-size definition is not a detail. Sorting 1000 numbers and multiplying two 1000-bit numbers both have input size 1000 under the wrong measure, but the multiplication takes far longer because its cost follows the number of bits. Choosing the measure that matches the work is the first decision in any analysis. The same care applies to the case: worst case is a promise, since no input can beat the bound, while average case is a claim about a distribution, and a distribution that does not match real inputs gives a number that is true and useless.",
          "example": "Insertion sort, the lecture's worked example, is linear on an array that is already sorted, because the inner loop body never runs. On an array in reverse order it is quadratic. Between those two the average case depends entirely on which inputs are called equally likely, and the slides leave the average case of insertion sort open with three question marks, which is the honest answer until a distribution is chosen.",
          "connect": "Both cases are properties of the same expression, T(n) = c8T + c9n + c10, with different values of T. The last part of the lecture derives that expression and then reads the two cases off it.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Problem", "Input size is measured by"],
              "rows": [
                ["Sorting", "Number of input items"],
                ["Multiplication", "Total number of bits"],
                ["Graph algorithms", "Number of nodes and edges"]
              ],
              "caption": "Slide 18's three examples of choosing an input-size measure."
            },
            {
              "type": "figure",
              "caption": "Running time against input size for the best case, the average case and the worst case, drawn as three bars per input size. Dr. Elsayed's slide 12.",
              "source": "lecture",
              "sourceNote": "Lecture 1 - Algorithm - Dr. Elsayed, slide 12",
              "html": "<img src=\"assets/algorithms/lecture-01/fig-02.png\" alt=\"A bar chart of Running Time against Input Size for 1000, 2000, 3000 and 4000, with a legend for best case, average case and worst case\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The worked example: insertion sort",
          "define": "`InsertionSort(A, n)` sorts an array of n items in place. The outer loop runs `i = 2 to n`, copies `A[i]` into `key`, sets `j = i - 1`, then a `while` loop runs **while `j > 0` and `A[j] > key`**, moving each larger element one place right with `A[j+1] = A[j]` and decrementing `j`. When the `while` stops, `A[j+1] = key` drops the held element into the hole.",
          "explain": "The invariant the loop maintains is that the part of the array to the left of i is always sorted, and each pass widens that sorted part by one element. The `key` value is lifted out first, which is what creates the hole the larger elements slide into; that is why the assignment at the end is `A[j+1] = key` and not `A[j] = key`, since the loop leaves j one position to the left of the hole.",
          "example": "The slides trace the array 30, 10, 40, 20 from slide 22 to slide 51. With i = 2, key = 10 and j = 1: `A[1] = 30` is greater than 10, so 30 moves to position 2 and j becomes 0; the loop stops and `A[1] = 10`, giving 10, 30, 40, 20. With i = 3, key = 40: `A[2] = 30` is not greater than 40, so the loop never runs and the array stays 10, 30, 40, 20. With i = 4, key = 20: 40 moves right, then 30 moves right, then `A[1] = 10` is not greater than 20 and the loop stops; `A[2] = 20` gives 10, 20, 30, 40 and the sort is done.",
          "connect": "The trace is what makes the count possible, because each line of the code is executed a number of times that the trace shows. The next section attaches a cost to every line and adds them up.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "InsertionSort, as slide 21 prints it",
              "code": "InsertionSort(A, n) {\n  for i = 2 to n {\n     key = A[i]\n     j = i - 1;\n     while (j > 0) and (A[j] > key) {\n          A[j+1] = A[j]\n          j = j - 1\n     }\n     A[j+1] = key\n  }\n}",
              "purpose": "Sort the array A in place, one element at a time, by widening a sorted prefix.",
              "trace": [
                { "step": "Start: the array is 30, 10, 40, 20 and nothing is sorted yet.", "vars": "A = [30, 10, 40, 20]" },
                { "step": "i = 2, key = 10, j = 1. A[1] = 30 > 10, so 30 moves right and j becomes 0.", "vars": "A = [30, 30, 40, 20], j = 0" },
                { "step": "The while stops because j is 0. Drop key into A[j+1].", "vars": "A = [10, 30, 40, 20]" },
                { "step": "i = 3, key = 40, j = 2. A[2] = 30 is not greater than 40, so the while body never runs.", "vars": "A = [10, 30, 40, 20]" },
                { "step": "Drop key into A[3], which already holds it.", "vars": "A = [10, 30, 40, 20]" },
                { "step": "i = 4, key = 20, j = 3. 40 moves right, then 30 moves right; A[1] = 10 is not greater than 20, so the while stops with j = 1.", "vars": "A = [10, 30, 30, 40], j = 1" },
                { "step": "Drop key into A[2]. The array is sorted and the outer loop ends.", "vars": "A = [10, 20, 30, 40]" }
              ],
              "output": "10 20 30 40",
              "why": "Every pass takes one element out of the unsorted part and inserts it where it belongs in the sorted part, so after n-1 passes all n elements are in order. The moves are shifts, not swaps, which is why one element can push a whole run of elements one place to the right.",
              "source": "lecture",
              "sourceNote": "Lecture 1 - Algorithm - Dr. Elsayed, slides 21 to 51"
            },
            {
              "type": "note",
              "title": "Two questions Dr. Elsayed puts on the code slides",
              "source": "lecture",
              "text": "Slide 53 asks, next to the `while` loop, **what is the precondition for this loop**. The answer is that at the top of the loop the elements `A[1..i-1]` are sorted and `key` holds the element that was at `A[i]`, so every element the loop has already passed is greater than `key` and every element it has not reached is still in place. Slide 54 asks **how many times will this loop execute**. The answer is not a single number: it is the quantity T of the next section, between n-1 times when the array is already sorted and n(n-1)/2 times when it is reversed."
            }
          ]
        },
        {
          "heading": "Counting the cost: T(n) = c8T + c9n + c10",
          "define": "Slide 55 attaches an **effort** to every statement. The `for` line costs **c1 n**; `key = A[i]`, `j = i - 1` and `A[j+1] = key` each cost **c(n-1)**; the `while` test costs **c4 T**; the two statements in its body cost **c5 (T - (n-1))** and **c6 (T - (n-1))**; the braces cost 0. Here **T = t2 + t3 + ... + tn**, where **ti is the number of while-expression evaluations for the i-th iteration of the for loop**.",
          "explain": "The count is a bookkeeping exercise, and the only quantity that is not fixed in advance is T. The `while` test is evaluated once more than the body runs, and that extra evaluation happens once per outer iteration, which is why the body costs T - (n-1) while the test costs T. Adding the lines and collecting the constants gives **T(n) = c1 n + c2 (n-1) + c3 (n-1) + c4 T + c5 (T - (n-1)) + c6 (T - (n-1)) + c7 (n-1) = c8 T + c9 n + c10**. The seven original constants have collapsed into three, and the whole question of how fast insertion sort runs has become the question of what T is.",
          "example": "**Best case**, the inner loop body is never executed, so **ti = 1** for every i and **T(n) is a linear function**. **Worst case**, the inner loop body is executed for all previous elements, so **ti = i** and **T(n) is a quadratic function**. **Average case**, the slide writes **???** and stops, because the answer depends on which inputs are called equally likely. The worst case is worth writing out: with ti = i, T = 2 + 3 + ... + n = n(n+1)/2 - 1, which is why the worst case is quadratic in n.",
          "connect": "This is the pattern for the rest of the course: derive an expression whose terms are constants times counts, then find which count grows. Lecture 3 turns the phrase *is a quadratic function* into the formal notation, and Lecture 4 shows what to do when the expression refers to itself, as it does for merge sort.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Statement", "Effort"],
              "rows": [
                ["`for i = 2 to n {`", "c1 n"],
                ["`key = A[i]`", "c2 (n-1)"],
                ["`j = i - 1;`", "c3 (n-1)"],
                ["`while (j > 0) and (A[j] > key) {`", "c4 T"],
                ["`A[j+1] = A[j]`", "c5 (T - (n-1))"],
                ["`j = j - 1`", "c6 (T - (n-1))"],
                ["`}` closing the while", "0"],
                ["`A[j+1] = key`", "c7 (n-1)"],
                ["`}` closing the for", "0"]
              ],
              "caption": "Slide 55's effort table, with T = t2 + t3 + ... + tn and ti the number of while-expression evaluations on the i-th pass."
            },
            {
              "type": "formula",
              "title": "The running time of insertion sort",
              "source": "lecture",
              "formula": "T(n) = c8 T + c9 n + c10",
              "symbols": [
                { "symbol": "T", "meaning": "The total number of while-expression evaluations over the whole sort, t2 + t3 + ... + tn." },
                { "symbol": "c8, c9, c10", "meaning": "Constants collected from the seven line costs c1 to c7." },
                { "symbol": "n", "meaning": "The number of elements to sort." }
              ],
              "measures": "The number of primitive steps insertion sort executes on an input of n elements, as a function of the one quantity that depends on the input's order.",
              "when": "On every input; only the value of T changes from one input to another.",
              "example": {
                "steps": [
                  { "text": "Best case: the array is already sorted, so each while test fails on its first evaluation.", "math": "ti = 1 for all i, T = n - 1" },
                  { "text": "Substituting gives a straight line in n.", "math": "T(n) = c8(n-1) + c9n + c10, linear in n" },
                  { "text": "Worst case: the array is in reverse order, so the i-th pass scans all i-1 earlier elements.", "math": "ti = i, T = 2 + 3 + ... + n = n(n+1)/2 - 1" },
                  { "text": "Substituting gives a quadratic.", "math": "T(n) = c8(n(n+1)/2 - 1) + c9n + c10, quadratic in n" }
                ],
                "result": "Linear in the best case, quadratic in the worst case, and undefined until a distribution is chosen for the average case."
              }
            },
            {
              "type": "note",
              "title": "The animator the lecture points to",
              "source": "lecture",
              "text": "Slide 52 sends the student to an Animator, a Java applet, for watching insertion sort run. The slide gives the address as `http://www.cs.hope.edu/~alganim/animator/Animator.html`. It is printed here as the lecture prints it; the course does not depend on it, since the trace above covers the same ground."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Algorithm", "definition": "A finite sequence of steps that takes an input, performs a computation and produces an output, as the lecture's input-gears-output slide shows." },
        { "term": "Asymptotic performance", "definition": "How an algorithm behaves as the problem size gets very large, in running time, memory and storage, and other resources." },
        { "term": "RAM model", "definition": "The generic uniprocessor random-access machine used for analysis: every memory access equally expensive, no concurrency, all reasonable instructions unit time except function calls, constant word size." },
        { "term": "Primitive step", "definition": "One basic operation whose cost is taken as constant; running time is the number of primitive steps executed." },
        { "term": "Input size", "definition": "The measure a complexity function is written against: items for sorting, bits for multiplication, nodes and edges for graphs." },
        { "term": "Worst case", "definition": "The running time on the most expensive input of size n; an upper bound and an absolute guarantee." },
        { "term": "Average case", "definition": "The expected running time over a stated distribution of inputs; useful only when the distribution matches real inputs." },
        { "term": "Basis", "definition": "The first step of an induction proof: show the claim holds for the starting value k." },
        { "term": "Inductive hypothesis", "definition": "The assumption, inside an induction proof, that the claim holds for an arbitrary n." },
        { "term": "Strong induction", "definition": "Induction whose hypothesis assumes S(k) for every k <= n, not only for n, before proving S(n+1)." },
        { "term": "Gaussian closed form", "definition": "1 + 2 + ... + n = n(n+1)/2, proved by induction on slide 7." },
        { "term": "Geometric closed form", "definition": "a^0 + a^1 + ... + a^n = (a^(n+1) - 1)/(a - 1) for a != 1, proved by induction on slide 8." }
      ],
      "oral": [
        {
          "concept": "State the principle of mathematical induction and name its three parts as the slides set them out.",
          "answer": "If S(k) is true for a fixed constant k, and S(n) implies S(n+1) for all n >= k, then S(n) is true for all n >= k. To prove a claim that way you give the basis, which shows the formula is true when n = k; the inductive hypothesis, which assumes the formula is true for an arbitrary n; and the step, which shows the formula is then true for n+1."
        },
        {
          "concept": "Prove by induction that 1 + 2 + ... + n = n(n+1)/2.",
          "answer": "Basis: for n = 0 both sides are 0. Hypothesis: assume the claim for an arbitrary n. Step: 1 + 2 + ... + n + (n+1) = n(n+1)/2 + (n+1) = [n(n+1) + 2(n+1)]/2 = (n+1)(n+2)/2, which is the claim with n replaced by n+1. So the formula holds for all n >= 0."
        },
        {
          "concept": "What does the RAM model assume, and which two things does it charge separately?",
          "answer": "It assumes a generic uniprocessor random-access machine: all memory is equally expensive to access, there are no concurrent operations, all reasonable instructions take unit time and the word size is constant. The two exceptions are function calls, which cost more than a unit step because of the work behind them, and explicit bit manipulations, where the constant word size no longer applies."
        },
        {
          "concept": "Why is the input size for multiplication measured in bits rather than in numbers?",
          "answer": "Because the work follows the number of digits, not the number of operands. Two 1000-bit numbers are two operands but a thousand bits each, and the cost of multiplying them grows with that bit count. Measuring the input as 2 would describe a problem whose difficulty is invisible in the measure."
        },
        {
          "concept": "Derive T(n) = c8T + c9n + c10 for insertion sort and say what T is.",
          "answer": "Each line is charged its own constant: the for line c1 n, the three single statements c2(n-1), c3(n-1) and c7(n-1), the while test c4 T, and the two body statements c5(T-(n-1)) and c6(T-(n-1)). Adding them gives c1n + c2(n-1) + c3(n-1) + c4T + c5(T-(n-1)) + c6(T-(n-1)) + c7(n-1), which collects into c8T + c9n + c10. T is t2 + t3 + ... + tn, where ti is the number of while-expression evaluations on the i-th pass of the for loop."
        },
        {
          "concept": "From T(n) = c8T + c9n + c10, why is the best case linear and the worst case quadratic?",
          "answer": "In the best case the inner loop body never runs, so each while test fails at once and ti = 1 for every i, making T = n - 1 and leaving T(n) linear in n. In the worst case the inner loop body runs for every earlier element, so ti = i and T = 2 + 3 + ... + n = n(n+1)/2 - 1, which makes T(n) quadratic in n. The average case is left open on the slide as ???, because it depends on which inputs are counted as equally likely."
        }
      ],
      "professorQuestions": [
        {
          "question": "Slide 53, written beside the while loop: what is the precondition for this loop?",
          "answer": "At the top of the while loop the elements A[1..i-1] are sorted and key holds the element that was at A[i], so everything the loop has already passed is greater than key and everything it has not reached is still in place. That precondition is what lets the loop stop as soon as it meets an element that is not greater than key."
        },
        {
          "question": "Slide 54, written beside the closing brace of the for loop: how many times will this loop execute?",
          "answer": "There is no single number; the count is T, the sum of the while-expression evaluations. It is at least n-1, when the array is already sorted and each test fails immediately, and at most n(n-1)/2 in the body, when the array is in reverse order and every earlier element has to be shifted."
        }
      ],
      "professorNote": "Both questions are printed on the code slides of the deck, with no answers given there; the answers above are worked out from the trace that the same deck walks through on slides 22 to 51. The lecture's own grading table, textbook note and induction proofs are reproduced as the slides give them.",
      "recap": [
        "The course is a rigorous introduction to the design and analysis of algorithms, not a lab or programming course and not a math course; the textbook is Cormen, Leiserson, Rivest and Stein, the Big White Book.",
        "Grading is 5% homework and participation, 10% Exam 1, 10% oral, 15% practical and 60% final.",
        "Induction has a basis, an inductive hypothesis and a step; strong induction assumes S(k) for all k <= n, and a third form uses two bases and proves S(n+2).",
        "The Gaussian closed form 1 + 2 + ... + n = n(n+1)/2 and the geometric closed form (a^(n+1) - 1)/(a - 1) are both proved by induction and both come back in later analyses.",
        "Analysis uses the RAM model: equal memory access, no concurrency, unit time per reasonable instruction except function calls, constant word size.",
        "Input size is items for sorting, bits for multiplication, nodes and edges for graphs; running time is the number of primitive steps executed.",
        "Worst case is a guaranteed upper bound; average case is an expectation over a stated distribution and is only as good as that distribution.",
        "Insertion sort's cost is T(n) = c8T + c9n + c10 with T = t2 + ... + tn; best case linear, worst case quadratic, average case left open on the slide."
      ]
    },
    /* ================================================================ 2 */
    {
      "title": "Sorting Algorithms - Dr. Elsayed",
      "summary": "Bubble sort and insertion sort with their code and examples, the simplification that turns a full cost count into an order of growth, the formal definitions of O, Omega and Theta with the proof that insertion sort is O(n squared), then searching: unordered linear search, binary search with its invariant and its log n bound, and simple text search at O(mn).",
      "bigPicture": "Dr. Elsayed's second deck (Lecture2_2027, 31 slides) does four things in a row. It reviews the asymptotic idea from Lecture 1, then teaches two sorting algorithms in full, bubble sort and insertion sort, with their code and a step-by-step example each. It then takes the cost count from Lecture 1 and simplifies it, because the exact constants do not matter and the highest-order term does, which forces the formal definitions of O, Omega and Theta and a proof that insertion sort is O(n squared). The rest of the lecture applies the same counting habit to searching: unordered linear search, binary search with an invariant and a logarithmic bound, and simple text search, which costs O(mn) and is the reason better string algorithms exist. Every one of these algorithms comes back in the following lectures, and the notation defined here is used for the rest of the course.",
      "sections": [
        {
          "heading": "Review: asymptotic performance and running time",
          "define": "**Asymptotic performance** asks how an algorithm behaves **as the problem size gets very large**, in **running time** and in **memory and storage requirements**. The analysis uses the **RAM model**: **all memory equally expensive to access**, **no concurrent operations**, **all reasonable instructions take unit time except function calls**, and a **constant word size unless bits are manipulated explicitly**. **Running time** is the **number of primitive steps executed**, since except for function calls **most statements roughly require the same amount of time**, and the cases are **worst case versus average case**.",
          "explain": "The review is two slides and it is there to fix the vocabulary before the lecture starts counting. Nothing new is added: the model, the definition of running time and the two cases are exactly what Lecture 1 established. What is new is the use the lecture makes of them, which is to compare algorithms rather than to compute exact times.",
          "example": "Bubble sort and insertion sort both sort n numbers and both are quadratic in the worst case, so under this model they cost the same order of growth even though their inner loops do different work. The model is coarse on purpose; it is built to see the order and not the constants.",
          "connect": "With the model restated, the lecture goes straight to the first algorithm, bubble sort, and traces it on the same kind of array that insertion sort was traced on in Lecture 1.",
          "blocks": []
        },
        {
          "heading": "Bubble sort: the stages",
          "define": "**Stage 1** compares **each element except the last one with its neighbour to the right**, and **if they are out of order, swaps them**. That **puts the largest element at the very end**, and **the last element is now in its correct and final place**. **Stage 2** compares **each element except the last two** with its neighbour to the right, which **puts the second largest element next to last** and leaves **the last two elements in their correct and final places**. **Stage 3** does the same **except the last three**, and the process **continues until there are no unsorted elements on the left**.",
          "explain": "Each stage is one sweep from left to right, and each sweep carries the largest remaining element to the end of the unsorted part the way a bubble rises. The reason a stage can stop one place earlier every time is that the elements already parked at the end are final: no later comparison can move them, because every element still to be examined is smaller than they are. After k stages the last k elements are in place, so after n-1 stages all n are.",
          "example": "The slides' example starts from 7, 2, 8, 5, 4. Stage 1 compares 7 with 2 and swaps, giving 2, 7, 8, 5, 4; compares 7 with 8 and does not swap; compares 8 with 5 and swaps, giving 2, 7, 5, 8, 4; compares 8 with 4 and swaps, giving 2, 7, 5, 4, 8. The 8 is now final. Stage 2 works on 2, 7, 5, 4 and leaves 2, 5, 4, 7, 8. Stage 3 leaves 2, 4, 5, 7, 8. Stage 4 confirms 2, 4, 5, 7, 8 and the array is done.",
          "connect": "The code on the next slide is exactly this loop with the shrinking end written as a counting-down variable, and it is the reason the lecture can say the algorithm is quadratic without further argument: there are two nested loops.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Bubble sort on 7, 2, 8, 5, 4: four stages, each sweep pushing the largest remaining element to the right and shrinking the unsorted part by one. Dr. Elsayed's Lecture2_2027, slide 3.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slide 3",
              "html": "<img src=\"assets/algorithms/lecture-02/fig-01.png\" alt=\"Four stage panels for bubble sort on 7, 2, 8, 5, 4, each showing the array after every comparison and swap, with crossed arrows where a swap happens\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Bubble sort: the code",
          "define": "The code uses two loops. The outer one, **`for (stage = a.length - 1; stage > 0; stage--)`**, **counts down** and marks where the unsorted part ends. The inner one, **`for (inner = 0; inner < stage; inner++)`**, **bubbles up**, and inside it **`if (a[inner] > a[inner + 1])`** tests whether the pair is out of order, in which case the three statements **`temp = a[inner]`, `a[inner] = a[inner + 1]`, `a[inner + 1] = temp`** swap them.",
          "explain": "The swap needs the temporary because the first assignment destroys the value the third one needs. The countdown is what makes the algorithm finish: `stage` starts at `a.length - 1` and stops when it reaches 0, so the inner loop runs n-1 times on the first pass, n-2 on the second, and so on down to 1. That sum, (n-1) + (n-2) + ... + 1, is the number of comparisons, which is n(n-1)/2, the quadratic count.",
          "example": "On 7, 2, 8, 5, 4 with `a.length = 5`: stage = 4 makes four comparisons and leaves 2, 7, 5, 4, 8; stage = 3 makes three and leaves 2, 5, 4, 7, 8; stage = 2 makes two and leaves 2, 4, 5, 7, 8; stage = 1 makes one comparison, finds the pair in order, and the loop ends. Ten comparisons in total, which is 5 times 4 divided by 2.",
          "connect": "Bubble sort's comparison count is fixed by n alone, while insertion sort's count depends on the order of the input. That difference is what the next section exploits, since insertion sort can be linear on a sorted array and bubble sort cannot.",
          "blocks": [
            {
              "type": "code",
              "lang": "java",
              "title": "bubbleSort, as slide 4 prints it",
              "code": "void bubbleSort(int[] a) {\n  int stage, inner, temp;\n  for (stage = a.length - 1; stage > 0; stage--) { // counting down\n    for (inner = 0; inner < stage; inner++) {        // bubbling up\n       if (a[inner] > a[inner + 1]) { // if out of order...\n          temp = a[inner];         // ...then swap\n          a[inner] = a[inner + 1];\n          a[inner + 1] = temp;\n       }\n    }\n  }\n}",
              "purpose": "Sort an array by repeated sweeps, shrinking the unsorted part by one element per sweep.",
              "keyPoints": [
                { "code": "stage = a.length - 1; stage > 0; stage--", "text": "The outer loop counts down, so the inner loop's last index shrinks by one every pass." },
                { "code": "inner < stage", "text": "The inner loop stops before the part already final, which is why the total is n(n-1)/2 comparisons." },
                { "code": "temp = a[inner]; ...", "text": "The swap needs a third variable, since the first assignment overwrites the value the last one needs." }
              ],
              "trace": [
                { "step": "stage = 4: four comparisons carry 8 to the end.", "vars": "a = [2, 7, 5, 4, 8]" },
                { "step": "stage = 3: three comparisons carry 7 into place.", "vars": "a = [2, 5, 4, 7, 8]" },
                { "step": "stage = 2: two comparisons carry 5 into place.", "vars": "a = [2, 4, 5, 7, 8]" },
                { "step": "stage = 1: one comparison, already in order.", "vars": "a = [2, 4, 5, 7, 8]" },
                { "step": "stage reaches 0 and the outer loop ends.", "vars": "a = [2, 4, 5, 7, 8]" }
              ],
              "output": "2 4 5 7 8",
              "why": "Each sweep puts one more element in its final place, so n-1 sweeps are enough. The algorithm cannot stop early, because it never checks whether a whole sweep made no swaps; it runs every stage even on an array that is already sorted.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slide 4"
            }
          ]
        },
        {
          "heading": "Insertion sort: inserting into a sorted array",
          "define": "The idea is stated as a sub-problem: **suppose we know how to insert a new element x in its proper place in an already sorted array A of size k, to get a new sorted array of size k+1**. Then **use this to sort the given array A of size n**: **insert A[1] in the sorted array A[0]**, so now **A[0] and A[1] are sorted**; **insert A[2] in the sorted array A[0], A[1]**, so now the first three are sorted; and **continue, inserting A[i] in the sorted array A[0] to A[i-1], until i = n-1**, which is the outer loop.",
          "explain": "The first step of that insertion is spelled out. **Compare x with A[k-1], the last element.** **If x >= A[k-1], make A[k] = x**, since x is then the largest of all the elements. **If x < A[k-1], put A[k] = A[k-1] to create a hole in the k-th position, and put x there.** **Then repeat by comparing x with A[k-2]**, inserting x in its proper place in the sorted subarray A[0] to A[k-1]. **The value x bubbles to the left until it finds an element A[i] such that x >= A[i]**, and **there is no need to compare any more, because all the elements A[0] to A[i] are less than x**.",
          "example": "Slide 6 inserts x = 15 into the sorted array 5, 7, 11, 13, 20, 22. Compare with 22: 15 < 22, so 22 moves right and the array reads 5, 7, 11, 13, 20, 15, 22. Compare with 20: 15 < 20, so 20 moves right and it reads 5, 7, 11, 13, 15, 20, 22. Compare with 13: 15 > 13, so it stops there. The final array is 5, 7, 11, 13, 15, 20, 22, sorted, with 15 in place after three comparisons.",
          "connect": "Lecture 1 traced the same algorithm on an unsorted array; this slide set instead shows the single insertion step in isolation, which is what makes the stop condition obvious. The code follows on slide 8 and is the same loop written with array indices starting at 0.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Inserting x = 15 into the sorted array 5, 7, 11, 13, 20, 22: 22 moves right, then 20 moves right, then the comparison with 13 stops the walk. Dr. Elsayed's Lecture2_2027, slide 7.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slide 7",
              "html": "<img src=\"assets/algorithms/lecture-02/fig-02.png\" alt=\"Three steps of inserting 15 into the sorted array 5, 7, 11, 13, 20, 22, with the message to compare with 22, then 20, then 13 and stop\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Insertion sort: the code and the reversed comparison",
          "define": "The code is `void InsertionSort(int A[], int size)`, with **`for (i = 1; i < size; i++)`** as the outer loop. Inside, **`item = A[i]`** takes the element to insert, and **`for (j = i-1; j >= 0; j--)`** walks left; **`if (item < A[j])`** then **pushes elements down** with **`A[j+1] = A[j]`** and **`A[j] = item`**, and **`else break;`** exits the loop because the element is inserted.",
          "explain": "This version differs from Lecture 1's in one way worth noticing: it writes the item into the array on every shift instead of once at the end, and the slide's own comment says the write **can do this once finally also**. The result is the same and the number of shifts is the same. The comparison direction is what decides the order of the output, and the next slide shows exactly that.",
          "example": "Slide 9 prints the array after every outer iteration, and the trace it produces is the lecture's warning. Starting from 8, 2, 9, 4, 7, 6, 2, 1, 5, the code on that slide tests **`if (item > A[j])`**, the reverse of `item < A[j]`. The printed result is **9, 7, 6, 5, 4, 2, 2, 1**, which is descending, not ascending. The array is fully ordered, just in the wrong direction, because the comparison that decides when to stop was flipped.",
          "connect": "The slide's title, Look at the sorting!, is the whole point: the loop structure was right and the answer was still wrong, because one relational operator was reversed. From here the lecture stops writing algorithms and goes back to counting, with the same insertion sort as the subject.",
          "blocks": [
            {
              "type": "code",
              "lang": "c",
              "title": "InsertionSort as slide 8 prints it",
              "code": "void InsertionSort (int A[ ], int size)\n{\n  int i, j, item;\n  for (i=1; i<size; i++)\n  { /* Insert the element in A[i] */\n       item = A[i] ;\n       for (j = i-1; j >= 0; j--)\n           if (item < A[j])\n           { /* push elements down*/\n               A[j+1] = A[j];\n               A[j] = item ; /* can do this once finally also */\n           }\n          else break; /*inserted, exit loop */\n   }\n}",
              "purpose": "Sort by inserting each element into the sorted prefix, walking left until the right position is found.",
              "keyPoints": [
                { "code": "for (i=1; i<size; i++)", "text": "The prefix A[0..i-1] is sorted before each pass, so the loop starts at the second element." },
                { "code": "if (item < A[j])", "text": "Keep shifting while the element to the left is larger; the moment it is not, the position is found." },
                { "code": "else break;", "text": "Stops the walk as soon as the correct place is reached, which is why a sorted array costs only one comparison per pass." }
              ],
              "trace": [
                { "step": "Array 7, 5, 13, 11, 22, 20. Insert 5 into the sorted part 7.", "vars": "5, 7, 13, 11, 22, 20" },
                { "step": "Insert 13 into 5, 7: it is larger than both, so nothing moves.", "vars": "5, 7, 13, 11, 22, 20" },
                { "step": "Insert 11 into 5, 7, 13: 13 shifts right and 11 stops after 7.", "vars": "5, 7, 11, 13, 22, 20" },
                { "step": "Insert 22 into 5, 7, 11, 13: larger than all, nothing moves.", "vars": "5, 7, 11, 13, 22, 20" },
                { "step": "Insert 20 into 5, 7, 11, 13, 22: 22 shifts right and 20 stops after 13.", "vars": "5, 7, 11, 13, 20, 22" }
              ],
              "output": "5 7 11 13 20 22",
              "why": "Every pass widens the sorted prefix by one element, so after n-1 passes the whole array is sorted. The cost per pass is the number of shifts, which is zero on an already sorted array and i-1 on a reversed one.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slides 8 and 9"
            },
            {
              "type": "note",
              "title": "The descending output on slide 9",
              "source": "interpretation",
              "text": "The trace printed on slide 9 ends **9, 7, 6, 5, 4, 2, 2, 1**, and it does so because that slide's test is `if (item > A[j])` rather than the `if (item < A[j])` of slide 8. Nothing else differs. The slide uses it as a demonstration that the direction of the comparison, not the loop structure, decides whether the sort comes out ascending or descending."
            }
          ]
        },
        {
          "heading": "The simplification: order of growth",
          "define": "The analysis is simplified in two steps: **ignore actual and abstract statement costs**, and take **order of growth** as **the interesting measure**, because **the highest-order term is what counts**. The reason given is that the analysis is **asymptotic**: **as the input size grows larger it is the high order term that dominates**.",
          "explain": "This is the move that makes the rest of the course possible. Lecture 1 produced T(n) = c8T + c9n + c10, where every constant came from a guess about how expensive one line is. Those constants depend on the machine, the compiler and the day, so an expression full of them compares nothing. Keeping only the highest-order term gives a statement that is true on every machine: whatever the constants are, n squared eventually beats n.",
          "example": "Bubble sort's count, n(n-1)/2 = n squared/2 - n/2, has two terms; the n squared term dominates, so the count is quadratic. Insertion sort's worst case has the same shape. The constant one half is dropped, and with it the difference between the two algorithms disappears at this level of detail, which is correct: in the worst case they really do grow at the same rate.",
          "connect": "Dropping the constants needs a way to say *is bounded above by, up to a constant, for large n*, and that is the notation the next two sections define.",
          "blocks": []
        },
        {
          "heading": "Upper bound: big-O",
          "define": "We say **InsertionSort's run time is O(n squared)**, or properly that **its run time is in O(n squared)**, and O is read as **Big-O** or as **order**. In general **a function f(n) is O(g(n)) if there exist positive constants c and n0 such that f(n) <= c g(n) for all n >= n0**. Formally, **O(g(n)) = { f(n) : there exist positive constants c and n0 such that f(n) <= c g(n) for all n >= n0 }**.",
          "explain": "The two constants carry the whole meaning. c is the licence to ignore constant factors, since any fixed multiple is absorbed into it. n0 is the licence to ignore small inputs, where the lower-order terms can still be larger. What remains is a promise about the tail: from n0 onward, c g(n) is always above f(n). That is why O is called an upper bound and why it is a guarantee rather than an average.",
          "example": "The lecture proves insertion sort is O(n squared) directly from the definition. Suppose the run time is **an squared + bn + c**, and if any of a, b and c is negative, replace it with its absolute value. Then **an squared + bn + c <= (a+b+c) n squared + (a+b+c) n + (a+b+c)**, and since n <= n squared for n >= 1, that is **<= 3(a+b+c) n squared for n >= 1**. So take **c' = 3(a+b+c)** and **n0 = 1**, and the definition is satisfied.",
          "connect": "The slide then asks two questions that test whether the definition has been understood: is insertion sort O(n cubed), and is insertion sort O(n)? The answers are below, and they are the reason O is an upper bound and not an exact answer.",
          "blocks": [
            {
              "type": "note",
              "title": "The two questions on the proof slide",
              "source": "lecture",
              "text": "Slide 21 asks **Is InsertionSort O(n cubed)?** and **Is InsertionSort O(n)?** The first answer is yes: n squared is itself O(n cubed) with c = 1 and n0 = 1, so a bound looser than the truth is still a bound. The second answer is no: a quadratic cannot be held below a constant times n for all large n, whatever constant is chosen. So O gives an upper bound, and a true bound is not necessarily a tight one."
            },
            {
              "type": "formula",
              "title": "A polynomial of degree k is O(n to the k)",
              "source": "lecture",
              "formula": "b_k n^k + b_(k-1) n^(k-1) + ... + b_1 n + b_0 is O(n^k)",
              "symbols": [
                { "symbol": "b_i", "meaning": "The coefficient of the i-th power; a_i is its absolute value." },
                { "symbol": "n^k", "meaning": "The highest power present, which is the term that dominates." },
                { "symbol": "c", "meaning": "The sum of the absolute values of the coefficients, which is the constant the definition needs." }
              ],
              "measures": "Which power of n a polynomial grows like, once constants and lower terms are ignored.",
              "when": "Whenever an algorithm's cost comes out as a polynomial, as every nested-loop count does.",
              "example": {
                "steps": [
                  { "text": "Suppose f(n) = b_k n^k + b_(k-1) n^(k-1) + ... + b_1 n + b_0, and let a_i = |b_i|.", "math": "f(n) <= a_k n^k + a_(k-1) n^(k-1) + ... + a_1 n + a_0" },
                  { "text": "For n >= 1 every lower power is at most n^k, so each term can be replaced by a_i n^k.", "math": "f(n) <= n^k (a_k + a_(k-1) + ... + a_0)" },
                  { "text": "The bracket is a constant, so name it c.", "math": "f(n) <= c n^k" }
                ],
                "result": "A polynomial of degree k is O(n^k), which is why 60n squared + 5n + 1 is O(n squared) and the degree alone decides."
              }
            }
          ]
        },
        {
          "heading": "Lower bound and tight bound: Omega and Theta",
          "define": "We say **InsertionSort's run time is Omega(n)**, and in general **a function f(n) is Omega(g(n)) if there exist positive constants c and n0 such that 0 <= c g(n) <= f(n) for all n >= n0**. **A function f(n) is Theta(g(n)) if there exist positive constants c1, c2 and n0 such that c1 g(n) <= f(n) <= c2 g(n) for all n >= n0**, and the theorem on the slide says **f(n) is Theta(g(n)) if and only if f(n) is both O(g(n)) and Omega(g(n))**, with the proof left as *someday*.",
          "explain": "Omega is the mirror of O: the function stays above a multiple of g rather than below one. Theta pins it from both sides at once, which is what a statement like *this algorithm takes Theta(n squared)* means, and it is a stronger claim than either bound alone. The proof of the Omega example is one line: if the run time is **an + b** with **a and b positive**, then **an <= an + b**, so the lower bound holds with c = 1.",
          "example": "Insertion sort is O(n squared) and Omega(n), so it is not Theta(n squared) and not Theta(n) either: it takes different orders of time on different inputs of the same size. That is exactly what a tight bound rules out, and it is why the average case matters for this algorithm while it does not for bubble sort, whose comparison count is fixed by n.",
          "connect": "With the three notations defined the lecture can plot them, which the next block does, and then name the two strict versions, little-o and little-omega.",
          "blocks": [
            {
              "type": "note",
              "title": "What if b is negative in the Omega proof",
              "source": "interpretation",
              "text": "The slide proves an + b is Omega(n) on the assumption that a and b are positive, and then asks **what if b is negative?**. The answer is that the constant changes and the result does not: if b is negative then an + b >= (a/2) n for every n >= 2|b|/a, so the bound still holds, with c = a/2 and n0 = 2|b|/a. The slide leaves the case open; this is the case closed."
            }
          ]
        },
        {
          "heading": "Practical complexity: the charts and the strict notations",
          "define": "The slides plot **f(n) = n, log(n), n log(n), n squared, n cubed and 2 to the n** against n, first with the vertical axis cut at **250**, then at **500**, then at **1000**, then at **5000**, and finally with a **logarithmic vertical axis from 1 to 10 000 000** and a horizontal axis running **1, 4, 16, 64, 256, 1024, 4096, 16384, 65536**. The two remaining notations are defined as: **f(n) is o(g(n)) if for positive constants c and n0, f(n) < c g(n) for all n >= n0**, and **f(n) is omega(g(n)) if c g(n) < f(n) for all n >= n0**.",
          "explain": "The sequence of charts is one argument told five times. At a ceiling of 250 the curves are hard to tell apart, and the exponential has already left the frame while n cubed is just arriving. Raising the ceiling shows the same thing more violently: by the time the axis reaches 5000 the linear and logarithmic curves are flat against the bottom. The final chart rescales the vertical axis logarithmically, which is the only way to show all six on one picture, and even then 2 to the n runs off the right side at n = 64 while n cubed is still at 262 144. The strict notations then say the same thing without pictures: **o is like <, O is like <=, Omega is like >=, omega is like > and Theta is like =**.",
          "example": "Take n = 20. The charts' own functions give n = 20, log n just under 4.3, n log n about 86, n squared = 400, n cubed = 8000 and 2 to the 20 = 1 048 576. The gap between the last two is the point: at n = 20 the exponential is already 131 times the cubic, and every step of n multiplies that gap by 2 while the cubic only grows by a factor of about 1.16.",
          "connect": "The lecture closes by naming what comes next: **solving recurrences by the substitution method and the master theorem**, which is Lecture 4's subject. The sorting algorithms in between, merge sort and quicksort, are the ones whose costs are written as recurrences.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The practical complexity chart: running time against input size for n, log n, n log n, n squared, n cubed and 2 to the n, on a vertical axis that reaches 250. Dr. Elsayed's Lecture2_2027, slide 27.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slide 27",
              "html": "<img src=\"assets/algorithms/lecture-02/fig-03.png\" alt=\"A plot of running time against input size from 1 to 20 for n, log n, n log n, n squared, n cubed and 2 to the n, with n cubed and 2 to the n leaving the top of the frame early\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "source": "lecture",
              "head": ["Notation", "Reads as", "Meaning"],
              "rows": [
                ["o(g(n))", "<", "f(n) < c g(n) for every positive constant c, once n is large enough"],
                ["O(g(n))", "<=", "f(n) <= c g(n) for some positive constant c, once n is large enough"],
                ["Theta(g(n))", "=", "c1 g(n) <= f(n) <= c2 g(n) for some positive constants c1 and c2"],
                ["Omega(g(n))", ">=", "f(n) >= c g(n) for some positive constant c"],
                ["omega(g(n))", ">", "f(n) > c g(n) for every positive constant c, once n is large enough"]
              ],
              "caption": "Slide 30's intuition for the five notations, in the order the comparison signs run."
            }
          ]
        },
        {
          "heading": "Searching: unordered linear search, recursion, and the divide and conquer paradigm",
          "define": "**Searching** is **the process used to find the location of a target among a list of objects**, and **searching an array finds the index of the first element in the array containing that value**. **Unordered linear search** searches an unordered array for a value and **returns its index if the value is found, otherwise -1**: **start with the first element at index 0**, **while there are more elements, if the value is found at the current index return that index, otherwise try the next element**, and **if the value is not found, return -1**. **Recursive algorithms** break **the problem into several subproblems that are the original problem but smaller in size**, and the **divide and conquer** paradigm has three steps: **divide the problem into sub-problems**, **conquer the subproblems by solving them recursively**, and **combine the solved subproblems into the solution**.",
          "explain": "The linear search is the baseline every other search is measured against: in the worst case it inspects all n elements, so it is linear. The recursive definition is the pattern that the rest of the course uses for merge sort, quicksort, binary search and the matrix algorithms, and its three steps are named in that order every time. The slide also lists the recurrence shapes that come out of that pattern: **s(n) = 0 for n = 0 and c + s(n-1) for n > 0**, **s(n) = 0 for n = 0 and n + s(n-1) for n > 0**, **T(n) = c for n = 1 and 2T(n/2) + c for n > 1**, and **T(n) = c for n = 1 and aT(n/b) + cn for n > 1**.",
          "example": "The slides search the unordered array 14, 2, 10, 5, 1, 3, 17, 2 for a value. Looking for 3, the search inspects 14, then 2, then 10, then 5, then 1, then 3 and returns index 5. Looking for 4, it inspects all eight elements, finds nothing and returns -1. There is no shortcut available, because an unordered array gives no reason to skip any element.",
          "connect": "The last of the four recurrence shapes, aT(n/b) + cn, is the general divide-and-conquer form and the one the master theorem will solve. Binary search is the simplest case of it, with a = 1 and b = 2.",
          "blocks": [
            {
              "type": "code",
              "lang": "c",
              "title": "search, the unordered linear search of slide 14",
              "code": "// Searches an unordered array of integers\nint search(int data[], //input: array\n           int size,    //input: array size\n           int value){ //input: search value\n    // output: if found, return index;\n    //          otherwise, return -1.\n    for(int index = 0; index < size; index++){\n         if(data[index] == value)\n             return index;\n       }\n    return -1;\n}",
              "purpose": "Find the index of a value in an unordered array, or report -1 when it is absent.",
              "trace": [
                { "step": "Look for 3 in 14, 2, 10, 5, 1, 3, 17, 2: index 0 holds 14, not 3.", "vars": "index = 0" },
                { "step": "Continue through 2, 10, 5 and 1, none of which is 3.", "vars": "index = 4" },
                { "step": "index 5 holds 3, so the function returns 5.", "vars": "index = 5, return 5" }
              ],
              "output": "5",
              "why": "The loop can stop only when it finds the value or runs out of elements, because an unordered array says nothing about where a value should be. That is why the worst case is n comparisons.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slide 14"
            }
          ]
        },
        {
          "heading": "Binary search: the invariant, the trace and the bound",
          "define": "**Binary search**: **given a value and a sorted array a[], find index i such that a[i] = value, or report that no such index exists**. The **invariant** is that **the algorithm maintains a[lo] <= value <= a[hi]**. The idea is: **choose the middle element A[n/2]**; **if k == A[n/2], we are done**; **if k < A[n/2], search between A[0] and A[n/2 - 1]**; **if k > A[n/2], search between A[n/2 + 1] and A[n-1]**; and **repeat until either k is found or there are no more elements to search**. It **requires fewer comparisons than linear search in the worst case, log2 n instead of n**.",
          "explain": "The invariant is the reason the algorithm is correct: the value, if it is in the array at all, is always inside the window from lo to hi. Every comparison either finds it or moves one end of the window past the middle, so the window shrinks and can never lose the value. The recursion on slide 21 is written with an explicit base case, **if low > high then return null**, then **mid <- (low + high)/2**, a test of **k = key(mid)**, and two recursive calls on **low to mid-1** and **mid+1 to high**. The iterative version on slide 20 keeps `low`, `high` and `mid` as variables and loops **while (high >= low)**, moving `high = mid - 1` or `low = mid + 1` and recomputing `mid = (high + low)/2`.",
          "example": "The slides search for 33 in the 15-element sorted array 6, 13, 14, 25, 33, 43, 51, 53, 64, 72, 84, 93, 95, 96, 97 with indices 0 to 14. First mid is 7, holding 53; 33 < 53, so hi becomes 6. Next mid is 3, holding 25; 33 > 25, so lo becomes 4. Next mid is 5, holding 43; 33 < 43, so hi becomes 4. Next mid is 4, holding 33, and the search ends. Four comparisons for fifteen elements.",
          "connect": "The analysis gives the recurrence **T(n) <= c for n < 2 and T(n/2) + c otherwise**: **each recursive call is at most half the size**. In the worst case, an unsuccessful search, **the recursive calls stop when there are no more candidate items**, so **the maximum number of recursive calls is the smallest integer m such that n/2 to the m < 1**, which gives **m = log n + 1**, a logarithmic function.",
          "blocks": [
            {
              "type": "code",
              "lang": "c",
              "title": "Iterative binary search, as slide 20 prints it",
              "code": "low = 0; high = n - 1; mid = (high + low)/2;\nwhile (high >= low) {\n  if (A[mid] == k) {\n      printf(\"%d is found\\n\", k);\n      break;\n  }\n  if (k < A[mid]) high = mid - 1;\n  else\n      low = mid + 1;\n  mid = (high + low)/2;\n}\nif (high < low) printf(\"%d is not found\\n\", k);",
              "purpose": "Find k in a sorted array by halving the search window until the window is empty or the value is found.",
              "keyPoints": [
                { "code": "while (high >= low)", "text": "The loop continues while the window still holds at least one index." },
                { "code": "high = mid - 1", "text": "When k is smaller, the whole upper half including mid is discarded." },
                { "code": "low = mid + 1", "text": "When k is larger, the whole lower half including mid is discarded." },
                { "code": "if (high < low)", "text": "After the loop, an empty window means the value is not in the array." }
              ],
              "trace": [
                { "step": "Search for 33 in the 15-element array: low = 0, high = 14, mid = 7.", "vars": "A[7] = 53, 33 < 53" },
                { "step": "Discard the upper half.", "vars": "high = 6, mid = 3" },
                { "step": "A[3] = 25, and 33 > 25, so discard the lower half.", "vars": "low = 4, mid = 5" },
                { "step": "A[5] = 43, and 33 < 43, so discard the upper half again.", "vars": "high = 4, mid = 4" },
                { "step": "A[4] = 33, the value is found and the loop breaks.", "vars": "mid = 4" }
              ],
              "output": "33 is found",
              "why": "Every comparison removes half of the remaining candidates, so the number of comparisons is bounded by the number of times n can be halved, which is log2 n plus one. Four comparisons were enough for fifteen elements because 2 to the 4 is 16.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slides 20 and 21"
            },
            {
              "type": "formula",
              "title": "The binary search recurrence and its solution",
              "source": "lecture",
              "formula": "T(n) <= c for n < 2, and T(n/2) + c otherwise",
              "symbols": [
                { "symbol": "c", "meaning": "The constant cost of one comparison and one halving of the window." },
                { "symbol": "T(n/2)", "meaning": "The cost of the search on the half that remains." },
                { "symbol": "m", "meaning": "The number of recursive calls, which is the smallest integer with n/2^m < 1." }
              ],
              "measures": "The number of comparisons binary search makes on an array of n sorted items, in the worst case.",
              "when": "On every binary search, successful or not; the worst case is the unsuccessful one, where the halving continues until the window is empty.",
              "example": {
                "steps": [
                  { "text": "Each call at most halves the window, so after m calls the window holds n/2^m items.", "math": "n / 2^m < 1" },
                  { "text": "Solve for m.", "math": "m > log2 n, so m = log2 n + 1" },
                  { "text": "Check it on the slide's array of 15 elements.", "math": "log2 15 = 3.9, so m = 4, and the trace above used 4 comparisons" }
                ],
                "result": "Binary search is Theta(log n) in the worst case, against Theta(n) for linear search."
              }
            }
          ]
        },
        {
          "heading": "Text searching: the simple algorithm and its O(mn) cost",
          "define": "**Text searching** is **to find within a text t a match for a pattern p**. The lecture lists the ways of interpreting text, pattern and match: **simple text searching, the Rabin-Karp algorithm, the Knuth-Morris-Pratt algorithm, the Boyer-Moore (-Horspool) algorithm, approximate matching and regular expressions**. The assumptions are that **we are searching English documents containing English alphabets and punctuation**, that **p is the pattern and t the source text**, and that **m = |p| and n = |t|**. The **simple text search** is **the simplest to implement**: **compare t against p letter by letter until a match or the end of the text is found**.",
          "explain": "The algorithm is written out on slide 23 as `SimpleTextSearch(TXT, p)`: **M <- p.length**, **N <- TXT.length**, **i <- 0**, then **while i + M <= N** set **j <- 0** and **while TXT[i + j] = p[j]** increment j, **if j >= M then return i**; after the inner loop **i <- i + 1**, and **return -1** at the end. The cost follows directly: **the algorithm runs in O(mn) since for each character in t we need to start matching with p until a mismatch or until the end of the text**, and **for large documents and long patterns this can be really slow**, which is what the question on the slide, **can we do better than this?**, is asking.",
          "example": "The slides search for the pattern 001 in the text 010001. The pattern is placed at i = 0, where the first character 0 matches and the second, 1 against 0, does not, so j = 1 and the placement fails. It is placed at i = 1, where 0 against 1 fails at once. It is placed at i = 2, where 0 matches, 0 matches and 1 matches, so j reaches 3 and the search returns 2. The three placements cost 1, 1 and 3 comparisons: seven in total for a four-character search.",
          "connect": "This closes the lecture's treatment of searching and opens the door to the next lecture, which asks how costs like these are written and compared formally. The lecture's own Up Next slide names **solving recurrences by the substitution method and the master theorem**.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "SimpleTextSearch, as slide 23 writes it",
              "code": "Algorithm SimpleTextSearch(TXT, p)\nInput   A text TXT and pattern p of alphabets\nOutput  an index i where p is found in TXT or -1 as not found\n\nM <- p.length\nN <- TXT.length\ni <- 0\nWhile i + M <= N do\n    j <- 0\n    While TXT[i + j] = p[j] do\n        j <- j + 1\n        If j >= M then\n            Return i\n    i <- i + 1\nReturn -1",
              "purpose": "Find the first position where the pattern p occurs in the text TXT.",
              "trace": [
                { "step": "p = 001, TXT = 010001, M = 3, N = 6, i = 0.", "vars": "i = 0, j = 0" },
                { "step": "TXT[0] = 0 matches p[0]; TXT[1] = 1 does not match p[1] = 0, so the inner loop ends.", "vars": "i = 0, j = 1" },
                { "step": "i becomes 1; TXT[1] = 1 does not match p[0] = 0.", "vars": "i = 1, j = 0" },
                { "step": "i becomes 2; TXT[2..4] = 0, 0, 1 matches p completely, so j reaches 3.", "vars": "i = 2, j = 3" },
                { "step": "j >= M, so the algorithm returns the index i.", "vars": "return 2" }
              ],
              "output": "2",
              "why": "Every placement is a fresh comparison from the pattern's first character, so a failed match near the end of the pattern throws away work already done. That is the inefficiency the later algorithms in the list, Knuth-Morris-Pratt and Boyer-Moore, are built to avoid.",
              "source": "lecture",
              "sourceNote": "Lecture2_2027, slides 22 to 24"
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Bubble sort", "definition": "A sort that repeatedly sweeps the array comparing each element with its right neighbour and swapping when they are out of order, so the largest remaining element reaches the end on each stage." },
        { "term": "Insertion sort", "definition": "A sort that widens a sorted prefix by inserting each new element into its proper place, shifting larger elements right until the right position is found." },
        { "term": "Order of growth", "definition": "The highest-order term of a cost function, which is the part that decides behaviour as the input grows and the only part asymptotic analysis keeps." },
        { "term": "Big-O", "definition": "f(n) is O(g(n)) when positive constants c and n0 exist with f(n) <= c g(n) for all n >= n0; an upper bound." },
        { "term": "Omega", "definition": "f(n) is Omega(g(n)) when positive constants c and n0 exist with 0 <= c g(n) <= f(n) for all n >= n0; a lower bound." },
        { "term": "Theta", "definition": "f(n) is Theta(g(n)) when positive constants c1, c2 and n0 exist with c1 g(n) <= f(n) <= c2 g(n) for all n >= n0; a tight bound, and equivalent to being both O and Omega of g." },
        { "term": "Little-o", "definition": "f(n) is o(g(n)) when f(n) < c g(n) for every positive constant c once n is large enough; a strictly smaller order of growth." },
        { "term": "Little-omega", "definition": "f(n) is omega(g(n)) when c g(n) < f(n) for every positive constant c once n is large enough; a strictly larger order of growth." },
        { "term": "Divide and conquer", "definition": "The paradigm with three steps: divide the problem into sub-problems, conquer them recursively, and combine the solutions." },
        { "term": "Linear search", "definition": "Searching an unordered array element by element, returning the index of the first match or -1." },
        { "term": "Binary search", "definition": "Searching a sorted array by comparing with the middle element and discarding half the candidates, maintaining a[lo] <= value <= a[hi]." },
        { "term": "Simple text search", "definition": "Comparing a pattern against every position of a text character by character until a match or the end of the text; O(mn)." }
      ],
      "oral": [
        {
          "concept": "Describe bubble sort stage by stage and say why each stage can stop one element earlier.",
          "answer": "Stage 1 compares every element except the last with its right neighbour and swaps when they are out of order, which carries the largest element to the end and makes that position final. Stage 2 does the same but stops two from the end, leaving the two largest in place. Stage 3 stops three from the end, and so on until nothing unsorted remains on the left. Each stage can stop earlier because the elements already parked at the end are final: every element still to be compared is smaller than they are, so no later comparison can move them."
        },
        {
          "concept": "Write the bubble sort loops and give the exact number of comparisons it makes.",
          "answer": "The outer loop is `for (stage = a.length - 1; stage > 0; stage--)` and the inner is `for (inner = 0; inner < stage; inner++)`, with a swap inside when `a[inner] > a[inner + 1]` using a temporary variable. The inner loop runs n-1 times, then n-2, down to 1, so the number of comparisons is (n-1) + (n-2) + ... + 1 = n(n-1)/2, which is quadratic."
        },
        {
          "concept": "Explain the single insertion step that insertion sort is built from.",
          "answer": "Compare x with the last element A[k-1]. If x >= A[k-1], put A[k] = x, since x is then the largest. If x < A[k-1], move A[k-1] to A[k] to create a hole and continue comparing x with A[k-2] and so on. x moves left until it meets an element A[i] with x >= A[i], and at that point no further comparison is needed, because everything at or before A[i] is smaller than x. Then x goes into the hole."
        },
        {
          "concept": "State the definition of big-O and prove that insertion sort is O(n squared).",
          "answer": "f(n) is O(g(n)) if there exist positive constants c and n0 such that f(n) <= c g(n) for all n >= n0. Suppose the run time is an squared + bn + c, replacing any negative constant by its absolute value. Then an squared + bn + c <= (a+b+c)n squared + (a+b+c)n + (a+b+c) <= 3(a+b+c)n squared for n >= 1, since n <= n squared. So c' = 3(a+b+c) and n0 = 1 satisfy the definition."
        },
        {
          "concept": "Is insertion sort O(n cubed)? Is it O(n)? Justify both answers.",
          "answer": "It is O(n cubed), because n squared is O(n cubed) with c = 1 and n0 = 1, and a valid upper bound does not have to be tight. It is not O(n), because no constant c can hold a quadratic below c n for all large n. So O gives a bound from above and not an exact rate."
        },
        {
          "concept": "State the binary search invariant, trace a search, and derive its logarithmic bound.",
          "answer": "The invariant is a[lo] <= value <= a[hi], so the value stays inside the window while the window shrinks. Searching for 33 in 6, 13, 14, 25, 33, 43, 51, 53, 64, 72, 84, 93, 95, 96, 97: mid 7 holds 53 so hi becomes 6; mid 3 holds 25 so lo becomes 4; mid 5 holds 43 so hi becomes 4; mid 4 holds 33 and the search ends after four comparisons. The recurrence is T(n) <= c for n < 2 and T(n/2) + c otherwise, and the number of calls is the smallest m with n/2^m < 1, so m = log2 n + 1."
        },
        {
          "concept": "Why does simple text search cost O(mn), and what does the lecture say about doing better?",
          "answer": "Because for each of the n positions in the text the algorithm may compare up to m characters before it finds a mismatch or a match, so the worst case multiplies the two lengths. For large documents and long patterns the slide calls this really slow and asks whether it can be done better, which is the question the Knuth-Morris-Pratt, Boyer-Moore, Rabin-Karp and regular expression methods on the same slide answer."
        }
      ],
      "professorQuestions": [
        {
          "question": "Slide 21, after the proof that insertion sort is O(n squared): is InsertionSort O(n cubed)? Is InsertionSort O(n)?",
          "answer": "O(n cubed) yes, because a quadratic is bounded above by n cubed and the definition only asks for some constant and some n0. O(n) no, because a quadratic cannot stay below a multiple of n for all large n. The pair of questions shows that O states a bound, not the tightest bound."
        },
        {
          "question": "Slide 26, in the proof that an + b is Omega(n): what if b is negative?",
          "answer": "The bound still holds with a smaller constant. If b < 0 then an + b >= (a/2)n for all n >= 2|b|/a, so c = a/2 and n0 = 2|b|/a make the definition true. The slide assumes a and b positive to keep the one-line proof short."
        },
        {
          "question": "Slide 9, titled Look at the sorting!: what does the printed trace show?",
          "answer": "It shows the array coming out in descending order, 9, 7, 6, 5, 4, 2, 2, 1, because that slide's test is `if (item > A[j])` instead of slide 8's `if (item < A[j])`. The loop structure is unchanged, so the demonstration isolates the comparison as the thing that decides ascending or descending."
        },
        {
          "question": "Slide 24, at the end of simple text search: can we do better than this?",
          "answer": "Yes. The O(mn) cost comes from restarting the comparison at the pattern's first character after every failed placement, which throws away characters already matched. Knuth-Morris-Pratt keeps that information in a failure function, Boyer-Moore skips characters using a right-to-left comparison, and Rabin-Karp compares hashes instead of characters. The lecture only names them; the course does not derive them."
        }
      ],
      "professorNote": "The lecture's questions are printed on its slides without answers, and are reproduced here with the answers worked out. Slide 9's descending trace and slide 26's negative-b case are both marked as interpretation in the lecture, since the slides raise them without closing them.",
      "recap": [
        "Asymptotic performance measures behaviour as the input grows, in running time and in memory, under the RAM model restated at the start of the lecture.",
        "Bubble sort sweeps repeatedly, parking the largest remaining element at the end of each sweep, with an inner loop that shortens by one every pass and n(n-1)/2 comparisons in total.",
        "Insertion sort widens a sorted prefix by inserting each element, comparing with the last element first and stopping as soon as the element to the left is not larger.",
        "Slide 9's trace comes out descending because its test is `item > A[j]` rather than `item < A[j]`; the comparison direction, not the loop, decides the order.",
        "The analysis drops statement costs and keeps the highest-order term, because the analysis is asymptotic and that term dominates.",
        "f(n) is O(g(n)) when f(n) <= c g(n) beyond some n0; insertion sort is O(n squared) with c' = 3(a+b+c) and n0 = 1, and a polynomial of degree k is O(n to the k).",
        "Omega is the lower bound and Theta pins a function from both sides; f is Theta(g) exactly when it is both O(g) and Omega(g).",
        "Binary search keeps a[lo] <= value <= a[hi], halves the window each comparison, and costs m = log2 n + 1 calls in the worst case.",
        "Simple text search compares the pattern at every position of the text, costs O(mn), and is the baseline the string-matching algorithms on slide 22 improve on."
      ]
    },
    /* ================================================================ 3 */
    {
      "title": "Growth Functions and Asymptotic Performance - Dr. Elsayed",
      "summary": "The book's Chapter 3 in full: why order of growth is the measure that matters, the formal definitions of Theta, O and Omega with their three graphs, the worked examples on 3log n + log log n, 1/2n squared minus 3n, 60n squared + 5n + 1 and lg n factorial, the cautions about huge constants and about reading O as a tight bound, polynomials of degree k, log bases, little-oh and little-omega, the table of functions ordered by growth rate, and the potential function behind amortized analysis.",
      "bigPicture": "Dr. Elsayed's book Chapter 3 is the reference the course uses for the notation, and this lecture follows it section by section. It starts from the argument that an exact running time is not worth computing, because the constants and the lower-order terms are swamped by the input size, and it turns that argument into three formal definitions, Theta, O and Omega, each with a graph. It then does the arithmetic those definitions require on four worked examples, states the theorem that ties Theta to the other two, and warns about the two ways the notation misleads: a hidden constant can be enormous, and O by itself promises nothing about tightness. The last part orders the standard functions by growth rate and introduces the potential function that amortized analysis uses. The lecture's opening slides from lecture3_2027 repeat the definitions and two of the examples, which is why this chapter and that deck are studied together.",
      "sections": [
        {
          "heading": "Why the order of growth is the measure that matters",
          "define": "**The order of growth of the running time of an algorithm gives a simple characterization of the algorithm's efficiency and allows us to compare the relative performance of alternative algorithms.** Once the input size n becomes large enough, insertion sort, whose worst-case running time is **Theta(n squared)**, becomes slow. **Although we can sometimes determine the exact running time of an algorithm, as we did for insertion sort, the extra precision is not usually worth the effort of computing it**, because **for large enough inputs the multiplicative constants and lower-order terms of an exact running time are dominated by the effects of the input size itself**. When **input sizes are large enough to make only the order of growth relevant, we are studying the asymptotic efficiency of algorithms**: how the running time increases with the size of the input **in the limit, as the size of the input increases without bound**. **Usually, an algorithm that is asymptotically more efficient will be the best choice for all but very small inputs.**",
          "explain": "The chapter's argument is an economic one. An exact running time such as c8T + c9n + c10 from Lecture 1 contains constants that depend on the machine, the compiler and the programmer, so it does not travel: the same algorithm measured elsewhere gives a different expression. The order of growth does travel, because it says what happens as n grows without bound, and there the constants stop mattering. The price is that the comparison is only guaranteed for large inputs, which the chapter accepts and states plainly.",
          "example": "Insertion sort against merge sort is the comparison the course keeps returning to. Insertion sort is Theta(n squared) and merge sort is Theta(n log n). For small arrays insertion sort is often faster, because its constant is small and merge sort pays for the extra array and the recursion. As n grows the n log n term wins regardless of the constants, and that is the only claim the notation makes.",
          "connect": "The rest of the chapter exists to make the phrase **order of growth** precise. That needs notation, and the notation needs the three definitions that follow.",
          "blocks": []
        },
        {
          "heading": "Theta notation: the asymptotically tight bound",
          "define": "For a given function g(n), **Theta(g(n)) denotes the set of functions Theta(g(n)) = { f(n) : there exist positive constants c1, c2 and n0 such that 0 <= c1 g(n) <= f(n) <= c2 g(n) for all n >= n0 }**. **A function f(n) belongs to the set Theta(g(n)) if there exist positive constants c1 and c2 such that it can be inserted between c1 g(n) and c2 g(n) for sufficiently large n.** Because Theta(g(n)) is a set, the book writes **f(n) = Theta(g(n))** instead of saying f(n) is a member, and calls that **an abuse of equality to denote set membership**. When f(n) = Theta(g(n)), **g(n) is an asymptotically tight bound for f(n)**.",
          "explain": "Two constants, one below and one above, is what makes the bound tight: f is trapped in a corridor whose width is a constant factor of g. That is a stronger statement than either bound alone, and it is the one people usually mean when they say an algorithm *is* O of something. The book adds a condition that is easy to miss: **the definition of Theta(g(n)) requires that every member f(n) be asymptotically nonnegative**, that is, nonnegative whenever n is sufficiently large, and **consequently g(n) itself must be asymptotically nonnegative, or else the set Theta(g(n)) is empty**. Every function used inside the notation is therefore assumed asymptotically nonnegative.",
          "example": "To say 3n squared + 5n is Theta(n squared) is to claim constants c1, c2 and n0 with c1 n squared <= 3n squared + 5n <= c2 n squared beyond n0. Taking c1 = 3 and c2 = 8 works from n0 = 1, since 3n squared <= 3n squared + 5n and 3n squared + 5n <= 8n squared whenever 5n <= 5n squared, which is true for n >= 1.",
          "connect": "Theta traps the function from both sides. The next two definitions take one side each, and their graphs sit next to Theta's in the book's Figure 2.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The book's Figure 2: three graphs of f(n) and g(n). In (a) f(n) = Theta(g(n)), trapped between c1 g(n) and c2 g(n) from n0 onward; in (b) f(n) = O(g(n)), below c g(n); in (c) f(n) = Omega(g(n)), above c g(n). Chapter 3, Figure 2.",
              "source": "lecture",
              "sourceNote": "Chapter 3 - Algorithms D&A - Dr. Elsayed, Figure 2",
              "html": "<img src=\"assets/algorithms/lecture-03/fig-01.png\" alt=\"Three graphs: (a) f(n) between c1 g(n) and c2 g(n) for f(n) = Theta(g(n)); (b) f(n) below c g(n) for f(n) = O(g(n)); (c) f(n) above c g(n) for f(n) = Omega(g(n)), each with n0 marked\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "O notation: the upper bound",
          "define": "**O-notation gives an upper bound for a function to within a constant factor.** We write **f(n) = O(g(n))** if **there are positive constants n0 and c such that, to the right of n0, the value of f(n) always lies on or below c g(n)**. Formally, **O(g(n)) = { f(n) : there exist positive constants c and n0 such that 0 <= f(n) <= c g(n) for all n >= n0 }**.",
          "explain": "Only the upper constant survives, so O says less than Theta and is easier to prove. That ease is exactly the danger the chapter warns about later: an upper bound that is not tight is still a true statement, so *insertion sort is O(n cubed)* is correct, and useless if what you wanted to know was how fast it really is.",
          "example": "A quadratic is O(n squared) with c = 1 and n0 = 1 when its coefficients are at most 1, and O(n cubed) as well, with the same constants. Both statements are true at once, and only one of them is worth writing down.",
          "connect": "O is the upper half of Theta. Omega supplies the lower half, and the theorem at the end of this section shows the two together are exactly Theta.",
          "blocks": []
        },
        {
          "heading": "Omega notation: the lower bound",
          "define": "**Omega-notation gives a lower bound for a function to within a constant factor.** We write **f(n) = Omega(g(n))** if **there are positive constants n0 and c such that, to the right of n0, the value of f(n) always lies on or above c g(n)**. Formally, **Omega(g(n)) = { f(n) : there exist positive constants c and n0 such that 0 <= c g(n) <= f(n) for all n >= n0 }**. When we say that the running time, with no modifier, of an algorithm is Omega(g(n)), **we mean that no matter what input of size n is chosen for each value of n, the running time on that input is at least a constant times g(n), for sufficiently large n**.",
          "explain": "That last sentence is the part students miss. Omega without a modifier is a statement about every input, not about the best one: no input of size n can make the algorithm cheaper than a constant times g(n). It is the mirror image of the worst-case reading of O, and the pair of them is what makes Theta meaningful.",
          "example": "Bubble sort makes n(n-1)/2 comparisons on every input of size n, so its running time is Omega(n squared) as well as O(n squared), and therefore Theta(n squared). Insertion sort is Omega(n), because a sorted array costs a linear number of steps, and it is not Omega(n squared).",
          "connect": "With all three defined, the chapter states the theorem that connects them and then spends the rest of its space on examples and cautions.",
          "blocks": [
            {
              "type": "note",
              "title": "The theorem that ties the three together",
              "source": "lecture",
              "text": "**For any two functions f(n) and g(n), f(n) = Theta(g(n)) if and only if f(n) = O(g(n)) and f(n) = Omega(g(n)).** The book states it on page 40 and does not prove it there; the proof is the two definitions read side by side, since the corridor c1 g(n) <= f(n) <= c2 g(n) is exactly the upper bound f(n) <= c2 g(n) together with the lower bound c1 g(n) <= f(n)."
            }
          ]
        },
        {
          "heading": "Worked examples: proving a bound from the definition",
          "define": "The chapter's examples are all of one form: **determine positive constants c1, c2 and n0 such that the inequalities of the definition hold for all n >= n0**. The two examples repeated on lecture3_2027's opening slides are **1/2 n squared - 3n = Theta(n squared)**, with **c1 = 1/14, c2 = 1/2 and n0 = 7**, and **lg n! = Theta(n lg n)**, proved in two halves. The chapter adds **3 log n + log log n = Omega(log n)**, **2n + 3 lg n = O(n)** since **lg n < n for all n > 1**, and **60 n squared + 5n + 1 = Theta(n squared)** with **c1 = 66 and c2 = 60**.",
          "explain": "The method is always the same three moves: write the inequality the definition demands, divide by the dominant term to turn it into a statement about constants, then choose constants that make the statement true and read off the smallest n0 that works. The constants are not unique and the chapter says so: **other choices for the constants exist, but the important thing is that some choice exists**, and the constants **depend on the function** being bounded, so a different function in Theta(n squared) usually needs different ones.",
          "example": "For 1/2 n squared - 3n the definition asks for **c1 n squared <= 1/2 n squared - 3n <= c2 n squared**, and dividing by n squared gives **c1 <= 1/2 - 3/n <= c2**. The right-hand inequality holds for every n > 1 with **c2 = 1/2**. The left-hand inequality holds for every n >= 7 with **c1 <= 1/14**, since at n = 7 the quantity 1/2 - 3/7 is 1/14. So c1 = 1/14, c2 = 1/2 and n0 = 7 verify the claim.",
          "connect": "The same technique proves the two facts the course uses constantly: a polynomial's degree decides its Theta class, and lg n! is Theta(n lg n). Both are below, and both are used in the analysis of comparison sorting in Lecture 7.",
          "blocks": [
            {
              "type": "formula",
              "title": "lg n! = Theta(n lg n)",
              "source": "lecture",
              "formula": "lg(n!) = lg n + lg(n-1) + ... + lg 2 + lg 1 = Theta(n lg n)",
              "symbols": [
                { "symbol": "lg", "meaning": "The logarithm base 2." },
                { "symbol": "n!", "meaning": "The factorial, whose logarithm is the sum of the logarithms of 1 to n." },
                { "symbol": "n lg n", "meaning": "The tight bound: both an upper and a lower bound up to constant factors." }
              ],
              "measures": "The growth of the logarithm of n factorial, which is the number of comparisons a comparison sort needs in the worst case, and the size of the recursion tree in several later analyses.",
              "when": "Whenever a count of the form lg 1 + lg 2 + ... + lg n appears, which is any analysis of a decision tree with n! leaves.",
              "example": {
                "steps": [
                  { "text": "Upper bound: since lg is an increasing function, every term of the sum is at most lg n.", "math": "lg(n!) <= lg n + lg n + ... + lg n = n lg n, so lg(n!) = O(n lg n)" },
                  { "text": "Lower bound: for n >= 4, drop the terms below lg(n/2).", "math": "lg(n!) >= lg(n) + lg(n-1) + ... + lg(n/2)" },
                  { "text": "Every remaining term is at least lg(n/2), and there are about n/2 of them.", "math": "lg(n!) >= (n/2) lg(n/2) = (n/2)(lg n - 1)" },
                  { "text": "For n >= 4, lg n >= 2, so (n/2)(lg n - 1) >= (n/4) lg n.", "math": "lg(n!) >= (n/4) lg n, so lg(n!) = Omega(n lg n)" }
                ],
                "result": "lg(n!) is both O(n lg n) and Omega(n lg n), so it is Theta(n lg n)."
              }
            },
            {
              "type": "note",
              "title": "60n squared + 5n + 1 = Theta(n squared), both halves at once",
              "source": "lecture",
              "text": "The chapter proves the upper and lower halves separately and then invokes the theorem. Upper: **60n squared + 5n + 1 <= 60n squared + 5n squared + n squared = 66n squared for all n > 1**, so take **c2 = 66 and n0 = 1**. Lower: **60n squared + 5n + 1 >= 60n squared for all n > 1**, so take **c1 = 60 and n0 = 1**. Since both hold, **60n squared + 5n + 1 = Theta(n squared)**. The trick in the upper half is replacing 5n by 5n squared and 1 by n squared, which is legal for n >= 1 and turns three terms into one."
            }
          ]
        },
        {
          "heading": "Cautions: what the notation hides and what it does not promise",
          "define": "The chapter's warnings come in three parts. **The lower-order terms of an asymptotically positive function can be ignored in determining asymptotically tight bounds, because they are insignificant for large n: a tiny fraction of the highest-order term is enough to dominate them.** **The coefficient of the highest-order term can likewise be ignored, since it only changes c1 and c2 by a constant factor.** But **the use of big-Oh and related notations can be somewhat misleading should the constant factors they hide be very large: while it is true that 10 to the 100 times n is O(n), if this is the running time of an algorithm compared to one whose running time is 10n log n, we should prefer the Theta(n log n)-time algorithm**, even though the linear one is asymptotically faster. And **when we write f(n) = O(g(n)) we are merely claiming that some constant multiple of g(n) is an asymptotic upper bound on f(n), with no claim about how tight an upper bound it is**.",
          "explain": "The three cautions are one caution in three sizes. The first two say the notation is allowed to throw information away; the third says the throw can cost you the answer. The 10 to the 100 constant is absurd on purpose: for every input that fits in the universe the n log n algorithm is faster, and the notation still prefers the linear one. The chapter's own advice is to **at least be somewhat mindful of the constant factors and lower-order terms we are hiding**.",
          "example": "The chapter also notes the set relation between the two bounds: **f(n) = Theta(g(n)) implies f(n) = O(g(n))**, since **Theta-notation is a stronger notion than O-notation**, and written set-theoretically **Theta(g(n)) is a subset of O(g(n))**. That is why the proof that any quadratic with a > 0 is in Theta(n squared) also shows that any quadratic is in O(n squared), without a second proof.",
          "connect": "The cautions are about reading the notation. The next section is about writing with it inside equations, where it stands for a function nobody names.",
          "blocks": []
        },
        {
          "heading": "Asymptotic notation inside equations and inequalities",
          "define": "**When asymptotic notation appears in a formula, we interpret it as standing for some anonymous function that we do not care to name.** The book's example is **2n squared + 3n + 1 = 2n squared + Theta(n)**, which means **2n squared + 3n + 1 = 2n squared + f(n) where f(n) is some function in the set Theta(n)**; here **f(n) = 3n + 1**, which is indeed in Theta(n). **The number of anonymous functions in an expression is equal to the number of times the asymptotic notation appears**, and the notation can appear on the left of an equation as in **2n squared + Theta(n) = Theta(n squared)**, or be chained as in **2n squared + 3n + 1 = 2n squared + Theta(n) = Theta(n squared)**.",
          "explain": "Reading Theta as *some function of this order* explains why the notation is useful in recurrences. The worst-case running time of merge sort is written **T(n) = 2T(n/2) + O(n)**, and the O(n) hides the merge's exact lower-order terms on purpose, because they are carried along by the recursion and do not change the answer. It also explains why the equals sign is not symmetric: 2n squared + Theta(n) = Theta(n squared) is true and Theta(n squared) = 2n squared + Theta(n) is not, since the first says the left-hand set is contained in the right-hand one.",
          "example": "Chaining works because each link is a containment. Starting from the exact expression 2n squared + 3n + 1, the 3n + 1 is Theta(n), so the expression is 2n squared + Theta(n); and 2n squared plus a linear term is Theta(n squared). Each step drops detail that the next step does not need.",
          "connect": "The recurrence written this way, T(n) = 2T(n/2) + O(n), is the object Lecture 4 solves. Before that, the chapter proves the two general facts about polynomials and logarithms that those solutions use.",
          "blocks": []
        },
        {
          "heading": "Polynomials of degree k are Theta(n to the k)",
          "define": "**A nonnegative polynomial in n of degree k is Theta(n to the k).** The proof writes **f(n) = b_k n to the k + b_(k-1) n to the (k-1) + ... + b_1 n + b_0** and sets **a_i = |b_i|**. For the upper bound, **f(n) <= a_k n to the k + a_(k-1) n to the (k-1) + ... + a_0 <= n to the k (a_k + a_(k-1) + ... + a_0) <= c n to the k**. For the lower bound the book writes **f(n) = n to the k (a_k + a_(k-1)/n + ... + a_0/n to the k)** and uses the fact that the bracket **gets close to a_k for large n**, having first shown **a_k > 0**: since the degree is k, **a_k is not 0**, and if **a_k < 0** then choosing **e > 0 with a_k + e < 0** makes f(n) negative for large n, **which contradicts that f(n) is nonnegative**.",
          "explain": "The upper bound is the easy half and the one to remember: for n >= 1 every lower power is at most n to the k, so replacing each term by a_i n to the k turns the polynomial into a constant times n to the k. The lower bound is where the nonnegativity hypothesis earns its place. Without it a polynomial with a negative leading coefficient would be negative for large n and could not be Omega of anything positive.",
          "example": "60n squared + 5n + 1 is degree 2, so it is Theta(n squared), and the constants found above, 60 and 66, are the two coefficients the definition needs. 7n cubed - 100n squared + 4 is degree 3 and is Theta(n cubed) for n large enough, even though at n = 1 it is negative and the definition has to start later.",
          "connect": "Polynomials are the easy family. Logarithms need one fact about changing base, and then the factorial example above completes the standard toolkit.",
          "blocks": []
        },
        {
          "heading": "Logarithms, two variables, and little-oh and little-omega",
          "define": "**If a > 1 and b > 1, the change of base formula for logarithms gives log_b n = Theta(log_a n)**, so **when using big-oh, omega or theta notation we do not worry about which number is used as the base of the logarithm, as long as the base is greater than 1**. **The asymptotic notations extend to functions of two variables**: **f(m, n) = O(g(m, n))** if there exist a constant C and an N such that **f(m, n) <= C g(m, n) for all m >= N and n >= N**, for example **(1 + 2 + ... + m)(1 + 2 + ... + n) = Theta(m squared n squared)**. **Little-oh**: **f(n) is o(g(n))** if **for any constant c > 0 there is a constant n0 > 0 such that f(n) < c g(n) for n >= n0**. **Little-omega**: **f(n) is omega(g(n))** if **for any constant c > 0 there is a constant n0 > 0 such that g(n) < c f(n) for n >= n0**, that is, **if g(n) is o(f(n))**. Intuitively **o is analogous to less than and omega to greater than in an asymptotic sense**.",
          "explain": "The difference between O and o is one word: O needs *some* constant, o needs *every* constant. That is why o is the strict relation and why it is the one that orders functions by growth rate. The base-change fact is the reason a course can write lg n, log n and ln n in the same chapter without confusion: they differ by a constant factor, and constants are exactly what the notation ignores.",
          "example": "The book's example is **f(n) = 12n squared + 6n**, which is **o(n cubed)** and **omega(n)**. For o(n cubed): let c > 0 be any constant and take **n0 = 18/c**, so that **18 <= c n for n >= n0**; then **f(n) = 12n squared + 6n < 12n squared + 6n squared = 18n squared < c n cubed**. For omega(n): let c > 0 again and take **n0 = c/12**, so that **12n > c for n >= n0**; then **f(n) = 12n squared + 6n >= 12n > c n**. For readers who know limits, **f(n) = o(g(n)) if and only if the limit of f(n)/g(n) is 0**, and the limit of f(n)/g(n) is a constant exactly when the two are Theta of each other.",
          "connect": "With little-oh defined, the functions of the analysis can be put in order, which is the next section and the table the course uses to compare algorithms at a glance.",
          "blocks": []
        },
        {
          "heading": "Ordering functions by their growth rates",
          "define": "**Even if we achieve a dramatic speedup in hardware, we still cannot overcome the shortcoming of an asymptotically slow algorithm.** Suppose two algorithms solve the same problem, A with running time **Theta(n)** and B with **Theta(n squared)**. **The little-oh notation says that n is o(n squared), which implies that algorithm A is asymptotically better than algorithm B, although for a given small value of n it is possible for B to have lower running time.** **In general, we can use the little-oh notation to order functions by asymptotic growth rate**, as the chapter's Table 1 does.",
          "explain": "The table is the vocabulary the rest of the course speaks in, and the common names on the right are the ones used in every later lecture: logarithmic, polylogarithmic, square root, linear, linearithmic, quadratic, cubic, exponential. The order is fixed by the strict relation, so each entry is little-oh of everything below it. The sentence about hardware is the reason the table matters: an exponential algorithm cannot be rescued by a faster machine, because doubling the machine's speed only moves the input size by one step.",
          "example": "Put n = 1000 into the table's functions: log n is about 10, log squared n about 100, the square root about 31.6, n is 1000, n log n about 10 000, n squared a million, n cubed a thousand million, and 2 to the n a number with 301 digits. The gaps between neighbouring rows are the reason the order of growth decides which algorithm to use long before the constants do.",
          "connect": "The chapter closes with a tool from a different area, amortized analysis, that uses the same habit of counting and bounding. It is the only part of the chapter that is not about the notation itself.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Function", "Common name"],
              "rows": [
                ["log n", "logarithmic"],
                ["log squared n", "polylogarithmic"],
                ["square root of n", "square root"],
                ["n", "linear"],
                ["n log n", "linearithmic"],
                ["n squared", "quadratic"],
                ["n cubed", "cubic"],
                ["2 to the n", "exponential"]
              ],
              "caption": "Table 1 of Chapter 3, the simple functions ordered by growth rate with the names the course uses for them."
            }
          ]
        },
        {
          "heading": "Amortized analysis and the potential function",
          "define": "**In the accounting method we do not have to be fair in the manner we charge the operations.** We **associate with our structure a value, Phi, which represents the current energy state of our system**; **each operation contributes some additional amount, known as the amortized time, to Phi, but then extracts value from Phi in proportion to the amount of time spent**. Formally **Phi_0 = 0** is the initial value **before we perform any operation**, and **Phi_i** is the value **of the potential function after the i-th operation**. The main idea is **to use the change in potential for the i-th operation, Phi_i - Phi_(i-1), to indicate the amortized time needed for that operation**. With **t_i** the actual running time of the i-th operation, the **amortized running time** is **t_i-hat = t_i + Phi_i - Phi_(i-1)**: **the actual running time plus the net change in potential that operation causes, which may be positive or negative**. Put another way, **t_i = t_i-hat - Phi_i + Phi_(i-1)**: **the actual time spent is the amortized cost plus the net drop in potential**. **The total actual time T taken by n operations can then be bounded** by summing.",
          "explain": "The potential function is a way of moving cost from an expensive operation to the cheap ones that made it expensive. A charge that overpays on a cheap operation is stored in Phi; the expensive operation then spends what was stored, and its amortized cost is small even though its actual cost is large. Summing the definition over n operations cancels the intermediate Phi terms, leaving the total actual time as the total amortized time plus Phi_0 minus Phi_n, which is why the bound depends only on the final potential and not on the path taken.",
          "example": "The classic use is a dynamic array that doubles when full: appending usually costs one step, and occasionally costs a copy of everything. Charging three units to every append, one for the write and two stored in Phi, pays for the copy when it comes, so n appends cost Theta(n) in total even though the last one alone costs Theta(n). The chapter states the framework and the summation; the worked structures come in the data-structures course.",
          "connect": "The chapter's own last section is the ordering table, and its last topic is this one. With the notation defined and the standard functions ordered, the next lecture turns to the objects that need the notation most: recurrences, and the three methods for solving them, substitution, iteration and the master method.",
          "blocks": [
            {
              "type": "formula",
              "title": "The amortized cost of one operation",
              "source": "lecture",
              "formula": "t_i-hat = t_i + Phi_i - Phi_(i-1)",
              "symbols": [
                { "symbol": "t_i", "meaning": "The actual running time of the i-th operation." },
                { "symbol": "t_i-hat", "meaning": "The amortized running time charged to the i-th operation." },
                { "symbol": "Phi_i", "meaning": "The value of the potential function after the i-th operation; Phi_0 = 0 before any operation." }
              ],
              "measures": "The cost to charge one operation so that a sequence of n operations adds up to a bound on the real total.",
              "when": "When a data structure has occasional expensive operations and many cheap ones, and the average cost per operation is what matters.",
              "example": {
                "steps": [
                  { "text": "Sum the definition over n operations; the intermediate potential terms cancel.", "math": "sum of t_i-hat = sum of t_i + Phi_n - Phi_0" },
                  { "text": "Phi_0 is 0 by definition, so the total actual time is the total amortized time minus the final potential.", "math": "sum of t_i = sum of t_i-hat - Phi_n" },
                  { "text": "If the potential is never negative, the total actual time is at most the total amortized time.", "math": "sum of t_i <= sum of t_i-hat" }
                ],
                "result": "The amortized cost per operation bounds the real cost of a whole sequence, provided the potential never goes negative."
              }
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Order of growth", "definition": "The highest-order term of a running time, which characterises an algorithm's efficiency and lets algorithms be compared once the input is large." },
        { "term": "Asymptotic efficiency", "definition": "How the running time of an algorithm increases with the size of the input in the limit, as the input grows without bound." },
        { "term": "Theta notation", "definition": "Theta(g(n)) is the set of functions f(n) for which positive c1, c2 and n0 exist with 0 <= c1 g(n) <= f(n) <= c2 g(n) for all n >= n0; an asymptotically tight bound." },
        { "term": "Asymptotically nonnegative", "definition": "Nonnegative whenever n is sufficiently large; every function used inside asymptotic notation is assumed to be so." },
        { "term": "O notation", "definition": "O(g(n)) is the set of functions f(n) for which positive c and n0 exist with 0 <= f(n) <= c g(n) for all n >= n0; an upper bound to within a constant factor." },
        { "term": "Omega notation", "definition": "Omega(g(n)) is the set of functions f(n) for which positive c and n0 exist with 0 <= c g(n) <= f(n) for all n >= n0; a lower bound to within a constant factor." },
        { "term": "Anonymous function", "definition": "The unnamed function that asymptotic notation stands for when it appears inside an equation, one for each occurrence of the notation." },
        { "term": "Little-oh", "definition": "f(n) = o(g(n)) when f(n) < c g(n) for every constant c > 0 once n is large enough; the strict form of O, analogous to less than." },
        { "term": "Little-omega", "definition": "f(n) = omega(g(n)) when g(n) < c f(n) for every constant c > 0 once n is large enough; the strict form of Omega, analogous to greater than." },
        { "term": "Linearithmic", "definition": "The name Table 1 gives to n log n growth." },
        { "term": "Amortized running time", "definition": "The actual running time of an operation plus the net change in potential it causes, t_i + Phi_i - Phi_(i-1)." },
        { "term": "Potential function", "definition": "The value Phi attached to a structure that represents the current energy state of the system, and whose changes pay for expensive operations." }
      ],
      "oral": [
        {
          "concept": "Why does the course keep the order of growth and throw away the exact running time?",
          "answer": "Because for large enough inputs the multiplicative constants and lower-order terms of an exact running time are dominated by the effect of the input size, so the extra precision is not usually worth computing. The order of growth gives a simple characterization of efficiency, allows alternative algorithms to be compared, and usually identifies the best choice for all but very small inputs. The constants depend on the machine and the compiler, so they do not travel; the order of growth does."
        },
        {
          "concept": "Give the formal definition of Theta, and explain why it needs two constants.",
          "answer": "Theta(g(n)) is the set of functions f(n) for which there exist positive constants c1, c2 and n0 with 0 <= c1 g(n) <= f(n) <= c2 g(n) for all n >= n0. Two constants are needed because the bound is tight in both directions: c2 holds f below a multiple of g and c1 holds it above another multiple, so f is equal to g to within a constant factor for all n past n0. Every member must also be asymptotically nonnegative, otherwise the set would be empty."
        },
        {
          "concept": "Show from the definition that 1/2 n squared - 3n = Theta(n squared).",
          "answer": "The definition needs c1 n squared <= 1/2 n squared - 3n <= c2 n squared for all n >= n0. Divide by n squared to get c1 <= 1/2 - 3/n <= c2. The upper inequality holds for any n > 1 with c2 = 1/2, and the lower one holds for n >= 7 with c1 <= 1/14, since at n = 7 the expression equals 1/14. So c1 = 1/14, c2 = 1/2 and n0 = 7 verify the claim, and other choices would work too."
        },
        {
          "concept": "Prove that lg n! = Theta(n lg n).",
          "answer": "For the upper bound, lg is increasing so every term of lg n + lg(n-1) + ... + lg 1 is at most lg n, and there are n terms, giving lg(n!) <= n lg n. For the lower bound, for n >= 4 keep only the terms from lg n down to lg(n/2), each of which is at least lg(n/2), giving lg(n!) >= (n/2) lg(n/2) = (n/2)(lg n - 1) >= (n/4) lg n since lg n >= 2. So lg(n!) is both O(n lg n) and Omega(n lg n), hence Theta(n lg n)."
        },
        {
          "concept": "What are the two cautions the chapter gives about reading asymptotic notation?",
          "answer": "First, the notation hides constant factors and lower-order terms, and a hidden constant can be enormous: 10 to the 100 times n is O(n), yet against an algorithm taking 10n log n we should prefer the n log n one. Second, writing f(n) = O(g(n)) claims only that some multiple of g(n) is an upper bound, with no claim about tightness, so O(n cubed) and O(n squared) can both be true of a quadratic. The notation is a tool for the limit, not a measurement."
        },
        {
          "concept": "Explain how asymptotic notation behaves inside an equation, with an example.",
          "answer": "It stands for an anonymous function of that order, and the number of anonymous functions equals the number of times the notation appears. So 2n squared + 3n + 1 = 2n squared + Theta(n) means the expression equals 2n squared + f(n) where f(n) = 3n + 1 is in Theta(n). Chains work by containment: 2n squared + 3n + 1 = 2n squared + Theta(n) = Theta(n squared). The equality is not symmetric, because the left side is the more detailed set."
        },
        {
          "concept": "Prove that a nonnegative polynomial of degree k is Theta(n to the k).",
          "answer": "Write f(n) = b_k n^k + ... + b_0 and let a_i = |b_i|. For n >= 1 each lower power is at most n^k, so f(n) <= n^k (a_k + ... + a_0), which is the upper bound with c = the sum. For the lower bound, f(n) = n^k (a_k + a_(k-1)/n + ... + a_0/n^k), and the bracket tends to a_k, which is positive because the degree is k and f is nonnegative; if a_k were negative, f would be negative for large n, contradicting nonnegativity. So f(n) >= c1 n^k for large enough n."
        },
        {
          "concept": "Define little-oh and little-omega and show that 12n squared + 6n is o(n cubed) and omega(n).",
          "answer": "f(n) is o(g(n)) if for every constant c > 0 there is an n0 with f(n) < c g(n) for n >= n0, and f(n) is omega(g(n)) if for every c > 0 there is an n0 with g(n) < c f(n). For o(n cubed), given c take n0 = 18/c so that 18 <= cn; then 12n squared + 6n < 18n squared < c n cubed. For omega(n), given c take n0 = c/12 so that 12n > c; then 12n squared + 6n >= 12n > c n. So the function sits strictly between n and n cubed."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Chapter 3 is the book chapter Dr. Elsayed's course follows, and it carries no questions of its own; the two examples repeated on the opening slides of lecture3_2027, 1/2n squared - 3n = Theta(n squared) and lg n! = Theta(n lg n), are worked in the lecture above. The chapter's Figure 2 is reproduced as the lecture's figure.",
      "recap": [
        "The order of growth characterises an algorithm's efficiency and allows algorithms to be compared; an exact running time is not usually worth computing because constants and lower-order terms are dominated at large n.",
        "Theta(g(n)) traps f(n) between c1 g(n) and c2 g(n) from n0 onward; every member must be asymptotically nonnegative, so g must be too.",
        "O gives an upper bound within a constant factor and Omega a lower bound; f is Theta(g) if and only if it is both O(g) and Omega(g).",
        "1/2n squared - 3n = Theta(n squared) with c1 = 1/14, c2 = 1/2 and n0 = 7; 60n squared + 5n + 1 = Theta(n squared) with 60 and 66 at n0 = 1.",
        "lg n! = Theta(n lg n), bounded above by n lg n term by term and below by keeping only the terms from lg(n/2) upward.",
        "The notation hides constants: 10 to the 100 times n is O(n) yet worse in practice than 10n log n, and O claims no tightness.",
        "A nonnegative polynomial of degree k is Theta(n to the k), and log bases differ by constants so the base never matters; 12n squared + 6n is o(n cubed) and omega(n).",
        "Table 1 orders the standard functions, log n up to 2 to the n, and the potential function Phi makes amortized cost t_i + Phi_i - Phi_(i-1) bound a sequence of operations."
      ]
    },
    /* ================================================================ 4 */
    {
      "title": "Recurrences and the Master Theorem, with Merge Sort - Dr. Elsayed",
      "summary": "Merge sort in full, the recurrence it produces, what a recurrence is, the substitution method with its guess-and-test examples, the iteration method expanded three ways for a < b, a = b and a > b, recursion trees, and the Master Theorem in both the deck's form and the book's three cases with five worked examples.",
      "bigPicture": "This lecture is the hinge of the course. Everything so far has produced a running time by counting statements, which works when the code is a loop. Merge sort is recursive, so its cost is written as a recurrence, T(n) = 2T(n/2) + Theta(n), an equation that describes a function in terms of itself on smaller inputs. Dr. Elsayed's lecture3_2027 and the book's Chapter 4 then teach the three ways to solve one: substitution, which guesses the answer and proves it by induction; iteration, which expands the recurrence into a sum; and the Master Theorem, which reads the answer off a cookbook. Merge sort is the running example throughout, and the Master Theorem is the tool every later lecture reaches for.",
      "sections": [
        {
          "heading": "Merge sort: divide, recur, combine",
          "define": "`MergeSort(A, left, right)` works by **divide, recur, combine**. If **left < right**, it computes **mid = floor((left + right) / 2)**, calls **MergeSort(A, left, mid)** and **MergeSort(A, mid+1, right)**, then calls **Merge(A, left, mid, right)**. **Merge takes two sorted subarrays of A and merges them into a single sorted subarray of A.** The deck writes the merge as **merge(S1, S2, S)**: **input two arrays S1 and S2 of size n1 and n2**, **output a sorted S containing the elements of both**; **i <- 1, j <- 1**, then **while i <= n1 and j <= n2**, **if S1[i] <= S2[j] then S[i+j-1] <- S1[i] and i <- i+1**, **else S[i+j-1] <- S2[j] and j <- j+1**, and afterwards two loops copy whatever remains of S1 and of S2.",
          "explain": "The three steps are the divide-and-conquer paradigm from Lecture 2 applied literally. The divide step costs nothing worth counting, since the midpoint is arithmetic. The conquer step is the two recursive calls, each on half the array. The combine step is the merge, and the deck's question beside the code, **how long should this take?**, is the whole analysis: merging two sorted arrays of total size n touches each element once, so the merge is linear in n. The book's version of the merge adds sentinels to avoid testing for the end of either array: a value larger than every element is appended to each half, so the two loops at the end of the deck's version become unnecessary.",
          "example": "Merging the sorted halves 2, 7, 8 and 1, 4, 5: compare 2 with 1 and take 1; compare 2 with 4 and take 2; compare 7 with 4 and take 4; compare 7 with 5 and take 5; then the second half is exhausted, so 7 and 8 are copied. Six comparisons for six elements, and the output 1, 2, 4, 5, 7, 8 is sorted. Every element moved once, which is the linear cost.",
          "connect": "The recursion's shape gives the recurrence: two sub-problems of half the size plus a linear merge. The next section attaches the costs line by line and gets T(n) = 2T(n/2) + Theta(n).",
          "blocks": [
            {
              "type": "figure",
              "caption": "Merge sort on one array: the recursion splits it in half until single elements remain, then the merges rebuild it in order from the bottom up. Dr. Elsayed's lecture3_2027, slide 11.",
              "source": "lecture",
              "sourceNote": "lecture3_2027, slide 11",
              "html": "<img src=\"assets/algorithms/lecture-04/fig-01.png\" alt=\"A merge sort recursion tree on one array, showing the array split into halves down to single elements and then merged back in sorted order\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "MergeSort and merge, as lecture3_2027 prints them",
              "code": "MergeSort(A, left, right) {\n  if (left < right) {\n      mid = floor((left + right) / 2);\n      MergeSort(A, left, mid);\n      MergeSort(A, mid+1, right);\n      Merge(A, left, mid, right);\n  }\n}\n\nmerge(S1, S2, S)\n  i <- 1;  j <- 1\n  while i <= n1 and j <= n2 do\n      if S1[i] <= S2[j] then  S[i+j-1] <- S1[i];  i <- i+1\n      else                    S[i+j-1] <- S2[j];  j <- j+1\n  while i <= n1 do  S[i+j-1] <- S1[i];  i <- i+1\n  while j <= n2 do  S[i+j-1] <- S2[j];  j <- j+1",
              "purpose": "Sort an array by splitting it in half recursively and merging the sorted halves.",
              "keyPoints": [
                { "code": "if (left < right)", "text": "The base case is a range of one element or none, which is already sorted." },
                { "code": "mid = floor((left + right) / 2)", "text": "The split is in the middle, so each half is about half the size." },
                { "code": "Merge(A, left, mid, right)", "text": "The combine step, linear in the number of elements being merged." }
              ],
              "trace": [
                { "step": "Sort 8 elements: split into 4 and 4, and sort each half the same way.", "vars": "n = 8" },
                { "step": "Each quarter of 2 elements splits into two of 1 element, which are sorted by definition.", "vars": "n = 4 -> 2 -> 1" },
                { "step": "Merge pairs into sorted runs of 2, then into runs of 4.", "vars": "n = 2, then n = 4" },
                { "step": "Merge the two runs of 4 into the final sorted array.", "vars": "n = 8" }
              ],
              "output": "The array sorted, after log2 n = 3 levels of merging",
              "why": "The recursion tree has log2 n levels, and each level merges every element exactly once, so the total work is the number of levels times n. That is where n log n comes from.",
              "source": "lecture",
              "sourceNote": "lecture3_2027, slides 9 and 10"
            }
          ]
        },
        {
          "heading": "Analysing merge sort, and what a recurrence is",
          "define": "The deck's effort table charges **T(n)** to the call itself, **Theta(1)** to the test **if (left < right)**, **Theta(1)** to computing mid, **T(n/2)** to each of the two recursive calls, and **Theta(n)** to the merge. So **T(n) = Theta(1) when n = 1, and 2T(n/2) + Theta(n) when n > 1**. The deck then asks the question the rest of the lecture answers: **so what, more succinctly, is T(n)?** An expression of that shape is a **recurrence**: **an equation that describes a function in terms of its value on smaller functions**.",
          "explain": "The table is a cost count of the kind Lecture 1 did for insertion sort, with one difference that changes everything: two of the lines cost a call to the same function on a smaller input, so the total cannot be added up until the recursion is resolved. That is what makes it a recurrence rather than a formula. The three methods that follow are three ways of resolving it, and the deck names them in one place: **the substitution method, the iteration method and the master method**.",
          "example": "Reading the table as an equation gives T(n) = 2T(n/2) + cn once the Theta(n) is written as cn for a constant c. The two calls double the number of sub-problems at each level while halving their size, and the merge adds cn of work at each level. There are log2 n levels, so the total is cn log n plus the base cases, which is Theta(n log n).",
          "connect": "The three methods prove that answer three different ways. The first is a guess and a proof, which is the substitution method.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Statement", "Effort"],
              "rows": [
                ["`MergeSort(A, left, right) {`", "T(n)"],
                ["`if (left < right) {`", "Theta(1)"],
                ["`mid = floor((left + right) / 2);`", "Theta(1)"],
                ["`MergeSort(A, left, mid);`", "T(n/2)"],
                ["`MergeSort(A, mid+1, right);`", "T(n/2)"],
                ["`Merge(A, left, mid, right);`", "Theta(n)"]
              ],
              "caption": "lecture3_2027 slide 12, the effort table that produces T(n) = 2T(n/2) + Theta(n)."
            }
          ]
        },
        {
          "heading": "The substitution method: guess, then prove by induction",
          "define": "**The substitution method is also called the making-a-good-guess method: guess the form of the answer, then use induction to find the constants and show that the solution works.** Run on merge sort: **T(n) = 2T(n/2) + cn**, **we guess that the answer is O(n lg n)** and **prove it by induction**. The same route **shows T(n) = Omega(n lg n), thus Theta(n lg n)**.",
          "explain": "The proof is the induction from Lecture 1 with a recurrence as the claim. Assume the bound holds for smaller inputs, in particular for n/2, substitute it into the recurrence, and check that the result is the bound you wanted with constants that do not depend on n. If the algebra comes out short, the guess was too small and a faster-growing function is needed; if it comes out with room to spare, the guess may have been too large. The book states that rule directly: **if the justification of our current guess fails, then it is possible that we must use a faster-growing function, and if our current guess is justified too easily, then it is possible that we must use a slower-growing function**.",
          "example": "The book's two examples are chosen to show a guess failing and then succeeding. For **T(n) = 2T(n/2) + bn log n**, the first guess **T(n) <= c n log n** fails, because substituting gives **cn log n - cn + bn log n**, which cannot be held below **cn log n** for any constant c when n > 2. The second guess **T(n) <= c n log squared n** works: substituting gives **cn(log squared n - 2 log n + 1) + bn log n = cn log squared n - 2cn log n + cn + bn log n**, which is at most **cn log squared n** for large n, so **T(n) is O(n log squared n)**.",
          "connect": "The second book example shows the same failure and the same repair with a smaller guess. For **T(n) = 2T(n/2) + log n**, the straightforward guess **T(n) <= cn** fails, since substituting gives **cn + log n**, which is not at most cn; but the better guess **T(n) <= c(n - log n)** does work, giving **c(n - log n) - c log n + 2c + log n < c(n - log n)** provided **c = 3 and n >= 8**, so **T(n) is O(n)**.",
          "blocks": [
            {
              "type": "formula",
              "title": "The substitution proof for merge sort",
              "source": "lecture",
              "formula": "T(n) = 2T(n/2) + cn is O(n lg n)",
              "symbols": [
                { "symbol": "T(n/2)", "meaning": "The cost of sorting half the array, which the inductive hypothesis already bounds." },
                { "symbol": "cn", "meaning": "The linear cost of the merge, written with an explicit constant." },
                { "symbol": "c", "meaning": "The same constant on both sides; if the algebra needs a bigger one, the guess was wrong." }
              ],
              "measures": "The running time of merge sort, proved rather than derived.",
              "when": "Whenever a recurrence's answer can be guessed, which is most divide-and-conquer recurrences once the recursion tree has been drawn.",
              "example": {
                "steps": [
                  { "text": "Guess T(n) <= c n lg n for all n, and assume it holds for n/2.", "math": "T(n/2) <= c (n/2) lg(n/2)" },
                  { "text": "Substitute into the recurrence.", "math": "T(n) <= 2 c (n/2) lg(n/2) + cn = c n lg(n/2) + cn" },
                  { "text": "Use lg(n/2) = lg n - 1.", "math": "= c n lg n - c n + c n" },
                  { "text": "The two last terms cancel.", "math": "= c n lg n" }
                ],
                "result": "The bound holds with the same constant, so T(n) = O(n lg n); the lower bound is proved the same way with Omega, giving Theta(n lg n)."
              }
            }
          ]
        },
        {
          "heading": "The iteration method: expanding the recurrence into a sum",
          "define": "**The iteration method** works in three moves: **expand the recurrence, work some algebra to express it as a summation, and evaluate the summation.** Applied to **T(n) = aT(n/b) + cn** it gives **T(n) = aT(n/b) + cn = a(aT(n/b squared) + c n/b) + cn = a squared T(n/b squared) + cn(a/b + 1) = ... = a to the k T(n/b to the k) + cn(a to the k-1 / b to the k-1 + ... + a/b + 1)**. Taking **k = log_b n**, so that **n = b to the k** and **T(n/b to the k) = T(1) = c**, the whole thing collapses to **T(n) = cn(a to the k / b to the k + ... + a squared/b squared + a/b + 1)**.",
          "explain": "The sum in the bracket is a geometric series whose ratio is a/b, and the geometric closed form proved in Lecture 1 evaluates it. Which term dominates depends entirely on that ratio, and that is why the method splits into three cases. **If a = b**, every term of the bracket is 1 and there are k + 1 of them, so **T(n) = cn(k + 1) = cn(log_b n + 1) = Theta(n log n)**. **If a < b**, the bracket is bounded by the constant **1/(1 - a/b)**, so **T(n) = cn · Theta(1) = Theta(n)**. **If a > b**, the bracket is Theta((a/b) to the k) and the answer grows with the number of leaves.",
          "example": "The a > b case needs one logarithm fact, **a to the log n = n to the log a**. With that, **T(n) = cn · Theta(a to the k / b to the k) = cn · Theta(a to the log n / b to the log n) = cn · Theta(a to the log n / n) = cn · Theta(n to the log a / n) = Theta(c n to the log_b a)**, since b to the log_b n is n. Putting the three cases together: **T(n) = Theta(n) if a < b, Theta(n log_b n) if a = b, and Theta(n to the log_b a) if a > b**.",
          "connect": "The deck's two simpler examples show the method on recurrences that shrink by one instead of by a factor. For **s(n) = 0 for n = 0 and c + s(n-1) for n > 0**, expanding gives **s(n) = ck + s(n-k)**, and with **k = n** that is **s(n) = cn + s(0) = cn**. For **s(n) = 0 for n = 0 and n + s(n-1) for n > 0**, expanding gives **n + (n-1) + (n-2) + ... + (n-k+1) + s(n-k)**, and with **k = n** that is the sum of the first n integers, **n(n+1)/2**.",
          "blocks": [
            {
              "type": "formula",
              "title": "The three-way answer for aT(n/b) + cn",
              "source": "lecture",
              "formula": "T(n) = Theta(n) if a < b, Theta(n log_b n) if a = b, Theta(n to the log_b a) if a > b",
              "symbols": [
                { "symbol": "a", "meaning": "The number of sub-problems each call makes." },
                { "symbol": "b", "meaning": "The factor by which each sub-problem is smaller." },
                { "symbol": "a/b", "meaning": "The ratio of the geometric series of level costs; it decides which level dominates." }
              ],
              "measures": "The solution of any recurrence of the form aT(n/b) + cn, obtained by iteration.",
              "when": "On divide-and-conquer recurrences whose non-recursive cost is linear, which includes merge sort with a = b = 2.",
              "example": {
                "steps": [
                  { "text": "Merge sort has a = 2 and b = 2, so a = b.", "math": "a/b = 1" },
                  { "text": "Every level costs the same, and there are log2 n + 1 levels.", "math": "T(n) = cn(log2 n + 1)" },
                  { "text": "Drop the constant and the lower term.", "math": "T(n) = Theta(n log n)" }
                ],
                "result": "Merge sort is Theta(n log n), which the substitution method proves independently."
              }
            }
          ]
        },
        {
          "heading": "Recursion trees",
          "define": "**A recursion tree is the most effective method to generate a good guess, which is then verified by the substitution method.** When drawing one, **you can often tolerate a small amount of sloppiness, since you will be verifying your guess later on**; but **if you are very careful when drawing out a recursion tree and summing the costs, you can use a recursion tree as a direct proof of a solution to a recurrence**. The book's worked tree is for **T(n) = 3T(n/4) + Theta(n squared)**, written as **T(n) = 3T(n/4) + cn squared** with an explicit constant, assuming **n is an exact power of 4**.",
          "explain": "The tree shows the cost at each level of the recursion and then sums the levels. The root costs **cn squared**. It has three children, each a sub-problem of size n/4, so the second level costs **3c(n/4) squared = (3/16) cn squared**. The third level has nine nodes of size n/16, costing **(3/16) squared cn squared**, and the pattern continues until the sub-problems reach size 1. The total is a geometric series with ratio **3/16**, so it is dominated by the root.",
          "example": "Summing the levels gives **cn squared (1 + 3/16 + (3/16) squared + ...) < cn squared · 1/(1 - 3/16) = (16/13) cn squared**, so **T(n) = O(n squared)**, and the same series from below gives Omega(n squared), so **T(n) = Theta(n squared)**. The book also sets as an exercise the tree for **T(n) = T(n/3) + T(2n/3) + O(n)**, whose levels each cost O(n) and whose depth is not uniform, which is why it is an exercise and not an example.",
          "connect": "Both worked methods need a guess or an expansion. The Master Theorem removes that work for the common shape by stating the answer as three cases, which is the last and most used section of the lecture.",
          "blocks": []
        },
        {
          "heading": "The Master Theorem",
          "define": "The theorem applies to a divide-and-conquer algorithm that **divides a problem of size n into a subproblems, each of size n/b**, where **the cost of each stage, the work to divide the problem and combine the solved subproblems, is described by the function f(n)**. **If T(n) = aT(n/b) + f(n)**, the deck gives three cases: **T(n) = Theta(n to the log_b a) when f(n) = O(n to the log_b a minus e) for some e > 0**; **T(n) = Theta(n to the log_b a log n) when f(n) = Theta(n to the log_b a)**; and **T(n) = Theta(f(n)) when f(n) = Omega(n to the log_b a plus e) and a f(n/b) <= c f(n) for large n with c < 1**. The book states the same three cases with a k in the middle one: **if f(n) is Omega(n to the log_b a log to the k n) then T(n) is Theta(n to the log_b a log to the (k+1) n)**. **Case 1 characterises the situation where f(n) is polynomially smaller than n to the log_b a, case 2 the situation where f(n) is asymptotically close to it, and case 3 the situation where f(n) is polynomially larger.**",
          "explain": "The theorem compares two quantities: the work done outside the recursion, f(n), and the work done at the leaves if the tree were grown to the bottom, n to the log_b a. If the leaves dominate, case 1 applies and the answer is the leaf count. If the two are the same size, case 2 applies and each level contributes equally, which multiplies by the number of levels, log n. If the work at the top dominates and keeps dominating as the recursion goes down, case 3 applies and the answer is f(n) itself. The extra condition in case 3, **a f(n/b) <= c f(n) with c < 1**, is what guarantees the top really does dominate.",
          "example": "The deck's own example is **T(n) = 9T(n/3) + n**: **a = 9, b = 3, f(n) = n**, and **n to the log_3 9 = n squared**. Since **f(n) = O(n squared minus e)** with **e = 1**, case 1 applies and **T(n) = Theta(n squared)**. The book's examples run the same check: **T(n) = 4T(n/2) + n** has n to the log_2 4 = n squared and f(n) = n polynomially smaller, so case 1 gives **Theta(n squared)**; **T(n) = 2T(n/2) + n log n** has n to the log_2 2 = n and f(n) = n log n, which is the case 2 shape with k = 1, so **T(n) = Theta(n log squared n)**; **T(n) = T(n/3) + n** has n to the log_3 1 = 1 and f(n) = n, so case 3 applies, since a f(n/b) = n/3 <= c n for any c >= 1/3, giving **T(n) = Theta(n)**; and **T(n) = 9T(n/3) + n to the 2.5** has n to the log_3 9 = n squared and f(n) = n to the 2.5, polynomially larger, so case 3 gives **T(n) = Theta(n to the 2.5)**.",
          "connect": "One recurrence in the book is not in the theorem's form at all: **T(n) = 2T(the square root of n) + lg n**. Substituting **z = lg n**, so that **n = 2 to the z** and the square root of n is 2 to the z/2, turns it into **S(z) = 2S(z/2) + z**, which is case 2 with **a = 2, b = 2** and **f(z) = z**, giving **S(z) = O(z lg z)** and therefore **T(n) = O(lg n lg lg n)**. The lesson is the substitution, not the answer.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Recurrence", "a, b, f(n)", "n to the log_b a", "Case", "Solution"],
              "rows": [
                ["T(n) = 9T(n/3) + n", "9, 3, n", "n squared", "1", "Theta(n squared)"],
                ["T(n) = 4T(n/2) + n", "4, 2, n", "n squared", "1", "Theta(n squared)"],
                ["T(n) = 2T(n/2) + n log n", "2, 2, n log n", "n", "2, k = 1", "Theta(n log squared n)"],
                ["T(n) = T(n/3) + n", "1, 3, n", "1", "3", "Theta(n)"],
                ["T(n) = 9T(n/3) + n to the 2.5", "9, 3, n to the 2.5", "n squared", "3", "Theta(n to the 2.5)"],
                ["T(n) = 2T(n/2) + cn", "2, 2, cn", "n", "2, k = 0", "Theta(n log n)"]
              ],
              "caption": "The Master Theorem examples from the deck and the book, with the comparison that picks each case. Merge sort is the last row, which is why the lecture ends where it began."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Merge sort", "definition": "A divide-and-conquer sort: split the array in half, sort each half recursively, and merge the two sorted halves in linear time." },
        { "term": "Merge", "definition": "The combine step: walk two sorted arrays from the front, always taking the smaller head, until both are exhausted; linear in their total length." },
        { "term": "Recurrence", "definition": "An equation that describes a function in terms of its value on smaller inputs, such as T(n) = 2T(n/2) + cn." },
        { "term": "Substitution method", "definition": "Guess the form of a recurrence's solution, then use induction to find the constants and show the guess works." },
        { "term": "Guess-and-test", "definition": "The book's name for the substitution method: compute values, guess the form, substitute it back, then tighten the constants." },
        { "term": "Iteration method", "definition": "Expand the recurrence level by level, express the result as a summation, and evaluate the sum." },
        { "term": "Recursion tree", "definition": "A tree whose nodes carry the cost of one sub-problem, whose levels are summed, and whose total gives a guess for the solution." },
        { "term": "Master Theorem", "definition": "A cookbook for T(n) = aT(n/b) + f(n): compare f(n) with n to the log_b a and take the leaf count, the level count times f(n), or f(n) itself." },
        { "term": "Polynomially smaller", "definition": "Smaller by a factor of n to some positive e; the condition that separates case 1 from case 2." },
        { "term": "Regularity condition", "definition": "a f(n/b) <= c f(n) for some c < 1 and large n; the extra condition case 3 needs." },
        { "term": "Sentinel", "definition": "A value placed at the end of an array that is larger than every element, so a merge loop never has to test whether it has run off the end." }
      ],
      "oral": [
        {
          "concept": "Describe merge sort and derive its recurrence.",
          "answer": "MergeSort(A, left, right) computes mid = floor((left + right)/2), sorts A[left..mid] and A[mid+1..right] recursively, and then merges the two sorted halves. The divide step is constant work, the two recursive calls each cost T(n/2), and the merge touches each element once, so it costs Theta(n). Hence T(n) = Theta(1) for n = 1 and 2T(n/2) + Theta(n) for n > 1, written T(n) = 2T(n/2) + cn."
        },
        {
          "concept": "What is a recurrence, and why is merge sort's cost written as one?",
          "answer": "A recurrence is an equation that describes a function in terms of its value on smaller inputs. Merge sort's cost cannot be written as a sum of statement costs because two of its statements are calls to the same algorithm on half the input, so the total depends on itself. The recurrence states that dependence and the three solving methods resolve it."
        },
        {
          "concept": "Prove by substitution that T(n) = 2T(n/2) + cn is O(n log n).",
          "answer": "Guess T(n) <= c n lg n and assume it holds for n/2. Then T(n) <= 2c(n/2)lg(n/2) + cn = cn lg(n/2) + cn = cn(lg n - 1) + cn = cn lg n. The constant survives unchanged, so the guess holds for all n, and a matching Omega argument gives Theta(n log n)."
        },
        {
          "concept": "Show why the guess T(n) <= cn log n fails for T(n) = 2T(n/2) + bn log n, and what guess works.",
          "answer": "Substituting gives cn log n - cn + bn log n, and no constant c makes that at most cn log n when n > 2, so the guess is too small. Guessing T(n) <= cn log squared n works: substituting gives cn(log squared n - 2 log n + 1) + bn log n = cn log squared n - 2cn log n + cn + bn log n, which is at most cn log squared n for large n. So T(n) = O(n log squared n)."
        },
        {
          "concept": "Use the iteration method on T(n) = aT(n/b) + cn and state the three cases.",
          "answer": "Expanding gives T(n) = a to the k T(n/b to the k) + cn(a to the k-1/b to the k-1 + ... + a/b + 1). With k = log_b n the first term becomes a constant, and the bracket is a geometric series with ratio a/b. If a = b every term is 1 and there are log_b n + 1 of them, giving Theta(n log n). If a < b the series is bounded by 1/(1 - a/b), giving Theta(n). If a > b the series grows like (a/b) to the k, giving Theta(n to the log_b a)."
        },
        {
          "concept": "State the Master Theorem and apply it to T(n) = 9T(n/3) + n.",
          "answer": "For T(n) = aT(n/b) + f(n): if f(n) is polynomially smaller than n to the log_b a, T(n) = Theta(n to the log_b a); if f(n) is asymptotically the same order, T(n) = Theta(n to the log_b a log n); if f(n) is polynomially larger and a f(n/b) <= c f(n) for some c < 1, T(n) = Theta(f(n)). For T(n) = 9T(n/3) + n, a = 9, b = 3 and n to the log_3 9 = n squared, while f(n) = n is smaller by a factor n, so case 1 applies and T(n) = Theta(n squared)."
        },
        {
          "concept": "How do you handle a recurrence that is not in the Master Theorem's form, such as T(n) = 2T(square root of n) + lg n?",
          "answer": "Change the variable so the recurrence becomes standard. Put z = lg n, so n = 2 to the z and the square root of n is 2 to the z/2. Then T(2 to the z) = 2T(2 to the z/2) + z, that is S(z) = 2S(z/2) + z. This is case 2 with a = 2, b = 2 and f(z) = z, so S(z) = O(z lg z), and substituting back gives T(n) = O(lg n lg lg n)."
        }
      ],
      "professorQuestions": [
        {
          "question": "lecture3_2027 slide 9, beside the Merge call: how long should this take?",
          "answer": "Linear in the number of elements being merged, Theta(n). The merge walks both sorted arrays once, comparing the two heads and copying the smaller, so each element is moved exactly once. That linear cost is the Theta(n) in T(n) = 2T(n/2) + Theta(n)."
        },
        {
          "question": "lecture3_2027 slide 12, after the effort table: so what, more succinctly, is T(n)?",
          "answer": "Theta(n log n). The recurrence T(n) = 2T(n/2) + cn is case 2 of the Master Theorem with a = b = 2, and the iteration method gives T(n) = cn(log2 n + 1). The substitution method proves the same bound by induction."
        },
        {
          "question": "lecture3_2027 slides 20 and 21, in the iteration: what if a < b?",
          "answer": "Then the ratio a/b is less than 1, and the bracket a to the k/b to the k + ... + a/b + 1 is bounded by the constant 1/(1 - a/b) using the geometric closed form. So T(n) = cn · Theta(1) = Theta(n): the work is dominated by the top level, and the recursion adds only a constant factor."
        },
        {
          "question": "lecture3_2027 slide 25: what if a > b?",
          "answer": "Then the ratio is greater than 1 and the bracket is Theta((a/b) to the k). With k = log_b n and the fact that a to the log n = n to the log a, T(n) = cn · Theta(n to the log_b a / n) = Theta(n to the log_b a): the leaves dominate, and the answer is the number of sub-problems at the bottom of the tree."
        }
      ],
      "professorNote": "The deck's questions are printed on its slides without answers and are answered above from the deck's own algebra. The Master Theorem is given in the deck's three-case form and in the book's form, which carries a k in the middle case; both are reproduced because the exam paper uses the three-case form.",
      "recap": [
        "Merge sort divides at the midpoint, sorts both halves recursively, and merges them in linear time, giving T(n) = 2T(n/2) + Theta(n).",
        "A recurrence describes a function in terms of its value on smaller inputs; the three methods for solving one are substitution, iteration and the Master Theorem.",
        "The substitution method guesses a form and proves it by induction; if the proof fails the guess was too small, and if it succeeds too easily it may have been too large.",
        "T(n) = 2T(n/2) + bn log n needs the guess n log squared n, and T(n) = 2T(n/2) + log n needs c(n - log n) rather than cn.",
        "Iterating aT(n/b) + cn turns the recurrence into a geometric series with ratio a/b: Theta(n) if a < b, Theta(n log n) if a = b, Theta(n to the log_b a) if a > b.",
        "A recursion tree sums the cost of each level; for 3T(n/4) + cn squared the levels are in geometric decline and the total is (16/13)cn squared, so Theta(n squared).",
        "The Master Theorem compares f(n) with n to the log_b a and answers with the leaf count, the level count times f(n), or f(n), depending on which dominates."
      ]
    },
    /* ================================================================ 5 */
    {
      "title": "Quicksort and Selection - Dr. Elsayed",
      "summary": "Quicksort's divide and conquer, PARTITION with its loop invariant and four regions, the recursion tree, the worst case Theta(n squared) and the best case Theta(n log n), why even a 9-to-1 split stays O(n log n), randomized quicksort with the comparison lemma and the harmonic sum, and RANDOMIZED-SELECT for finding the i-th smallest element in expected linear time.",
      "bigPicture": "The book's Chapter 5 is quicksort, the second of the two comparison sorts the course teaches in full, and it is the opposite of merge sort in every way that matters. Merge sort splits in the middle and does its work in the merge; quicksort does its work in the partition and splits wherever the pivot lands. That difference makes quicksort sort in place, and it makes its running time depend on the input order, so the chapter has to analyse a good split, a bad split, and every split in between. It ends with randomized quicksort, which makes the bad case unlikely rather than impossible, and with RANDOMIZED-SELECT, which uses the same partition to find the i-th smallest element without sorting.",
      "sections": [
        {
          "heading": "Quicksort: divide and conquer with the work at the top",
          "define": "**Quicksort** sorts a subarray A[p..r] in three steps: **divide** by partitioning A[p..r] into two subarrays A[p..q-1] and A[q+1..r] such that every element of the first is at most A[q] and every element of the second is at least A[q], where the index q is computed by **PARTITION**; **conquer** by sorting the two subarrays with recursive calls to quicksort; and **combine** by doing nothing, since the subarrays are already in place around the pivot.",
          "explain": "The empty combine step is the whole design difference from merge sort. Quicksort's work happens before the recursion, in the partition, and it leaves the pivot in its final position, so no merge is needed afterwards. That is what lets quicksort sort in place, using only the stack of recursive calls, and it is why the partition's cost and the quality of the split are the only two things the analysis has to worry about.",
          "example": "Partitioning the array 2, 8, 7, 1, 3, 5, 6, 4 with the last element 4 as the pivot leaves 2, 1, 3 on the left, 4 in place, and 7, 5, 6, 8 on the right. The two recursive calls then sort 2, 1, 3 and 7, 5, 6, 8, and no merge is required: the concatenation of the sorted left part, the pivot, and the sorted right part is the sorted array.",
          "connect": "Everything in the analysis follows from where the pivot lands. The next section shows what the partition loop actually does, because its cost per level is what the recurrence multiplies by the number of levels.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "QUICKSORT and PARTITION",
              "code": "QUICKSORT(A, p, r)\n  if p < r\n      q = PARTITION(A, p, r)\n      QUICKSORT(A, p, q-1)\n      QUICKSORT(A, q+1, r)\n\nPARTITION(A, p, r)\n  x = A[r]                 // the pivot\n  i = p - 1\n  for j = p to r-1\n      if A[j] <= x\n          i = i + 1\n          exchange A[i] with A[j]\n  exchange A[i+1] with A[r]\n  return i + 1",
              "purpose": "Place the pivot so that everything at or below it is on the left and everything above it is on the right.",
              "keyPoints": [
                { "code": "x = A[r]", "text": "The pivot is the last element of the range, chosen without looking at the data." },
                { "code": "if A[j] <= x", "text": "Elements at most the pivot are swapped forward into the left region." },
                { "code": "exchange A[i+1] with A[r]", "text": "The pivot finally moves between the two regions, into its final position." }
              ],
              "trace": [
                { "step": "Partition 2, 8, 7, 1, 3, 5, 6, 4 with x = 4 and i = p - 1.", "vars": "i = -1, j = 0" },
                { "step": "2 <= 4, so i becomes 0 and 2 stays.", "vars": "i = 0, A = [2, 8, 7, 1, 3, 5, 6, 4]" },
                { "step": "8, 7 are greater than 4 and are left alone; 1 <= 4 so i becomes 1 and 1 swaps with 8.", "vars": "i = 1, A = [2, 1, 7, 8, 3, 5, 6, 4]" },
                { "step": "3 <= 4 so i becomes 2 and 3 swaps with 7.", "vars": "i = 2, A = [2, 1, 3, 8, 7, 5, 6, 4]" },
                { "step": "5, 6 are greater than 4 and stay. The pivot swaps with A[i+1] = 8.", "vars": "A = [2, 1, 3, 4, 7, 5, 6, 8], q = 3" }
              ],
              "output": "2 1 3 4 7 5 6 8, with the pivot 4 at index 3",
              "why": "Every element at most the pivot has been moved to the left of i, so after the final swap the pivot sits between the two groups and is in its final sorted position. Neither recursive call needs to look at it again.",
              "source": "lecture",
              "sourceNote": "Chapter 5, QUICKSORT and PARTITION"
            }
          ]
        },
        {
          "heading": "The partition loop invariant and its four regions",
          "define": "PARTITION maintains a **loop invariant** over the array A[p..r] and the indices i and j. At the start of each iteration of the **for** loop, **for any index k, if p <= k <= i then A[k] <= x; if i+1 <= k <= j-1 then A[k] > x; if k = r then A[k] = x; and if j <= k <= r-1 then the relation between A[k] and x is unrestricted.**",
          "explain": "The invariant is a picture of four regions in one array: a left block of elements known to be at most the pivot, a middle block known to be greater, the pivot itself sitting at the end, and an unexamined block in between. Each pass of the loop looks at one element of the unexamined block; if it is at most the pivot it is swapped into the left block and that block grows by one, and either way the middle block absorbs the element just examined. The loop ends when the unexamined block is empty, and the final swap of the pivot with A[i+1] puts the pivot between the two known blocks.",
          "example": "In the trace above, after j = 3 the left block is 2, 1, 3 at indices 0 to 2, the middle block is 8, 7 at indices 3 and 4, the pivot 4 is at index 7, and 5, 6 at indices 5 and 6 are the unexamined part. The final swap puts 4 at index 3, which is exactly the boundary between the two blocks.",
          "connect": "The invariant proves the partition correct; the cost proves it linear. The partition touches each element once, so a partition on a range of n elements costs Theta(n), and the recurrence for quicksort is T(n) = T(k) + T(n-1-k) + Theta(n) for whatever split k the pivot produces.",
          "blocks": []
        },
        {
          "heading": "The recursion tree and the two extremes",
          "define": "**Worst case**: the partition produces one subproblem with n-1 elements and one with 0 elements at every level, which happens when the array is already sorted and the pivot is the last element. The recurrence is **T(n) = T(n-1) + O(n)**, and **the sum gives Theta(n squared)**. **Best case**: the partition splits the range into two parts of size at most n/2 each, giving **T(n) = 2T(n/2) + O(n)** and **Theta(n log n)** by the Master Theorem. **Any split of fixed proportion**, such as **9-to-1**, also gives **O(n log n)**.",
          "explain": "The worst case is quadratic because the recursion is a chain rather than a tree: n levels, each costing a partition of the size left, so the total is n + (n-1) + ... + 1. The best case is balanced, so the tree has log2 n levels and each level costs O(n). The surprising result is the third case: a 9-to-1 split is nowhere near even, yet it costs O(n log n) too, because the tree's depth is still bounded by a logarithm. A split of 9/10 and 1/10 gives the recurrence T(n) <= T(9n/10) + T(n/10) + cn, and every level of that tree still costs at most cn while the depth is bounded by log to the 10/9 of n, which is Theta(log n). The constant is larger than the balanced case and the order of growth is the same.",
          "example": "A perfectly balanced tree on 16 elements has 4 levels of partition, each touching all 16 elements, so 64 units of work. A chain from a worst-case partition on the same 16 elements has 16 levels touching 16, 15, 14, ... elements, so 136 units, more than twice as much, and the ratio grows with n.",
          "connect": "The gap between the two extremes is the reason for randomized quicksort. If the pivot is chosen at random, the bad case is not impossible but improbable, and the expected running time is O(n log n) whatever the input order.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The book's Figure 5.1: the recursion tree of quicksort, where each node shows the subarray it sorts and the pivot it chose, and the levels are the successive partitions.",
              "source": "lecture",
              "sourceNote": "Chapter 5, Figure 5.1",
              "html": "<img src=\"assets/algorithms/lecture-05/fig-01.png\" alt=\"A quicksort recursion tree with each node showing an array segment and its chosen pivot, splitting down to single elements\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Randomized quicksort and the comparison lemma",
          "define": "**Randomized quicksort** chooses the pivot **uniformly at random** from the range instead of always taking the last element. The analysis rests on **Lemma 5.1**: for the sorted array z1 < z2 < ... < zn and indices i < j, **the probability that zi is compared with zj is exactly 2/(j - i + 1)**.",
          "explain": "The lemma is a counting argument. Two elements are compared only if one of them is the first element chosen as a pivot among the set zi, zi+1, ..., zj, and each element of that set is equally likely to be that first pivot. If zi or zj is chosen first they are compared; if any element strictly between them is chosen first, the two end up in different subarrays and are never compared. So the probability is 2 divided by the number of elements in that range, which is j - i + 1.",
          "example": "For adjacent elements zi and zi+1 the probability is 2/2 = 1, so they are always compared. For the smallest and largest elements, z1 and zn, the probability is 2/n, which shrinks as the array grows. Summing over all pairs gives the expected number of comparisons: **the total is at most 2n times the harmonic sum H(n) = 1 + 1/2 + ... + 1/n**, and since the harmonic sum is O(log n), the expected running time is **O(n log n)**.",
          "connect": "The same partition that makes quicksort work can be used to select instead of sort. That is the last topic of the chapter, and it is what makes finding the i-th smallest element cheaper than sorting the array.",
          "blocks": [
            {
              "type": "formula",
              "title": "The expected number of comparisons in randomized quicksort",
              "source": "lecture",
              "formula": "expected comparisons = sum over i < j of 2/(j - i + 1) = O(n log n)",
              "symbols": [
                { "symbol": "i, j", "meaning": "Positions in the sorted order, with zi the i-th smallest element." },
                { "symbol": "2/(j - i + 1)", "meaning": "Lemma 5.1's probability that zi and zj are compared." },
                { "symbol": "H(n)", "meaning": "The harmonic sum 1 + 1/2 + ... + 1/n, which is O(log n)." }
              ],
              "measures": "The average number of element comparisons randomized quicksort makes over its random pivot choices.",
              "when": "On any input, since the expectation is over the algorithm's own randomness and not over the input.",
              "example": {
                "steps": [
                  { "text": "Each pair is compared with probability at most 2/(j - i + 1).", "math": "E[comparisons] <= sum over i<j of 2/(j-i+1)" },
                  { "text": "Group the pairs by their distance d = j - i; there are n - d pairs at distance d.", "math": "<= sum over d = 1 to n-1 of (n-d) · 2/(d+1)" },
                  { "text": "Bound each factor by n and recognise the harmonic sum.", "math": "<= 2n · H(n)" }
                ],
                "result": "O(n log n) expected comparisons, whatever the input order."
              }
            }
          ]
        },
        {
          "heading": "Selection in expected linear time",
          "define": "The selection problem asks for the **i-th smallest element** of an array of n distinct numbers. **RANDOMIZED-SELECT** partitions the array around a randomly chosen pivot, then recurses into **one side only**: if the pivot's rank is i, it returns the pivot; if i is smaller, it searches the left part; if larger, it searches the right part with the rank adjusted.",
          "explain": "The difference from quicksort is one word: quicksort recurses into both parts and selection recurses into one. That is why selection is linear in expectation. The recurrence is T(n) <= T(max(k, n-1-k)) + Theta(n) where k is the size of the left part; the random pivot makes the expected size of the part actually searched a constant fraction of n, so the expected total is a geometric series that sums to a constant times n rather than n log n.",
          "example": "Looking for the median of 9 elements: a random pivot of rank 4 leaves at most 5 elements on one side, so the next call handles at most 5, then at most 3, then at most 2. The total work is 9 + 5 + 3 + 2 partition steps, which is linear in n, not the n log n a full sort would cost.",
          "connect": "Chapter 5 ends here. The next lecture changes the data structure instead of the algorithm: heap sort keeps the array as a tree and gets Theta(n log n) with no recursion into a bad case at all.",
          "blocks": []
        }
      ],
      "keyTerms": [
        { "term": "Quicksort", "definition": "A divide-and-conquer sort that partitions around a pivot, recurses on both sides, and needs no combine step." },
        { "term": "Pivot", "definition": "The element the partition compares everything against; in the plain version it is the last element of the range." },
        { "term": "Partition", "definition": "The linear procedure that rearranges a range so that elements at most the pivot come first, the pivot follows, and larger elements come last." },
        { "term": "Loop invariant of PARTITION", "definition": "At each iteration the range splits into a block at most the pivot, a block greater than it, the pivot at the end, and an unexamined block." },
        { "term": "Worst case of quicksort", "definition": "A maximally unbalanced split at every level, giving T(n) = T(n-1) + O(n) and Theta(n squared)." },
        { "term": "Randomized quicksort", "definition": "Quicksort whose pivot is chosen uniformly at random, so the expected running time is O(n log n) on every input." },
        { "term": "Lemma 5.1", "definition": "The probability that zi and zj are compared is 2/(j - i + 1)." },
        { "term": "Harmonic sum", "definition": "H(n) = 1 + 1/2 + ... + 1/n, which is O(log n) and bounds the expected comparisons of randomized quicksort." },
        { "term": "RANDOMIZED-SELECT", "definition": "Selection of the i-th smallest element by random partition, recursing into one side only, in expected linear time." },
        { "term": "Selection problem", "definition": "Finding the i-th smallest element of a set of n distinct numbers." }
      ],
      "oral": [
        {
          "concept": "Describe quicksort's three divide-and-conquer steps and say which one costs the time.",
          "answer": "Divide by partitioning around a pivot so that the left part holds elements at most the pivot and the right part holds elements at least it. Conquer by sorting both parts recursively. Combine by doing nothing, because the pivot is already in its final position and the parts are already around it. The time goes into the divide step, the partition, which costs Theta(n) per range."
        },
        {
          "concept": "State the partition loop invariant and explain the four regions.",
          "answer": "At the start of each iteration, for p <= k <= i the element A[k] is at most the pivot x; for i+1 <= k <= j-1 it is greater than x; at k = r it is the pivot; and for j <= k <= r-1 the relation is unrestricted. So the array holds a known-small block, a known-large block, the pivot, and an unexamined block. Each pass examines one element and either swaps it into the small block or leaves it in the large one, and the final swap puts the pivot between the two blocks."
        },
        {
          "concept": "Derive the worst case and the best case of quicksort.",
          "answer": "The worst case splits off one element at a time, so T(n) = T(n-1) + O(n), and summing the levels gives n + (n-1) + ... + 1 = Theta(n squared). It happens on an already sorted array when the pivot is the last element. The best case splits the range into two parts of at most n/2, so T(n) = 2T(n/2) + O(n) = Theta(n log n) by the Master Theorem."
        },
        {
          "concept": "Why does a 9-to-1 split still give O(n log n)?",
          "answer": "Because the tree's depth stays logarithmic even though it is unbalanced. Every level of the recursion tree costs at most cn, since the parts at one level cover the array once, and the depth is bounded by log to the 10/9 of n, which is Theta(log n). So the total is O(n log n), with a larger constant than the balanced case but the same order of growth."
        },
        {
          "concept": "State Lemma 5.1 and use it to show randomized quicksort is O(n log n) in expectation.",
          "answer": "Lemma 5.1 says the probability that zi and zj are compared is 2/(j - i + 1), because the two are compared exactly when one of them is the first pivot chosen among zi to zj. Summing over all pairs gives at most 2n times the harmonic sum H(n) = 1 + 1/2 + ... + 1/n, and the harmonic sum is O(log n), so the expected number of comparisons is O(n log n)."
        },
        {
          "concept": "How does RANDOMIZED-SELECT differ from quicksort, and why is it linear?",
          "answer": "It partitions around a random pivot but recurses into only one side, the side that contains the i-th smallest element. Because the pivot is random, the expected size of the part actually searched is a constant fraction of the current size, so the work forms a geometric series: n + n/2 + n/4 + ... = O(n) in expectation, rather than the n log n of sorting both sides."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Chapter 5 carries no questions of its own; its worked material is the partition trace, Figure 5.1 and Figure 5.3, Lemma 5.1 and the RANDOMIZED-SELECT procedure, all covered above.",
      "recap": [
        "Quicksort divides by partitioning, conquers by recursing on both parts, and combines by doing nothing, which is why it sorts in place.",
        "PARTITION keeps a loop invariant of four regions: at most the pivot, greater than the pivot, the pivot itself, and the unexamined rest.",
        "The worst case is a maximally unbalanced split, T(n) = T(n-1) + O(n) = Theta(n squared); the best is a balanced split, Theta(n log n).",
        "Any fixed-proportion split, even 9-to-1, still gives O(n log n) because the depth stays logarithmic and each level costs at most cn.",
        "Randomized quicksort chooses the pivot uniformly at random, and Lemma 5.1 gives Pr{zi compared with zj} = 2/(j-i+1).",
        "Summing that probability over all pairs bounds the expected comparisons by 2n H(n), and H(n) is O(log n), so the expectation is O(n log n).",
        "RANDOMIZED-SELECT finds the i-th smallest element by recursing into one side of the partition only, in expected linear time."
      ]
    },
    /* ================================================================ 6 */
    {
      "title": "Heap Sort - Dr. Amr",
      "summary": "The vocabulary of rooted trees and their array storage, the max-heap property and the parent, left and right formulas, the height of a heap, MAX-HEAPIFY with its 2n/3 bound and its recurrence, BUILD-MAX-HEAP in linear time, and HEAPSORT itself with its trace and its in-place, not-stable verdict.",
      "bigPicture": "Dr. Amr's first deck (Algorithms_Lec1_HeapSort, 52 slides) introduces a data structure rather than an algorithm: the heap, a complete binary tree stored in a plain array. Once the shape and the max-heap property are in place, two procedures do everything. MAX-HEAPIFY repairs one violated node by sinking it, and BUILD-MAX-HEAP runs it over an arbitrary array to make a heap in linear time. HEAPSORT then repeatedly swaps the largest element to the end and shrinks the heap, which gives Theta(n log n) sorting with no extra memory. This is the first sort in the course that is both in place and guaranteed Theta(n log n), and the first use of the tree-versus-array identity that the graph lectures also rely on.",
      "sections": [
        {
          "heading": "Trees, stored in an array",
          "define": "A **rooted tree** is a connected structure with one **root** and no cycles; every node except the root has one **parent**, and a node's **children** are the nodes below it. The **depth** of a node is the number of edges from the root down to it, and the **height** of the tree is the largest depth. A **binary tree** has at most two children per node, a **perfect** binary tree has every level completely filled, and a **complete** binary tree has **all levels full except possibly the last, which is filled from the left**. **A heap is always a complete binary tree, and this shape lets it be stored in an array with no gaps.**",
          "explain": "The completeness condition is what makes the array storage work. If the tree were filled from the right or had gaps, the mapping from positions to indices would break. With a complete tree, the nodes in breadth-first order fill an array from index 1 with no holes, so a tree of n nodes is an array of n elements and the structure costs no extra memory at all. The deck's own key fact says exactly that, and the three drawings of a perfect, a complete and an incomplete tree on the same slide show where the boundary lies.",
          "example": "A heap of ten elements occupies A[1] to A[10]. The root is A[1]; its children are A[2] and A[3]; the children of A[2] are A[4] and A[5]. Reading the array left to right is reading the tree level by level, which is why the last element of the array is always a leaf at the bottom-right of the last level.",
          "connect": "The shape gives the addressing. The next section gives the arithmetic that turns a node's index into its parent's and children's indices, and that arithmetic is what makes the tree operations run at array speed.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The vocabulary of a rooted tree: root, parent, children, leaves, depth and height, drawn on one small tree. Dr. Amr's Algorithms_Lec1_HeapSort, slide 4.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 4",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-01.png\" alt=\"A rooted tree with its root, internal nodes and leaves labelled, showing depth and height\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "figure",
              "caption": "Perfect, complete and neither: a perfect tree fills every level, a complete tree fills the last level from the left, and the third drawing has a gap on the left so it is not complete. Dr. Amr's Algorithms_Lec1_HeapSort, slide 7.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 7",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-02.png\" alt=\"Three small trees labelled Perfect, Complete and Not complete, the last showing a gap in the left of its last level\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Array addressing and the height of a heap",
          "define": "With the array indexed from 0, a node at index i has **parent floor((i-1)/2)**, **left child 2i + 1** and **right child 2i + 2**. With the array indexed from 1, the formulas are **parent floor(i/2)**, **left child 2i** and **right child 2i + 1**. The **height** of a heap of n nodes is **floor(lg n)**.",
          "explain": "The two sets of formulas differ by the offset of the first index and nothing else, which is why a deck may switch between them; the course's own pseudocode uses the 1-based form. The height result follows from completeness: a heap of height h has at least 2 to the h nodes, because the levels above the last are full and there is at least one node on the last level, and at most 2 to the (h+1) minus 1 nodes, because a binary tree of height h cannot hold more. Taking logarithms of the lower bound gives h <= lg n, and the floor follows because h is an integer.",
          "example": "For n = 10, floor(lg 10) = 3, and the trace on slide 35 draws a heap of exactly three levels: one root, two children, four grandchildren, and three nodes on the bottom level. For n = 1 the height is 0, which is the case the recurrence's base case handles.",
          "connect": "The height is the length of the longest root-to-leaf path, so it is the worst-case number of steps MAX-HEAPIFY can take. That is why the height formula appears before the procedure and not after it.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Relation", "0-based array", "1-based array"],
              "rows": [
                ["parent of i", "floor((i-1)/2)", "floor(i/2)"],
                ["left child of i", "2i + 1", "2i"],
                ["right child of i", "2i + 2", "2i + 1"]
              ],
              "caption": "The addressing formulas in both conventions, as the deck presents them."
            }
          ]
        },
        {
          "heading": "The max-heap property",
          "define": "The **max-heap property** is: **for every node i other than the root, the parent of i is greater than or equal to i**, that is **A[parent(i)] >= A[i]**. Equality is allowed. A tree that violates it at any node is not a heap.",
          "explain": "The property is local, which is what makes it maintainable: it constrains each node against its parent and says nothing about nodes in different subtrees. It also has a global consequence worth stating, since the course uses it: the largest element of a max-heap is always at the root, because following the property down any path can only give smaller values. That single fact is what HEAPSORT exploits.",
          "example": "The deck draws the same three-node tree twice. With 12 at the root and children 8 and 3 the property holds, since 12 >= 8 and 12 >= 3. With 12 at the root and children 8 and 12 it still holds, because equality is allowed. With 12 at the root and 14 as the right child it is violated, since 14 > 12, and that tree is not a heap.",
          "connect": "With the property defined, the lecture needs one procedure to restore it after a single violation. That procedure is MAX-HEAPIFY, and it is the only repair tool the rest of the deck uses.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The max-heap property tested on three trees: it holds for 12 over 8 and 3, it holds for 12 over 8 and 12 because equality is allowed, and it is violated by 14 above 12. Dr. Amr's Algorithms_Lec1_HeapSort, slide 11.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 11",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-03.png\" alt=\"Three small trees testing the max-heap property, two labelled Holds and one labelled Violated with 14 above 12\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "MAX-HEAPIFY",
          "define": "**MAX-HEAPIFY(A, i)** assumes the two subtrees of node i are already max-heaps and that A[i] may be smaller than its children. It finds the largest of **A[i]**, **A[left(i)]** and **A[right(i)]**; if the largest is not A[i], it **exchanges A[i] with that child** and **calls itself on that child**. If A[i] is already the largest, it stops.",
          "explain": "The procedure repairs one violation by sinking the offending value one level at a time until it reaches a place where it is at least as large as both children. Because only one subtree can have been disturbed by the swap, only one recursive call is needed, which is why the recurrence is a single term rather than two. The deck's bound is that the subtree's size is **at most 2n/3**, which comes from the worst case for a complete tree, where the left subtree of the root is full to the bottom and the right subtree is full to one level less. The recurrence **T(n) <= T(2n/3) + Theta(1)** then gives **T(n) = O(lg n)** by the Master Theorem, matching the height.",
          "example": "Slide 22 runs MAX-HEAPIFY with i = 1 on the tree 16, 4, 10, 14, 7, 9, 3, 2, 8, 1. A[1] = 16 is larger than both children, so nothing happens in that first step; the deck then shows the same call with the root replaced by 4, where 4 is compared with 16 and 10, swapped with 16, then compared with 14 and 7 in its new position, swapped with 14, and finally compared with 2 and 8, swapped with 8, and stops at a leaf. Three levels of sinking, which is the height of the heap.",
          "connect": "One call repairs one node. Making a heap out of an arbitrary array means calling it on every internal node, from the last one back to the root, which is the next section.",
          "blocks": [
            {
              "type": "figure",
              "caption": "MAX-HEAPIFY at the root, step by step: the value at i = 1 is compared with its children and swapped down, one level per step, until it is larger than both or reaches a leaf. Dr. Amr's Algorithms_Lec1_HeapSort, slide 22.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 22",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-04.png\" alt=\"Three steps of MAX-HEAPIFY at i = 1, showing the value sinking from the root to a lower level with the tree redrawn after each swap\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "formula",
              "title": "The cost of MAX-HEAPIFY",
              "source": "lecture",
              "formula": "T(n) <= T(2n/3) + Theta(1), so T(n) = O(lg n)",
              "symbols": [
                { "symbol": "2n/3", "meaning": "The largest a child subtree can be in a complete binary tree, which happens when the left subtree is full." },
                { "symbol": "Theta(1)", "meaning": "The constant work of comparing the node with its two children and swapping." },
                { "symbol": "lg n", "meaning": "The height of the heap, which is how far a value can sink." }
              ],
              "measures": "The running time of one MAX-HEAPIFY call on a subtree of n nodes.",
              "when": "Every time a single node may violate the heap property, which is inside BUILD-MAX-HEAP and once per step of HEAPSORT.",
              "example": {
                "steps": [
                  { "text": "Identify the recurrence from the structure: one recursive call on a subtree of at most 2n/3 nodes.", "math": "T(n) <= T(2n/3) + c" },
                  { "text": "Apply the Master Theorem with a = 1, b = 3/2 and f(n) = c.", "math": "n to the log_(3/2) 1 = n to the 0 = 1" },
                  { "text": "f(n) is Theta(1), the same order as the leaf count, so case 2 applies.", "math": "T(n) = Theta(1 · log n) = Theta(lg n)" }
                ],
                "result": "O(lg n), the height of the heap, which is the most a value can sink."
              }
            }
          ]
        },
        {
          "heading": "BUILD-MAX-HEAP in linear time",
          "define": "**BUILD-MAX-HEAP(A)** runs **MAX-HEAPIFY(A, i)** for **i from floor(n/2) down to 1**. The loop starts at the last internal node, because every node after it is a leaf and a leaf is already a heap, and works backwards to the root so that when a node is processed both of its subtrees are already heaps.",
          "explain": "The order is the whole correctness argument: MAX-HEAPIFY assumes its subtrees are heaps, and counting down guarantees that. The running time is the interesting part. Counting naively gives n/2 calls each costing up to lg n, which would be O(n lg n); the tighter count uses the height of each node instead. There are at most n/2 to the (h+1) nodes of height h, so the total is bounded by the sum of h/2 to the h, and that series converges to 2. **The deck's sum, sum over h of h/2 to the h = 2, is why BUILD-MAX-HEAP is linear**, not n log n.",
          "example": "Slide 35 traces BUILD-MAX-HEAP on a ten-element array. At i = 1 the root holds 4 with children 16 and 10: 4 swaps with 16, then in its new position 4 is compared with 14 and 7 and swaps with 14, then compared with 2 and 8 and swaps with 8, and stops at a leaf. The finished heap has 16 at the root, 14 and 10 below it, and the rest in heap order.",
          "connect": "A heap on its own is only a data structure. Sorting with it takes one more idea, which is to remove the maximum repeatedly and keep the rest a heap, and that is HEAPSORT.",
          "blocks": [
            {
              "type": "figure",
              "caption": "BUILD-MAX-HEAP traced at i = 1: 4 is compared with 16 and 10 and swapped with 16, then with 14 and 7 and swapped with 14, then with 2 and 8 and swapped with 8, and stops at the leaf. Dr. Amr's Algorithms_Lec1_HeapSort, slide 35.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 35",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-05.png\" alt=\"Four panels tracing BUILD-MAX-HEAP at i = 1 on a ten-node heap, with the value 4 sinking three levels to a leaf\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "HEAPSORT",
          "define": "**HEAPSORT(A)** first calls **BUILD-MAX-HEAP(A)**, so the largest element is at the root. Then **for i from n down to 2** it **exchanges A[1] with A[i]**, **decrements the heap size**, and calls **MAX-HEAPIFY(A, 1)**. Each pass moves the current maximum into its final position at the end of the array and restores the heap on the remaining elements.",
          "explain": "The shrinking heap size is what separates the sorted tail from the heap. After the first exchange the largest element is at A[n] and stays there; after the second, the second largest is at A[n-1]; and after n-1 passes the array is sorted. Each pass costs one MAX-HEAPIFY, which is O(lg n), so the loop costs O(n lg n), and BUILD-MAX-HEAP's linear cost is absorbed. The deck's verdict on the algorithm is that it is **in place but not stable**: it needs no second array, and equal keys can come out in a different relative order from the one they went in with.",
          "example": "Slide 43 traces the first two passes on the ten-element heap 14, 8, 10, 4, 7, 9, 3, 2, 1, 16 after the build. At i = 10 the root 14 swaps with the last element 16, the heap size drops to 9, and the value 1 sinks three levels to restore the heap, leaving 14 in its final place. At i = 9 the new root 10 swaps with 14, the heap size drops to 8, and 1 sinks two levels, leaving 14 and 16 in place at the end.",
          "connect": "HEAPSORT closes the deck's review questions, which run from the height of a heap to the stability of the sort. The next lecture goes the other way: instead of a comparison-based sort with a better structure, it drops comparisons altogether and sorts in linear time.",
          "blocks": [
            {
              "type": "figure",
              "caption": "HEAPSORT traced at i = 10 and i = 9: the root swaps with the last element of the heap, the heap size shrinks, and the new root sinks to restore the property while the sorted tail grows. Dr. Amr's Algorithms_Lec1_HeapSort, slide 43.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slide 43",
              "html": "<img src=\"assets/algorithms/lecture-06/fig-06.png\" alt=\"Two panels of the HEAPSORT trace, at i = 10 and i = 9, each showing the array before and after the swap and the sinking that follows\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "HEAPSORT and MAX-HEAPIFY",
              "code": "HEAPSORT(A)\n  BUILD-MAX-HEAP(A)\n  for i = n down to 2\n      exchange A[1] with A[i]\n      A.heap-size = A.heap-size - 1\n      MAX-HEAPIFY(A, 1)\n\nMAX-HEAPIFY(A, i)\n  l = left(i);  r = right(i)\n  if l <= A.heap-size and A[l] > A[i]      largest = l\n  else                                      largest = i\n  if r <= A.heap-size and A[r] > A[largest] largest = r\n  if largest != i\n      exchange A[i] with A[largest]\n      MAX-HEAPIFY(A, largest)",
              "purpose": "Sort an array in place by building a max-heap and repeatedly moving its maximum to the end.",
              "trace": [
                { "step": "Build the heap on ten elements, so the maximum is at the root.", "vars": "A[1] = 14, heap-size = 10" },
                { "step": "i = 10: exchange A[1] with A[10], shrink the heap, and sink the new root.", "vars": "A[10] = 16, heap-size = 9" },
                { "step": "i = 9: exchange A[1] with A[9], shrink, and sink again.", "vars": "A[9] = 14, heap-size = 8" },
                { "step": "Continue down to i = 2; the heap holds one element and the array is sorted.", "vars": "heap-size = 1" }
              ],
              "output": "The array sorted in place, largest last",
              "why": "Each pass fixes one element at the end and never touches it again, so n-1 passes suffice, and each pass costs one O(lg n) sink. The algorithm needs no second array, which is its advantage over merge sort, and it is not stable, which is its price.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lec1_HeapSort, slides 41 to 45"
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Rooted tree", "definition": "A connected structure with one root, one parent per non-root node, and no cycles." },
        { "term": "Depth and height", "definition": "The depth of a node is its number of edges from the root; the height of a tree is the largest depth in it." },
        { "term": "Perfect binary tree", "definition": "A binary tree in which every level is completely filled." },
        { "term": "Complete binary tree", "definition": "A binary tree whose levels are all full except possibly the last, which is filled from the left." },
        { "term": "Heap", "definition": "A complete binary tree with the heap property, stored in an array with no gaps." },
        { "term": "Max-heap property", "definition": "For every node other than the root, the parent is greater than or equal to the node; equality is allowed." },
        { "term": "MAX-HEAPIFY", "definition": "The procedure that restores the heap property at one node by swapping it with its largest child and recursing, in O(lg n)." },
        { "term": "BUILD-MAX-HEAP", "definition": "The procedure that turns an arbitrary array into a max-heap by running MAX-HEAPIFY from the last internal node back to the root, in linear time." },
        { "term": "HEAPSORT", "definition": "Sorting by building a max-heap and repeatedly exchanging the root with the last heap element, then restoring the heap; Theta(n log n) and in place." },
        { "term": "In place", "definition": "Using only a constant amount of memory beyond the input array." },
        { "term": "Stable sort", "definition": "A sort in which equal keys keep their relative input order in the output." }
      ],
      "oral": [
        {
          "concept": "Why can a heap be stored in an array with no gaps?",
          "answer": "Because a heap is always a complete binary tree: every level is full except possibly the last, and the last is filled from the left. Reading such a tree level by level fills an array from the first index with no holes, so a node at index i has its children at fixed indices and the structure needs no pointers or extra memory."
        },
        {
          "concept": "Give the array formulas for parent, left child and right child, and the height of a heap.",
          "answer": "Indexing from 0: the parent of i is floor((i-1)/2), the left child is 2i+1 and the right child is 2i+2. Indexing from 1: the parent is floor(i/2), the left child is 2i and the right child is 2i+1. The height of a heap of n nodes is floor(lg n), since the levels above the last are full and the last holds at least one node."
        },
        {
          "concept": "State the max-heap property and explain why the maximum is at the root.",
          "answer": "For every node other than the root, the parent is greater than or equal to the node, and equality is allowed. Following any path from the root downwards can only give values that are no larger, so the root is at least as large as every node it can reach, and since the tree is connected that is every node."
        },
        {
          "concept": "Describe MAX-HEAPIFY and derive its running time.",
          "answer": "MAX-HEAPIFY assumes both subtrees of node i are heaps and the value at i may be too small. It compares A[i] with its two children, swaps with the larger if that is bigger than A[i], and recurses on that child; otherwise it stops. Only one subtree is disturbed, and a child subtree holds at most 2n/3 nodes in a complete tree, so T(n) <= T(2n/3) + Theta(1), which the Master Theorem solves as O(lg n)."
        },
        {
          "concept": "Why is BUILD-MAX-HEAP linear rather than O(n log n)?",
          "answer": "Because most nodes are low in the tree and cost almost nothing. Counting n/2 calls at up to lg n each is loose. Counting by height, there are at most n/2 to the (h+1) nodes of height h, so the total is bounded by n times the sum of h/2 to the h, and that sum converges to 2. The loop also runs from the last internal node down to the root, which guarantees each node's subtrees are heaps before it is processed."
        },
        {
          "concept": "Describe HEAPSORT and say what it costs, and whether it is in place and stable.",
          "answer": "HEAPSORT builds a max-heap, then for i from n down to 2 exchanges the root with A[i], decrements the heap size, and calls MAX-HEAPIFY on the root. Each pass puts one more maximum in its final position. The build is linear and the n-1 passes cost O(lg n) each, so the total is Theta(n log n). It is in place, using no extra array, and it is not stable, since equal keys can change their relative order."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Dr. Amr's deck carries a review section of numbered questions at its end; the oral questions above cover the same ground in the lecture's own order. No questions are printed on the slides themselves.",
      "recap": [
        "A heap is a complete binary tree with the heap property, and completeness is what lets it live in a plain array with no gaps.",
        "With 1-based indexing the parent of i is floor(i/2), the children are 2i and 2i+1; the height of a heap of n nodes is floor(lg n).",
        "The max-heap property says every parent is at least its children, equality included, so the maximum sits at the root.",
        "MAX-HEAPIFY sinks one violating value in O(lg n), with the recurrence T(n) <= T(2n/3) + Theta(1).",
        "BUILD-MAX-HEAP runs MAX-HEAPIFY from the last internal node back to the root and costs Theta(n), because the sum of h/2 to the h converges to 2.",
        "HEAPSORT exchanges the root with the last heap element, shrinks the heap and restores it, n-1 times, for Theta(n log n).",
        "HEAPSORT is in place but not stable."
      ]
    },

    /* ================================================================ 7 */
    {
      "title": "Linear Time Sorting - Dr. Amr",
      "summary": "The vocabulary of keys, ranges, digits and stability, why comparison sorting cannot beat Omega(n log n), and the three sorts that escape that bound by not comparing: COUNTING-SORT in Theta(n + k), RADIX-SORT in O(d(n + k)), and BUCKET-SORT in expected Theta(n) with an O(n squared) worst case.",
      "bigPicture": "Dr. Amr's second deck (Algorithms_Lecture2_LinearTimeSort, 49 slides) asks whether sorting can be done faster than n log n and answers yes, but only by giving something up. The first part establishes the lower bound for comparison sorts, so the reader knows exactly what is being escaped. The rest of the lecture builds three sorts that never compare two elements: counting sort counts how many keys are below each key, radix sort runs counting sort on one digit at a time, and bucket sort distributes values into buckets and sorts each bucket. Each has a precondition, an array of small integers, a fixed number of digits, or values spread evenly over a range, and each is linear only when that precondition holds.",
      "sections": [
        {
          "heading": "The vocabulary: keys, ranges, digits and stability",
          "define": "A sort's input is a sequence of **keys**. If every key is an integer in the range **0 to k**, the sort may use the range as part of its method, which is what counting sort does. **Radix sort** treats a key as a sequence of **digits** in some base and sorts one digit at a time. A sort is **stable** if **equal keys appear in the output in the same relative order as in the input**; an output such as 1, 3b, 3a, 4a, 4b is still sorted but is **not stable**, because the two 3s have been reversed.",
          "explain": "Stability sounds like a detail and is not: radix sort only works because its digit passes are stable, since each pass has to preserve the order established by the previous one. The vocabulary slide is therefore the foundation of the whole lecture rather than a warm-up. The distinction between a key and a record matters too, because stability is only meaningful when the equal keys belong to distinguishable records.",
          "example": "The deck's example takes the records 4a, 1, 3a, 4b, 3b. A stable sort returns 1, 3a, 3b, 4a, 4b: the two 3s keep the order they had, and so do the two 4s. A sort that returns 1, 3b, 3a, 4a, 4b is correct as a sort of keys and wrong as a stable sort.",
          "connect": "With stability defined, the lecture can state the barrier that the comparison sorts of the previous lectures cannot cross, and then explain how the three new algorithms get around it.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Stability in one picture: the input 4a, 1, 3a, 4b, 3b comes out as 1, 3a, 3b, 4a, 4b when the sort is stable, and the two 3s would be reversed if it were not. Dr. Amr's Algorithms_Lecture2_LinearTimeSort, slide 5.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture2_LinearTimeSort, slide 5",
              "html": "<img src=\"assets/algorithms/lecture-07/fig-01.png\" alt=\"An input array of labelled equal keys and its stable output, with a note explaining that equal keys keep their input order\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Why comparison sorting stops at Omega(n log n)",
          "define": "A **comparison sort** learns about its input only by comparing pairs of elements. Any comparison sort must make **Omega(n log n)** comparisons in the worst case, because the n! possible orderings of n distinct elements each need a distinct outcome, and a binary comparison tree with n! leaves has height at least **lg(n!)**, which is **Theta(n log n)** by the fact proved in Chapter 3.",
          "explain": "The argument is a counting argument and it is worth having in full, because it explains why the three sorts in this lecture look so different from the ones before. Each comparison has two outcomes, so a tree of height h distinguishes at most 2 to the h orderings. To distinguish n! orderings, h must be at least lg(n!), and lg(n!) is Theta(n log n). The conclusion is not that faster sorting is impossible, it is that faster sorting is impossible **for algorithms that only compare**. Every linear-time sort in this lecture therefore reads the keys themselves, using them as array indices or as digits.",
          "example": "For n = 3 there are 6 orderings, so at least lg 6 = 2.58 comparisons are needed in the worst case, which means 3. For n = 1 000 000, lg(n!) is about 18.5 million, which is why a comparison sort on a million keys cannot be linear.",
          "connect": "Reading the keys as indices is exactly what counting sort does, and it is the first of the three ways out of the bound.",
          "blocks": []
        },
        {
          "heading": "COUNTING-SORT",
          "define": "**COUNTING-SORT** sorts n integers in the range **0 to k**. It builds an array **C[0..k]** where **C[x] counts how many elements equal x**; it then turns those counts into **prefix sums**, so that **C[x] holds the number of elements at most x**; and finally it walks the input **backwards**, placing each element **A[i] into position C[A[i]]** and decrementing that count. Walking backwards is what makes the sort **stable**.",
          "explain": "The prefix sum is the trick. After it, C[x] is the last position the value x can occupy in the sorted output, because C[x] elements are at most x. Placing from the back of the input and decrementing keeps equal keys in their original order, which is exactly the stability radix sort will need. The cost is **Theta(n + k)**: one pass to count, one to prefix-sum the range, one to place. When k is O(n) the sort is linear; when k is huge, the range dominates and counting sort is a bad choice.",
          "example": "The deck's trace uses n = 11 elements with keys from 0 to 6. Counting gives the number of each key; the prefix sums give the last position of each key; and walking the input from the right places each element into its slot. Because the walk is backwards, two equal keys are placed from right to left, so the one that came first in the input still comes first in the output.",
          "connect": "Counting sort's requirement, keys in a small range, is restrictive. Radix sort removes it by sorting the digits of large keys one at a time with counting sort, which is the next section.",
          "blocks": [
            {
              "type": "figure",
              "caption": "COUNTING-SORT's first step: the counts of each key from 0 to 6 for the eleven-element array, before the prefix sums turn them into positions. Dr. Amr's Algorithms_Lecture2_LinearTimeSort, slide 18.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture2_LinearTimeSort, slide 18",
              "html": "<img src=\"assets/algorithms/lecture-07/fig-02.png\" alt=\"The counting array C indexed from 0 to 6 with the counts of each key after one pass over the eleven-element input\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "COUNTING-SORT",
              "code": "COUNTING-SORT(A, n, k)\n  let C[0..k] be a new array\n  for i = 0 to k\n      C[i] = 0\n  for j = 1 to n\n      C[A[j]] = C[A[j]] + 1        // C[i] now holds the number of elements equal to i\n  for i = 1 to k\n      C[i] = C[i] + C[i-1]         // C[i] now holds the number of elements at most i\n  for j = n down to 1\n      B[C[A[j]]] = A[j]\n      C[A[j]] = C[A[j]] - 1        // place from the back, to stay stable\n  return B",
              "purpose": "Sort n integers in the range 0 to k in linear time, without comparing any two of them.",
              "keyPoints": [
                { "code": "for j = 1 to n: C[A[j]] = C[A[j]] + 1", "text": "The first pass counts occurrences of each key." },
                { "code": "C[i] = C[i] + C[i-1]", "text": "The prefix sum turns a count into a last position." },
                { "code": "for j = n down to 1", "text": "Walking backwards is what keeps the sort stable." }
              ],
              "trace": [
                { "step": "Eleven elements with keys from 0 to 6 are counted.", "vars": "C = [count of 0, ..., count of 6]" },
                { "step": "The prefix sums give each key its last output position.", "vars": "C[i] = number of elements <= i" },
                { "step": "The last element of the input is placed at its key's position, and that count drops by one.", "vars": "B[C[A[n]]] = A[n]" },
                { "step": "The walk continues to the first element, leaving B sorted.", "vars": "B sorted" }
              ],
              "output": "B, the sorted array",
              "why": "No two elements are ever compared: the keys are used as array indices, which is why the Omega(n log n) comparison bound does not apply. The price is the array of size k and the requirement that the keys be small integers.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture2_LinearTimeSort, slides 15 to 21"
            }
          ]
        },
        {
          "heading": "RADIX-SORT",
          "define": "**RADIX-SORT** sorts n keys of **d digits** in base b by running a **stable** counting sort on **one digit at a time**, starting with the **least significant digit** and finishing with the most significant. Sorting the least significant digit first looks wrong and is not: each later pass is stable, so it preserves the order established by the earlier passes on the digits below it.",
          "explain": "The correctness argument is an induction on the passes. After the first pass the keys are sorted by their last digit. Assume after pass t they are sorted by the last t digits; pass t+1 sorts them by digit t+1 and, being stable, leaves keys with the same digit t+1 in the order they already had, which is the order of their lower t digits. So after d passes the keys are sorted on all d digits. The cost is **O(d(n + b))**, which is linear when d and b are constants, and the deck's summary is **O(d(n + k))** with k the base.",
          "example": "The deck's example sorts 329, 457, 657, 839, 436, 720, 355 by three passes. Pass 1 on the ones digit gives 720, 355, 436, 457, 657, 329, 839; pass 2 on the tens digit gives 720, 329, 436, 839, 355, 457, 657; pass 3 on the hundreds digit gives the sorted list 329, 355, 436, 457, 657, 720, 839. At every pass the ties keep the order of the previous column, which is the stability the method depends on.",
          "connect": "Radix sort removes counting sort's small-range requirement but adds a pass per digit. Bucket sort takes the other route, assuming the keys are spread evenly over a continuous range, and gets expected linear time from that assumption instead.",
          "blocks": [
            {
              "type": "figure",
              "caption": "RADIX-SORT in three passes on seven three-digit numbers: ones, then tens, then hundreds, with the digit in use highlighted and ties keeping the order of the previous pass. Dr. Amr's Algorithms_Lecture2_LinearTimeSort, slide 27.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture2_LinearTimeSort, slide 27",
              "html": "<img src=\"assets/algorithms/lecture-07/fig-03.png\" alt=\"Three passes of radix sort over seven three-digit numbers, one column per digit, showing the array after each stable pass\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "BUCKET-SORT",
          "define": "**BUCKET-SORT** assumes the n keys are **real numbers spread uniformly over the interval [0, 1)**. It divides the interval into **n buckets of equal size**, **distributes each key into the bucket floor(n · A[i])**, **sorts each bucket** with insertion sort, and **concatenates the buckets in order**. The deck's example uses ten keys and ten buckets, listing for each key the value and its bucket index floor(10 · A[i]).",
          "explain": "The distribution is what makes it fast, and the analysis is about the distribution rather than the algorithm. If the keys are uniform, the expected number of keys in a bucket is 1, so each bucket's insertion sort costs expected constant time, and the total is **expected Theta(n)**. The quantity the proof needs is **E[n_i squared]**, the expected square of a bucket's size, which comes out as 2 - 1/n for the uniform distribution, and that is what keeps the sum of the per-bucket costs linear. If the keys are **not** spread evenly, everything lands in one bucket and the cost is **O(n squared)**, the worst case of the insertion sort inside it.",
          "example": "With the ten keys .78, .17, .39, .26, .72, .94, .21, .12, .68, .23, the buckets hold: bucket 1 the values .12 and .17, bucket 2 the values .21, .23 and .26, bucket 3 .39, bucket 6 .68, bucket 7 .72 and .78, and bucket 9 .94. Sorting each bucket and concatenating gives the sorted list, and no bucket holds more than three keys.",
          "connect": "The lecture closes with the comparison table that puts the three sorts beside the comparison sorts, and the point of the table is the precondition column: each linear sort is linear only on the input it was designed for.",
          "blocks": [
            {
              "type": "figure",
              "caption": "BUCKET-SORT's distribution step: ten keys, the bucket index floor(10 · A[i]) for each, and the ten buckets after distribution. Dr. Amr's Algorithms_Lecture2_LinearTimeSort, slide 33.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture2_LinearTimeSort, slide 33",
              "html": "<img src=\"assets/algorithms/lecture-07/fig-04.png\" alt=\"A table of ten keys with their bucket indices beside ten buckets after distribution, some holding two or three keys\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "source": "lecture",
              "head": ["Sort", "Precondition", "Time"],
              "rows": [
                ["Comparison sorts (merge, heap, quick)", "A comparison order on the keys", "Omega(n log n)"],
                ["COUNTING-SORT", "Integer keys in the range 0 to k", "Theta(n + k)"],
                ["RADIX-SORT", "Keys of d digits in base k", "O(d(n + k))"],
                ["BUCKET-SORT", "Keys uniform over [0, 1)", "Theta(n) expected, O(n squared) worst"]
              ],
              "caption": "The lecture's summary of the four positions, with the precondition that each linear sort depends on."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Key", "definition": "The part of a record that the sort orders by." },
        { "term": "Stable sort", "definition": "A sort in which equal keys keep their relative input order in the output." },
        { "term": "Comparison sort", "definition": "A sort that learns about its input only through pairwise comparisons, and therefore needs Omega(n log n) comparisons in the worst case." },
        { "term": "COUNTING-SORT", "definition": "A sort that counts occurrences of each key in the range 0 to k, prefix-sums the counts into positions, and places elements from the back; Theta(n + k) and stable." },
        { "term": "Prefix sum", "definition": "The running total of the counts, which turns the count of a key into the last position it occupies in the sorted output." },
        { "term": "RADIX-SORT", "definition": "Sorting d-digit keys by a stable counting sort on one digit at a time, least significant first; O(d(n + k))." },
        { "term": "Digit", "definition": "One position of a key in a chosen base; radix sort processes one digit per pass." },
        { "term": "BUCKET-SORT", "definition": "Sorting keys uniform over [0, 1) by distributing them into n buckets, sorting each with insertion sort, and concatenating; expected Theta(n)." },
        { "term": "E[n_i squared]", "definition": "The expected square of a bucket's size, which the bucket sort analysis uses to bound the total cost." }
      ],
      "oral": [
        {
          "concept": "What does it mean for a sort to be stable, and why does stability matter here?",
          "answer": "Equal keys keep the same relative order in the output as they had in the input. It matters because radix sort depends on it: each digit pass is a stable counting sort, so the order established by the lower digits survives the pass on the next digit. Without stability radix sort would destroy the work of its own earlier passes."
        },
        {
          "concept": "State the lower bound for comparison sorting and give the argument.",
          "answer": "Any comparison sort needs Omega(n log n) comparisons in the worst case. There are n! possible orderings of n distinct keys and each must be distinguished, while a comparison tree of height h has at most 2 to the h leaves. So h >= lg(n!), and lg(n!) is Theta(n log n). The bound applies only to sorts that use comparisons, which is why counting, radix and bucket sort can beat it."
        },
        {
          "concept": "Describe COUNTING-SORT, including why it walks the input backwards.",
          "answer": "It counts occurrences of each key in the range 0 to k, prefix-sums the counts so that C[x] holds the number of elements at most x, then places each element into B at index C[A[i]] and decrements that count. Walking the input from the last element to the first keeps equal keys in their original order, which makes the sort stable. The cost is Theta(n + k), one pass for each of the three loops."
        },
        {
          "concept": "Why does radix sort work from the least significant digit, and what does it cost?",
          "answer": "Because each pass is stable, so sorting on a higher digit does not disturb the ordering already established on the lower digits. By induction, after t passes the keys are correctly ordered by their last t digits, and after d passes by all of them. It costs one counting sort per digit, so O(d(n + k)) where k is the base, which is linear when d and k are constants."
        },
        {
          "concept": "Describe BUCKET-SORT and explain when it is linear and when it is quadratic.",
          "answer": "It assumes the keys are uniform real numbers in [0, 1), puts each key into bucket floor(n · A[i]), sorts each bucket with insertion sort, and concatenates the buckets. When the keys are uniform the expected bucket size is 1, and the expected square E[n_i squared] keeps the total cost at expected Theta(n). When the keys are not spread evenly, one bucket can hold everything and the insertion sort inside it costs O(n squared), which is the worst case."
        },
        {
          "concept": "What does each linear-time sort give up to get its speed?",
          "answer": "Counting sort needs integer keys in a small range 0 to k, since the array C has size k. Radix sort needs a fixed number of digits and pays a pass per digit. Bucket sort needs the keys to be uniformly distributed over a known interval. Each precondition is what lets the algorithm use the keys as data rather than comparing them, and each is where the Omega(n log n) comparison bound is evaded."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Dr. Amr's deck ends with numbered review questions; the oral questions above cover the same ground in the deck's order. No questions are printed on the slides themselves.",
      "recap": [
        "A sort is stable when equal keys keep their input order, and stability is what radix sort is built on.",
        "Comparison sorting needs Omega(n log n) comparisons, since n! orderings need a tree of height at least lg(n!), so beating the bound means not comparing.",
        "COUNTING-SORT counts keys in the range 0 to k, prefix-sums the counts into positions, and places elements from the back for stability, in Theta(n + k).",
        "RADIX-SORT runs a stable counting sort on one digit at a time from the least significant up, in O(d(n + k)).",
        "BUCKET-SORT distributes uniform keys into n buckets, insertion-sorts each, and concatenates, in expected Theta(n) with an O(n squared) worst case.",
        "Every linear sort depends on a precondition on the keys: a small integer range, a fixed number of digits, or an even spread."
      ]
    },
    /* ================================================================ 8 */
    {
      "title": "Dynamic Programming and Greedy - Dr. Amr",
      "summary": "Two ways of building an algorithm from subproblems: recursion and its cost, memoization top-down and bottom-up, greedy choice with the change-making example and the case where greedy is wrong, the fractional knapsack that greedy solves, and the 0-1 knapsack table that is kept for reference only and is not in the exams.",
      "bigPicture": "Dr. Amr's third deck (Algorithms_Lecture3_DP_Greedy_v2, 48 slides) is about two strategies that both build an answer out of smaller answers, and about how to tell them apart. Dynamic programming solves every subproblem once, stores the answers, and combines them; greedy commits to the choice that looks best now and never revisits it. The lecture shows the cost of plain recursion on Fibonacci, fixes it with memoization, then runs the same comparison on change-making and on two versions of the knapsack. The conclusion is not that one is better: greedy is faster where it is correct, and dynamic programming is correct where greedy is not, so the lecture spends its time on how to tell which case you are in. Slides 35 to 42, the 0-1 knapsack dynamic program, are marked on the deck as reference only and the professor has said they are not in the exams; they are explained here for completeness and nothing is asked about them.",
      "sections": [
        {
          "heading": "Recursion, subproblems and the cost of solving the same thing twice",
          "define": "A problem has **optimal substructure** when an optimal solution contains optimal solutions to its subproblems, which is what allows a solution to be built from smaller ones. The **Fibonacci** recurrence **F(n) = F(n-1) + F(n-2)**, with **F(0) = 0 and F(1) = 1**, is the lecture's first example, and its **recursion tree for F(6) contains 25 calls** for a value that needs six additions.",
          "explain": "The tree is drawn on the deck and the duplication is visible in it: F(4) is computed twice, F(3) three times, F(2) five times. The count of calls grows like **Theta(phi to the n)**, where phi is the golden ratio, so the running time is exponential in n while the number of distinct subproblems is only n. That gap, exponential work for a linear number of distinct subproblems, is the problem that dynamic programming exists to close.",
          "example": "F(6) needs F(5) and F(4). F(5) needs F(4) and F(3), so F(4) is computed a second time before F(5) is finished. Each repeat doubles the work below it, which is why the 25 calls of F(6) become 41 for F(7) and grow without bound in the ratio phi.",
          "connect": "The fix is to remember the answers, and the two ways of remembering are the two halves of dynamic programming: memoization, which keeps the recursion and adds a table, and the bottom-up table, which drops the recursion.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The recursion tree of F(6): every call is drawn, and the same subproblem appears again and again, which is why the count reaches 25 for a value that needs six additions. Dr. Amr's Algorithms_Lecture3_DP_Greedy_v2, slide 10.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture3_DP_Greedy_v2, slide 10",
              "html": "<img src=\"assets/algorithms/lecture-08/fig-01.png\" alt=\"The full recursion tree for F(6), showing repeated subproblems such as F(4) and F(3) appearing in several branches\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Memoization and the bottom-up table",
          "define": "**Top-down dynamic programming**, or **memoization**, keeps the recursive procedure but stores each answer the first time it is computed and returns the stored value on every later call. **Bottom-up dynamic programming** fills a table of subproblem answers in an order that guarantees every answer needed is already there, then reads the final cell.",
          "explain": "Both remove the duplication and both cost **O(n)** for Fibonacci, since each of the n subproblems is solved once and each solution costs constant time. The difference is the direction and the overhead. Memoization is easier to write when the recursion is natural and only computes the subproblems that are actually reached; the bottom-up table avoids the call stack and the lookup check, which is why it is usually faster in practice. The deck draws the memoized F(6) tree beside the original, and the second drawing is the same shape with the repeated branches cut off.",
          "example": "Bottom-up Fibonacci keeps two cells, the answers for n-1 and n-2, and fills from 0 upward: 0, 1, 1, 2, 3, 5, 8. Six additions for F(6), against 25 calls in the plain recursion, and the space is two numbers rather than a table of n.",
          "connect": "Fibonacci is the demonstration, not the point. The same two techniques apply to the change-making and knapsack problems that follow, where the subproblem is not a number but an amount or a capacity.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The same F(6) tree after memoization: the branches that recompute a stored answer are cut away, so each subproblem appears once. Dr. Amr's Algorithms_Lecture3_DP_Greedy_v2, slide 17.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture3_DP_Greedy_v2, slide 17",
              "html": "<img src=\"assets/algorithms/lecture-08/fig-02.png\" alt=\"The F(6) recursion tree after memoization, with repeated branches removed and each subproblem appearing once\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Greedy choice, and the case where it is wrong",
          "define": "A **greedy algorithm** builds a solution by making **the choice that looks best at the moment** and never reconsidering it. **Making change** is the lecture's example: with the usual coins, paying **$6.39** is done by taking the largest coin that fits, again and again, which is the way people actually count out money.",
          "explain": "Greedy is correct only when the problem has the **greedy-choice property**, meaning a locally best choice can always be part of a globally best solution. That property is a fact about the coin system, not about greedy algorithms in general, and the deck proves it by counterexample. With coins of **1, 7 and 10 krons** and an amount of **15**, greedy takes the 10 first, then five 1s, for **six coins**; the optimal answer is **7 + 7 + 1, three coins**. So the locally best choice, taking the largest coin, is not part of the best solution here.",
          "example": "The deck repairs greedy with dynamic programming on the same problem: **C[a] = the fewest coins for amount a**, filled for every amount up to 15 from the coin values. The table gives **C[15] = 1 + min(C[14], C[8], C[5]) = 1 + min(2, 2, 5) = 3**, matching the optimal answer. A companion array **L[]** records which coin was used at each amount, so the actual set of coins can be recovered by walking back from 15 rather than only knowing the count.",
          "connect": "Change-making shows greedy failing on one coin system. The knapsack shows it failing on one version of a problem and succeeding on another, which is the sharper lesson.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Greedy on 15 krons with coins 1, 7 and 10 takes six coins, while the dynamic-programming table underneath returns C[15] = 3 by combining the best answers for 14, 8 and 5. Dr. Amr's Algorithms_Lecture3_DP_Greedy_v2, slide 25.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture3_DP_Greedy_v2, slide 25",
              "html": "<img src=\"assets/algorithms/lecture-08/fig-03.png\" alt=\"The greedy choice of coins for 15 krons above a dynamic programming table of fewest coins for every amount from 0 to 15\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Fractional knapsack: greedy is optimal",
          "define": "In the **fractional knapsack** problem a thief can take **fractions of items**, each item has a **value v_i** and a **weight w_i**, and the knapsack holds **W**. The greedy rule is to sort the items by **value per unit weight, v_i/w_i**, and take as much as possible of each in that order.",
          "explain": "Greedy is optimal here because the problem can be split: if an item does not fit whole, part of it is taken and the rest is left, so there is never a reason to skip a high-density item to make room for a lower-density one. That is the exchange argument the deck relies on. The cost is the sort by density, which is **O(n log n)**.",
          "example": "The deck's first example has three items, values 60, 100 and 120, weights 10, 20 and 30, and a knapsack of **W = 50**. The densities are 6, 5 and 4, so greedy takes all of item 1 (weight 10, value 60), all of item 2 (weight 30, value 160) and **20/30 of item 3**, filling the knapsack exactly to 50 for **$240**. The second example, five liquids with W = 10, is worked the same way and reaches **124**.",
          "connect": "The fractional problem is the one greedy solves. The next section is the same problem with one word changed, whole items instead of fractions, and greedy stops being correct.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Fractional knapsack with W = 50: the items, their densities, and the greedy fill taking all of items 1 and 2 and 20/30 of item 3 for $240. Dr. Amr's Algorithms_Lecture3_DP_Greedy_v2, slide 31.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture3_DP_Greedy_v2, slide 31",
              "html": "<img src=\"assets/algorithms/lecture-08/fig-04.png\" alt=\"A table of three items with values 60, 100 and 120 and weights 10, 20 and 30, and the greedy steps that fill a knapsack of 50 for a total of 240\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "0-1 knapsack: greedy fails, and the table that fixes it (reference only)",
          "define": "In the **0-1 knapsack** an item is taken **whole or not at all**. Greedy by density is then wrong: the deck's example has three items of value **$60, $100 and $120** with weights **10, 20 and 30** and a knapsack of **W = 50**, where greedy by density takes items 1 and 2 for **$160** while taking items 2 and 3 gives **$220**. The dynamic program defines **a table indexed by item and capacity**, where cell (i, w) holds the best value achievable using the first i items within capacity w, filled from the recurrence that either skips item i or takes it and adds the best value for the remaining capacity.",
          "explain": "The table is the honest solution to the problem greedy cannot solve: every subproblem, item i within capacity w, is solved once, in the order of increasing i and w, and the answer at the last cell is the best value. The cost is **O(nW)**, which is the number of cells, and that is the reason the deck marks the section for reference: W is a number in the input, not the size of the input, so O(nW) is not polynomial in the input's length. The deck's own label on the slides is **For reference only**, and Dr. Amr has said this material is not in the exams, so this lecture explains it and asks nothing about it.",
          "example": "The deck's table runs a knapsack of **W = 5** over four items, filling the rows for i = 0 to 3 and reading the answer from the last cell. The recovery step walks back through the table to list which items were taken, exactly as the change-making table walked back through L[]. Row i = 3 of that table is drawn on slide 40 with the reference-only marker.",
          "connect": "The lecture's closing summary sets the three paradigms side by side: plain recursion, which repeats work; dynamic programming, which solves each subproblem once and is always correct but costs a table; and greedy, which is the cheapest and needs the greedy-choice property proved before it can be trusted.",
          "blocks": [
            {
              "type": "note",
              "title": "Reference only, not in the exams",
              "source": "lecture",
              "text": "The 0-1 knapsack dynamic program, slides 35 to 42 of this deck, is marked **For reference only** on the slides themselves, and the professor has said it is not in the exams. Read it for the shape of a two-dimensional table and its recovery step, not as examinable material. Nothing in this book's question bank is built on these slides."
            },
            {
              "type": "figure",
              "caption": "The 0-1 knapsack table at row i = 3 for a knapsack of W = 5, carrying the deck's own reference-only marker. Dr. Amr's Algorithms_Lecture3_DP_Greedy_v2, slide 40.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture3_DP_Greedy_v2, slide 40, marked For reference only",
              "html": "<img src=\"assets/algorithms/lecture-08/fig-05.png\" alt=\"A dynamic programming row for the 0-1 knapsack with capacity 5, with the deck's reference-only marker visible on the slide\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "source": "lecture",
              "head": ["Problem", "Greedy", "Dynamic programming"],
              "rows": [
                ["Change making, coins 1, 7, 10, amount 15", "Six coins: 10 + 1+1+1+1+1", "Three coins: 7 + 7 + 1"],
                ["Fractional knapsack", "Optimal, by density", "Correct but unnecessary"],
                ["0-1 knapsack", "Wrong: $160 instead of $220", "Optimal, in O(nW)"]
              ],
              "caption": "The lecture's three comparisons, which are the whole argument for knowing both paradigms."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Optimal substructure", "definition": "The property that an optimal solution contains optimal solutions to its subproblems." },
        { "term": "Overlapping subproblems", "definition": "The property that the same subproblem is reached by several different paths of the recursion, which is what makes memoization worth doing." },
        { "term": "Memoization", "definition": "Top-down dynamic programming: keep the recursion, but store each computed answer and return the stored value when the subproblem is met again." },
        { "term": "Bottom-up dynamic programming", "definition": "Fill a table of subproblem answers in an order that guarantees the answers needed are already present." },
        { "term": "Greedy algorithm", "definition": "An algorithm that commits to the choice that looks best at the moment and never revisits it." },
        { "term": "Greedy-choice property", "definition": "The property that a locally best choice can always be extended to a globally optimal solution; without it greedy can be wrong." },
        { "term": "Fractional knapsack", "definition": "A knapsack problem in which fractions of items may be taken; greedy by value per unit weight is optimal." },
        { "term": "0-1 knapsack", "definition": "A knapsack problem in which each item is taken whole or not at all; greedy fails and a dynamic program in O(nW) solves it." },
        { "term": "Making change", "definition": "Paying an amount with the fewest coins; greedy is right for some coin systems and wrong for others." }
      ],
      "oral": [
        {
          "concept": "Why is the plain recursive Fibonacci slow, and what exactly is repeated?",
          "answer": "Because it recomputes the same subproblems many times. The recursion tree for F(6) contains 25 calls for a value that needs six additions, with F(4) computed twice, F(3) three times and F(2) five times. The number of distinct subproblems is only n, but the number of calls grows like phi to the n, so the work is exponential where the problem is linear."
        },
        {
          "concept": "Compare top-down memoization with bottom-up dynamic programming.",
          "answer": "Memoization keeps the recursive procedure and stores each answer the first time it is computed, returning the stored value later; it only solves the subproblems actually reached, but pays for the call stack and a lookup on each call. Bottom-up fills a table in an order that guarantees the needed answers exist, with no recursion and no lookup check, so it is usually faster and is the form the deck uses for tables. Both solve each subproblem once, so both take O(n) on Fibonacci."
        },
        {
          "concept": "Give the case that shows greedy is not always optimal for making change.",
          "answer": "With coins of 1, 7 and 10 krons and an amount of 15, greedy takes the largest coin that fits, 10, then five 1s, using six coins. The optimal answer is 7 + 7 + 1, three coins. So the locally best choice was not part of a globally best solution, which is exactly the failure of the greedy-choice property."
        },
        {
          "concept": "Why is greedy optimal for the fractional knapsack but wrong for the 0-1 knapsack?",
          "answer": "In the fractional problem an item can be split, so taking the highest value per unit weight first can never be a mistake: whatever does not fit is left and the rest of the capacity goes to lower densities. In the 0-1 problem an item must be taken whole, so a high-density item can use capacity that two lower-density items would have filled better. The deck's example takes $160 greedily where $220 is achievable."
        },
        {
          "concept": "Describe the dynamic-programming solution to the 0-1 knapsack and its cost.",
          "answer": "Build a table whose cell (i, w) holds the best value obtainable from the first i items within capacity w. Fill it in order of increasing i and w, either skipping item i or taking it and adding the best value for the remaining capacity. The answer is the last cell, and a walk back through the table recovers which items were taken. The cost is O(nW), the number of cells, which is not polynomial in the size of the input because W is a number rather than a count."
        },
        {
          "concept": "When should you use dynamic programming and when greedy?",
          "answer": "Use greedy when the greedy-choice property can be proved, since it is the cheaper of the two and needs no table; the fractional knapsack and change-making with a well-behaved coin system are the cases the lecture shows. Use dynamic programming when the local choice can be wrong, as in change-making with 1, 7 and 10 krons or the 0-1 knapsack, since it solves every subproblem once and is always correct at the cost of the table's time and space."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Slides 35 to 42, the 0-1 knapsack dynamic program, are marked For reference only on the deck and the professor has said they are not in the exams; the lecture explains them for completeness and the question bank asks nothing about them. The rest of the deck carries review questions at its end, covered by the oral questions above.",
      "recap": [
        "Optimal substructure is what lets a solution be built from smaller ones; overlapping subproblems are what make the same work happen twice.",
        "Plain recursive Fibonacci makes 25 calls for F(6) and grows like phi to the n, though there are only n distinct subproblems.",
        "Memoization keeps the recursion and stores answers; the bottom-up table drops the recursion and fills in a safe order; both make Fibonacci O(n).",
        "Greedy commits to the locally best choice, which is safe only when the greedy-choice property holds.",
        "With coins 1, 7 and 10, greedy pays 15 with six coins where three are possible, and a dynamic program with an L[] array recovers the three.",
        "Fractional knapsack is solved optimally by taking items in order of value per unit weight, filling the last one partly; the deck's W = 50 example reaches $240.",
        "0-1 knapsack breaks greedy ($160 against $220) and needs an O(nW) table, which the deck marks reference only and the exams do not cover."
      ]
    },

    /* ================================================================ 9 */
    {
      "title": "Minimum Spanning Trees - Dr. Amr",
      "summary": "Graph vocabulary and the two standard representations, disjoint sets with union by rank and path compression, spanning trees and their cost, cut, crossing, light and safe edges with GENERIC-MST, then Kruskal and Prim with worked examples and their running times.",
      "bigPicture": "Dr. Amr's fourth deck (Algorithms_Lecture4_MST_Phoenix, 46 slides) takes the course from arrays to graphs. The problem is to connect every vertex of a weighted undirected graph with the cheapest possible set of edges, and the answer is the minimum spanning tree. The lecture builds the machinery in the right order: the vocabulary and the two ways to store a graph, the disjoint-set structure that Kruskal needs, the definitions of a cut and a safe edge that both algorithms rest on, and then the two algorithms themselves, Kruskal building a forest edge by edge and Prim growing a single tree vertex by vertex. Both are greedy, and this is the lecture where the greedy-choice property from the previous deck is actually proved.",
      "sections": [
        {
          "heading": "Graph vocabulary and the two representations",
          "define": "A **graph G = (V, E)** has a set of **vertices V** and a set of **edges E**. An **undirected** graph has edges with no direction, and a **weighted** graph gives every edge a number, its **weight**. A **path** is a sequence of edges connecting vertices, a **cycle** is a path that returns to its start, and a graph is **connected** if a path exists between every pair of vertices. A **tree** is a connected graph with no cycles. For a simple undirected graph, **|E| <= |V| squared / 2**, so **|E| = O(V squared)**.",
          "explain": "The bound on the number of edges is what decides which representation to use. An **adjacency list** stores, for each vertex, the list of its neighbours; it takes **Theta(V + E)** space and is the right choice for a sparse graph. An **adjacency matrix** stores a V by V table and takes **Theta(V squared)** space whatever the graph looks like, but answers the question *is there an edge between u and v* in constant time. The deck's point about logarithms is that **lg E = O(lg V)** for a connected graph, because E is at most V squared and a logarithm turns a square into a factor of two. That identity is what lets the running times of Kruskal and Prim be compared.",
          "example": "A road network of 1000 towns with 1200 roads is sparse: an adjacency list stores about 2400 entries for the undirected edges, while a matrix stores a million cells, almost all of them empty. A dense graph with most pairs connected is the other way round, and the matrix's constant-time edge test earns its space.",
          "connect": "Both algorithms in this lecture need to know whether two vertices are already connected, and answering that quickly is a data structure problem in its own right. That structure is the disjoint set, and it comes next.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Representation", "Space", "Edge test u to v", "Best for"],
              "rows": [
                ["Adjacency list", "Theta(V + E)", "Scan u's list", "Sparse graphs"],
                ["Adjacency matrix", "Theta(V squared)", "Constant time", "Dense graphs"]
              ],
              "caption": "The two representations the deck compares, with the trade they make."
            }
          ]
        },
        {
          "heading": "Disjoint sets: MAKE-SET, FIND-SET and UNION",
          "define": "A **disjoint-set** structure keeps a collection of **disjoint** sets and supports three operations: **MAKE-SET(x)**, which creates a new set containing only x; **FIND-SET(x)**, which returns the set that contains x; and **UNION(x, y)**, which merges the two sets containing x and y. Kruskal's algorithm uses exactly these three: it asks whether two vertices are already in the same set before adding an edge.",
          "explain": "The naive implementation, one linked list per set, gives **Theta(n squared)** for a sequence of unions, because every merge has to relabel every element of one list. Two improvements fix it. **Union by rank** attaches the shorter tree under the taller one and gives **O(m lg n)** for m operations. **Path compression** makes every node on a find path point straight at the root, so later finds are almost free. Together they give **O(m alpha(n))**, where **alpha(n)** is the inverse Ackermann function, which is at most 4 for any n that could be stored in a computer, so the cost is effectively constant per operation. The deck also shows the structure written out in Python, C++ and Java, which is unusual for this course and is there because the structure is used in practice.",
          "example": "Kruskal on a graph with 5 vertices starts with five singleton sets. Adding the edge (a, b) merges them, and FIND-SET(a) then returns the same set as FIND-SET(b). Adding the edge (c, d) merges another pair. An edge (a, c) is then safe, because a and c are in different sets; an edge (b, d) would be rejected, because b and d are already connected through a and c and adding it would make a cycle.",
          "connect": "With the structure in place, the lecture can define what a spanning tree is and what makes one minimum, which is the problem both algorithms solve.",
          "blocks": []
        },
        {
          "heading": "Spanning trees and minimum spanning trees",
          "define": "A **spanning tree** of a connected undirected graph is a **subgraph that is a tree and contains every vertex**. Every spanning tree of a graph on |V| vertices has exactly **|V| - 1** edges. The **cost w(T)** of a spanning tree T is **the sum of the weights of its edges**, and a **minimum spanning tree** is **a spanning tree of minimum cost among all spanning trees of the graph**.",
          "explain": "Two facts make the problem well behaved. Every spanning tree has the same number of edges, so the only thing that can differ is which edges, and therefore the total weight. And an MST is not necessarily unique: if two edges have equal weight, different choices can give different trees of the same minimum cost. The deck states the uniqueness condition as well: the MST is unique when all edge weights are distinct.",
          "example": "The deck's weighted graph has three spanning trees. The first costs **10 + 9 + 32 + 23 = 74**, the second costs **7 + 9 + 32 + 23 = 71**, and the third costs **10 + 7 + 32 + 23 = 72**. The second is the minimum spanning tree, and the only difference between the three is which one edge was dropped from the single cycle, which is the same counting argument the deck makes on its earlier example: one cycle, three edges, three spanning trees.",
          "connect": "The three-tree example shows the answer is a choice among edges. The definitions that follow say how to make that choice safely, one edge at a time.",
          "blocks": [
            {
              "type": "figure",
              "caption": "One graph and three of its spanning trees, each dropping a different edge of the single cycle, so each has four edges on five vertices. Dr. Amr's Algorithms_Lecture4_MST_Phoenix, slide 20.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture4_MST_Phoenix, slide 20",
              "html": "<img src=\"assets/algorithms/lecture-09/fig-01.png\" alt=\"A small weighted graph beside three spanning trees of it, each missing one edge of the graph's cycle\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "figure",
              "caption": "The cost of a spanning tree as the sum of its edge weights: three trees on the same graph cost 74, 71 and 72, so the middle one is the minimum spanning tree. Dr. Amr's Algorithms_Lecture4_MST_Phoenix, slide 23.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture4_MST_Phoenix, slide 23",
              "html": "<img src=\"assets/algorithms/lecture-09/fig-02.png\" alt=\"A weighted graph with three spanning trees and the arithmetic summing each tree's edge weights to 74, 71 and 72\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Cuts, crossing edges and safe edges",
          "define": "A **cut (S, V - S)** is a **partition of the vertices into two sets**. An edge **crosses** the cut if one of its endpoints is in S and the other in V - S. An edge is a **light edge** for the cut if it has **minimum weight among the edges that cross the cut**. An edge is **safe** for a set A of edges if **A plus that edge is still contained in some minimum spanning tree**. The theorem the lecture uses is that **if A is contained in some MST, and (S, V - S) is a cut that respects A, then a light edge crossing that cut is safe for A**.",
          "explain": "The theorem is the licence both algorithms work under. It says you never have to look at the whole graph to decide the next edge: pick any cut that does not split an edge you have already chosen, take its cheapest crossing edge, and that choice is guaranteed to be extendable to a minimum spanning tree. **GENERIC-MST** is the abstract algorithm that follows from it: start with an empty set A, and while A does not yet span all vertices, find a cut that respects A, take a light edge across it, and add it. Kruskal and Prim are two ways of choosing that cut.",
          "example": "Suppose the chosen edges so far are the single edge (a, b). The cut S = {a, b}, V - S = the rest respects A, since no edge of A crosses it. If the cheapest edge leaving {a, b} is (b, c) with weight 4, then (b, c) is a light edge for that cut and is safe: there is a minimum spanning tree containing (a, b) and (b, c).",
          "connect": "Kruskal picks the cut implicitly, by taking the cheapest edge in the whole graph that does not make a cycle. Prim picks it explicitly, by taking the cheapest edge leaving the tree built so far.",
          "blocks": []
        },
        {
          "heading": "Kruskal's algorithm",
          "define": "**MST-KRUSKAL** sorts all the edges by weight, sets A to empty, and then walks the sorted list: for each edge **(u, v)**, if **FIND-SET(u) is not FIND-SET(v)**, it **adds (u, v) to A** and **unions the two sets**. If the two vertices are already in the same set, the edge would close a cycle and is discarded. The algorithm stops when A holds |V| - 1 edges.",
          "explain": "Kruskal is the generic algorithm with the cut chosen as the cheapest edge that keeps the forest a forest. Sorting dominates the cost: **O(E lg E)**, with the disjoint-set operations costing almost nothing in comparison thanks to union by rank and path compression. Since **lg E = O(lg V)**, the running time is often written **O(E lg V)**. The algorithm builds a forest and merges trees, so at any moment the chosen edges form several components rather than one.",
          "example": "The deck's first Kruskal example on a graph with ten edges reaches **w(A) = 10**; the second reaches **w(A) = 37**. In each, the sorted edge list is walked from the cheapest upward, an edge is taken whenever its endpoints are in different components, and the first edge that would close a cycle is rejected with the note that the vertices are already connected.",
          "connect": "Kruskal's weakness is that it must sort every edge, which is expensive on a dense graph. Prim avoids the sort by growing one tree and only ever looking at the edges that leave it.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Kruskal's algorithm step by step on a weighted graph, taking edges in increasing weight and rejecting the one that would close a cycle, ending with w(A) = 10. Dr. Amr's Algorithms_Lecture4_MST_Phoenix, slide 29.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture4_MST_Phoenix, slide 29",
              "html": "<img src=\"assets/algorithms/lecture-09/fig-03.png\" alt=\"A sequence of panels showing Kruskal's algorithm adding edges in increasing weight to a weighted graph until the spanning tree is complete\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "MST-KRUSKAL",
              "code": "MST-KRUSKAL(G, w)\n  A = empty set\n  for each vertex v in G.V\n      MAKE-SET(v)\n  sort the edges of G.E into increasing order by weight w\n  for each edge (u, v) in that order\n      if FIND-SET(u) != FIND-SET(v)\n          A = A union {(u, v)}\n          UNION(u, v)\n  return A",
              "purpose": "Build a minimum spanning tree by taking the cheapest edges that do not close a cycle.",
              "keyPoints": [
                { "code": "sort the edges ... by weight", "text": "The sort is the dominant cost, O(E lg E)." },
                { "code": "FIND-SET(u) != FIND-SET(v)", "text": "The cycle test: an edge whose endpoints are already connected would close a cycle." },
                { "code": "UNION(u, v)", "text": "Merges the two components, which is what makes the later cycle tests correct." }
              ],
              "trace": [
                { "step": "Start with one set per vertex and an empty A.", "vars": "A = {}, five singleton sets" },
                { "step": "Take the cheapest edge; its endpoints are in different sets, so add it and union them.", "vars": "A = {(a, b)}" },
                { "step": "Continue up the sorted list, adding each edge whose endpoints are in different components.", "vars": "A grows" },
                { "step": "Reach an edge whose endpoints are already connected; discard it, since it would close a cycle.", "vars": "edge rejected" },
                { "step": "Stop when A holds |V| - 1 edges.", "vars": "w(A) = 10 in the deck's first example" }
              ],
              "output": "A minimum spanning tree",
              "why": "The rejected edges are exactly the ones that would create a cycle, so the result is a spanning tree; and taking the cheapest safe edge at each step is what the cut theorem justifies, so it is minimum.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture4_MST_Phoenix, slides 25 to 31"
            }
          ]
        },
        {
          "heading": "Prim's algorithm, and the comparison",
          "define": "**MST-PRIM** grows a single tree from a chosen **root**. Every vertex outside the tree keeps a **key**, the weight of the cheapest known edge connecting it to the tree, and a parent, the tree end of that edge. Each step **extracts the vertex with the smallest key**, adds it and its edge to the tree, and then **relaxes the edges leaving it**, lowering the keys of neighbours that can now be reached more cheaply.",
          "explain": "Prim is the generic algorithm with the cut being the tree against everything else, and the light edge being the smallest key. It costs **O(E lg V)** with a binary heap, since each edge causes at most one key update and each vertex is extracted once. On a dense graph that beats Kruskal, because Prim never sorts all the edges; on a sparse graph the two are comparable. The deck's comparison is exactly that: Kruskal is simpler and better when the graph is sparse, Prim is better when the graph is dense, and both give a minimum spanning tree.",
          "example": "The deck's first Prim example reaches **w(A) = 46** with the tree edges A-B, B-F, F-E, E-D, E-C, E-G and F-H, and the second reaches **w(A) = 37**. The trace's legend is worth reading: each vertex shows a key and a parent, the tree edges are drawn solid, and the vertex extracted in that step is ringed.",
          "connect": "With MST the deck's graph section ends, and the next lecture uses trees for a different purpose: Huffman coding builds a tree whose shape encodes the frequencies of characters, and the greedy choice there is the same idea in a different setting.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Prim's algorithm step by step: the tree grows from the root, each vertex carries its key and parent, and the smallest key is extracted each step, ending with w(A) = 46. Dr. Amr's Algorithms_Lecture4_MST_Phoenix, slide 35.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture4_MST_Phoenix, slide 35",
              "html": "<img src=\"assets/algorithms/lecture-09/fig-04.png\" alt=\"A sequence of panels showing Prim's algorithm growing a spanning tree from a root, with key and parent values beside each vertex\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "source": "lecture",
              "head": ["", "Kruskal", "Prim"],
              "rows": [
                ["What grows", "A forest, merged as edges are added", "One tree, grown from a root"],
                ["Next edge chosen", "Cheapest edge in the graph that joins two components", "Cheapest edge leaving the current tree"],
                ["Data structure", "Disjoint sets", "Priority queue of keys"],
                ["Time", "O(E lg E), often written O(E lg V)", "O(E lg V)"],
                ["Better when", "The graph is sparse", "The graph is dense"]
              ],
              "caption": "The deck's closing comparison of the two minimum spanning tree algorithms."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Graph", "definition": "A pair G = (V, E) of vertices and edges; undirected when edges have no direction, weighted when each edge carries a number." },
        { "term": "Connected graph", "definition": "A graph in which a path exists between every pair of vertices." },
        { "term": "Adjacency list", "definition": "A representation storing each vertex's neighbours, using Theta(V + E) space." },
        { "term": "Adjacency matrix", "definition": "A V by V table of edge presence or weight, using Theta(V squared) space and answering an edge test in constant time." },
        { "term": "Disjoint set", "definition": "A structure of disjoint sets supporting MAKE-SET, FIND-SET and UNION, used to test whether two vertices are already connected." },
        { "term": "Union by rank", "definition": "Merging two sets by attaching the shorter tree under the taller one, which gives O(m lg n) for m operations." },
        { "term": "Path compression", "definition": "Making every node on a find path point directly at the root, so later finds are nearly free." },
        { "term": "Inverse Ackermann", "definition": "alpha(n), the near-constant factor in the running time of disjoint sets with union by rank and path compression." },
        { "term": "Spanning tree", "definition": "A subgraph that is a tree and contains every vertex; it always has |V| - 1 edges." },
        { "term": "Minimum spanning tree", "definition": "A spanning tree of minimum total edge weight." },
        { "term": "Cut", "definition": "A partition of the vertices into two sets; an edge crosses the cut when its endpoints are in different parts." },
        { "term": "Light edge", "definition": "An edge of minimum weight among those crossing a cut." },
        { "term": "Safe edge", "definition": "An edge whose addition to a set A keeps A contained in some minimum spanning tree." },
        { "term": "GENERIC-MST", "definition": "The abstract greedy algorithm that repeatedly adds a safe edge for a cut that respects the edges chosen so far." }
      ],
      "oral": [
        {
          "concept": "Compare adjacency lists and adjacency matrices, and say which to use when.",
          "answer": "An adjacency list stores each vertex's neighbours and uses Theta(V + E) space, which suits a sparse graph; testing whether an edge exists means scanning one list. An adjacency matrix is a V by V table using Theta(V squared) space whatever the graph, but an edge test is constant time, which suits a dense graph. For a connected graph lg E = O(lg V), which is why the two algorithms' running times are usually written in terms of V."
        },
        {
          "concept": "What does a disjoint-set structure do, and why does Kruskal need one?",
          "answer": "It maintains a collection of disjoint sets with MAKE-SET, FIND-SET and UNION. Kruskal needs to know, for each edge it considers, whether its two endpoints are already connected, because if they are the edge would close a cycle and must be rejected. FIND-SET answers that in near-constant time once union by rank and path compression are used, giving O(m alpha(n)) for m operations."
        },
        {
          "concept": "Define a spanning tree, its cost, and a minimum spanning tree.",
          "answer": "A spanning tree of a connected undirected graph is a subgraph that is a tree and contains every vertex; it always has exactly |V| - 1 edges. Its cost is the sum of the weights of its edges. A minimum spanning tree is a spanning tree whose cost is the smallest among all spanning trees of the graph, and it is unique when all edge weights are distinct."
        },
        {
          "concept": "Define a cut, a crossing edge, a light edge and a safe edge, and state the theorem that uses them.",
          "answer": "A cut is a partition of the vertices into two sets; an edge crosses it when its endpoints are on different sides; a light edge is a minimum-weight crossing edge. An edge is safe for a set A if A plus that edge is still contained in some minimum spanning tree. The theorem: if A is contained in some minimum spanning tree and a cut respects A, then a light edge crossing that cut is safe for A. GENERIC-MST follows directly by repeatedly adding such an edge."
        },
        {
          "concept": "Describe Kruskal's algorithm and give its running time.",
          "answer": "Make a set for each vertex, sort all edges by weight, then walk the sorted list: if an edge's endpoints are in different sets, add it to A and union the sets; otherwise discard it because it would close a cycle. Stop when A has |V| - 1 edges. The sort dominates, giving O(E lg E), often written O(E lg V), with the disjoint-set operations adding only a near-constant factor each."
        },
        {
          "concept": "Describe Prim's algorithm and compare it with Kruskal's.",
          "answer": "Prim grows one tree from a root. Each vertex outside the tree has a key, the cheapest known edge to the tree, and a parent. Each step extracts the smallest key, adds that vertex and edge, and relaxes the edges leaving it. With a binary heap it costs O(E lg V). Kruskal builds a forest, sorts all edges and uses disjoint sets; it is simpler and better on sparse graphs, while Prim is better on dense graphs because it never sorts every edge. Both return a minimum spanning tree."
        }
      ],
      "professorQuestions": [],
      "professorNote": "The deck carries numbered review questions at its end, covered by the oral questions above. The worked examples' totals, w(A) = 10 and w(A) = 37 for Kruskal, and w(A) = 46 and w(A) = 37 for Prim, are the slides' own numbers.",
      "recap": [
        "A graph is (V, E); |E| is at most V squared / 2, so lg E = O(lg V), which is why running times are written in V.",
        "An adjacency list costs Theta(V + E) and suits sparse graphs; an adjacency matrix costs Theta(V squared) and gives constant-time edge tests.",
        "Disjoint sets support MAKE-SET, FIND-SET and UNION; union by rank and path compression bring m operations to O(m alpha(n)).",
        "A spanning tree contains every vertex and has |V| - 1 edges; its cost is the sum of its edge weights, and the minimum over all of them is the MST.",
        "A cut partitions the vertices; a light edge is the cheapest crossing it; a safe edge keeps the chosen set inside some MST, and the cut theorem is the licence to add it.",
        "Kruskal sorts all edges and takes the cheapest that joins two components, in O(E lg E), and is best on sparse graphs.",
        "Prim grows one tree by extracting the smallest key and relaxing its edges, in O(E lg V), and is best on dense graphs."
      ]
    },
    /* ================================================================ 10 */
    {
      "title": "Huffman Coding - Dr. Amr",
      "summary": "Fixed-length and variable-length codewords, prefix codes and why they decode without ambiguity, the two worked examples with their bit counts, the greedy Huffman tree that builds the code, encoding and decoding through the tree, and the running times of the three procedures.",
      "bigPicture": "Dr. Amr's fifth deck (Algorithms_Lecture5_Huffman_Phoenix, 32 slides) applies the greedy method of the previous lectures to data compression. The problem is to give each character a binary codeword so that a file takes as few bits as possible and can still be read back unambiguously. The answer has two parts. The codes must be prefix-free, which is what makes decoding possible without separators, and the tree that produces them must be built greedily, by repeatedly merging the two least frequent symbols. The lecture works the whole thing on two examples, counts the bits saved, and ends with the encoding and decoding procedures and their costs.",
      "sections": [
        {
          "heading": "Codewords: fixed length against variable length",
          "define": "A **codeword** is **a unique binary string that represents one character**, and **encoding a file means concatenating the codewords of its characters**. A **fixed-length code** gives **every codeword the same length**, for example **a = 000, b = 001, ..., f = 101**. A **variable-length code** lets **lengths differ: frequent characters get short codewords, rare ones get long ones**, for example **a = 0, b = 101, ..., f = 1100**. The **goal is to minimise the overall transmission and decoding cost: as few bits as possible, while the decoder can still split the bits back into characters without ambiguity**.",
          "explain": "A fixed-length code over an alphabet of k symbols needs **ceiling(lg k)** bits per symbol, so it cannot be improved without looking at the data. A variable-length code can be much shorter on average, because the characters that occur most often get the shortest strings, but only if the decoder can tell where one codeword ends. That is the whole tension of the lecture: shorter average length against the need for unambiguous decoding.",
          "example": "The deck compares the bit counts for a small file. With the six letters a to f in fixed 3-bit codes, a file needs **300 000 bits**; the variable-length code built by Huffman for the same frequencies needs **224 000 bits**, which is a **25.3% saving**. Another example compresses **208 bits** to **104 bits**, and a text of **26 characters over 12 symbols** to **84 bits**.",
          "connect": "The variable-length codes only work if they are prefix codes, and the next section states the property and shows what goes wrong without it.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Codewords and the two kinds of code: a fixed-length code where every codeword is three bits, and a variable-length code where a is one bit and f is four. Dr. Amr's Algorithms_Lecture5_Huffman_Phoenix, slide 7.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture5_Huffman_Phoenix, slide 7",
              "html": "<img src=\"assets/algorithms/lecture-10/fig-01.png\" alt=\"A slide comparing a fixed-length code where every codeword has the same length with a variable-length code where codeword lengths differ\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Prefix codes and unambiguous decoding",
          "define": "A **prefix code** is a code in which **no codeword is a prefix of another codeword**. With a prefix code, decoding is a single pass: read bits from the left, and as soon as the bits read so far form a codeword, output that character and start again.",
          "explain": "The prefix property is exactly what removes the need for separators. In a code where no codeword begins with another, the decoder never has to guess whether it has finished a codeword or should keep reading. The deck's warning is the set **{a: 01, b: 010, d: 1}**, in which a's codeword is a prefix of b's. The string **010010101** can then be read more than one way, so the encoding is ambiguous and the code is unusable however short it is.",
          "example": "The code **a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100** is a prefix code. The string **0101100** decodes as 0, then 101, then 100, giving **abc**. Reading **101 111 1101 0 0** the other way gives **bdeaa**. In both cases each codeword ends the moment it matches, with no backtracking and no separators.",
          "connect": "A prefix code is a tree read from the root: each left branch is a 0, each right branch a 1, and every character sits at a leaf. That identity is what turns the problem of building a good code into the problem of building a good tree, which is the next section.",
          "blocks": []
        },
        {
          "heading": "The Huffman tree and the greedy construction",
          "define": "**HUFFMAN** builds the tree from the bottom up. It creates **one leaf per character, weighted by that character's frequency**, and then **repeatedly takes the two nodes of smallest weight, merges them into a new node whose weight is their sum, and puts the new node back**. When one node is left it is the root, and the codeword of each character is the path from the root to its leaf, with 0 for a left branch and 1 for a right one.",
          "explain": "The greedy rule is to merge the two least frequent symbols, and the reason it is right is the one from the previous lecture: the two least frequent characters can always be given the two longest codewords, as siblings at the deepest level of the tree, and no optimal code needs them anywhere else. Merging them into one node is the same statement written as a tree, so the algorithm is correct by induction on the number of symbols. Because the tree is a prefix code by construction, the code it produces is decodable, and because it was built by frequencies, it is optimal among all prefix codes for those frequencies.",
          "example": "The deck's first example builds the code **a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100** for the frequencies a = 45, b = 13, c = 12, d = 16, e = 9, f = 5. The resulting tree costs **B(T) = 224 000 bits** for the file that a fixed-length code would need 300 000 bits for, a **25.3% saving**. Encoding the string abc gives **0101100**, and decoding 101, 111, 1101, 0, 0 gives **bdeaa**.",
          "connect": "The tree gives the code; two short procedures give the encoder and the decoder. They are the last piece of the lecture.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Huffman's first example: the tree built from the frequencies of a to f, the codeword of each character read off the path from the root, and the table of frequencies beside it. Dr. Amr's Algorithms_Lecture5_Huffman_Phoenix, slide 17.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture5_Huffman_Phoenix, slide 17",
              "html": "<img src=\"assets/algorithms/lecture-10/fig-02.png\" alt=\"A Huffman tree for six characters with their frequencies, and a table listing each character's codeword\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "formula",
              "title": "The cost of a Huffman tree",
              "source": "lecture",
              "formula": "B(T) = sum over characters c of freq(c) times depth(c)",
              "symbols": [
                { "symbol": "freq(c)", "meaning": "How many times the character c occurs in the file." },
                { "symbol": "depth(c)", "meaning": "The length of c's codeword, which is the number of edges from the root to its leaf." },
                { "symbol": "B(T)", "meaning": "The total number of bits the encoded file occupies." }
              ],
              "measures": "The size of the encoded file for a given code tree, which is the quantity Huffman's construction minimises.",
              "when": "To compare any two codes on the same frequencies, and to check the saving against a fixed-length code.",
              "example": {
                "steps": [
                  { "text": "Multiply each character's frequency by its codeword length.", "math": "a: 45 x 1 = 45, b: 13 x 3 = 39, c: 12 x 3 = 36" },
                  { "text": "Continue for the rest.", "math": "d: 16 x 3 = 48, e: 9 x 4 = 36, f: 5 x 4 = 20" },
                  { "text": "Add the contributions and scale to the file's length.", "math": "45 + 39 + 36 + 48 + 36 + 20 = 224 per 100 characters" }
                ],
                "result": "224 000 bits against 300 000 for the fixed-length code, a saving of 25.3%."
              }
            }
          ]
        },
        {
          "heading": "Encoding and decoding through the tree",
          "define": "**Encoding** walks the tree once per character: start at the root and follow the path to that character's leaf, writing 0 for each left branch and 1 for each right one. **HUFFMAN-DECODE(s, root)** does the reverse: **set temp to the root and the output to empty**, then **for each bit of s**, **if the bit is 1 go to the right child, otherwise go to the left child**; **if temp is a leaf, append its character to the output and set temp back to the root**. When the bits run out, return the output.",
          "explain": "Decoding is a single pass with no backtracking, which is the practical payoff of the prefix property: the decoder only ever moves down the tree, and every time it reaches a leaf it has a complete character. The only failure mode is a code string that ends in the middle of a codeword, which the procedure leaves as an unfinished path rather than mis-decoding.",
          "example": "Decoding 101111110100: bit 1 goes right, 0 goes left, 1 goes right, and the leaf b is reached, so b is output and temp returns to the root. The next three bits 111 reach d, then 1101 reaches e, then 0 reaches a, then 0 reaches a again, giving **bdeaa**. Encoding the same string walks the tree in the other direction and produces the same bits.",
          "connect": "The lecture closes with the running times: **HUFFMAN takes O(n lg n)** with a heap of the frequencies, **a two-queue version takes Theta(n)** once the frequencies are sorted, and **HUFFMAN-DECODE takes Theta(m)** for m bits of input, since it reads each bit once.",
          "blocks": [
            {
              "type": "figure",
              "caption": "HUFFMAN-DECODE: start at the root, follow one bit per step, and each time a leaf is reached output its character and return to the root. Dr. Amr's Algorithms_Lecture5_Huffman_Phoenix, slide 27.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture5_Huffman_Phoenix, slide 27",
              "html": "<img src=\"assets/algorithms/lecture-10/fig-03.png\" alt=\"The HUFFMAN-DECODE procedure beside a tree, showing the walk from the root following bits until a leaf is reached\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "HUFFMAN-DECODE",
              "code": "HUFFMAN-DECODE(s, root)\n  temp = root\n  decode = \"\"\n  for i = 1 to s.length\n      if s[i] = 1\n          temp = temp.right\n      else\n          temp = temp.left\n      if temp is a leaf\n          append temp.data to decode\n          temp = root\n  return decode",
              "purpose": "Turn a string of bits back into characters by walking the Huffman tree one bit at a time.",
              "keyPoints": [
                { "code": "temp = root", "text": "Every character starts at the root, which is why a leaf resets the walk." },
                { "code": "if s[i] = 1 ... else", "text": "A 1 follows the right child and a 0 the left one." },
                { "code": "if temp is a leaf", "text": "Reaching a leaf ends a character; the prefix property guarantees no ambiguity." }
              ],
              "trace": [
                { "step": "Decode 101 with the first example's tree: 1 goes right, 0 goes left, 1 goes right.", "vars": "temp reaches the leaf b" },
                { "step": "b is a leaf, so b is output and temp returns to the root.", "vars": "decode = \"b\"" },
                { "step": "Continue with 111, which reaches d.", "vars": "decode = \"bd\"" },
                { "step": "Continue with 1101, which reaches e, then 0 for a and 0 for a.", "vars": "decode = \"bdeaa\"" }
              ],
              "output": "bdeaa",
              "why": "Each bit moves one edge down the tree, so m bits cost Theta(m) time, and no bit is ever read twice.",
              "source": "lecture",
              "sourceNote": "Algorithms_Lecture5_Huffman_Phoenix, slides 26 to 28"
            },
            {
              "type": "table",
              "source": "lecture",
              "head": ["Procedure", "Time"],
              "rows": [
                ["HUFFMAN with a heap of frequencies", "O(n lg n)"],
                ["HUFFMAN with two queues and sorted frequencies", "Theta(n)"],
                ["HUFFMAN-DECODE on m bits", "Theta(m)"]
              ],
              "caption": "The three running times the deck ends with."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Codeword", "definition": "A unique binary string that represents one character; encoding a file concatenates the codewords of its characters." },
        { "term": "Fixed-length code", "definition": "A code in which every codeword has the same length, so a k-symbol alphabet needs ceiling(lg k) bits per symbol." },
        { "term": "Variable-length code", "definition": "A code in which codeword lengths differ, giving frequent characters short codewords and rare ones long codewords." },
        { "term": "Prefix code", "definition": "A code in which no codeword is a prefix of another, which makes decoding a single pass with no separators." },
        { "term": "Ambiguous code", "definition": "A code whose codewords can be split more than one way, such as {a: 01, b: 010, d: 1} on the string 010010101." },
        { "term": "Huffman tree", "definition": "The binary tree built by merging the two least frequent nodes repeatedly; the codeword of a character is the path from the root to its leaf." },
        { "term": "B(T)", "definition": "The cost of a code tree: the sum over characters of frequency times codeword length, which is the size of the encoded file." },
        { "term": "HUFFMAN-DECODE", "definition": "The decoding procedure that walks the tree one bit at a time, outputting a character each time it reaches a leaf." }
      ],
      "oral": [
        {
          "concept": "Compare fixed-length and variable-length codes, and give the bit counts the lecture uses.",
          "answer": "A fixed-length code gives every character the same number of bits, ceiling(lg k) for k symbols, so it cannot exploit the data. A variable-length code gives frequent characters short codewords and rare ones long ones, which shortens the file but only works if the decoder can split the bits unambiguously. The lecture's example needs 300 000 bits with a fixed 3-bit code for a to f and 224 000 with the Huffman code, a 25.3% saving; another compresses 208 bits to 104."
        },
        {
          "concept": "What is a prefix code and why is it necessary?",
          "answer": "A prefix code has no codeword that is a prefix of another. That property lets the decoder read bits from the left and stop as soon as they match a codeword, because no shorter codeword can be the beginning of a longer one. Without it the code is ambiguous: with {a: 01, b: 010, d: 1} the string 010010101 can be split in more than one way, so it cannot be decoded."
        },
        {
          "concept": "Describe Huffman's construction and say why the greedy choice is correct.",
          "answer": "Create a leaf for each character weighted by its frequency, then repeatedly merge the two smallest-weight nodes into a new node whose weight is their sum, until one node remains. Read each codeword off the path from the root to its leaf. The choice is correct because the two least frequent characters can always be placed as the deepest pair of siblings in an optimal code, so merging them costs nothing; repeating the argument gives optimality by induction."
        },
        {
          "concept": "Compute the cost of a code tree and use it on the lecture's example.",
          "answer": "B(T) is the sum over characters of frequency times codeword length. For a = 45 with codeword 0, b = 13 with 101, c = 12 with 100, d = 16 with 111, e = 9 with 1101 and f = 5 with 1100, the total is 45x1 + 13x3 + 12x3 + 16x3 + 9x4 + 5x4 = 224 per hundred characters, which is 224 000 bits for the file and 25.3% below the 300 000 of the fixed-length code."
        },
        {
          "concept": "How does decoding work, and what does it cost?",
          "answer": "Start at the root with the output empty; for each bit, go to the right child if it is 1 and the left child if it is 0; whenever the current node is a leaf, append its character and return to the root. Because the code is a prefix code, the walk never needs to backtrack. Decoding m bits costs Theta(m), since each bit moves the walk one edge."
        },
        {
          "concept": "Give the running times of the Huffman procedures.",
          "answer": "Building the tree with a heap of frequencies costs O(n lg n), since each of the n-1 merges does heap operations in O(lg n). With two queues and the frequencies already sorted it costs Theta(n). Decoding a string of m bits costs Theta(m), because each bit is read once and moves the walk one edge down the tree."
        }
      ],
      "professorQuestions": [],
      "professorNote": "The deck ends with numbered review questions, covered by the oral questions above. The bit counts and the codewords quoted in the lecture are the slides' own: 300 000 against 224 000 bits for the first example, and 84 bits for the sentence Eerie eyes seen near lake.",
      "recap": [
        "A codeword is a unique binary string for one character, and encoding a file concatenates codewords.",
        "Fixed-length codes need ceiling(lg k) bits per symbol; variable-length codes give frequent characters short codewords.",
        "A prefix code has no codeword that is a prefix of another, which is what makes decoding unambiguous; {a: 01, b: 010, d: 1} shows what goes wrong without it.",
        "Huffman builds the tree by repeatedly merging the two least frequent nodes, which is optimal because the two least frequent characters can always be the deepest siblings.",
        "The cost B(T) is the sum of frequency times codeword length: 224 000 bits against 300 000 for the fixed-length code, a 25.3% saving.",
        "Decoding walks the tree one bit at a time, outputting a character at each leaf, in Theta(m) for m bits.",
        "HUFFMAN costs O(n lg n) with a heap and Theta(n) with two queues on sorted frequencies."
      ]
    }
  ],

  practice: {
    "midterm-2025": {
      "legacyLectureIndex": 10,
      "title": "2025 Midterm Paper",
      "summary": "The real 2025 midterm, kept as a practice paper: the ten numbered multiple-choice questions with the answers marked on the paper, and the short items printed after them, with the reasoning for each answer.",
      "bigPicture": "This page is not a lecture. It is the 2025 midterm paper as it was set, kept so that the questions can be practised under the conditions they were asked in. The paper has ten numbered multiple-choice questions and a set of short items after them, and every answer below is the one marked on the paper itself. The same questions are also available as a practisable set with the answers hidden until checked, so this page works as the answer key and the practice set works as the test.",
      "sections": [
        {
          "heading": "How to use this paper",
          "define": "The **2025 midterm** covers the material of the first half of the course: algorithms and their analysis, proof by induction, asymptotic notation, the sorting algorithms, recurrences, and the analysis of recursive programs. The paper is **ten numbered multiple-choice questions** followed by **short items** printed on the pages after them.",
          "explain": "Sit the paper first, then mark it here. The answers on this page are the ones marked in green on the scanned paper, not a second opinion, so where the paper's key is surprising it is still the key. The questions in the practice set for this paper are the same questions, and the ones that also appear in the lecture banks are tagged there as having appeared in this midterm.",
          "example": "A student revising the Master Theorem should expect to be asked to apply it rather than to state it: the paper's recurrence questions give a recurrence and ask for its order, which is the same skill as the worked examples in Lecture 4.",
          "connect": "The paper draws on Lectures 1 to 4 of this book, and every question is answered in the lecture that teaches it.",
          "blocks": []
        },
        {
          "heading": "The ten numbered questions and the marked answers",
          "define": "The paper's numbered questions are reproduced with the answer marked on the paper and the reason it is right.",
          "explain": "Read the reason, not only the letter. In each case the distractor that looks right is the one that confuses a definition with its use, which is the same trap the lecture questions set.",
          "example": "Question 5 asks which of four statements is true, and the marked answer is the one about (log n + 5) being Omega(n squared), which is true for the trivial reason that a constant lower bound holds: the paper tests whether the direction of the bound is understood, not whether the algebra is hard.",
          "connect": "The paper's second half is the short items, which are answered in the next section.",
          "blocks": [
            {
              "type": "table",
              "source": "lecture",
              "head": ["Question", "Marked answer"],
              "rows": [
                ["1. Which technique does merge sort use?", "Divide and conquer"],
                ["2. Which technique does quicksort use?", "Divide and conquer"],
                ["3. In divide and conquer, which step merges the solutions of the subproblems?", "Combine"],
                ["4. Which technique does binary search use?", "Divide and conquer"],
                ["5. Which statement is true?", "log n + 5 = Omega(n squared)"],
                ["6. The recurrence for a divide-and-conquer algorithm that splits into 7 parts of half the size and does cn squared of work", "7T(n/2) + cn squared"],
                ["7. The time complexity of the recurrence for a program whose cost does not grow with n", "O(1)"],
                ["8. Multiplying four matrices, each of dimension 8 by 8, by the naive method", "four matrices each of dimension 8 by 8"],
                ["9. The recurrence that halves the problem in two parts", "two parts of n/2"],
                ["10. The number of primitive operations in a loop that runs n times three times over", "3n"]
              ],
              "caption": "The paper's ten numbered questions with the answers marked on the paper. The wording of the options is on the scanned paper and in the practice set for this midterm."
            }
          ]
        },
        {
          "heading": "The short items printed after the questions",
          "define": "After the ten numbered questions the paper prints a set of short items: counts of loop iterations, orderings of expressions by growth, and one-line true or false statements about definitions.",
          "explain": "These items are where the paper checks vocabulary. They are marked on the paper in the same way as the numbered questions, and the marked answers are given below. They are the same statements that appear as true-or-false questions in the lecture banks, which is why some of those carry the midterm tag.",
          "example": "The item that says O(1) means Constant is marked true, and the item that names a null case as a complexity class is marked false, because complexity theory has best, average and worst cases and no null case. Both are definition checks rather than calculations.",
          "connect": "The practice set for this paper holds all of these items as questions, with the answers hidden until they are checked, which is the way to use them.",
          "blocks": [
            {
              "type": "list",
              "source": "lecture",
              "items": [
                "Counting the iterations of a nested loop: the answer is the product of the two loop counts, which the paper marks as n squared for the doubled loop it prints.",
                "Ordering expressions by growth rate: the marked order runs from the constant and the logarithm up to the exponential, matching Table 1 of Chapter 3.",
                "O(1) means Constant: marked true.",
                "There is a null case in complexity theory: marked false, since the cases are best, average and worst.",
                "An algorithm is a step-by-step procedure: marked true.",
                "The recurrence for the ABC algorithm is 2T(n-1) + Theta(1): marked as the paper marks it.",
                "5n squared + 5n = Theta(n cubed): marked true, since a lower-order expression is bounded above by the cubic."
              ],
              "caption": "The short items printed after the numbered questions, with the answers marked on the paper."
            }
          ]
        }
      ],
      "keyTerms": [
        { "term": "Midterm", "definition": "The 2025 midterm paper, ten numbered multiple-choice questions plus short items, covering the first half of the course." },
        { "term": "Divide and conquer", "definition": "The paradigm of dividing a problem into sub-problems, solving them recursively and combining the answers; merge sort, quicksort and binary search all use it." },
        { "term": "Combine", "definition": "The third step of divide and conquer, which merges the solutions of the sub-problems into the solution of the whole." }
      ],
      "oral": [
        {
          "concept": "Which technique do merge sort, quicksort and binary search share, and what does each do in its combine step?",
          "answer": "All three use divide and conquer. Merge sort's combine step merges two sorted halves in linear time. Quicksort's combine step does nothing, because the partition has already put every element on the correct side of the pivot. Binary search's combine step also does nothing, since the answer is found in one of the halves and is simply returned."
        },
        {
          "concept": "Why is 5n squared + 5n = Theta(n cubed) true when the left side grows more slowly?",
          "answer": "Because Theta requires both an upper and a lower bound, and here the upper bound is the interesting one: 5n squared + 5n is bounded above by a constant times n cubed for large n, so it is O(n cubed). The statement is true as an upper bound and loose as a description, which is why the tight statement is Theta(n squared)."
        },
        {
          "concept": "What are the cases in complexity theory, and why is there no null case?",
          "answer": "The cases are best, average and worst, defined by which input of a given size is being considered. There is no null case: the paper marks that statement false. A best case is the cheapest input of size n, a worst case the most expensive, and an average case the expectation over a stated distribution."
        }
      ],
      "professorQuestions": [],
      "professorNote": "Every answer on this page is the one marked on the 2025 midterm paper itself. Where the paper's key looks surprising, for example the true statement about log n + 5 being Omega of n squared, it is reproduced as marked and the reasoning is given. The paper does not print a doctor's name on its pages, so this page does not attribute it.",
      "recap": [
        "The 2025 midterm has ten numbered multiple-choice questions and a set of short items after them.",
        "Merge sort, quicksort and binary search are all divide and conquer; only merge sort does work in its combine step.",
        "The recurrence for a divide-and-conquer algorithm that splits into 7 parts of half the size with cn squared of extra work is 7T(n/2) + cn squared.",
        "A program whose cost does not grow with n is O(1).",
        "The short items check vocabulary: O(1) is constant, there is no null case, an algorithm is a step-by-step procedure, and 5n squared + 5n is O(n cubed).",
        "Every answer on the page is the answer marked on the paper."
      ]
    }
  }
};
