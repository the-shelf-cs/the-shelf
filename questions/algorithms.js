/* ==========================================================================
   questions/algorithms.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/algorithms/<lecture-id>.md
   Rebuild with:    node tools/build-questions.mjs

   The questions for one subject, registered on window.QUESTION_BANK.
   Loaded by js/app.js when a questions page for this subject is opened,
   never with the rest of the site. Every string is JSON.
   ========================================================================== */

window.QUESTION_BANK = window.QUESTION_BANK || {};
(function (bank) {
  for (var slug in bank) {
    if (Object.prototype.hasOwnProperty.call(bank, slug)) window.QUESTION_BANK[slug] = bank[slug];
  }
})({
  "algorithms": {
    "slug": "algorithms",
    "code": "CS332",
    "name": "Algorithms",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "Introduction to Algorithms - Dr. Elsayed",
        "demo": false,
        "source": "questions/algorithms/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "The course described on the first slides is best described as which of the following?",
            "options": [
              {
                "label": "A",
                "text": "A lab or programming course"
              },
              {
                "label": "B",
                "text": "A rigorous introduction to the design and analysis of algorithms"
              },
              {
                "label": "C",
                "text": "A mathematics course on discrete structures"
              },
              {
                "label": "D",
                "text": "A course on programming languages"
              }
            ],
            "answer": "B",
            "explanation": "Slide 2 states the purpose as a rigorous introduction to the design and analysis of algorithms, and adds that it is neither a lab or programming course nor a math course.",
            "difficulty": "Easy",
            "topic": "The course",
            "source": "Lecture 1, slide 2"
          },
          {
            "id": "MCQ-002",
            "question": "What percentage of the final mark is the final exam worth?",
            "options": [
              {
                "label": "A",
                "text": "40%"
              },
              {
                "label": "B",
                "text": "50%"
              },
              {
                "label": "C",
                "text": "60%"
              },
              {
                "label": "D",
                "text": "70%"
              }
            ],
            "answer": "C",
            "explanation": "The grading policy on slide 4 is homework and participation 5%, Exam 1 10%, oral exam 10%, practical exam 15% and final 60%.",
            "difficulty": "Easy",
            "topic": "Grading policy",
            "source": "Lecture 1, slide 4"
          },
          {
            "id": "MCQ-003",
            "question": "Which three parts make up a proof by induction as the slides set it out?",
            "options": [
              {
                "label": "A",
                "text": "Definition, example, conclusion"
              },
              {
                "label": "B",
                "text": "Basis, inductive hypothesis, step"
              },
              {
                "label": "C",
                "text": "Assume, contradict, conclude"
              },
              {
                "label": "D",
                "text": "Divide, conquer, combine"
              }
            ],
            "answer": "B",
            "explanation": "Slide 6 lists the basis (show the formula for n = k), the inductive hypothesis (assume it for an arbitrary n) and the step (show it for n+1).",
            "difficulty": "Easy",
            "topic": "Proof by induction",
            "source": "Lecture 1, slide 6"
          },
          {
            "id": "MCQ-004",
            "question": "Which sum does the Gaussian closed form proved in the lecture evaluate?",
            "options": [
              {
                "label": "A",
                "text": "1 + 2 + 3 + ... + n = n(n+1)/2"
              },
              {
                "label": "B",
                "text": "a^0 + a^1 + ... + a^n = (a^(n+1) - 1)/(a - 1)"
              },
              {
                "label": "C",
                "text": "1 + 1/2 + ... + 1/n"
              },
              {
                "label": "D",
                "text": "2 + 3 + ... + n = n(n+1)/2 - 1"
              }
            ],
            "answer": "A",
            "explanation": "Slide 7 proves 1 + 2 + ... + n = n(n+1)/2 by induction; the geometric closed form is the separate proof on slide 8.",
            "difficulty": "Easy",
            "topic": "Proof by induction",
            "source": "Lecture 1, slide 7"
          },
          {
            "id": "MCQ-005",
            "question": "In the RAM model used for analysis, which two things are charged differently from ordinary unit-time instructions?",
            "options": [
              {
                "label": "A",
                "text": "Array indexing and assignment"
              },
              {
                "label": "B",
                "text": "Function calls and explicit bit manipulations"
              },
              {
                "label": "C",
                "text": "Loops and conditionals"
              },
              {
                "label": "D",
                "text": "Input and output"
              }
            ],
            "answer": "B",
            "explanation": "Slide 17 says all reasonable instructions take unit time except function calls, and the word size is constant unless bits are being manipulated explicitly.",
            "difficulty": "Medium",
            "topic": "The RAM model",
            "source": "Lecture 1, slide 17"
          },
          {
            "id": "MCQ-006",
            "question": "For a sorting problem, the input size is measured by which quantity?",
            "options": [
              {
                "label": "A",
                "text": "The number of bits in the largest element"
              },
              {
                "label": "B",
                "text": "The number of input items"
              },
              {
                "label": "C",
                "text": "The number of comparisons the algorithm makes"
              },
              {
                "label": "D",
                "text": "The size of the machine word"
              }
            ],
            "answer": "B",
            "explanation": "Slide 18 gives sorting as number of input items, multiplication as total number of bits and graph algorithms as number of nodes and edges.",
            "difficulty": "Easy",
            "topic": "Input size",
            "source": "Lecture 1, slide 18"
          },
          {
            "id": "MCQ-007",
            "question": "What does the worst case of an algorithm give you?",
            "options": [
              {
                "label": "A",
                "text": "The expected running time over random inputs"
              },
              {
                "label": "B",
                "text": "An upper bound on running time, an absolute guarantee"
              },
              {
                "label": "C",
                "text": "A lower bound on running time"
              },
              {
                "label": "D",
                "text": "The average of the best and worst cases"
              }
            ],
            "answer": "B",
            "explanation": "Slide 20 defines the worst case as an upper bound on running time and an absolute guarantee; the average case is the expected running time.",
            "difficulty": "Easy",
            "topic": "Worst and average case",
            "source": "Lecture 1, slide 20"
          },
          {
            "id": "MCQ-008",
            "question": "In InsertionSort as the lecture writes it, the outer loop runs `for i = 2 to n` and the inner loop runs while `j > 0` and `A[j] > key`. What does the inner loop do?",
            "options": [
              {
                "label": "A",
                "text": "Sorts the whole array again"
              },
              {
                "label": "B",
                "text": "Moves each element larger than key one place to the right"
              },
              {
                "label": "C",
                "text": "Finds the smallest element and swaps it to the front"
              },
              {
                "label": "D",
                "text": "Compares the array with itself"
              }
            ],
            "answer": "B",
            "explanation": "The body `A[j+1] = A[j]` followed by `j = j - 1` shifts each larger element right, creating the hole that `key` finally fills.",
            "difficulty": "Medium",
            "topic": "Insertion sort",
            "source": "Lecture 1, slide 21"
          },
          {
            "id": "MCQ-009",
            "question": "In the effort table for insertion sort, what does the quantity T count?",
            "options": [
              {
                "label": "A",
                "text": "The number of elements"
              },
              {
                "label": "B",
                "text": "The number of while-expression evaluations over the whole sort"
              },
              {
                "label": "C",
                "text": "The number of swaps only"
              },
              {
                "label": "D",
                "text": "The number of times the outer loop runs"
              }
            ],
            "answer": "B",
            "explanation": "Slide 55 defines T = t2 + t3 + ... + tn, where ti is the number of while-expression evaluations on the i-th pass.",
            "difficulty": "Medium",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slide 55"
          },
          {
            "id": "MCQ-010",
            "question": "From T(n) = c8T + c9n + c10, why is the best case of insertion sort linear?",
            "options": [
              {
                "label": "A",
                "text": "Because T becomes n squared"
              },
              {
                "label": "B",
                "text": "Because the inner loop body is never executed, so ti = 1 for every i"
              },
              {
                "label": "C",
                "text": "Because the constants c8, c9 and c10 are small"
              },
              {
                "label": "D",
                "text": "Because n is small in the best case"
              }
            ],
            "answer": "B",
            "explanation": "Slide 56 says the best case is when the inner loop body is never executed, so each while test fails immediately, ti = 1 and T(n) is linear.",
            "difficulty": "Medium",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slide 56"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Strong induction assumes S(k) for every k \u003c= n before proving S(n+1).",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 9 defines strong induction with the hypothesis that S(k) holds for arbitrary k \u003c= n.",
            "difficulty": "Easy",
            "topic": "Proof by induction",
            "source": "Lecture 1, slide 9"
          },
          {
            "id": "TF-002",
            "statement": "In the RAM model, accessing any memory location is assumed to cost the same.",
            "answer": true,
            "correction": "N/A",
            "explanation": "One of the model's assumptions is that all memory is equally expensive to access.",
            "difficulty": "Easy",
            "topic": "The RAM model",
            "source": "Lecture 1, slide 17"
          },
          {
            "id": "TF-003",
            "statement": "The average case of insertion sort is fully determined by T(n) = c8T + c9n + c10.",
            "answer": false,
            "correction": "The expression is determined, but the average value of T is not: the slide leaves the average case as ??? because it depends on which inputs are called equally likely.",
            "explanation": "Best and worst cases fix T; the average case needs a distribution first.",
            "difficulty": "Medium",
            "topic": "Worst and average case",
            "source": "Lecture 1, slide 56"
          },
          {
            "id": "TF-004",
            "statement": "The geometric closed form proved in the lecture requires a to be different from 1.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The formula is (a^(n+1) - 1)/(a - 1), whose denominator would be zero at a = 1, which is why the slide states a != 1.",
            "difficulty": "Easy",
            "topic": "Proof by induction",
            "source": "Lecture 1, slide 8"
          },
          {
            "id": "TF-005",
            "statement": "Insertion sort's worst case happens when the inner loop body is executed for all previous elements, giving ti = i.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 56 states exactly that, and it is what makes the worst case a quadratic function of n.",
            "difficulty": "Medium",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slide 56"
          },
          {
            "id": "TF-006",
            "statement": "The lecture counts the assignment `A[j+1] = key` as executing n times.",
            "answer": false,
            "correction": "It executes n-1 times, once per pass of the outer loop, and the effort table charges c7(n-1).",
            "explanation": "The outer loop runs from 2 to n, which is n-1 passes.",
            "difficulty": "Medium",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slide 55"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the principle of mathematical induction and its three parts.",
            "modelAnswer": "If S(k) is true for a fixed constant k, often 0, and S(n) implies S(n+1) for all n >= k, then S(n) is true for all n >= k. The proof has three parts: the basis shows the formula is true when n = k; the inductive hypothesis assumes the formula for an arbitrary n; and the step shows the formula is then true for n+1.",
            "keyPoints": [
              "The two premises: the fixed case and the implication.",
              "Basis, hypothesis, step in that order.",
              "The hypothesis must be for an arbitrary n, and the step must use it."
            ],
            "difficulty": "Easy",
            "topic": "Proof by induction",
            "source": "Lecture 1, slides 5 and 6"
          },
          {
            "id": "ORAL-002",
            "question": "Prove by induction that 1 + 2 + ... + n = n(n+1)/2.",
            "modelAnswer": "Basis: for n = 0 both sides are 0. Hypothesis: assume the claim for an arbitrary n. Step: 1 + 2 + ... + n + (n+1) = n(n+1)/2 + (n+1) = [n(n+1) + 2(n+1)]/2 = (n+1)(n+2)/2, which is the claim with n replaced by n+1. So the formula holds for all n >= 0.",
            "keyPoints": [
              "Basis at n = 0.",
              "Add the next term to both sides rather than starting again.",
              "End with (n+1)((n+1)+1)/2."
            ],
            "difficulty": "Medium",
            "topic": "Proof by induction",
            "source": "Lecture 1, slide 7"
          },
          {
            "id": "ORAL-003",
            "question": "What does the RAM model assume, and why are its simplifications useful?",
            "modelAnswer": "It assumes a generic uniprocessor random-access machine: all memory equally expensive to access, no concurrent operations, all reasonable instructions taking unit time except function calls, and a constant word size unless bits are manipulated explicitly. The simplifications are what make counting possible, since a line of code becomes a constant and a loop becomes a count, and the two exceptions are charged separately because they break the model.",
            "keyPoints": [
              "The four assumptions.",
              "Why equal-cost memory and unit-time instructions allow the counting.",
              "Function calls and bit operations as the exceptions."
            ],
            "difficulty": "Medium",
            "topic": "The RAM model",
            "source": "Lecture 1, slide 17"
          },
          {
            "id": "ORAL-004",
            "question": "Why is the input size measured differently for sorting, multiplication and graph algorithms?",
            "modelAnswer": "Because the cost follows the quantity that actually drives the work. For sorting, the number of items decides how many comparisons and moves are needed. For multiplication, the work grows with the number of bits, so two 1000-bit numbers are a much bigger input than two small ones. For graph algorithms, the work depends on both the vertices and the edges. Choosing the wrong measure hides the difficulty of the problem.",
            "keyPoints": [
              "Items for sorting, bits for multiplication, nodes and edges for graphs.",
              "The measure must match what the cost grows with.",
              "A wrong measure makes the analysis meaningless."
            ],
            "difficulty": "Medium",
            "topic": "Input size",
            "source": "Lecture 1, slide 18"
          },
          {
            "id": "ORAL-005",
            "question": "Derive T(n) = c8T + c9n + c10 for insertion sort and say what T is.",
            "modelAnswer": "Charge each line its own constant: the for line c1 n, the three single statements c2(n-1), c3(n-1) and c7(n-1), the while test c4 T and the two body statements c5(T-(n-1)) and c6(T-(n-1)). Adding gives c1n + c2(n-1) + c3(n-1) + c4T + c5(T-(n-1)) + c6(T-(n-1)) + c7(n-1), which collects into c8T + c9n + c10. T is t2 + t3 + ... + tn, where ti is the number of while-expression evaluations on the i-th pass.",
            "keyPoints": [
              "Every line gets a constant and a count.",
              "The while body runs T-(n-1) times because the test runs once more per pass.",
              "T is the only quantity that depends on the input order."
            ],
            "difficulty": "Hard",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slides 55 and 56"
          },
          {
            "id": "ORAL-006",
            "question": "From T(n) = c8T + c9n + c10, explain the best case and the worst case, and why the average case is left open.",
            "modelAnswer": "In the best case the inner loop body never runs, so each while test fails at once, ti = 1 for every i, T = n-1 and T(n) is linear. In the worst case the inner loop body runs for every earlier element, so ti = i, T = 2 + 3 + ... + n = n(n+1)/2 - 1 and T(n) is quadratic. The average case needs a distribution over inputs before T has a value, and the slide leaves it as ??? for that reason.",
            "keyPoints": [
              "Best: ti = 1, linear.",
              "Worst: ti = i, quadratic.",
              "Average: undefined until a distribution is chosen."
            ],
            "difficulty": "Medium",
            "topic": "Analysing insertion sort",
            "source": "Lecture 1, slide 56"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Sorting Algorithms - Dr. Elsayed",
        "demo": false,
        "source": "questions/algorithms/lecture-02.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What does each stage of bubble sort do?",
            "options": [
              {
                "label": "A",
                "text": "Compares each element with the middle element"
              },
              {
                "label": "B",
                "text": "Compares each element except the last with its right neighbour, swapping when out of order"
              },
              {
                "label": "C",
                "text": "Inserts each element into a sorted prefix"
              },
              {
                "label": "D",
                "text": "Splits the array and merges the halves"
              }
            ],
            "answer": "B",
            "explanation": "That is slide 3's definition of a stage, and it puts the largest element at the end.",
            "difficulty": "Easy",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "Why can stage 2 stop one element earlier than stage 1?",
            "options": [
              {
                "label": "A",
                "text": "The array is shorter"
              },
              {
                "label": "B",
                "text": "The last element is already in its correct and final place"
              },
              {
                "label": "C",
                "text": "The largest element is at the front"
              },
              {
                "label": "D",
                "text": "The inner loop counts down"
              }
            ],
            "answer": "B",
            "explanation": "Stage 1 parks the largest element at the end, and no later comparison can move it.",
            "difficulty": "Easy",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 3"
          },
          {
            "id": "MCQ-003",
            "question": "How many comparisons does bubble sort make on n elements?",
            "options": [
              {
                "label": "A",
                "text": "n"
              },
              {
                "label": "B",
                "text": "n log n"
              },
              {
                "label": "C",
                "text": "n(n-1)/2"
              },
              {
                "label": "D",
                "text": "n squared / 2 plus n"
              }
            ],
            "answer": "C",
            "explanation": "The inner loop runs n-1, then n-2, down to 1 time, and that sum is n(n-1)/2.",
            "difficulty": "Medium",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 4"
          },
          {
            "id": "MCQ-004",
            "question": "In the insertion sort code of slide 8, when does the inner loop stop?",
            "options": [
              {
                "label": "A",
                "text": "When j reaches size"
              },
              {
                "label": "B",
                "text": "When the element to the left is not larger than the item"
              },
              {
                "label": "C",
                "text": "When the array is sorted"
              },
              {
                "label": "D",
                "text": "After exactly i steps"
              }
            ],
            "answer": "B",
            "explanation": "The body runs while item \u003c A[j] and the else break exits as soon as that fails.",
            "difficulty": "Medium",
            "topic": "Insertion sort",
            "source": "Lecture 2, slide 8"
          },
          {
            "id": "MCQ-005",
            "question": "The trace on slide 9 ends 9, 7, 6, 5, 4, 2, 2, 1. What does it show?",
            "options": [
              {
                "label": "A",
                "text": "The array is not sorted"
              },
              {
                "label": "B",
                "text": "The comparison is reversed there, so the sort comes out descending"
              },
              {
                "label": "C",
                "text": "The input was already descending"
              },
              {
                "label": "D",
                "text": "The loop bounds are wrong"
              }
            ],
            "answer": "B",
            "explanation": "Slide 9 tests item > A[j] instead of item \u003c A[j], so the array is ordered in the wrong direction.",
            "difficulty": "Medium",
            "topic": "Insertion sort",
            "source": "Lecture 2, slide 9"
          },
          {
            "id": "MCQ-006",
            "question": "Why does the analysis keep only the highest-order term?",
            "options": [
              {
                "label": "A",
                "text": "Lower terms are usually negative"
              },
              {
                "label": "B",
                "text": "The analysis is asymptotic and the high-order term dominates as n grows"
              },
              {
                "label": "C",
                "text": "The constants are always 1"
              },
              {
                "label": "D",
                "text": "Lower terms cannot be computed"
              }
            ],
            "answer": "B",
            "explanation": "Slide 19 says statement costs are ignored and order of growth is what matters at large n.",
            "difficulty": "Easy",
            "topic": "Order of growth",
            "source": "Lecture 2, slide 19"
          },
          {
            "id": "MCQ-007",
            "question": "When is f(n) = O(g(n)) according to the definition?",
            "options": [
              {
                "label": "A",
                "text": "There exist positive c and n0 with f(n) \u003c= c g(n) for all n >= n0"
              },
              {
                "label": "B",
                "text": "There exist positive c and n0 with c g(n) \u003c= f(n) for all n >= n0"
              },
              {
                "label": "C",
                "text": "f(n) equals g(n) for all n"
              },
              {
                "label": "D",
                "text": "f(n) \u003c g(n) for every n"
              }
            ],
            "answer": "A",
            "explanation": "Slide 20 gives the upper-bound definition with c and n0; the form in B is Omega.",
            "difficulty": "Easy",
            "topic": "Big-O",
            "source": "Lecture 2, slide 20"
          },
          {
            "id": "MCQ-008",
            "question": "Is insertion sort O(n cubed)?",
            "options": [
              {
                "label": "A",
                "text": "No, a quadratic cannot be bounded by a cubic"
              },
              {
                "label": "B",
                "text": "Yes, since n squared is O(n cubed), a looser bound still holds"
              },
              {
                "label": "C",
                "text": "Only on sorted input"
              },
              {
                "label": "D",
                "text": "Only if the constants are positive"
              }
            ],
            "answer": "B",
            "explanation": "The question on slide 21 shows that O states a bound, not the tightest bound.",
            "difficulty": "Medium",
            "topic": "Big-O",
            "source": "Lecture 2, slide 21"
          },
          {
            "id": "MCQ-009",
            "question": "What invariant does binary search maintain?",
            "options": [
              {
                "label": "A",
                "text": "a[lo] \u003c= value \u003c= a[hi]"
              },
              {
                "label": "B",
                "text": "the array is sorted"
              },
              {
                "label": "C",
                "text": "lo \u003c hi"
              },
              {
                "label": "D",
                "text": "value is in the array"
              }
            ],
            "answer": "A",
            "explanation": "The value stays inside the window while the window shrinks.",
            "difficulty": "Easy",
            "topic": "Binary search",
            "source": "Lecture 2, slide 15"
          },
          {
            "id": "MCQ-010",
            "question": "What is the worst-case number of calls binary search makes on n items?",
            "options": [
              {
                "label": "A",
                "text": "n"
              },
              {
                "label": "B",
                "text": "log2 n + 1"
              },
              {
                "label": "C",
                "text": "n/2"
              },
              {
                "label": "D",
                "text": "n log n"
              }
            ],
            "answer": "B",
            "explanation": "The recurrence T(n) \u003c= T(n/2) + c gives the smallest m with n/2^m \u003c 1, which is m = log2 n + 1.",
            "difficulty": "Medium",
            "topic": "Binary search",
            "source": "Lecture 2, slide 21"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Binary search uses the divide and conquer technique.\n\n*(Appeared in the 2025 midterm paper.)*",
            "answer": true,
            "correction": "N/A",
            "explanation": "It divides the window, conquers one half recursively, and needs no combine step.",
            "difficulty": "Easy",
            "topic": "Binary search",
            "source": "Lecture 2, slides 15 and 21"
          },
          {
            "id": "TF-002",
            "statement": "The bubble sort code on slide 4 stops early when a whole sweep makes no swaps.",
            "answer": false,
            "correction": "The outer loop counts down to stage = 1 regardless, and there is no test of whether a sweep made a swap.",
            "explanation": "Early stopping needs an extra flag, which that code does not have.",
            "difficulty": "Medium",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 4"
          },
          {
            "id": "TF-003",
            "statement": "Insertion sort is O(n) on an already sorted array.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The inner loop breaks on its first comparison for every element.",
            "difficulty": "Medium",
            "topic": "Insertion sort",
            "source": "Lecture 2, slides 8 and 9"
          },
          {
            "id": "TF-004",
            "statement": "Theta(g(n)) is a weaker statement than O(g(n)).",
            "answer": false,
            "correction": "Theta is stronger: it needs both an upper and a lower bound, so Theta(g(n)) is a subset of O(g(n)).",
            "explanation": "Slide 27's theorem makes f Theta(g) exactly when it is both O(g) and Omega(g).",
            "difficulty": "Medium",
            "topic": "Theta",
            "source": "Lecture 2, slide 27"
          },
          {
            "id": "TF-005",
            "statement": "Simple text search runs in O(mn) for a pattern of length m and a text of length n.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Each of the n positions may start a comparison of up to m characters.",
            "difficulty": "Easy",
            "topic": "Text searching",
            "source": "Lecture 2, slide 24"
          },
          {
            "id": "TF-006",
            "statement": "In the definition of little-oh the inequality must hold for every positive constant c.",
            "answer": true,
            "correction": "N/A",
            "explanation": "o(g(n)) requires f(n) \u003c c g(n) for every c > 0 once n is large enough, which makes it strict.",
            "difficulty": "Medium",
            "topic": "Little-oh",
            "source": "Lecture 2, slide 30"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Describe bubble sort stage by stage and explain why each stage can stop one element earlier.",
            "modelAnswer": "Stage 1 compares each element except the last with its right neighbour and swaps when out of order, carrying the largest element to the end and making that position final. Stage 2 stops two from the end, stage 3 three from the end, and so on until nothing unsorted remains on the left. Each stage stops earlier because the elements already parked at the end are final: every element still to be compared is smaller than they are.",
            "keyPoints": [
              "The sweep and the swap condition.",
              "One element fixed per stage.",
              "The fixed tail cannot change."
            ],
            "difficulty": "Easy",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 3"
          },
          {
            "id": "ORAL-002",
            "question": "Write the bubble sort loops and give the exact number of comparisons.",
            "modelAnswer": "The outer loop is for (stage = a.length - 1; stage > 0; stage--) and the inner is for (inner = 0; inner \u003c stage; inner++), with a swap inside when a[inner] > a[inner + 1] using a temporary variable. The inner loop runs n-1 times, then n-2, down to 1, so the comparisons total (n-1) + (n-2) + ... + 1 = n(n-1)/2, which is quadratic.",
            "keyPoints": [
              "Both loops and their bounds.",
              "The swap needs a temporary.",
              "The sum n(n-1)/2."
            ],
            "difficulty": "Medium",
            "topic": "Bubble sort",
            "source": "Lecture 2, slide 4"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the single insertion step that insertion sort is built from.",
            "modelAnswer": "Compare x with the last element A[k-1]. If x >= A[k-1], put A[k] = x, since x is the largest. If x \u003c A[k-1], move A[k-1] to A[k] to create a hole and compare x with A[k-2], continuing leftwards. x moves left until it meets A[i] with x >= A[i], and no further comparison is needed because everything at or before A[i] is smaller than x. Then x goes into the hole.",
            "keyPoints": [
              "Compare with the last element first.",
              "The hole created by the shift.",
              "The stopping condition and why nothing more is needed."
            ],
            "difficulty": "Medium",
            "topic": "Insertion sort",
            "source": "Lecture 2, slide 5"
          },
          {
            "id": "ORAL-004",
            "question": "State the definition of big-O and prove that insertion sort is O(n squared).",
            "modelAnswer": "f(n) is O(g(n)) if there exist positive c and n0 with f(n) \u003c= c g(n) for all n >= n0. Suppose the run time is an squared + bn + c, replacing any negative constant by its absolute value. Then an squared + bn + c \u003c= (a+b+c)n squared + (a+b+c)n + (a+b+c) \u003c= 3(a+b+c)n squared for n >= 1, since n \u003c= n squared. So c' = 3(a+b+c) and n0 = 1 satisfy the definition.",
            "keyPoints": [
              "The definition with c and n0.",
              "Replacing each term to leave one term.",
              "Choosing c' and n0."
            ],
            "difficulty": "Hard",
            "topic": "Big-O",
            "source": "Lecture 2, slide 21"
          },
          {
            "id": "ORAL-005",
            "question": "State the binary search invariant, trace a search, and derive its bound.",
            "modelAnswer": "The invariant is a[lo] \u003c= value \u003c= a[hi]. Searching for 33 in 6, 13, 14, 25, 33, 43, 51, 53, 64, 72, 84, 93, 95, 96, 97: mid 7 holds 53 so hi becomes 6; mid 3 holds 25 so lo becomes 4; mid 5 holds 43 so hi becomes 4; mid 4 holds 33 and the search ends after four comparisons. The recurrence is T(n) \u003c= c for n \u003c 2 and T(n/2) + c otherwise, and the number of calls is the smallest m with n/2^m \u003c 1, so m = log2 n + 1.",
            "keyPoints": [
              "The invariant and why each step keeps it.",
              "The trace with lo, hi and mid.",
              "The recurrence and m = log2 n + 1."
            ],
            "difficulty": "Hard",
            "topic": "Binary search",
            "source": "Lecture 2, slides 15 to 21"
          },
          {
            "id": "ORAL-006",
            "question": "Why does simple text search cost O(mn), and what does the lecture say about doing better?",
            "modelAnswer": "For each of the n positions in the text the algorithm may compare up to m characters before a mismatch or a match, so the worst case multiplies the two lengths. For large documents and long patterns the slide calls this really slow and asks whether it can be done better, which is what the Knuth-Morris-Pratt, Boyer-Moore, Rabin-Karp and regular expression methods on the same slide answer.",
            "keyPoints": [
              "One placement per text position, up to m comparisons each.",
              "The slide's verdict and its question.",
              "The named alternatives."
            ],
            "difficulty": "Medium",
            "topic": "Text searching",
            "source": "Lecture 2, slides 22 to 24"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "Growth Functions and Asymptotic Performance - Dr. Elsayed",
        "demo": false,
        "source": "questions/algorithms/lecture-03.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which definition is the tight bound Theta(g(n))?",
            "options": [
              {
                "label": "A",
                "text": "f(n) \u003c= c g(n) for all n >= n0"
              },
              {
                "label": "B",
                "text": "c1 g(n) \u003c= f(n) \u003c= c2 g(n) for all n >= n0"
              },
              {
                "label": "C",
                "text": "c g(n) \u003c= f(n) for all n >= n0"
              },
              {
                "label": "D",
                "text": "f(n) \u003c c g(n) for every positive c"
              }
            ],
            "answer": "B",
            "explanation": "Theta traps f between two constant multiples of g from n0 onward, which is what makes the bound tight.",
            "difficulty": "Easy",
            "topic": "Theta notation",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-002",
            "question": "Why must every function used inside Theta notation be asymptotically nonnegative?",
            "options": [
              {
                "label": "A",
                "text": "Otherwise the set Theta(g(n)) would be empty"
              },
              {
                "label": "B",
                "text": "Negative values break the arithmetic of the constants"
              },
              {
                "label": "C",
                "text": "Running times are always positive"
              },
              {
                "label": "D",
                "text": "The logarithm of a negative number is undefined"
              }
            ],
            "answer": "A",
            "explanation": "The chapter says g(n) itself must be asymptotically nonnegative, or the set is empty, so all functions used are assumed so.",
            "difficulty": "Medium",
            "topic": "Theta notation",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-003",
            "question": "Which constants verify 1/2 n squared - 3n = Theta(n squared)?",
            "options": [
              {
                "label": "A",
                "text": "c1 = 1/2, c2 = 1, n0 = 1"
              },
              {
                "label": "B",
                "text": "c1 = 1/14, c2 = 1/2, n0 = 7"
              },
              {
                "label": "C",
                "text": "c1 = 3, c2 = 14, n0 = 2"
              },
              {
                "label": "D",
                "text": "c1 = 1/2, c2 = 3, n0 = 0"
              }
            ],
            "answer": "B",
            "explanation": "Dividing by n squared gives c1 \u003c= 1/2 - 3/n \u003c= c2, true with c2 = 1/2 for n > 1 and c1 = 1/14 from n0 = 7.",
            "difficulty": "Medium",
            "topic": "Worked examples",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-004",
            "question": "What is the lower-bound half of the proof that lg n! = Theta(n lg n)?",
            "options": [
              {
                "label": "A",
                "text": "lg(n!) >= (n/4) lg n for n >= 4"
              },
              {
                "label": "B",
                "text": "lg(n!) >= n squared"
              },
              {
                "label": "C",
                "text": "lg(n!) >= 2 to the n"
              },
              {
                "label": "D",
                "text": "lg(n!) >= n"
              }
            ],
            "answer": "A",
            "explanation": "Keeping the terms from lg n down to lg(n/2) gives at least (n/2)(lg n - 1), which is at least (n/4) lg n since lg n >= 2.",
            "difficulty": "Hard",
            "topic": "Worked examples",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-005",
            "question": "Why is 10 to the 100 times n = O(n) a caution rather than a comfort?",
            "options": [
              {
                "label": "A",
                "text": "The statement is false"
              },
              {
                "label": "B",
                "text": "Against a 10n log n algorithm we should still prefer the n log n one"
              },
              {
                "label": "C",
                "text": "n to the 100 is not linear"
              },
              {
                "label": "D",
                "text": "The constant makes it quadratic"
              }
            ],
            "answer": "B",
            "explanation": "The notation hides a constant so large that the linear algorithm loses on every input that fits in a machine.",
            "difficulty": "Medium",
            "topic": "Cautions",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-006",
            "question": "What does f(n) = Theta(g(n)) imply?",
            "options": [
              {
                "label": "A",
                "text": "Nothing about O"
              },
              {
                "label": "B",
                "text": "It implies f(n) = O(g(n)), since Theta is the stronger notion"
              },
              {
                "label": "C",
                "text": "It contradicts O(g(n))"
              },
              {
                "label": "D",
                "text": "It holds only for polynomials"
              }
            ],
            "answer": "B",
            "explanation": "Set-theoretically Theta(g(n)) is a subset of O(g(n)), so one proof gives both statements.",
            "difficulty": "Easy",
            "topic": "Cautions",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "MCQ-007",
            "question": "How is Theta(n) read inside an equation such as 2n squared + 3n + 1 = 2n squared + Theta(n)?",
            "options": [
              {
                "label": "A",
                "text": "As the exact function 3n + 1"
              },
              {
                "label": "B",
                "text": "As some anonymous function in the set Theta(n)"
              },
              {
                "label": "C",
                "text": "As the number of terms"
              },
              {
                "label": "D",
                "text": "As a zero error term"
              }
            ],
            "answer": "B",
            "explanation": "The chapter reads it as an unnamed function of that order, one per occurrence of the notation.",
            "difficulty": "Medium",
            "topic": "Notation in equations",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "MCQ-008",
            "question": "What is the upper bound in the proof that a nonnegative polynomial of degree k is Theta(n to the k)?",
            "options": [
              {
                "label": "A",
                "text": "f(n) \u003c= n to the k times the sum of the absolute values of the coefficients"
              },
              {
                "label": "B",
                "text": "f(n) \u003c= k n"
              },
              {
                "label": "C",
                "text": "f(n) \u003c= 2 to the n"
              },
              {
                "label": "D",
                "text": "f(n) \u003c= log n"
              }
            ],
            "answer": "A",
            "explanation": "For n >= 1 every lower power is at most n to the k, so the whole polynomial becomes a constant times n to the k.",
            "difficulty": "Medium",
            "topic": "Polynomials",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "MCQ-009",
            "question": "To show 12n squared + 6n is o(n cubed), which n0 does the chapter take for a given c?",
            "options": [
              {
                "label": "A",
                "text": "n0 = c/12"
              },
              {
                "label": "B",
                "text": "n0 = 18/c"
              },
              {
                "label": "C",
                "text": "n0 = 1"
              },
              {
                "label": "D",
                "text": "n0 = c squared"
              }
            ],
            "answer": "B",
            "explanation": "With n0 = 18/c we get 18 \u003c= c n and hence f(n) \u003c c n cubed; c/12 is the choice used for the omega(n) half.",
            "difficulty": "Hard",
            "topic": "Little-oh and little-omega",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "MCQ-010",
            "question": "What does the potential function Phi represent in amortized analysis?",
            "options": [
              {
                "label": "A",
                "text": "The number of operations left"
              },
              {
                "label": "B",
                "text": "The current energy state of the system, whose changes pay for expensive operations"
              },
              {
                "label": "C",
                "text": "The worst-case cost of one operation"
              },
              {
                "label": "D",
                "text": "The average cost of all operations"
              }
            ],
            "answer": "B",
            "explanation": "The amortized cost of an operation is its actual time plus the net change in Phi.",
            "difficulty": "Medium",
            "topic": "Amortized analysis",
            "source": "Chapter 3, section 3.5"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "5n squared + 5n = Theta(n cubed).\n\n*(Appeared in the 2025 midterm paper.)*",
            "answer": true,
            "correction": "N/A",
            "explanation": "The upper bound holds, since the expression is below a constant times n cubed; the tight statement is Theta(n squared).",
            "difficulty": "Medium",
            "topic": "Notation in equations",
            "source": "Chapter 3, section 3.3; also on the 2025 midterm paper"
          },
          {
            "id": "TF-002",
            "statement": "Changing the base of a logarithm changes the Theta class of the function.",
            "answer": false,
            "correction": "log_b n = Theta(log_a n) for a, b > 1, so the base changes only the constant.",
            "explanation": "The chapter states the base-change fact and says the base does not matter as long as it exceeds 1.",
            "difficulty": "Easy",
            "topic": "Logarithms",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "TF-003",
            "statement": "Writing f(n) = O(g(n)) claims the bound is as tight as possible.",
            "answer": false,
            "correction": "It claims only that some constant multiple of g(n) is an upper bound, with no claim about tightness.",
            "explanation": "That is why a quadratic can honestly be called O(n cubed).",
            "difficulty": "Easy",
            "topic": "Cautions",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "TF-004",
            "statement": "In the definition of little-oh the inequality must hold for every constant c > 0.",
            "answer": true,
            "correction": "N/A",
            "explanation": "o(g(n)) requires f(n) \u003c c g(n) for every c > 0 once n is large enough.",
            "difficulty": "Medium",
            "topic": "Little-oh and little-omega",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "TF-005",
            "statement": "f(n) = Theta(g(n)) if and only if f(n) = O(g(n)) and f(n) = Omega(g(n)).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The two halves of the Theta corridor are exactly the upper and lower bounds.",
            "difficulty": "Easy",
            "topic": "Theta notation",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "TF-006",
            "statement": "The amortized cost of an operation is always at least its actual cost.",
            "answer": false,
            "correction": "The amortized cost is the actual cost plus the net change in potential, which may be negative, so an expensive operation can have a small amortized cost.",
            "explanation": "That is how cheap operations pay forward for the expensive one.",
            "difficulty": "Medium",
            "topic": "Amortized analysis",
            "source": "Chapter 3, section 3.5"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Why does the course keep the order of growth and throw away the exact running time?",
            "modelAnswer": "Because for large enough inputs the multiplicative constants and lower-order terms are dominated by the effect of the input size, so the extra precision is not usually worth computing. The order of growth gives a simple characterization of efficiency, lets alternative algorithms be compared, and usually identifies the best choice for all but very small inputs. Constants depend on the machine and the compiler; the order of growth does not.",
            "keyPoints": [
              "Dominance of the input size at large n.",
              "Comparing algorithms is the purpose.",
              "Constants do not travel between machines."
            ],
            "difficulty": "Easy",
            "topic": "Order of growth",
            "source": "Chapter 3, section 3.1"
          },
          {
            "id": "ORAL-002",
            "question": "Give the formal definition of Theta and explain why it needs two constants.",
            "modelAnswer": "Theta(g(n)) is the set of functions f(n) for which there exist positive constants c1, c2 and n0 with 0 \u003c= c1 g(n) \u003c= f(n) \u003c= c2 g(n) for all n >= n0. Two constants are needed because the bound is tight in both directions: c2 holds f below a multiple of g and c1 holds it above another, so f equals g to within a constant factor past n0. Every member must also be asymptotically nonnegative, or the set is empty.",
            "keyPoints": [
              "The definition with c1, c2 and n0.",
              "Tightness needs both directions.",
              "The nonnegativity requirement."
            ],
            "difficulty": "Medium",
            "topic": "Theta notation",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "ORAL-003",
            "question": "Show from the definition that 1/2 n squared - 3n = Theta(n squared).",
            "modelAnswer": "The definition needs c1 n squared \u003c= 1/2 n squared - 3n \u003c= c2 n squared for all n >= n0. Divide by n squared to get c1 \u003c= 1/2 - 3/n \u003c= c2. The upper inequality holds for n > 1 with c2 = 1/2, and the lower one holds for n >= 7 with c1 \u003c= 1/14, since at n = 7 the expression equals 1/14. So c1 = 1/14, c2 = 1/2 and n0 = 7 verify the claim.",
            "keyPoints": [
              "Write the inequality the definition demands.",
              "Divide by the dominant term.",
              "Choose the constants and read off n0."
            ],
            "difficulty": "Hard",
            "topic": "Worked examples",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "ORAL-004",
            "question": "Prove that lg n! = Theta(n lg n).",
            "modelAnswer": "For the upper bound, lg is increasing so every term of lg n + lg(n-1) + ... + lg 1 is at most lg n, giving lg(n!) \u003c= n lg n. For the lower bound, for n >= 4 keep only the terms from lg n down to lg(n/2), each at least lg(n/2), giving lg(n!) >= (n/2)(lg n - 1) >= (n/4) lg n since lg n >= 2. So lg(n!) is both O(n lg n) and Omega(n lg n), hence Theta(n lg n).",
            "keyPoints": [
              "Term-by-term upper bound.",
              "Dropping small terms for the lower bound.",
              "The two halves together give Theta."
            ],
            "difficulty": "Hard",
            "topic": "Worked examples",
            "source": "Chapter 3, section 3.2"
          },
          {
            "id": "ORAL-005",
            "question": "Explain how asymptotic notation behaves inside an equation, with an example.",
            "modelAnswer": "It stands for an anonymous function of that order, and the number of anonymous functions equals the number of occurrences. So 2n squared + 3n + 1 = 2n squared + Theta(n) means the expression is 2n squared + f(n) with f(n) = 3n + 1 in Theta(n). Chains work by containment: 2n squared + 3n + 1 = 2n squared + Theta(n) = Theta(n squared). The equality is one-way, because the left side carries more detail.",
            "keyPoints": [
              "One anonymous function per occurrence.",
              "The worked example with 3n + 1.",
              "Chaining by containment."
            ],
            "difficulty": "Medium",
            "topic": "Notation in equations",
            "source": "Chapter 3, section 3.3"
          },
          {
            "id": "ORAL-006",
            "question": "Define little-oh and little-omega and show that 12n squared + 6n is o(n cubed) and omega(n).",
            "modelAnswer": "f(n) is o(g(n)) if for every c > 0 there is an n0 with f(n) \u003c c g(n) for n >= n0, and f(n) is omega(g(n)) if for every c > 0 there is an n0 with g(n) \u003c c f(n). For o(n cubed), given c take n0 = 18/c so 18 \u003c= cn; then 12n squared + 6n \u003c 18n squared \u003c c n cubed. For omega(n), given c take n0 = c/12 so 12n > c; then 12n squared + 6n >= 12n > c n. So the function sits strictly between n and n cubed.",
            "keyPoints": [
              "The two definitions, with every constant.",
              "The choice of n0 in each half.",
              "Strictly above n and strictly below n cubed."
            ],
            "difficulty": "Hard",
            "topic": "Little-oh and little-omega",
            "source": "Chapter 3, section 3.3"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "Recurrences and the Master Theorem, with Merge Sort - Dr. Elsayed",
        "demo": false,
        "source": "questions/algorithms/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is the recurrence for merge sort?",
            "options": [
              {
                "label": "A",
                "text": "T(n) = T(n-1) + Theta(n)"
              },
              {
                "label": "B",
                "text": "T(n) = 2T(n/2) + Theta(n)"
              },
              {
                "label": "C",
                "text": "T(n) = T(n/2) + Theta(1)"
              },
              {
                "label": "D",
                "text": "T(n) = 9T(n/3) + n"
              }
            ],
            "answer": "B",
            "explanation": "Two recursive calls on half the array plus a linear merge, as the effort table on slide 12 shows.",
            "difficulty": "Easy",
            "topic": "Merge sort",
            "source": "Lecture 4, slide 12"
          },
          {
            "id": "MCQ-002",
            "question": "What is a recurrence?",
            "options": [
              {
                "label": "A",
                "text": "An equation that describes a function in terms of its value on smaller inputs"
              },
              {
                "label": "B",
                "text": "A loop that runs a fixed number of times"
              },
              {
                "label": "C",
                "text": "A proof by contradiction"
              },
              {
                "label": "D",
                "text": "A table of running times"
              }
            ],
            "answer": "A",
            "explanation": "Slide 13 defines it that way and gives T(n) = c for n = 1, 2T(n/2) + cn otherwise as the example.",
            "difficulty": "Easy",
            "topic": "Recurrences",
            "source": "Lecture 4, slide 13"
          },
          {
            "id": "MCQ-003",
            "question": "What are the three methods for solving recurrences named in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Guessing, testing, proving"
              },
              {
                "label": "B",
                "text": "Substitution, iteration, master method"
              },
              {
                "label": "C",
                "text": "Divide, conquer, combine"
              },
              {
                "label": "D",
                "text": "Best, average, worst case"
              }
            ],
            "answer": "B",
            "explanation": "Slide 14 lists the substitution method, the iteration method and the master method.",
            "difficulty": "Easy",
            "topic": "Solving recurrences",
            "source": "Lecture 4, slide 14"
          },
          {
            "id": "MCQ-004",
            "question": "The substitution method is also known as what?",
            "options": [
              {
                "label": "A",
                "text": "The making-a-good-guess method"
              },
              {
                "label": "B",
                "text": "The cookbook method"
              },
              {
                "label": "C",
                "text": "The counting method"
              },
              {
                "label": "D",
                "text": "The tree method"
              }
            ],
            "answer": "A",
            "explanation": "Slide 15 calls it that because you guess the form of the answer and then use induction to find the constants.",
            "difficulty": "Easy",
            "topic": "Substitution method",
            "source": "Lecture 4, slide 15"
          },
          {
            "id": "MCQ-005",
            "question": "For T(n) = 2T(n/2) + bn log n, why does the guess T(n) \u003c= cn log n fail?",
            "options": [
              {
                "label": "A",
                "text": "Because cn log n is not a function of n"
              },
              {
                "label": "B",
                "text": "Because substituting gives cn log n - cn + bn log n, which cannot be held below cn log n"
              },
              {
                "label": "C",
                "text": "Because the recurrence has no solution"
              },
              {
                "label": "D",
                "text": "Because b must be positive"
              }
            ],
            "answer": "B",
            "explanation": "The substitution leaves a term that grows, so the guess was too small; the book then guesses c n log squared n and succeeds.",
            "difficulty": "Hard",
            "topic": "Substitution method",
            "source": "Chapter 4, section 4.2"
          },
          {
            "id": "MCQ-006",
            "question": "In the iteration method for T(n) = aT(n/b) + cn, what decides which level of the recursion dominates?",
            "options": [
              {
                "label": "A",
                "text": "The ratio a/b"
              },
              {
                "label": "B",
                "text": "The value of c"
              },
              {
                "label": "C",
                "text": "The base of the logarithm"
              },
              {
                "label": "D",
                "text": "The depth of the tree alone"
              }
            ],
            "answer": "A",
            "explanation": "The bracket becomes a geometric series with ratio a/b, so a \u003c b, a = b and a > b give the three different answers.",
            "difficulty": "Medium",
            "topic": "Iteration method",
            "source": "Lecture 4, slides 19 to 21"
          },
          {
            "id": "MCQ-007",
            "question": "What is the solution of aT(n/b) + cn when a = b?",
            "options": [
              {
                "label": "A",
                "text": "Theta(n)"
              },
              {
                "label": "B",
                "text": "Theta(n log n)"
              },
              {
                "label": "C",
                "text": "Theta(n to the log_b a) with log_b a > 1"
              },
              {
                "label": "D",
                "text": "Theta(log n)"
              }
            ],
            "answer": "B",
            "explanation": "Every term of the bracket is 1 and there are k + 1 = log_b n + 1 of them, giving Theta(n log n).",
            "difficulty": "Medium",
            "topic": "Iteration method",
            "source": "Lecture 4, slide 19"
          },
          {
            "id": "MCQ-008",
            "question": "For T(n) = 3T(n/4) + cn squared, what does the recursion tree show?",
            "options": [
              {
                "label": "A",
                "text": "The levels grow, so the answer is exponential"
              },
              {
                "label": "B",
                "text": "The levels decline by a factor 3/16, so the total is O(n squared)"
              },
              {
                "label": "C",
                "text": "Every level costs the same"
              },
              {
                "label": "D",
                "text": "The tree has n levels"
              }
            ],
            "answer": "B",
            "explanation": "The root costs cn squared, the next level (3/16)cn squared, and the series sums to (16/13)cn squared.",
            "difficulty": "Hard",
            "topic": "Recursion trees",
            "source": "Chapter 4, section 4.1"
          },
          {
            "id": "MCQ-009",
            "question": "In the Master Theorem for T(n) = aT(n/b) + f(n), what is compared with f(n)?",
            "options": [
              {
                "label": "A",
                "text": "log n"
              },
              {
                "label": "B",
                "text": "n to the log_b a"
              },
              {
                "label": "C",
                "text": "a times b"
              },
              {
                "label": "D",
                "text": "the depth of the recursion"
              }
            ],
            "answer": "B",
            "explanation": "The theorem compares the work outside the recursion with the number of leaves, n to the log_b a.",
            "difficulty": "Easy",
            "topic": "Master Theorem",
            "source": "Lecture 4, slide 21"
          },
          {
            "id": "MCQ-010",
            "question": "A divide-and-conquer algorithm splits its input into 7 subproblems of half the size and does cn squared of work to divide and combine. Which recurrence describes it?\n\n*(Appeared in the 2025 midterm paper.)*",
            "options": [
              {
                "label": "A",
                "text": "7T(n/2) + cn squared"
              },
              {
                "label": "B",
                "text": "2T(n/7) + cn"
              },
              {
                "label": "C",
                "text": "7T(n/2) + cn"
              },
              {
                "label": "D",
                "text": "T(n/2) + cn squared"
              }
            ],
            "answer": "A",
            "explanation": "Seven calls on half the size, with cn squared of extra work at each level.",
            "difficulty": "Easy",
            "topic": "Recurrences",
            "source": "Lecture 4, slides 12 and 14; also on the 2025 midterm paper"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Merge sort's combine step is the merge, which costs Theta(n).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The merge walks both sorted halves once, which is the Theta(n) term in the recurrence.",
            "difficulty": "Easy",
            "topic": "Merge sort",
            "source": "Lecture 4, slides 9 and 12"
          },
          {
            "id": "TF-002",
            "statement": "If a substitution proof of a guess fails, the guess was too large.",
            "answer": false,
            "correction": "If the justification fails the guess may have been too small, and a faster-growing function may be needed; a guess that is justified too easily may be too large.",
            "explanation": "The book states both directions of that rule in section 4.2.",
            "difficulty": "Medium",
            "topic": "Substitution method",
            "source": "Chapter 4, section 4.2"
          },
          {
            "id": "TF-003",
            "statement": "When a is less than b in T(n) = aT(n/b) + cn, the iteration method gives Theta(n).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The bracket is bounded by the constant 1/(1 - a/b), so the total is cn times a constant.",
            "difficulty": "Medium",
            "topic": "Iteration method",
            "source": "Lecture 4, slide 21"
          },
          {
            "id": "TF-004",
            "statement": "The Master Theorem's third case needs the extra condition a f(n/b) \u003c= c f(n) for some c \u003c 1.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That regularity condition is what guarantees the work at the top really does dominate.",
            "difficulty": "Medium",
            "topic": "Master Theorem",
            "source": "Lecture 4, slide 21"
          },
          {
            "id": "TF-005",
            "statement": "T(n) = 9T(n/3) + n is Theta(n squared) by the Master Theorem.",
            "answer": true,
            "correction": "N/A",
            "explanation": "n to the log_3 9 is n squared, and f(n) = n is polynomially smaller, so case 1 applies.",
            "difficulty": "Medium",
            "topic": "Master Theorem",
            "source": "Lecture 4, slide 22"
          },
          {
            "id": "TF-006",
            "statement": "T(n) = 2T(square root of n) + lg n can be solved by the Master Theorem without any change of variable.",
            "answer": false,
            "correction": "It is not in the theorem's form; substituting z = lg n turns it into S(z) = 2S(z/2) + z, which is case 2 and gives O(lg n lg lg n).",
            "explanation": "The book gives it as the example of a recurrence that must be converted first.",
            "difficulty": "Hard",
            "topic": "Master Theorem",
            "source": "Chapter 4, section 4.3"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Describe merge sort and derive its recurrence.",
            "modelAnswer": "MergeSort(A, left, right) computes mid = floor((left + right)/2), sorts A[left..mid] and A[mid+1..right] recursively, then merges the two sorted halves. The divide step is constant work, the two calls cost T(n/2) each, and the merge touches each element once, so it costs Theta(n). Hence T(n) = Theta(1) for n = 1 and 2T(n/2) + Theta(n) for n > 1, written T(n) = 2T(n/2) + cn.",
            "keyPoints": [
              "The three steps in code.",
              "Two calls of half the size.",
              "The merge is linear."
            ],
            "difficulty": "Easy",
            "topic": "Merge sort",
            "source": "Lecture 4, slides 9 to 12"
          },
          {
            "id": "ORAL-002",
            "question": "Prove by substitution that T(n) = 2T(n/2) + cn is O(n log n).",
            "modelAnswer": "Guess T(n) \u003c= c n lg n and assume it holds for n/2. Then T(n) \u003c= 2c(n/2)lg(n/2) + cn = cn lg(n/2) + cn = cn(lg n - 1) + cn = cn lg n. The constant survives unchanged, so the guess holds for all n, and a matching Omega argument gives Theta(n log n).",
            "keyPoints": [
              "The guess and the inductive hypothesis.",
              "Substituting and using lg(n/2) = lg n - 1.",
              "The constant cancels, which is the sign that the guess was right."
            ],
            "difficulty": "Hard",
            "topic": "Substitution method",
            "source": "Lecture 4, slide 15"
          },
          {
            "id": "ORAL-003",
            "question": "Use the iteration method on T(n) = aT(n/b) + cn and state the three cases.",
            "modelAnswer": "Expanding gives T(n) = a to the k T(n/b to the k) + cn(a to the k-1/b to the k-1 + ... + a/b + 1). With k = log_b n the first term is constant and the bracket is a geometric series with ratio a/b. If a = b every term is 1 and there are log_b n + 1 of them, giving Theta(n log n). If a \u003c b the series is bounded by 1/(1 - a/b), giving Theta(n). If a > b the series grows like (a/b) to the k, giving Theta(n to the log_b a).",
            "keyPoints": [
              "The expansion and the geometric series.",
              "The three ratios and their answers.",
              "Merge sort as the a = b case."
            ],
            "difficulty": "Hard",
            "topic": "Iteration method",
            "source": "Lecture 4, slides 17 to 21"
          },
          {
            "id": "ORAL-004",
            "question": "State the Master Theorem and apply it to T(n) = 9T(n/3) + n.",
            "modelAnswer": "For T(n) = aT(n/b) + f(n): if f(n) is polynomially smaller than n to the log_b a then T(n) = Theta(n to the log_b a); if f(n) is the same order then T(n) = Theta(n to the log_b a log n); if f(n) is polynomially larger and a f(n/b) \u003c= c f(n) for some c \u003c 1 then T(n) = Theta(f(n)). For T(n) = 9T(n/3) + n, a = 9, b = 3 and n to the log_3 9 = n squared, while f(n) = n is smaller by a factor n, so case 1 applies and T(n) = Theta(n squared).",
            "keyPoints": [
              "The three cases with their conditions.",
              "Computing n to the log_b a first.",
              "The comparison that picks the case."
            ],
            "difficulty": "Hard",
            "topic": "Master Theorem",
            "source": "Lecture 4, slides 21 and 22"
          },
          {
            "id": "ORAL-005",
            "question": "How do you handle a recurrence that is not in the Master Theorem's form, such as T(n) = 2T(square root of n) + lg n?",
            "modelAnswer": "Change the variable so the recurrence becomes standard. Put z = lg n, so n = 2 to the z and the square root of n is 2 to the z/2. Then T(2 to the z) = 2T(2 to the z/2) + z, that is S(z) = 2S(z/2) + z, which is case 2 with a = 2, b = 2 and f(z) = z, giving S(z) = O(z lg z) and therefore T(n) = O(lg n lg lg n).",
            "keyPoints": [
              "The substitution z = lg n.",
              "The converted recurrence and its case.",
              "Substituting back."
            ],
            "difficulty": "Hard",
            "topic": "Master Theorem",
            "source": "Chapter 4, section 4.3"
          },
          {
            "id": "ORAL-006",
            "question": "What is a recursion tree and how is it used on T(n) = 3T(n/4) + cn squared?",
            "modelAnswer": "A recursion tree carries the cost of one subproblem per node, so summing a level gives the cost of that level and summing the levels gives the total. For T(n) = 3T(n/4) + cn squared the root costs cn squared, the second level costs 3c(n/4) squared = (3/16)cn squared, and the levels form a geometric series with ratio 3/16, so the total is below cn squared times 1/(1 - 3/16) = (16/13)cn squared and T(n) = O(n squared). The tree is used to generate a guess, which the substitution method then proves.",
            "keyPoints": [
              "One node per subproblem, cost per level.",
              "The ratio 3/16 and the geometric sum.",
              "The tree gives the guess, substitution proves it."
            ],
            "difficulty": "Hard",
            "topic": "Recursion trees",
            "source": "Chapter 4, section 4.1"
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Quicksort and Selection - Dr. Elsayed",
        "demo": false,
        "source": "questions/algorithms/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which technique does quicksort use?\n\n*(Appeared in the 2025 midterm paper.)*",
            "options": [
              {
                "label": "A",
                "text": "Greedy choice"
              },
              {
                "label": "B",
                "text": "Divide and conquer"
              },
              {
                "label": "C",
                "text": "Dynamic programming"
              },
              {
                "label": "D",
                "text": "Linear-time counting"
              }
            ],
            "answer": "B",
            "explanation": "It divides by partitioning, conquers by recursing on both sides, and needs no combine step.",
            "difficulty": "Easy",
            "topic": "Quicksort",
            "source": "Chapter 5, section 5.1; also on the 2025 midterm paper"
          },
          {
            "id": "MCQ-002",
            "question": "What does PARTITION do?",
            "options": [
              {
                "label": "A",
                "text": "Sorts each half completely"
              },
              {
                "label": "B",
                "text": "Rearranges the range so that elements at most the pivot come first, the pivot follows, and larger elements come last"
              },
              {
                "label": "C",
                "text": "Finds the median of the array"
              },
              {
                "label": "D",
                "text": "Merges two sorted halves"
              }
            ],
            "answer": "B",
            "explanation": "The pivot ends in its final position, which is why quicksort needs no combine step.",
            "difficulty": "Easy",
            "topic": "Partition",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "MCQ-003",
            "question": "In the plain version, which element does PARTITION use as the pivot?",
            "options": [
              {
                "label": "A",
                "text": "The first element"
              },
              {
                "label": "B",
                "text": "The middle element"
              },
              {
                "label": "C",
                "text": "The last element"
              },
              {
                "label": "D",
                "text": "A random element"
              }
            ],
            "answer": "C",
            "explanation": "The code sets x = A[r], so the last element of the range is the pivot unless the randomized version is used.",
            "difficulty": "Easy",
            "topic": "Partition",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "MCQ-004",
            "question": "Which of these is part of the partition loop invariant?",
            "options": [
              {
                "label": "A",
                "text": "All elements from p to i are at most the pivot"
              },
              {
                "label": "B",
                "text": "The array is sorted"
              },
              {
                "label": "C",
                "text": "i is always equal to j"
              },
              {
                "label": "D",
                "text": "The pivot is at the front"
              }
            ],
            "answer": "A",
            "explanation": "The invariant describes four regions: at most the pivot, greater than it, the pivot at r, and the unexamined rest.",
            "difficulty": "Medium",
            "topic": "Partition",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "MCQ-005",
            "question": "What is quicksort's worst case?",
            "options": [
              {
                "label": "A",
                "text": "Theta(n log n)"
              },
              {
                "label": "B",
                "text": "Theta(n squared), when the split is one element against n-1 at every level"
              },
              {
                "label": "C",
                "text": "Theta(n)"
              },
              {
                "label": "D",
                "text": "Theta(log n)"
              }
            ],
            "answer": "B",
            "explanation": "The recurrence is T(n) = T(n-1) + O(n), whose sum is Theta(n squared); it happens on a sorted array with the last element as pivot.",
            "difficulty": "Medium",
            "topic": "Worst case",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "MCQ-006",
            "question": "Why does a 9-to-1 split still give O(n log n)?",
            "options": [
              {
                "label": "A",
                "text": "Because 9 and 1 add to 10"
              },
              {
                "label": "B",
                "text": "Because each level costs at most cn and the depth is bounded by a logarithm"
              },
              {
                "label": "C",
                "text": "Because the pivot is random"
              },
              {
                "label": "D",
                "text": "Because the smaller side is ignored"
              }
            ],
            "answer": "B",
            "explanation": "The tree is unbalanced but its depth is Theta(log n), so the total stays O(n log n) with a larger constant.",
            "difficulty": "Hard",
            "topic": "Balanced splits",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "MCQ-007",
            "question": "What does randomized quicksort do differently?",
            "options": [
              {
                "label": "A",
                "text": "It sorts the array before partitioning"
              },
              {
                "label": "B",
                "text": "It chooses the pivot uniformly at random"
              },
              {
                "label": "C",
                "text": "It uses two pivots"
              },
              {
                "label": "D",
                "text": "It stops when the array is small"
              }
            ],
            "answer": "B",
            "explanation": "The random pivot makes the expected running time O(n log n) on every input, rather than only on average inputs.",
            "difficulty": "Easy",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "MCQ-008",
            "question": "What does Lemma 5.1 state?",
            "options": [
              {
                "label": "A",
                "text": "The probability that zi is compared with zj is 2/(j - i + 1)"
              },
              {
                "label": "B",
                "text": "The pivot is always the median"
              },
              {
                "label": "C",
                "text": "Quicksort is stable"
              },
              {
                "label": "D",
                "text": "The expected depth of the recursion is log n"
              }
            ],
            "answer": "A",
            "explanation": "Two elements are compared exactly when one of them is the first pivot chosen among zi to zj.",
            "difficulty": "Medium",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "MCQ-009",
            "question": "How is the expected number of comparisons in randomized quicksort bounded?",
            "options": [
              {
                "label": "A",
                "text": "By n squared"
              },
              {
                "label": "B",
                "text": "By 2n times the harmonic sum H(n), which is O(n log n)"
              },
              {
                "label": "C",
                "text": "By 2 to the n"
              },
              {
                "label": "D",
                "text": "By n log squared n"
              }
            ],
            "answer": "B",
            "explanation": "Summing 2/(j-i+1) over all pairs and grouping by distance gives at most 2n H(n).",
            "difficulty": "Medium",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "MCQ-010",
            "question": "How does RANDOMIZED-SELECT differ from quicksort?",
            "options": [
              {
                "label": "A",
                "text": "It recurses into both sides"
              },
              {
                "label": "B",
                "text": "It recurses into one side only"
              },
              {
                "label": "C",
                "text": "It never partitions"
              },
              {
                "label": "D",
                "text": "It sorts the array first"
              }
            ],
            "answer": "B",
            "explanation": "It follows only the side containing the i-th smallest element, which is why it is linear in expectation.",
            "difficulty": "Easy",
            "topic": "Selection",
            "source": "Chapter 5, section 5.3"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Quicksort's combine step does nothing.",
            "answer": true,
            "correction": "N/A",
            "explanation": "After the partition and the two recursive calls the array is already sorted, so no merge is needed.",
            "difficulty": "Easy",
            "topic": "Quicksort",
            "source": "Chapter 5, section 5.1"
          },
          {
            "id": "TF-002",
            "statement": "PARTITION costs Theta(n) on a range of n elements.",
            "answer": true,
            "correction": "N/A",
            "explanation": "It examines each element once, so the per-level cost in the recurrence is linear.",
            "difficulty": "Easy",
            "topic": "Partition",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "TF-003",
            "statement": "Quicksort is Theta(n log n) in the worst case.",
            "answer": false,
            "correction": "Its worst case is Theta(n squared), when every partition splits off a single element.",
            "explanation": "The balanced case gives Theta(n log n); the worst case is the chain.",
            "difficulty": "Easy",
            "topic": "Worst case",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "TF-004",
            "statement": "Randomized quicksort has an expected running time of O(n log n) whatever the input order.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The expectation is over the algorithm's own random choices, not over the inputs.",
            "difficulty": "Medium",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "TF-005",
            "statement": "Two adjacent elements in sorted order are always compared by randomized quicksort.",
            "answer": true,
            "correction": "N/A",
            "explanation": "For adjacent zi and zi+1 the probability 2/(j-i+1) is 2/2 = 1, so the comparison always happens.",
            "difficulty": "Medium",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "TF-006",
            "statement": "RANDOMIZED-SELECT sorts the whole array before returning the i-th smallest element.",
            "answer": false,
            "correction": "It partitions and follows one side only, so it finds the element without sorting either part fully.",
            "explanation": "That is why its expected cost is linear rather than n log n.",
            "difficulty": "Easy",
            "topic": "Selection",
            "source": "Chapter 5, section 5.3"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Describe quicksort's three divide-and-conquer steps and say which one costs the time.",
            "modelAnswer": "Divide by partitioning around a pivot so the left part holds elements at most the pivot and the right part elements at least it. Conquer by sorting both parts recursively. Combine by doing nothing, since the pivot is already in its final position. The time goes into the divide step, the partition, which costs Theta(n) per range.",
            "keyPoints": [
              "The three steps.",
              "The empty combine step.",
              "The partition is linear per level."
            ],
            "difficulty": "Easy",
            "topic": "Quicksort",
            "source": "Chapter 5, section 5.1"
          },
          {
            "id": "ORAL-002",
            "question": "State the partition loop invariant and explain the four regions.",
            "modelAnswer": "At the start of each iteration, for p \u003c= k \u003c= i the element A[k] is at most the pivot x; for i+1 \u003c= k \u003c= j-1 it is greater than x; at k = r it is the pivot; and for j \u003c= k \u003c= r-1 the relation is unrestricted. So the array holds a known-small block, a known-large block, the pivot and an unexamined block. Each pass examines one element and either swaps it into the small block or leaves it in the large one, and the final swap puts the pivot between the two blocks.",
            "keyPoints": [
              "The four ranges.",
              "What each pass does to them.",
              "The final swap places the pivot."
            ],
            "difficulty": "Medium",
            "topic": "Partition",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "ORAL-003",
            "question": "Derive quicksort's worst case and best case.",
            "modelAnswer": "The worst case splits off one element at a time, so T(n) = T(n-1) + O(n), and summing the levels gives n + (n-1) + ... + 1 = Theta(n squared); it happens on a sorted array when the pivot is the last element. The best case splits into two parts of at most n/2, so T(n) = 2T(n/2) + O(n) = Theta(n log n) by the Master Theorem.",
            "keyPoints": [
              "The chain recurrence and its sum.",
              "When the worst case happens.",
              "The balanced recurrence and its answer."
            ],
            "difficulty": "Medium",
            "topic": "Worst case",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "ORAL-004",
            "question": "Why does a 9-to-1 split still give O(n log n)?",
            "modelAnswer": "Because the tree's depth stays logarithmic even though it is unbalanced. Every level costs at most cn, since the parts at one level cover the array once, and the depth is bounded by log to the 10/9 of n, which is Theta(log n). So the total is O(n log n), with a larger constant than the balanced case but the same order of growth.",
            "keyPoints": [
              "Each level still costs cn.",
              "The depth is bounded by a logarithm.",
              "Same order, bigger constant."
            ],
            "difficulty": "Hard",
            "topic": "Balanced splits",
            "source": "Chapter 5, section 5.2"
          },
          {
            "id": "ORAL-005",
            "question": "State Lemma 5.1 and use it to show randomized quicksort is O(n log n) in expectation.",
            "modelAnswer": "Lemma 5.1 says the probability that zi and zj are compared is 2/(j - i + 1), because they are compared exactly when one of them is the first pivot chosen among zi to zj. Summing over all pairs gives at most 2n times the harmonic sum H(n) = 1 + 1/2 + ... + 1/n, and the harmonic sum is O(log n), so the expected number of comparisons is O(n log n).",
            "keyPoints": [
              "The lemma and its reason.",
              "The sum over pairs.",
              "The harmonic sum is O(log n)."
            ],
            "difficulty": "Hard",
            "topic": "Randomized quicksort",
            "source": "Chapter 5, section 5.3"
          },
          {
            "id": "ORAL-006",
            "question": "How does RANDOMIZED-SELECT differ from quicksort, and why is it linear?",
            "modelAnswer": "It partitions around a random pivot but recurses into only one side, the side containing the i-th smallest element. Because the pivot is random, the expected size of the part actually searched is a constant fraction of the current size, so the work forms a geometric series n + n/2 + n/4 + ... which is O(n) in expectation, rather than the n log n of sorting both sides.",
            "keyPoints": [
              "One recursive call instead of two.",
              "The expected size of the searched part.",
              "The geometric series sums to O(n)."
            ],
            "difficulty": "Medium",
            "topic": "Selection",
            "source": "Chapter 5, section 5.3"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "Heap Sort - Dr. Amr",
        "demo": false,
        "source": "questions/algorithms/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which shape is a heap always stored in?",
            "options": [
              {
                "label": "A",
                "text": "A perfect binary tree"
              },
              {
                "label": "B",
                "text": "A complete binary tree"
              },
              {
                "label": "C",
                "text": "A balanced search tree"
              },
              {
                "label": "D",
                "text": "A linked list"
              }
            ],
            "answer": "B",
            "explanation": "Completeness is what lets the tree live in an array with no gaps.",
            "difficulty": "Easy",
            "topic": "Trees",
            "source": "Lecture 6, slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "What does complete mean for a binary tree?",
            "options": [
              {
                "label": "A",
                "text": "Every level is completely filled"
              },
              {
                "label": "B",
                "text": "All levels are full except possibly the last, which is filled from the left"
              },
              {
                "label": "C",
                "text": "Every node has two children"
              },
              {
                "label": "D",
                "text": "The last level is filled from the right"
              }
            ],
            "answer": "B",
            "explanation": "Slide 7 distinguishes perfect (every level full) from complete (last level filled from the left).",
            "difficulty": "Easy",
            "topic": "Trees",
            "source": "Lecture 6, slide 7"
          },
          {
            "id": "MCQ-003",
            "question": "With a 0-based array, where is the left child of the node at index i?",
            "options": [
              {
                "label": "A",
                "text": "2i"
              },
              {
                "label": "B",
                "text": "2i + 1"
              },
              {
                "label": "C",
                "text": "2i + 2"
              },
              {
                "label": "D",
                "text": "i + 1"
              }
            ],
            "answer": "B",
            "explanation": "The 0-based formulas are parent floor((i-1)/2), left child 2i+1 and right child 2i+2.",
            "difficulty": "Easy",
            "topic": "Array storage",
            "source": "Lecture 6, slides 12 to 14"
          },
          {
            "id": "MCQ-004",
            "question": "What is the height of a heap of n nodes?",
            "options": [
              {
                "label": "A",
                "text": "n"
              },
              {
                "label": "B",
                "text": "floor(lg n)"
              },
              {
                "label": "C",
                "text": "n/2"
              },
              {
                "label": "D",
                "text": "2 to the n"
              }
            ],
            "answer": "B",
            "explanation": "The levels above the last are full and the last holds at least one node, so h \u003c= lg n and h is an integer.",
            "difficulty": "Medium",
            "topic": "Height",
            "source": "Lecture 6, slide 17"
          },
          {
            "id": "MCQ-005",
            "question": "What does the max-heap property require?",
            "options": [
              {
                "label": "A",
                "text": "Every parent is greater than or equal to its children"
              },
              {
                "label": "B",
                "text": "Every left child is smaller than its right sibling"
              },
              {
                "label": "C",
                "text": "The root is the smallest element"
              },
              {
                "label": "D",
                "text": "Every leaf is at the same depth"
              }
            ],
            "answer": "A",
            "explanation": "The property is local, and equality is allowed.",
            "difficulty": "Easy",
            "topic": "Max-heap property",
            "source": "Lecture 6, slide 11"
          },
          {
            "id": "MCQ-006",
            "question": "What does MAX-HEAPIFY assume about node i when it is called?",
            "options": [
              {
                "label": "A",
                "text": "That the whole tree is a heap"
              },
              {
                "label": "B",
                "text": "That the two subtrees of i are already max-heaps"
              },
              {
                "label": "C",
                "text": "That i is the root"
              },
              {
                "label": "D",
                "text": "That i is a leaf"
              }
            ],
            "answer": "B",
            "explanation": "Only the value at i may be wrong, which is why one recursive call is enough.",
            "difficulty": "Medium",
            "topic": "MAX-HEAPIFY",
            "source": "Lecture 6, slide 22"
          },
          {
            "id": "MCQ-007",
            "question": "What is the recurrence for MAX-HEAPIFY, and what does it solve to?",
            "options": [
              {
                "label": "A",
                "text": "T(n) \u003c= 2T(n/2) + c, giving O(n)"
              },
              {
                "label": "B",
                "text": "T(n) \u003c= T(2n/3) + Theta(1), giving O(lg n)"
              },
              {
                "label": "C",
                "text": "T(n) \u003c= T(n-1) + c, giving O(n)"
              },
              {
                "label": "D",
                "text": "T(n) \u003c= 9T(n/3) + n, giving O(n squared)"
              }
            ],
            "answer": "B",
            "explanation": "A child subtree holds at most 2n/3 nodes in a complete tree, and one recursive call gives the logarithmic answer.",
            "difficulty": "Hard",
            "topic": "MAX-HEAPIFY",
            "source": "Lecture 6, slides 25 and 26"
          },
          {
            "id": "MCQ-008",
            "question": "Where does BUILD-MAX-HEAP start its loop, and why?",
            "options": [
              {
                "label": "A",
                "text": "At the root, to fix the largest problem first"
              },
              {
                "label": "B",
                "text": "At the last internal node, working back to the root, so both subtrees are heaps when a node is processed"
              },
              {
                "label": "C",
                "text": "At the last leaf"
              },
              {
                "label": "D",
                "text": "At the middle of the array"
              }
            ],
            "answer": "B",
            "explanation": "Every node after floor(n/2) is a leaf, and processing backwards satisfies MAX-HEAPIFY's assumption.",
            "difficulty": "Medium",
            "topic": "BUILD-MAX-HEAP",
            "source": "Lecture 6, slides 30 to 35"
          },
          {
            "id": "MCQ-009",
            "question": "Why is BUILD-MAX-HEAP linear rather than O(n log n)?",
            "options": [
              {
                "label": "A",
                "text": "Because MAX-HEAPIFY is constant time"
              },
              {
                "label": "B",
                "text": "Because most nodes are low in the tree: the cost sums to n times the series h/2 to the h, which converges to 2"
              },
              {
                "label": "C",
                "text": "Because the array is already a heap"
              },
              {
                "label": "D",
                "text": "Because the loop runs n/2 times"
              }
            ],
            "answer": "B",
            "explanation": "Counting by height instead of counting every call at lg n gives the convergent series and the linear bound.",
            "difficulty": "Hard",
            "topic": "BUILD-MAX-HEAP",
            "source": "Lecture 6, slide 36"
          },
          {
            "id": "MCQ-010",
            "question": "What does each pass of HEAPSORT do?",
            "options": [
              {
                "label": "A",
                "text": "Sorts the whole heap again"
              },
              {
                "label": "B",
                "text": "Exchanges the root with the last heap element, shrinks the heap and restores it"
              },
              {
                "label": "C",
                "text": "Merges two heaps"
              },
              {
                "label": "D",
                "text": "Doubles the heap size"
              }
            ],
            "answer": "B",
            "explanation": "Each pass fixes one maximum at the end of the array and leaves the rest a heap.",
            "difficulty": "Easy",
            "topic": "HEAPSORT",
            "source": "Lecture 6, slide 41"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A heap can be stored in an array with no gaps.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Completeness makes the level-by-level order fill the array from the first index.",
            "difficulty": "Easy",
            "topic": "Trees",
            "source": "Lecture 6, slide 7"
          },
          {
            "id": "TF-002",
            "statement": "The max-heap property forbids equality between a parent and its child.",
            "answer": false,
            "correction": "Equality is allowed: the property requires the parent to be greater than or equal to the child.",
            "explanation": "Slide 11 shows a tree with 12 over 8 and 12 marked as holding.",
            "difficulty": "Easy",
            "topic": "Max-heap property",
            "source": "Lecture 6, slide 11"
          },
          {
            "id": "TF-003",
            "statement": "MAX-HEAPIFY may need two recursive calls, one for each child.",
            "answer": false,
            "correction": "Only one subtree is disturbed by the swap, so one recursive call is enough.",
            "explanation": "That is what turns the recurrence into a single term.",
            "difficulty": "Medium",
            "topic": "MAX-HEAPIFY",
            "source": "Lecture 6, slide 25"
          },
          {
            "id": "TF-004",
            "statement": "BUILD-MAX-HEAP runs in Theta(n).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The sum of h/2 to the h over the heights converges to 2, so the total is linear.",
            "difficulty": "Medium",
            "topic": "BUILD-MAX-HEAP",
            "source": "Lecture 6, slide 36"
          },
          {
            "id": "TF-005",
            "statement": "HEAPSORT is an in-place sort.",
            "answer": true,
            "correction": "N/A",
            "explanation": "It needs only the input array and a constant amount of extra space.",
            "difficulty": "Easy",
            "topic": "HEAPSORT",
            "source": "Lecture 6, slide 47"
          },
          {
            "id": "TF-006",
            "statement": "HEAPSORT is a stable sort.",
            "answer": false,
            "correction": "It is not stable: equal keys can come out in a different relative order from their input order.",
            "explanation": "The deck states in place, not stable as its verdict.",
            "difficulty": "Medium",
            "topic": "HEAPSORT",
            "source": "Lecture 6, slide 47"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Why can a heap be stored in an array with no gaps?",
            "modelAnswer": "Because a heap is always a complete binary tree: every level is full except possibly the last, and the last is filled from the left. Reading such a tree level by level fills an array from the first index with no holes, so a node at index i has its children at fixed indices and the structure needs no pointers or extra memory.",
            "keyPoints": [
              "Completeness of the shape.",
              "Level-by-level filling.",
              "Fixed index arithmetic replaces pointers."
            ],
            "difficulty": "Easy",
            "topic": "Trees",
            "source": "Lecture 6, slide 7"
          },
          {
            "id": "ORAL-002",
            "question": "Give the array formulas for parent, left child and right child, and the height of a heap.",
            "modelAnswer": "Indexing from 0, the parent of i is floor((i-1)/2), the left child 2i+1 and the right child 2i+2. Indexing from 1, the parent is floor(i/2), the left child 2i and the right child 2i+1. The height of a heap of n nodes is floor(lg n), since the levels above the last are full and the last holds at least one node.",
            "keyPoints": [
              "Both conventions.",
              "The height result and its reason."
            ],
            "difficulty": "Easy",
            "topic": "Array storage",
            "source": "Lecture 6, slides 12 to 17"
          },
          {
            "id": "ORAL-003",
            "question": "Describe MAX-HEAPIFY and derive its running time.",
            "modelAnswer": "MAX-HEAPIFY assumes both subtrees of node i are heaps and the value at i may be too small. It compares A[i] with its two children, swaps with the larger if that is bigger, and recurses on that child; otherwise it stops. Only one subtree is disturbed, and a child subtree holds at most 2n/3 nodes, so T(n) \u003c= T(2n/3) + Theta(1), which is O(lg n).",
            "keyPoints": [
              "The assumption and the comparison.",
              "One recursive call.",
              "The 2n/3 bound and the logarithmic answer."
            ],
            "difficulty": "Medium",
            "topic": "MAX-HEAPIFY",
            "source": "Lecture 6, slides 22 to 26"
          },
          {
            "id": "ORAL-004",
            "question": "Why is BUILD-MAX-HEAP linear rather than O(n log n)?",
            "modelAnswer": "Because most nodes are low in the tree and cost almost nothing. Counting n/2 calls at up to lg n each is loose. Counting by height, there are at most n/2 to the (h+1) nodes of height h, so the total is bounded by n times the sum of h/2 to the h, and that sum converges to 2. The loop runs from the last internal node back to the root, so each node's subtrees are heaps before it is processed.",
            "keyPoints": [
              "Why the naive count is loose.",
              "Counting by height and the convergent series.",
              "The order of the loop."
            ],
            "difficulty": "Hard",
            "topic": "BUILD-MAX-HEAP",
            "source": "Lecture 6, slides 30 to 36"
          },
          {
            "id": "ORAL-005",
            "question": "Describe HEAPSORT, its cost, and whether it is in place and stable.",
            "modelAnswer": "HEAPSORT builds a max-heap, then for i from n down to 2 exchanges the root with A[i], decrements the heap size and calls MAX-HEAPIFY on the root. Each pass puts one more maximum in its final position. The build is linear and the n-1 passes cost O(lg n) each, so the total is Theta(n log n). It is in place, using no extra array, and it is not stable.",
            "keyPoints": [
              "Build then repeated extract.",
              "Theta(n log n).",
              "In place, not stable."
            ],
            "difficulty": "Medium",
            "topic": "HEAPSORT",
            "source": "Lecture 6, slides 41 to 47"
          },
          {
            "id": "ORAL-006",
            "question": "Why is the maximum of a max-heap always at the root?",
            "modelAnswer": "Because the property says every parent is greater than or equal to its children. Following any path from the root downwards can only give values that are no larger, so the root is at least as large as every node it can reach, and since the tree is connected that is every node in the heap.",
            "keyPoints": [
              "The local property.",
              "Any path from the root only decreases.",
              "Connectivity covers every node."
            ],
            "difficulty": "Easy",
            "topic": "Max-heap property",
            "source": "Lecture 6, slide 11"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Linear Time Sorting - Dr. Amr",
        "demo": false,
        "source": "questions/algorithms/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What makes a sort stable?",
            "options": [
              {
                "label": "A",
                "text": "It never moves an element more than once"
              },
              {
                "label": "B",
                "text": "Equal keys appear in the output in the same relative order as in the input"
              },
              {
                "label": "C",
                "text": "It uses no extra memory"
              },
              {
                "label": "D",
                "text": "It always runs in linear time"
              }
            ],
            "answer": "B",
            "explanation": "The output 1, 3b, 3a, 4a, 4b is sorted but not stable, because the two 3s were reversed.",
            "difficulty": "Easy",
            "topic": "Stability",
            "source": "Lecture 7, slide 5"
          },
          {
            "id": "MCQ-002",
            "question": "Why does radix sort need a stable digit sort?",
            "options": [
              {
                "label": "A",
                "text": "To save memory"
              },
              {
                "label": "B",
                "text": "So each pass preserves the order established by the digits already sorted"
              },
              {
                "label": "C",
                "text": "To avoid counting"
              },
              {
                "label": "D",
                "text": "To make the keys smaller"
              }
            ],
            "answer": "B",
            "explanation": "Without stability, a later pass on a higher digit would destroy the work of the earlier passes.",
            "difficulty": "Medium",
            "topic": "Radix sort",
            "source": "Lecture 7, slide 27"
          },
          {
            "id": "MCQ-003",
            "question": "What is the lower bound for any comparison sort?",
            "options": [
              {
                "label": "A",
                "text": "Omega(n)"
              },
              {
                "label": "B",
                "text": "Omega(n log n)"
              },
              {
                "label": "C",
                "text": "Omega(n squared)"
              },
              {
                "label": "D",
                "text": "Omega(log n)"
              }
            ],
            "answer": "B",
            "explanation": "The n! orderings need a comparison tree of height at least lg(n!), which is Theta(n log n).",
            "difficulty": "Easy",
            "topic": "Comparison sorting",
            "source": "Lecture 7, slides 11 to 13"
          },
          {
            "id": "MCQ-004",
            "question": "Why can counting sort beat the comparison bound?",
            "options": [
              {
                "label": "A",
                "text": "Because it uses fewer comparisons"
              },
              {
                "label": "B",
                "text": "Because it never compares two elements: it uses the keys as array indices"
              },
              {
                "label": "C",
                "text": "Because it sorts fewer elements"
              },
              {
                "label": "D",
                "text": "Because it uses recursion"
              }
            ],
            "answer": "B",
            "explanation": "The bound applies only to algorithms that learn about the input through comparisons.",
            "difficulty": "Medium",
            "topic": "Counting sort",
            "source": "Lecture 7, slides 15 to 21"
          },
          {
            "id": "MCQ-005",
            "question": "What does the prefix-sum step of COUNTING-SORT produce?",
            "options": [
              {
                "label": "A",
                "text": "The number of elements equal to each key"
              },
              {
                "label": "B",
                "text": "The number of elements at most each key, which is the last position that key occupies"
              },
              {
                "label": "C",
                "text": "The sorted array itself"
              },
              {
                "label": "D",
                "text": "The largest key"
              }
            ],
            "answer": "B",
            "explanation": "After the prefix sums, C[x] is the last output position of the value x, which is what the placement pass uses.",
            "difficulty": "Medium",
            "topic": "Counting sort",
            "source": "Lecture 7, slide 19"
          },
          {
            "id": "MCQ-006",
            "question": "Why does COUNTING-SORT walk the input from the last element to the first?",
            "options": [
              {
                "label": "A",
                "text": "To save time"
              },
              {
                "label": "B",
                "text": "To keep the sort stable"
              },
              {
                "label": "C",
                "text": "To avoid the prefix sums"
              },
              {
                "label": "D",
                "text": "To handle negative keys"
              }
            ],
            "answer": "B",
            "explanation": "Placing equal keys from right to left preserves their original relative order.",
            "difficulty": "Medium",
            "topic": "Counting sort",
            "source": "Lecture 7, slide 21"
          },
          {
            "id": "MCQ-007",
            "question": "What is the running time of COUNTING-SORT on n elements with keys from 0 to k?",
            "options": [
              {
                "label": "A",
                "text": "Theta(n log n)"
              },
              {
                "label": "B",
                "text": "Theta(n + k)"
              },
              {
                "label": "C",
                "text": "Theta(nk)"
              },
              {
                "label": "D",
                "text": "Theta(k squared)"
              }
            ],
            "answer": "B",
            "explanation": "One pass to count, one over the range to prefix-sum, one to place.",
            "difficulty": "Easy",
            "topic": "Counting sort",
            "source": "Lecture 7, slide 21"
          },
          {
            "id": "MCQ-008",
            "question": "Which digit does radix sort sort first?",
            "options": [
              {
                "label": "A",
                "text": "The most significant"
              },
              {
                "label": "B",
                "text": "The least significant"
              },
              {
                "label": "C",
                "text": "The middle one"
              },
              {
                "label": "D",
                "text": "Any digit, in any order"
              }
            ],
            "answer": "B",
            "explanation": "Starting from the least significant digit and relying on stability, after d passes the keys are sorted on all d digits.",
            "difficulty": "Easy",
            "topic": "Radix sort",
            "source": "Lecture 7, slide 27"
          },
          {
            "id": "MCQ-009",
            "question": "What does bucket sort assume about its input?",
            "options": [
              {
                "label": "A",
                "text": "The keys are integers in a small range"
              },
              {
                "label": "B",
                "text": "The keys are uniform real numbers in [0, 1)"
              },
              {
                "label": "C",
                "text": "The keys are already sorted"
              },
              {
                "label": "D",
                "text": "The keys are all distinct"
              }
            ],
            "answer": "B",
            "explanation": "The uniform spread is what makes the expected bucket size 1 and the total cost linear.",
            "difficulty": "Easy",
            "topic": "Bucket sort",
            "source": "Lecture 7, slide 31"
          },
          {
            "id": "MCQ-010",
            "question": "What is bucket sort's worst case, and why?",
            "options": [
              {
                "label": "A",
                "text": "Theta(n log n), because of the sort of each bucket"
              },
              {
                "label": "B",
                "text": "O(n squared), when all keys land in one bucket and the insertion sort inside it becomes quadratic"
              },
              {
                "label": "C",
                "text": "Theta(n), because the buckets are small"
              },
              {
                "label": "D",
                "text": "Theta(2 to the n)"
              }
            ],
            "answer": "B",
            "explanation": "The expected linear cost depends on the uniform distribution; without it one bucket can hold everything.",
            "difficulty": "Medium",
            "topic": "Bucket sort",
            "source": "Lecture 7, slides 35 to 38"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A sort that returns 1, 3b, 3a, 4a, 4b from 4a, 1, 3a, 4b, 3b is stable.",
            "answer": false,
            "correction": "It is sorted but not stable, because the two 3s and the two 4s changed their relative order.",
            "explanation": "Stability is about equal keys keeping their input order.",
            "difficulty": "Easy",
            "topic": "Stability",
            "source": "Lecture 7, slide 5"
          },
          {
            "id": "TF-002",
            "statement": "Counting sort compares each element with its neighbours.",
            "answer": false,
            "correction": "It never compares two elements; it counts occurrences of each key and uses the keys as indices.",
            "explanation": "That is why the Omega(n log n) comparison bound does not apply to it.",
            "difficulty": "Easy",
            "topic": "Counting sort",
            "source": "Lecture 7, slides 15 to 21"
          },
          {
            "id": "TF-003",
            "statement": "Radix sort costs O(d(n + k)) for d digits in base k.",
            "answer": true,
            "correction": "N/A",
            "explanation": "It is one counting sort per digit, and each counting sort costs Theta(n + k).",
            "difficulty": "Medium",
            "topic": "Radix sort",
            "source": "Lecture 7, slide 29"
          },
          {
            "id": "TF-004",
            "statement": "Bucket sort is Theta(n) in the worst case.",
            "answer": false,
            "correction": "Its worst case is O(n squared); the Theta(n) is the expected cost under a uniform distribution.",
            "explanation": "An uneven spread puts everything in one bucket.",
            "difficulty": "Medium",
            "topic": "Bucket sort",
            "source": "Lecture 7, slides 35 to 38"
          },
          {
            "id": "TF-005",
            "statement": "The Omega(n log n) bound applies to every sorting algorithm.",
            "answer": false,
            "correction": "It applies to comparison sorts; counting, radix and bucket sort avoid comparisons and are linear on suitable inputs.",
            "explanation": "The bound comes from counting the orderings distinguished by pairwise comparisons.",
            "difficulty": "Easy",
            "topic": "Comparison sorting",
            "source": "Lecture 7, slides 11 to 13"
          },
          {
            "id": "TF-006",
            "statement": "In radix sort the ties at each pass keep the order of the previous pass.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is exactly the stability the method relies on, and the deck's example notes it under the table.",
            "difficulty": "Medium",
            "topic": "Radix sort",
            "source": "Lecture 7, slide 27"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What does it mean for a sort to be stable, and why does stability matter here?",
            "modelAnswer": "Equal keys keep the same relative order in the output as they had in the input. It matters because radix sort depends on it: each digit pass is a stable counting sort, so the order established by the lower digits survives the pass on the next digit. Without stability radix sort would destroy the work of its own earlier passes.",
            "keyPoints": [
              "The definition.",
              "Radix sort's dependence on it.",
              "What would go wrong without it."
            ],
            "difficulty": "Easy",
            "topic": "Stability",
            "source": "Lecture 7, slide 5"
          },
          {
            "id": "ORAL-002",
            "question": "State the lower bound for comparison sorting and give the argument.",
            "modelAnswer": "Any comparison sort needs Omega(n log n) comparisons in the worst case. There are n! possible orderings of n distinct keys and each must be distinguished, while a comparison tree of height h has at most 2 to the h leaves. So h >= lg(n!), and lg(n!) is Theta(n log n). The bound applies only to sorts that use comparisons, which is why counting, radix and bucket sort can beat it.",
            "keyPoints": [
              "n! orderings and 2 to the h leaves.",
              "h >= lg(n!) = Theta(n log n).",
              "The restriction to comparison sorts."
            ],
            "difficulty": "Medium",
            "topic": "Comparison sorting",
            "source": "Lecture 7, slides 11 to 13"
          },
          {
            "id": "ORAL-003",
            "question": "Describe COUNTING-SORT, including why it walks the input backwards.",
            "modelAnswer": "It counts occurrences of each key in the range 0 to k, prefix-sums the counts so C[x] holds the number of elements at most x, then places each element into B at index C[A[i]] and decrements that count. Walking the input from the last element to the first keeps equal keys in their original order, which makes the sort stable. The cost is Theta(n + k), one pass for each of the three loops.",
            "keyPoints": [
              "The three passes.",
              "Prefix sums as last positions.",
              "Backwards placement gives stability."
            ],
            "difficulty": "Medium",
            "topic": "Counting sort",
            "source": "Lecture 7, slides 15 to 21"
          },
          {
            "id": "ORAL-004",
            "question": "Why does radix sort work from the least significant digit, and what does it cost?",
            "modelAnswer": "Because each pass is stable, so sorting on a higher digit does not disturb the ordering already established on the lower digits. By induction, after t passes the keys are correctly ordered by their last t digits, and after d passes by all of them. It costs one counting sort per digit, so O(d(n + k)) where k is the base, which is linear when d and k are constants.",
            "keyPoints": [
              "The induction on passes.",
              "Stability as the reason.",
              "O(d(n + k))."
            ],
            "difficulty": "Medium",
            "topic": "Radix sort",
            "source": "Lecture 7, slide 27"
          },
          {
            "id": "ORAL-005",
            "question": "Describe BUCKET-SORT and explain when it is linear and when it is quadratic.",
            "modelAnswer": "It assumes the keys are uniform real numbers in [0, 1), puts each key into bucket floor(n A[i]), sorts each bucket with insertion sort and concatenates the buckets. When the keys are uniform the expected bucket size is 1, and the expected square E[n_i squared] keeps the total at expected Theta(n). When the keys are not spread evenly one bucket can hold everything, and the insertion sort inside it costs O(n squared).",
            "keyPoints": [
              "The distribution step and the bucket index.",
              "The uniform case and E[n_i squared].",
              "The uneven case and O(n squared)."
            ],
            "difficulty": "Medium",
            "topic": "Bucket sort",
            "source": "Lecture 7, slides 31 to 38"
          },
          {
            "id": "ORAL-006",
            "question": "What does each linear-time sort give up to get its speed?",
            "modelAnswer": "Counting sort needs integer keys in a small range 0 to k, since the array C has size k. Radix sort needs a fixed number of digits and pays a pass per digit. Bucket sort needs the keys to be uniformly distributed over a known interval. Each precondition is what lets the algorithm use the keys as data rather than comparing them, and each is where the Omega(n log n) comparison bound is evaded.",
            "keyPoints": [
              "The precondition of each sort.",
              "Using keys as data instead of comparing.",
              "The bound applies only to comparisons."
            ],
            "difficulty": "Medium",
            "topic": "Summary",
            "source": "Lecture 7, slides 40 to 44"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Dynamic Programming and Greedy - Dr. Amr",
        "demo": false,
        "source": "questions/algorithms/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "How many calls does the plain recursive Fibonacci make for F(6)?",
            "options": [
              {
                "label": "A",
                "text": "6"
              },
              {
                "label": "B",
                "text": "13"
              },
              {
                "label": "C",
                "text": "25"
              },
              {
                "label": "D",
                "text": "64"
              }
            ],
            "answer": "C",
            "explanation": "The recursion tree drawn in the deck contains 25 calls for a value that needs six additions.",
            "difficulty": "Medium",
            "topic": "Recursion",
            "source": "Lecture 8, slide 10"
          },
          {
            "id": "MCQ-002",
            "question": "Why is plain recursive Fibonacci exponential when there are only n distinct subproblems?",
            "options": [
              {
                "label": "A",
                "text": "Because the additions are expensive"
              },
              {
                "label": "B",
                "text": "Because the same subproblems are recomputed many times"
              },
              {
                "label": "C",
                "text": "Because the recursion depth is n squared"
              },
              {
                "label": "D",
                "text": "Because the base cases are wrong"
              }
            ],
            "answer": "B",
            "explanation": "F(4) is computed twice and F(3) three times, so the work grows like phi to the n.",
            "difficulty": "Easy",
            "topic": "Overlapping subproblems",
            "source": "Lecture 8, slides 10 and 11"
          },
          {
            "id": "MCQ-003",
            "question": "What does memoization add to a recursive procedure?",
            "options": [
              {
                "label": "A",
                "text": "A table of stored answers, checked before recomputing"
              },
              {
                "label": "B",
                "text": "A loop instead of the recursion"
              },
              {
                "label": "C",
                "text": "A greedy choice"
              },
              {
                "label": "D",
                "text": "A sorting step"
              }
            ],
            "answer": "A",
            "explanation": "Top-down dynamic programming keeps the recursion and stores each answer the first time it is computed.",
            "difficulty": "Easy",
            "topic": "Memoization",
            "source": "Lecture 8, slide 17"
          },
          {
            "id": "MCQ-004",
            "question": "What is the cost of computing Fibonacci bottom-up?",
            "options": [
              {
                "label": "A",
                "text": "O(phi to the n)"
              },
              {
                "label": "B",
                "text": "O(n)"
              },
              {
                "label": "C",
                "text": "O(n log n)"
              },
              {
                "label": "D",
                "text": "O(n squared)"
              }
            ],
            "answer": "B",
            "explanation": "Each of the n subproblems is solved once and each solution costs constant time.",
            "difficulty": "Easy",
            "topic": "Bottom-up DP",
            "source": "Lecture 8, slides 18 to 21"
          },
          {
            "id": "MCQ-005",
            "question": "What does a greedy algorithm do?",
            "options": [
              {
                "label": "A",
                "text": "Tries every possible solution"
              },
              {
                "label": "B",
                "text": "Makes the choice that looks best at the moment and never revisits it"
              },
              {
                "label": "C",
                "text": "Stores every subproblem answer"
              },
              {
                "label": "D",
                "text": "Sorts the input first"
              }
            ],
            "answer": "B",
            "explanation": "Greedy commits to the local best choice, which is only safe when the greedy-choice property holds.",
            "difficulty": "Easy",
            "topic": "Greedy",
            "source": "Lecture 8, slide 22"
          },
          {
            "id": "MCQ-006",
            "question": "With coins of 1, 7 and 10 krons, how many coins does greedy use to pay 15, and what is optimal?",
            "options": [
              {
                "label": "A",
                "text": "3 and 3"
              },
              {
                "label": "B",
                "text": "6 and 3"
              },
              {
                "label": "C",
                "text": "3 and 6"
              },
              {
                "label": "D",
                "text": "5 and 4"
              }
            ],
            "answer": "B",
            "explanation": "Greedy takes 10 then five 1s, six coins, while 7 + 7 + 1 uses three.",
            "difficulty": "Medium",
            "topic": "Greedy fails",
            "source": "Lecture 8, slide 25"
          },
          {
            "id": "MCQ-007",
            "question": "In the dynamic-programming solution to change making, what does C[a] hold?",
            "options": [
              {
                "label": "A",
                "text": "The largest coin at most a"
              },
              {
                "label": "B",
                "text": "The fewest coins that make amount a"
              },
              {
                "label": "C",
                "text": "The number of ways to make a"
              },
              {
                "label": "D",
                "text": "The total value of the coins used"
              }
            ],
            "answer": "B",
            "explanation": "The table is filled for every amount, and C[15] = 1 + min(C[14], C[8], C[5]) = 3.",
            "difficulty": "Easy",
            "topic": "Dynamic programming",
            "source": "Lecture 8, slide 25"
          },
          {
            "id": "MCQ-008",
            "question": "What rule does greedy use for the fractional knapsack?",
            "options": [
              {
                "label": "A",
                "text": "Take items in input order"
              },
              {
                "label": "B",
                "text": "Take items in order of value per unit weight, filling the last one partly"
              },
              {
                "label": "C",
                "text": "Take the lightest items first"
              },
              {
                "label": "D",
                "text": "Take the most valuable items whole"
              }
            ],
            "answer": "B",
            "explanation": "Because items can be split, the density order can never be a mistake.",
            "difficulty": "Easy",
            "topic": "Fractional knapsack",
            "source": "Lecture 8, slide 31"
          },
          {
            "id": "MCQ-009",
            "question": "For items of value 60, 100 and 120 with weights 10, 20 and 30 and a knapsack of 50, what does the fractional greedy take?",
            "options": [
              {
                "label": "A",
                "text": "All three items"
              },
              {
                "label": "B",
                "text": "Items 1 and 2 whole and 20/30 of item 3, for $240"
              },
              {
                "label": "C",
                "text": "Items 2 and 3 whole, for $220"
              },
              {
                "label": "D",
                "text": "Item 3 only"
              }
            ],
            "answer": "B",
            "explanation": "Densities are 6, 5 and 4, so items 1 and 2 go in whole and item 3 fills the remaining 20 of capacity.",
            "difficulty": "Medium",
            "topic": "Fractional knapsack",
            "source": "Lecture 8, slide 31"
          },
          {
            "id": "MCQ-010",
            "question": "Why does greedy by density fail for the 0-1 knapsack on the same items?",
            "options": [
              {
                "label": "A",
                "text": "Because the items are too heavy"
              },
              {
                "label": "B",
                "text": "Because a high-density item can use capacity that two others would fill better, giving $160 instead of $220"
              },
              {
                "label": "C",
                "text": "Because the values are equal"
              },
              {
                "label": "D",
                "text": "Because the knapsack is too large"
              }
            ],
            "answer": "B",
            "explanation": "Items must be taken whole, so the locally best choice can block a better combination.",
            "difficulty": "Medium",
            "topic": "0-1 knapsack",
            "source": "Lecture 8, slide 33"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Memoization and the bottom-up table both solve each subproblem once.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Both remove the recomputation, which is why both make Fibonacci O(n).",
            "difficulty": "Easy",
            "topic": "Dynamic programming",
            "source": "Lecture 8, slides 17 to 21"
          },
          {
            "id": "TF-002",
            "statement": "Greedy is optimal for making change with any set of coins.",
            "answer": false,
            "correction": "With coins 1, 7 and 10, greedy pays 15 with six coins where three are enough.",
            "explanation": "Greedy needs the greedy-choice property, which that coin system does not have.",
            "difficulty": "Easy",
            "topic": "Greedy fails",
            "source": "Lecture 8, slide 25"
          },
          {
            "id": "TF-003",
            "statement": "Optimal substructure means an optimal solution contains optimal solutions to its subproblems.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That property is what allows a solution to be assembled from smaller ones.",
            "difficulty": "Easy",
            "topic": "Optimal substructure",
            "source": "Lecture 8, slide 6"
          },
          {
            "id": "TF-004",
            "statement": "The fractional knapsack can be solved optimally by taking items in order of value per unit weight.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Because items can be split, the density order is always safe, and the deck's W = 50 example reaches $240.",
            "difficulty": "Easy",
            "topic": "Fractional knapsack",
            "source": "Lecture 8, slide 31"
          },
          {
            "id": "TF-005",
            "statement": "Greedy by density gives the optimal answer for the 0-1 knapsack.",
            "answer": false,
            "correction": "It gives $160 where $220 is achievable, because items must be taken whole.",
            "explanation": "That is why the 0-1 problem needs the dynamic-programming table.",
            "difficulty": "Medium",
            "topic": "0-1 knapsack",
            "source": "Lecture 8, slide 33"
          },
          {
            "id": "TF-006",
            "statement": "A greedy algorithm is always faster than a dynamic-programming solution to the same problem.",
            "answer": false,
            "correction": "Greedy is usually cheaper, but it is only usable when the greedy-choice property holds; otherwise the dynamic program is the correct method and the comparison does not arise.",
            "explanation": "Correctness comes before speed, which is the lecture's conclusion.",
            "difficulty": "Medium",
            "topic": "Greedy against DP",
            "source": "Lecture 8, slides 22 to 33"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Why is the plain recursive Fibonacci slow, and what exactly is repeated?",
            "modelAnswer": "Because it recomputes the same subproblems many times. The recursion tree for F(6) contains 25 calls for a value that needs six additions, with F(4) computed twice, F(3) three times and F(2) five times. The number of distinct subproblems is only n, but the number of calls grows like phi to the n, so the work is exponential where the problem is linear.",
            "keyPoints": [
              "The repeated subproblems in the tree.",
              "25 calls for F(6).",
              "Exponential calls against n subproblems."
            ],
            "difficulty": "Easy",
            "topic": "Recursion",
            "source": "Lecture 8, slide 10"
          },
          {
            "id": "ORAL-002",
            "question": "Compare top-down memoization with bottom-up dynamic programming.",
            "modelAnswer": "Memoization keeps the recursive procedure and stores each answer the first time it is computed, returning the stored value later; it only solves the subproblems actually reached, but pays for the call stack and a lookup on each call. Bottom-up fills a table in an order that guarantees the needed answers exist, with no recursion and no lookup check, so it is usually faster. Both solve each subproblem once, so both take O(n) on Fibonacci.",
            "keyPoints": [
              "The difference in direction.",
              "The cost of each approach.",
              "Same number of solved subproblems."
            ],
            "difficulty": "Medium",
            "topic": "Dynamic programming",
            "source": "Lecture 8, slides 17 to 21"
          },
          {
            "id": "ORAL-003",
            "question": "Give the case that shows greedy is not always optimal for making change.",
            "modelAnswer": "With coins of 1, 7 and 10 krons and an amount of 15, greedy takes the largest coin that fits, 10, then five 1s, using six coins. The optimal answer is 7 + 7 + 1, three coins. So the locally best choice was not part of a globally best solution, which is the failure of the greedy-choice property.",
            "keyPoints": [
              "The coin system and the amount.",
              "Greedy's six coins against the optimal three.",
              "The greedy-choice property as the missing condition."
            ],
            "difficulty": "Medium",
            "topic": "Greedy fails",
            "source": "Lecture 8, slide 25"
          },
          {
            "id": "ORAL-004",
            "question": "Why is greedy optimal for the fractional knapsack but wrong for the 0-1 knapsack?",
            "modelAnswer": "In the fractional problem an item can be split, so taking the highest value per unit weight first can never be a mistake: whatever does not fit is left and the remaining capacity goes to lower densities. In the 0-1 problem an item must be taken whole, so a high-density item can use capacity that two lower-density items would have filled better. The deck's example takes $160 greedily where $220 is achievable.",
            "keyPoints": [
              "Splitting is what makes greedy safe.",
              "Whole items break the argument.",
              "The $160 against $220 example."
            ],
            "difficulty": "Medium",
            "topic": "Knapsack",
            "source": "Lecture 8, slides 31 and 33"
          },
          {
            "id": "ORAL-005",
            "question": "When should you use dynamic programming and when greedy?",
            "modelAnswer": "Use greedy when the greedy-choice property can be proved, since it is cheaper and needs no table; the fractional knapsack and change-making with a well-behaved coin system are the cases the lecture shows. Use dynamic programming when the local choice can be wrong, as in change-making with 1, 7 and 10 krons or the 0-1 knapsack, since it solves every subproblem once and is always correct at the cost of the table's time and space.",
            "keyPoints": [
              "Greedy needs a proof of the greedy-choice property.",
              "DP is always correct but costs a table.",
              "The examples that separate them."
            ],
            "difficulty": "Medium",
            "topic": "Greedy against DP",
            "source": "Lecture 8, slides 22 to 33"
          },
          {
            "id": "ORAL-006",
            "question": "What is optimal substructure, and why does it matter for both paradigms?",
            "modelAnswer": "Optimal substructure is the property that an optimal solution contains optimal solutions to its subproblems. It is what allows a solution to be built from smaller solutions at all, so it is the precondition for dynamic programming, and it is also what a greedy proof uses when it argues that a locally best choice can be extended to a globally best one.",
            "keyPoints": [
              "The definition.",
              "It allows building from smaller solutions.",
              "Both paradigms rely on it."
            ],
            "difficulty": "Easy",
            "topic": "Optimal substructure",
            "source": "Lecture 8, slide 6"
          }
        ]
      },
      "lecture-09": {
        "lectureId": "lecture-09",
        "index": 8,
        "title": "Minimum Spanning Trees - Dr. Amr",
        "demo": false,
        "source": "questions/algorithms/lecture-09.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "For a simple undirected graph, what is the largest number of edges in terms of the vertices?",
            "options": [
              {
                "label": "A",
                "text": "V"
              },
              {
                "label": "B",
                "text": "V squared / 2"
              },
              {
                "label": "C",
                "text": "2V"
              },
              {
                "label": "D",
                "text": "V log V"
              }
            ],
            "answer": "B",
            "explanation": "Every pair of vertices gives at most one edge, so |E| is O(V squared), which is why lg E = O(lg V).",
            "difficulty": "Easy",
            "topic": "Graph vocabulary",
            "source": "Lecture 9, slide 8"
          },
          {
            "id": "MCQ-002",
            "question": "Which representation uses Theta(V + E) space?",
            "options": [
              {
                "label": "A",
                "text": "Adjacency matrix"
              },
              {
                "label": "B",
                "text": "Adjacency list"
              },
              {
                "label": "C",
                "text": "Incidence matrix"
              },
              {
                "label": "D",
                "text": "Edge list sorted by weight"
              }
            ],
            "answer": "B",
            "explanation": "An adjacency list stores each vertex's neighbours; a matrix always costs Theta(V squared).",
            "difficulty": "Easy",
            "topic": "Representations",
            "source": "Lecture 9, slide 12"
          },
          {
            "id": "MCQ-003",
            "question": "What does FIND-SET(x) return?",
            "options": [
              {
                "label": "A",
                "text": "The weight of x's cheapest edge"
              },
              {
                "label": "B",
                "text": "The set containing x"
              },
              {
                "label": "C",
                "text": "The parent of x in the tree"
              },
              {
                "label": "D",
                "text": "The number of elements in x's set"
              }
            ],
            "answer": "B",
            "explanation": "Kruskal uses it to test whether two endpoints are already connected.",
            "difficulty": "Easy",
            "topic": "Disjoint sets",
            "source": "Lecture 9, slide 15"
          },
          {
            "id": "MCQ-004",
            "question": "What does union by rank do?",
            "options": [
              {
                "label": "A",
                "text": "Attaches the shorter tree under the taller one"
              },
              {
                "label": "B",
                "text": "Sorts the elements of the set"
              },
              {
                "label": "C",
                "text": "Compresses every path to the root"
              },
              {
                "label": "D",
                "text": "Merges the two largest sets first"
              }
            ],
            "answer": "A",
            "explanation": "It keeps the trees shallow, giving O(m lg n) for m operations before path compression is added.",
            "difficulty": "Medium",
            "topic": "Disjoint sets",
            "source": "Lecture 9, slide 17"
          },
          {
            "id": "MCQ-005",
            "question": "What is the running time of m disjoint-set operations with union by rank and path compression?",
            "options": [
              {
                "label": "A",
                "text": "O(m squared)"
              },
              {
                "label": "B",
                "text": "O(m alpha(n)), effectively linear"
              },
              {
                "label": "C",
                "text": "O(m log n) and no better"
              },
              {
                "label": "D",
                "text": "O(n)"
              }
            ],
            "answer": "B",
            "explanation": "alpha(n) is the inverse Ackermann function, at most 4 for any practical n.",
            "difficulty": "Medium",
            "topic": "Disjoint sets",
            "source": "Lecture 9, slide 19"
          },
          {
            "id": "MCQ-006",
            "question": "How many edges does a spanning tree of a graph on |V| vertices have?",
            "options": [
              {
                "label": "A",
                "text": "|V|"
              },
              {
                "label": "B",
                "text": "|V| - 1"
              },
              {
                "label": "C",
                "text": "|E| - 1"
              },
              {
                "label": "D",
                "text": "|V| + 1"
              }
            ],
            "answer": "B",
            "explanation": "Every spanning tree of a connected graph has exactly |V| - 1 edges, so only the choice of edges varies.",
            "difficulty": "Easy",
            "topic": "Spanning trees",
            "source": "Lecture 9, slide 20"
          },
          {
            "id": "MCQ-007",
            "question": "What is a light edge for a cut?",
            "options": [
              {
                "label": "A",
                "text": "Any edge crossing the cut"
              },
              {
                "label": "B",
                "text": "A minimum-weight edge among those crossing the cut"
              },
              {
                "label": "C",
                "text": "An edge inside one side of the cut"
              },
              {
                "label": "D",
                "text": "An edge already in A"
              }
            ],
            "answer": "B",
            "explanation": "The cut theorem says a light edge across a cut that respects A is safe for A.",
            "difficulty": "Easy",
            "topic": "Cuts",
            "source": "Lecture 9, slide 26"
          },
          {
            "id": "MCQ-008",
            "question": "How does Kruskal's algorithm decide whether to add an edge?",
            "options": [
              {
                "label": "A",
                "text": "It adds every edge that does not create a cycle, checking with FIND-SET"
              },
              {
                "label": "B",
                "text": "It adds the edge leaving the current tree with the smallest key"
              },
              {
                "label": "C",
                "text": "It adds the edge with the largest weight"
              },
              {
                "label": "D",
                "text": "It adds edges in input order"
              }
            ],
            "answer": "A",
            "explanation": "Edges are sorted by weight, and an edge is taken only when its endpoints are in different sets.",
            "difficulty": "Easy",
            "topic": "Kruskal",
            "source": "Lecture 9, slide 28"
          },
          {
            "id": "MCQ-009",
            "question": "What is the running time of Kruskal's algorithm?",
            "options": [
              {
                "label": "A",
                "text": "O(V squared)"
              },
              {
                "label": "B",
                "text": "O(E lg E), often written O(E lg V)"
              },
              {
                "label": "C",
                "text": "O(E)"
              },
              {
                "label": "D",
                "text": "O(V lg V)"
              }
            ],
            "answer": "B",
            "explanation": "The sort dominates, and lg E = O(lg V) for a connected graph.",
            "difficulty": "Medium",
            "topic": "Kruskal",
            "source": "Lecture 9, slide 31"
          },
          {
            "id": "MCQ-010",
            "question": "How does Prim's algorithm choose the next edge?",
            "options": [
              {
                "label": "A",
                "text": "The cheapest edge in the whole graph"
              },
              {
                "label": "B",
                "text": "The cheapest edge leaving the current tree, found by extracting the smallest key"
              },
              {
                "label": "C",
                "text": "The edge that closes no cycle, in sorted order"
              },
              {
                "label": "D",
                "text": "A random edge"
              }
            ],
            "answer": "B",
            "explanation": "Each vertex outside the tree keeps a key and a parent, and the smallest key is extracted each step.",
            "difficulty": "Easy",
            "topic": "Prim",
            "source": "Lecture 9, slide 33"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "lg E = O(lg V) for a connected undirected graph.",
            "answer": true,
            "correction": "N/A",
            "explanation": "E is at most V squared / 2, and the logarithm turns the square into a factor of two.",
            "difficulty": "Medium",
            "topic": "Graph vocabulary",
            "source": "Lecture 9, slide 8"
          },
          {
            "id": "TF-002",
            "statement": "An adjacency matrix answers an edge test in constant time but costs Theta(V squared) space.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is the trade the deck describes against the adjacency list.",
            "difficulty": "Easy",
            "topic": "Representations",
            "source": "Lecture 9, slide 12"
          },
          {
            "id": "TF-003",
            "statement": "A minimum spanning tree of a graph with distinct edge weights is unique.",
            "answer": true,
            "correction": "N/A",
            "explanation": "With equal weights different choices can give different trees of the same cost; distinct weights remove the tie.",
            "difficulty": "Medium",
            "topic": "Spanning trees",
            "source": "Lecture 9, slides 20 and 23"
          },
          {
            "id": "TF-004",
            "statement": "A spanning tree of a graph with a cycle has exactly one edge fewer than the graph.",
            "answer": false,
            "correction": "A spanning tree always has |V| - 1 edges, whatever the graph's edge count; a graph with one cycle loses one edge to become a tree.",
            "explanation": "The count of edges in a spanning tree depends on the vertices, not on |E|.",
            "difficulty": "Medium",
            "topic": "Spanning trees",
            "source": "Lecture 9, slide 20"
          },
          {
            "id": "TF-005",
            "statement": "Kruskal's algorithm builds one tree from a root, adding the cheapest edge that leaves it.",
            "answer": false,
            "correction": "That is Prim's algorithm; Kruskal builds a forest, taking the cheapest edge that joins two different components.",
            "explanation": "Kruskal uses disjoint sets, Prim uses a priority queue of keys.",
            "difficulty": "Easy",
            "topic": "Kruskal against Prim",
            "source": "Lecture 9, slides 28 and 33"
          },
          {
            "id": "TF-006",
            "statement": "Prim's algorithm runs in O(E lg V) with a binary heap.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Each vertex is extracted once and each edge causes at most one key update, each in O(lg V).",
            "difficulty": "Medium",
            "topic": "Prim",
            "source": "Lecture 9, slide 38"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Compare adjacency lists and adjacency matrices, and say which to use when.",
            "modelAnswer": "An adjacency list stores each vertex's neighbours and uses Theta(V + E) space, which suits a sparse graph; testing whether an edge exists means scanning one list. An adjacency matrix is a V by V table using Theta(V squared) space whatever the graph, but an edge test is constant time, which suits a dense graph. For a connected graph lg E = O(lg V), which is why the algorithms' running times are usually written in terms of V.",
            "keyPoints": [
              "Space and edge-test cost of each.",
              "Sparse against dense.",
              "The lg E = O(lg V) identity."
            ],
            "difficulty": "Easy",
            "topic": "Representations",
            "source": "Lecture 9, slide 12"
          },
          {
            "id": "ORAL-002",
            "question": "What does a disjoint-set structure do, and why does Kruskal need one?",
            "modelAnswer": "It maintains a collection of disjoint sets with MAKE-SET, FIND-SET and UNION. Kruskal needs to know, for each edge it considers, whether its two endpoints are already connected, because if they are the edge would close a cycle and must be rejected. FIND-SET answers that in near-constant time once union by rank and path compression are used, giving O(m alpha(n)) for m operations.",
            "keyPoints": [
              "The three operations.",
              "The cycle test Kruskal needs.",
              "The near-constant cost."
            ],
            "difficulty": "Medium",
            "topic": "Disjoint sets",
            "source": "Lecture 9, slides 15 to 19"
          },
          {
            "id": "ORAL-003",
            "question": "Define a spanning tree, its cost, and a minimum spanning tree.",
            "modelAnswer": "A spanning tree of a connected undirected graph is a subgraph that is a tree and contains every vertex; it always has exactly |V| - 1 edges. Its cost is the sum of the weights of its edges. A minimum spanning tree is a spanning tree whose cost is the smallest among all spanning trees of the graph, and it is unique when all edge weights are distinct.",
            "keyPoints": [
              "Tree plus every vertex.",
              "|V| - 1 edges.",
              "Cost as the sum of weights, minimum over all trees."
            ],
            "difficulty": "Easy",
            "topic": "Spanning trees",
            "source": "Lecture 9, slides 20 and 23"
          },
          {
            "id": "ORAL-004",
            "question": "Define a cut, a crossing edge, a light edge and a safe edge, and state the theorem that uses them.",
            "modelAnswer": "A cut is a partition of the vertices into two sets; an edge crosses it when its endpoints are on different sides; a light edge is a minimum-weight crossing edge. An edge is safe for a set A if A plus that edge is still contained in some minimum spanning tree. The theorem: if A is contained in some minimum spanning tree and a cut respects A, then a light edge crossing that cut is safe for A. GENERIC-MST follows by repeatedly adding such an edge.",
            "keyPoints": [
              "The four definitions.",
              "The cut theorem.",
              "GENERIC-MST as its consequence."
            ],
            "difficulty": "Medium",
            "topic": "Cuts",
            "source": "Lecture 9, slides 26 and 27"
          },
          {
            "id": "ORAL-005",
            "question": "Describe Kruskal's algorithm and give its running time.",
            "modelAnswer": "Make a set for each vertex, sort all edges by weight, then walk the sorted list: if an edge's endpoints are in different sets, add it to A and union the sets; otherwise discard it because it would close a cycle. Stop when A has |V| - 1 edges. The sort dominates, giving O(E lg E), often written O(E lg V), with the disjoint-set operations adding only a near-constant factor each.",
            "keyPoints": [
              "The sort and the walk.",
              "The FIND-SET cycle test.",
              "O(E lg E) = O(E lg V)."
            ],
            "difficulty": "Medium",
            "topic": "Kruskal",
            "source": "Lecture 9, slides 28 and 31"
          },
          {
            "id": "ORAL-006",
            "question": "Describe Prim's algorithm and compare it with Kruskal's.",
            "modelAnswer": "Prim grows one tree from a root. Each vertex outside the tree has a key, the cheapest known edge to the tree, and a parent. Each step extracts the smallest key, adds that vertex and edge, and relaxes the edges leaving it. With a binary heap it costs O(E lg V). Kruskal builds a forest, sorts all edges and uses disjoint sets; it is simpler and better on sparse graphs, while Prim is better on dense graphs because it never sorts every edge. Both return a minimum spanning tree.",
            "keyPoints": [
              "The key and parent, and the extraction.",
              "O(E lg V).",
              "Which is better on sparse and on dense graphs."
            ],
            "difficulty": "Medium",
            "topic": "Prim",
            "source": "Lecture 9, slides 33 to 38"
          }
        ]
      },
      "lecture-10": {
        "lectureId": "lecture-10",
        "index": 9,
        "title": "Huffman Coding - Dr. Amr",
        "demo": false,
        "source": "questions/algorithms/lecture-10.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is a codeword?",
            "options": [
              {
                "label": "A",
                "text": "A unique binary string that represents one character"
              },
              {
                "label": "B",
                "text": "The number of bits in a file"
              },
              {
                "label": "C",
                "text": "A character's frequency"
              },
              {
                "label": "D",
                "text": "The root of a tree"
              }
            ],
            "answer": "A",
            "explanation": "Encoding a file means concatenating the codewords of its characters.",
            "difficulty": "Easy",
            "topic": "Codewords",
            "source": "Lecture 10, slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "How many bits per symbol does a fixed-length code need for an alphabet of k symbols?",
            "options": [
              {
                "label": "A",
                "text": "k"
              },
              {
                "label": "B",
                "text": "ceiling(lg k)"
              },
              {
                "label": "C",
                "text": "log k squared"
              },
              {
                "label": "D",
                "text": "2k"
              }
            ],
            "answer": "B",
            "explanation": "Every codeword has the same length, and that length must distinguish k symbols.",
            "difficulty": "Easy",
            "topic": "Fixed-length codes",
            "source": "Lecture 10, slide 7"
          },
          {
            "id": "MCQ-003",
            "question": "What makes a code a prefix code?",
            "options": [
              {
                "label": "A",
                "text": "Every codeword has the same length"
              },
              {
                "label": "B",
                "text": "No codeword is a prefix of another codeword"
              },
              {
                "label": "C",
                "text": "Every codeword starts with 1"
              },
              {
                "label": "D",
                "text": "The codewords are sorted by frequency"
              }
            ],
            "answer": "B",
            "explanation": "The property lets the decoder stop as soon as the bits read form a codeword.",
            "difficulty": "Easy",
            "topic": "Prefix codes",
            "source": "Lecture 10, slides 10 and 11"
          },
          {
            "id": "MCQ-004",
            "question": "Why is the code {a: 01, b: 010, d: 1} unusable?",
            "options": [
              {
                "label": "A",
                "text": "It has no codeword for c"
              },
              {
                "label": "B",
                "text": "a's codeword is a prefix of b's, so a string such as 010010101 can be read more than one way"
              },
              {
                "label": "C",
                "text": "The codewords are too long"
              },
              {
                "label": "D",
                "text": "It is not fixed length"
              }
            ],
            "answer": "B",
            "explanation": "Without the prefix property the encoding is ambiguous, however short the codewords are.",
            "difficulty": "Medium",
            "topic": "Prefix codes",
            "source": "Lecture 10, slide 13"
          },
          {
            "id": "MCQ-005",
            "question": "How does Huffman's algorithm build the tree?",
            "options": [
              {
                "label": "A",
                "text": "By inserting characters in alphabetical order"
              },
              {
                "label": "B",
                "text": "By repeatedly merging the two nodes of smallest weight"
              },
              {
                "label": "C",
                "text": "By splitting the most frequent character first"
              },
              {
                "label": "D",
                "text": "By sorting the characters by codeword length"
              }
            ],
            "answer": "B",
            "explanation": "Each merge creates a node whose weight is the sum of the two, and the last node is the root.",
            "difficulty": "Easy",
            "topic": "Huffman tree",
            "source": "Lecture 10, slide 19"
          },
          {
            "id": "MCQ-006",
            "question": "Why is merging the two least frequent symbols safe?",
            "options": [
              {
                "label": "A",
                "text": "Because they are rare, so they do not matter"
              },
              {
                "label": "B",
                "text": "Because they can always be given the two longest codewords as siblings at the deepest level"
              },
              {
                "label": "C",
                "text": "Because they are always adjacent in the alphabet"
              },
              {
                "label": "D",
                "text": "Because the tree must be balanced"
              }
            ],
            "answer": "B",
            "explanation": "That argument is the induction step of the optimality proof.",
            "difficulty": "Medium",
            "topic": "Huffman tree",
            "source": "Lecture 10, slide 21"
          },
          {
            "id": "MCQ-007",
            "question": "How is the cost B(T) of a code tree computed?",
            "options": [
              {
                "label": "A",
                "text": "The number of leaves times the depth of the root"
              },
              {
                "label": "B",
                "text": "The sum over characters of frequency times codeword length"
              },
              {
                "label": "C",
                "text": "The number of internal nodes"
              },
              {
                "label": "D",
                "text": "The sum of all codeword lengths"
              }
            ],
            "answer": "B",
            "explanation": "It is the size of the encoded file, and it is what the construction minimises.",
            "difficulty": "Easy",
            "topic": "Cost of a code",
            "source": "Lecture 10, slide 22"
          },
          {
            "id": "MCQ-008",
            "question": "In the first example, the fixed-length code needs 300 000 bits. How many does the Huffman code need?",
            "options": [
              {
                "label": "A",
                "text": "208 000"
              },
              {
                "label": "B",
                "text": "224 000"
              },
              {
                "label": "C",
                "text": "240 000"
              },
              {
                "label": "D",
                "text": "250 000"
              }
            ],
            "answer": "B",
            "explanation": "224 000 bits is a saving of 25.3% over 300 000.",
            "difficulty": "Medium",
            "topic": "Worked example",
            "source": "Lecture 10, slide 24"
          },
          {
            "id": "MCQ-009",
            "question": "With the code a = 0, b = 101, c = 100, d = 111, e = 1101, f = 1100, what does the string 0101100 decode to?",
            "options": [
              {
                "label": "A",
                "text": "abc"
              },
              {
                "label": "B",
                "text": "bdeaa"
              },
              {
                "label": "C",
                "text": "adc"
              },
              {
                "label": "D",
                "text": "cba"
              }
            ],
            "answer": "A",
            "explanation": "0 is a, 101 is b and 100 is c, and no codeword is a prefix of another so the split is unique.",
            "difficulty": "Medium",
            "topic": "Decoding",
            "source": "Lecture 10, slide 24"
          },
          {
            "id": "MCQ-010",
            "question": "What is the running time of HUFFMAN built with a heap of frequencies, and of HUFFMAN-DECODE on m bits?",
            "options": [
              {
                "label": "A",
                "text": "O(n lg n) and Theta(m)"
              },
              {
                "label": "B",
                "text": "O(n) and O(m lg m)"
              },
              {
                "label": "C",
                "text": "O(n squared) and Theta(m squared)"
              },
              {
                "label": "D",
                "text": "O(n lg n) and O(m lg n)"
              }
            ],
            "answer": "A",
            "explanation": "Each of the n-1 merges does heap work in O(lg n), and decoding reads each bit once.",
            "difficulty": "Medium",
            "topic": "Running times",
            "source": "Lecture 10, slides 29 and 30"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A prefix code can be decoded without any separator between codewords.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The decoder stops as soon as the bits form a codeword, since no codeword begins another.",
            "difficulty": "Easy",
            "topic": "Prefix codes",
            "source": "Lecture 10, slides 10 and 11"
          },
          {
            "id": "TF-002",
            "statement": "In a variable-length code the most frequent characters should get the longest codewords.",
            "answer": false,
            "correction": "The most frequent characters get the shortest codewords, which is what lowers the file size.",
            "explanation": "The cost sums frequency times length, so the largest frequencies must pair with the smallest lengths.",
            "difficulty": "Easy",
            "topic": "Variable-length codes",
            "source": "Lecture 10, slide 7"
          },
          {
            "id": "TF-003",
            "statement": "The Huffman tree is built from the frequencies of the characters in the file.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The frequencies are the weights of the leaves, and the tree is built by merging the two smallest.",
            "difficulty": "Easy",
            "topic": "Huffman tree",
            "source": "Lecture 10, slide 19"
          },
          {
            "id": "TF-004",
            "statement": "Decoding with a Huffman tree needs backtracking when a codeword fails to match.",
            "answer": false,
            "correction": "Decoding walks down the tree one bit per step and never backtracks, because the code is a prefix code.",
            "explanation": "Each bit moves one edge, and reaching a leaf ends a character.",
            "difficulty": "Medium",
            "topic": "Decoding",
            "source": "Lecture 10, slide 27"
          },
          {
            "id": "TF-005",
            "statement": "HUFFMAN-DECODE costs Theta(m) for m bits of input.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Each bit is read once and moves the walk one edge down the tree.",
            "difficulty": "Easy",
            "topic": "Running times",
            "source": "Lecture 10, slide 30"
          },
          {
            "id": "TF-006",
            "statement": "With two queues and frequencies already sorted, building the Huffman tree costs Theta(n).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The two-queue version avoids the heap, and the deck gives Theta(n) as its cost.",
            "difficulty": "Medium",
            "topic": "Running times",
            "source": "Lecture 10, slide 29"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Compare fixed-length and variable-length codes, and give the bit counts the lecture uses.",
            "modelAnswer": "A fixed-length code gives every character the same number of bits, ceiling(lg k) for k symbols, so it cannot exploit the data. A variable-length code gives frequent characters short codewords and rare ones long ones, which shortens the file but only works if the decoder can split the bits unambiguously. The lecture's example needs 300 000 bits with a fixed 3-bit code for a to f and 224 000 with the Huffman code, a 25.3% saving; another compresses 208 bits to 104.",
            "keyPoints": [
              "The two kinds of code.",
              "Why variable length needs unambiguous decoding.",
              "300 000 against 224 000 bits."
            ],
            "difficulty": "Easy",
            "topic": "Codewords",
            "source": "Lecture 10, slides 7 and 24"
          },
          {
            "id": "ORAL-002",
            "question": "What is a prefix code and why is it necessary?",
            "modelAnswer": "A prefix code has no codeword that is a prefix of another. That property lets the decoder read bits from the left and stop as soon as they match a codeword, because no shorter codeword can be the beginning of a longer one. Without it the code is ambiguous: with {a: 01, b: 010, d: 1} the string 010010101 can be split in more than one way, so it cannot be decoded.",
            "keyPoints": [
              "The definition.",
              "Why decoding becomes a single pass.",
              "The ambiguous example."
            ],
            "difficulty": "Medium",
            "topic": "Prefix codes",
            "source": "Lecture 10, slides 10 to 13"
          },
          {
            "id": "ORAL-003",
            "question": "Describe Huffman's construction and say why the greedy choice is correct.",
            "modelAnswer": "Create a leaf for each character weighted by its frequency, then repeatedly merge the two smallest-weight nodes into a new node whose weight is their sum, until one node remains. Read each codeword off the path from the root to its leaf. The choice is correct because the two least frequent characters can always be placed as the deepest pair of siblings in an optimal code, so merging them costs nothing; repeating the argument gives optimality by induction.",
            "keyPoints": [
              "The repeated merge of the two smallest.",
              "Codewords as root-to-leaf paths.",
              "The exchange argument behind correctness."
            ],
            "difficulty": "Hard",
            "topic": "Huffman tree",
            "source": "Lecture 10, slides 19 to 22"
          },
          {
            "id": "ORAL-004",
            "question": "Compute the cost of a code tree and use it on the lecture's example.",
            "modelAnswer": "B(T) is the sum over characters of frequency times codeword length. For a = 45 with codeword 0, b = 13 with 101, c = 12 with 100, d = 16 with 111, e = 9 with 1101 and f = 5 with 1100, the total is 45x1 + 13x3 + 12x3 + 16x3 + 9x4 + 5x4 = 224 per hundred characters, which is 224 000 bits for the file, 25.3% below the 300 000 of the fixed-length code.",
            "keyPoints": [
              "The formula.",
              "The arithmetic per character.",
              "The comparison with 300 000."
            ],
            "difficulty": "Medium",
            "topic": "Cost of a code",
            "source": "Lecture 10, slide 24"
          },
          {
            "id": "ORAL-005",
            "question": "How does decoding work, and what does it cost?",
            "modelAnswer": "Start at the root with the output empty; for each bit go to the right child if it is 1 and the left child if it is 0; whenever the current node is a leaf, append its character and return to the root. Because the code is a prefix code the walk never needs to backtrack. Decoding m bits costs Theta(m), since each bit moves the walk one edge.",
            "keyPoints": [
              "The walk and the reset at each leaf.",
              "No backtracking, because of the prefix property.",
              "Theta(m)."
            ],
            "difficulty": "Easy",
            "topic": "Decoding",
            "source": "Lecture 10, slide 27"
          },
          {
            "id": "ORAL-006",
            "question": "Give the running times of the Huffman procedures.",
            "modelAnswer": "Building the tree with a heap of frequencies costs O(n lg n), since each of the n-1 merges does heap operations in O(lg n). With two queues and the frequencies already sorted it costs Theta(n). Decoding a string of m bits costs Theta(m), because each bit is read once and moves the walk one edge down the tree.",
            "keyPoints": [
              "O(n lg n) with a heap.",
              "Theta(n) with two queues on sorted frequencies.",
              "Theta(m) to decode."
            ],
            "difficulty": "Easy",
            "topic": "Running times",
            "source": "Lecture 10, slides 29 and 30"
          }
        ]
      }
    },
    "practice": {
      "midterm-2025": {
        "lectureId": "midterm-2025",
        "title": "2025 Midterm Paper",
        "demo": false,
        "source": "questions/algorithms/midterm-2025.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which technique does merge sort use?",
            "options": [
              {
                "label": "A",
                "text": "Greedy choice"
              },
              {
                "label": "B",
                "text": "Dynamic programming"
              },
              {
                "label": "C",
                "text": "Divide and conquer"
              },
              {
                "label": "D",
                "text": "Linear-time counting"
              }
            ],
            "answer": "C",
            "explanation": "Merge sort divides the array in half, sorts each half recursively and merges them. This is the answer marked on the 2025 midterm paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 1",
            "source": "2025 midterm paper, question 1"
          },
          {
            "id": "MCQ-002",
            "question": "Which technique does quicksort use?",
            "options": [
              {
                "label": "A",
                "text": "Greedy choice"
              },
              {
                "label": "B",
                "text": "Dynamic programming"
              },
              {
                "label": "C",
                "text": "Divide and conquer"
              },
              {
                "label": "D",
                "text": "Branch and bound"
              }
            ],
            "answer": "C",
            "explanation": "Quicksort partitions around a pivot and recurses on both parts. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 2",
            "source": "2025 midterm paper, question 2"
          },
          {
            "id": "MCQ-003",
            "question": "In the divide and conquer paradigm, which step merges the solutions of the subproblems?",
            "options": [
              {
                "label": "A",
                "text": "Divide"
              },
              {
                "label": "B",
                "text": "Conquer"
              },
              {
                "label": "C",
                "text": "Combine"
              },
              {
                "label": "D",
                "text": "Recur"
              }
            ],
            "answer": "C",
            "explanation": "The three steps are divide, conquer and combine, and the third one assembles the subproblem solutions. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 3",
            "source": "2025 midterm paper, question 3"
          },
          {
            "id": "MCQ-004",
            "question": "Which technique does binary search use?",
            "options": [
              {
                "label": "A",
                "text": "Greedy choice"
              },
              {
                "label": "B",
                "text": "Dynamic programming"
              },
              {
                "label": "C",
                "text": "Divide and conquer"
              },
              {
                "label": "D",
                "text": "Hashing"
              }
            ],
            "answer": "C",
            "explanation": "Binary search halves the search window at each comparison and recurses on one half. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 4",
            "source": "2025 midterm paper, question 4"
          },
          {
            "id": "MCQ-005",
            "question": "Which of the following statements is true?",
            "options": [
              {
                "label": "A",
                "text": "log n + 5 = O(1)"
              },
              {
                "label": "B",
                "text": "n log n = Theta(n)"
              },
              {
                "label": "C",
                "text": "log n + 5 = Omega(n squared)"
              },
              {
                "label": "D",
                "text": "2 to the n = O(n squared)"
              }
            ],
            "answer": "C",
            "explanation": "A constant lower bound holds trivially, so log n + 5 is Omega(n squared) as the paper marks it: the item tests the direction of the bound rather than the arithmetic.",
            "difficulty": "Hard",
            "topic": "2025 midterm, question 5",
            "source": "2025 midterm paper, question 5"
          },
          {
            "id": "MCQ-006",
            "question": "A divide-and-conquer algorithm splits its input into 7 subproblems of half the size and does cn squared of work to divide and combine. Which recurrence describes its running time?",
            "options": [
              {
                "label": "A",
                "text": "2T(n/7) + cn"
              },
              {
                "label": "B",
                "text": "7T(n/2) + cn squared"
              },
              {
                "label": "C",
                "text": "7T(n/2) + cn"
              },
              {
                "label": "D",
                "text": "T(n/2) + cn squared"
              }
            ],
            "answer": "B",
            "explanation": "Seven calls on half the size, with cn squared of extra work at each level. Marked answer on the paper.",
            "difficulty": "Medium",
            "topic": "2025 midterm, question 6",
            "source": "2025 midterm paper, question 6"
          },
          {
            "id": "MCQ-007",
            "question": "A program's cost does not grow with n. What is the time complexity of its recurrence?",
            "options": [
              {
                "label": "A",
                "text": "O(n)"
              },
              {
                "label": "B",
                "text": "O(1)"
              },
              {
                "label": "C",
                "text": "O(log n)"
              },
              {
                "label": "D",
                "text": "O(n log n)"
              }
            ],
            "answer": "B",
            "explanation": "A cost that does not depend on the input size is constant. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 7",
            "source": "2025 midterm paper, question 7"
          },
          {
            "id": "MCQ-008",
            "question": "Four matrices, each of dimension 8 by 8, are multiplied by the naive method. Which statement describes the input?",
            "options": [
              {
                "label": "A",
                "text": "One matrix of dimension 8 by 8"
              },
              {
                "label": "B",
                "text": "Two matrices of dimension 4 by 4"
              },
              {
                "label": "C",
                "text": "Four matrices each of dimension 8 by 8"
              },
              {
                "label": "D",
                "text": "Four matrices each of dimension 2 by 2"
              }
            ],
            "answer": "C",
            "explanation": "The paper's item fixes the input as four matrices of dimension 8 by 8, which is the marked answer.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 8",
            "source": "2025 midterm paper, question 8"
          },
          {
            "id": "MCQ-009",
            "question": "A recurrence halves the problem into two parts. Which description matches it?",
            "options": [
              {
                "label": "A",
                "text": "Two parts of size n - 1"
              },
              {
                "label": "B",
                "text": "One part of size n/2"
              },
              {
                "label": "C",
                "text": "Four parts of size n/4"
              },
              {
                "label": "D",
                "text": "Two parts of size n/2"
              }
            ],
            "answer": "D",
            "explanation": "Two recursive calls on half the input, as in merge sort. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 9",
            "source": "2025 midterm paper, question 9"
          },
          {
            "id": "MCQ-010",
            "question": "A loop that runs n times contains three primitive operations. How many primitive operations does it execute?",
            "options": [
              {
                "label": "A",
                "text": "n"
              },
              {
                "label": "B",
                "text": "3n"
              },
              {
                "label": "C",
                "text": "n cubed"
              },
              {
                "label": "D",
                "text": "3"
              }
            ],
            "answer": "B",
            "explanation": "Three operations per iteration over n iterations gives 3n. Marked answer on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, question 10",
            "source": "2025 midterm paper, question 10"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "O(1) means constant time complexity.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The paper marks this item true: O(1) is the constant class.",
            "difficulty": "Easy",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          },
          {
            "id": "TF-002",
            "statement": "Complexity theory has a null case in addition to the best, average and worst cases.",
            "answer": false,
            "correction": "There is no null case: the cases are best, average and worst.",
            "explanation": "The paper marks the null case as not existing.",
            "difficulty": "Easy",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          },
          {
            "id": "TF-003",
            "statement": "An algorithm is a step-by-step procedure.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The paper marks this definition true.",
            "difficulty": "Easy",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          },
          {
            "id": "TF-004",
            "statement": "5n squared + 5n = Theta(n cubed).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The upper bound holds since the expression is below a constant times n cubed; the paper marks the statement true.",
            "difficulty": "Medium",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          },
          {
            "id": "TF-005",
            "statement": "The recurrence for an algorithm that calls itself twice on n - 1 and does constant work is 2T(n-1) + Theta(1).",
            "answer": true,
            "correction": "N/A",
            "explanation": "Two calls on one element fewer plus a constant amount of work, which is the form the paper marks.",
            "difficulty": "Medium",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          },
          {
            "id": "TF-006",
            "statement": "In a nested loop where the outer loop runs n times and the inner loop runs n times, the number of iterations is n squared.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The counts multiply, which is the iteration-count item on the paper.",
            "difficulty": "Easy",
            "topic": "2025 midterm, short items",
            "source": "2025 midterm paper, short items after question 10"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Which technique do merge sort, quicksort and binary search share, and what does each do in its combine step?",
            "modelAnswer": "All three use divide and conquer. Merge sort's combine step merges two sorted halves in linear time. Quicksort's combine step does nothing, because the partition has already put every element on the correct side of the pivot. Binary search's combine step also does nothing, since the answer is found in one of the halves and is simply returned.",
            "keyPoints": [
              "The shared paradigm.",
              "Merge sort's linear merge.",
              "Quicksort and binary search need no combine."
            ],
            "difficulty": "Easy",
            "topic": "Divide and conquer",
            "source": "2025 midterm paper, questions 1 to 4"
          },
          {
            "id": "ORAL-002",
            "question": "Why is 5n squared + 5n = Theta(n cubed) true when the left side grows more slowly?",
            "modelAnswer": "Because Theta requires both an upper and a lower bound, and here the upper bound is the interesting one: 5n squared + 5n is bounded above by a constant times n cubed for large n, so it is O(n cubed). The statement is true as a bound and loose as a description, which is why the tight statement is Theta(n squared).",
            "keyPoints": [
              "Theta needs both bounds.",
              "The upper bound holds.",
              "The tight class is n squared."
            ],
            "difficulty": "Medium",
            "topic": "Asymptotic notation",
            "source": "2025 midterm paper, short items"
          },
          {
            "id": "ORAL-003",
            "question": "What are the cases in complexity theory, and why is there no null case?",
            "modelAnswer": "The cases are best, average and worst, defined by which input of a given size is being considered. There is no null case: the paper marks that statement false. A best case is the cheapest input of size n, a worst case the most expensive, and an average case the expectation over a stated distribution.",
            "keyPoints": [
              "Best, average, worst.",
              "No null case.",
              "What each case means."
            ],
            "difficulty": "Easy",
            "topic": "Complexity cases",
            "source": "2025 midterm paper, short items"
          },
          {
            "id": "ORAL-004",
            "question": "How do you read a recurrence off a divide-and-conquer algorithm?",
            "modelAnswer": "Count the recursive calls and the size each one is on to get the first term, then add the cost of the work done outside the recursion to get the second. An algorithm that makes seven calls on half the input and does cn squared of dividing and combining gives 7T(n/2) + cn squared; an algorithm that calls itself twice on n - 1 with constant work gives 2T(n-1) + Theta(1).",
            "keyPoints": [
              "Calls and sizes give the first term.",
              "Work outside the recursion gives the second.",
              "The two examples from the paper."
            ],
            "difficulty": "Medium",
            "topic": "Recurrences",
            "source": "2025 midterm paper, question 6 and the short items"
          },
          {
            "id": "ORAL-005",
            "question": "How do you count the primitive operations of a simple loop, and why is the count important?",
            "modelAnswer": "Multiply the operations in the body by the number of iterations: a loop that runs n times with three operations per iteration executes 3n. Nested loops multiply again, so an n-times-n nested loop executes n squared iterations. The count is what the analysis turns into a running time, which is then reduced to its order of growth.",
            "keyPoints": [
              "Body cost times iterations.",
              "Nested loops multiply.",
              "The count becomes the running time."
            ],
            "difficulty": "Easy",
            "topic": "Counting operations",
            "source": "2025 midterm paper, question 10 and the short items"
          },
          {
            "id": "ORAL-006",
            "question": "Explain why log n + 5 can be said to be Omega(n squared), and what that shows about reading asymptotic statements.",
            "modelAnswer": "Omega asks for a positive constant c and an n0 such that c times n squared is at most log n + 5 for all n beyond n0. For a small enough constant, say c = 1/100, that holds from some n0 onward, because the right side grows and the left side grows faster but starts far below it. The statement is therefore true and almost useless: it shows that a lower bound is not automatically informative, which is why the tight statement, Theta(1) here, is the one worth writing.",
            "keyPoints": [
              "The definition of Omega.",
              "Choosing a small constant.",
              "A true bound can be uninformative."
            ],
            "difficulty": "Hard",
            "topic": "Asymptotic notation",
            "source": "2025 midterm paper, question 5"
          }
        ]
      }
    }
  }
});
