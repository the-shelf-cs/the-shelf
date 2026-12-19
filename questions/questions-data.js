/* ==========================================================================
   questions/questions-data.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/<subject-slug>/<lecture-id>.md
   Rebuild with:    node tools/build-questions.mjs

   Registered on window.QUESTION_BANK, keyed by subject slug, then by the
   stable lecture_id from questions/manifest.json. Loaded by index.html once,
   before js/app.js. Contains no executable content: every string is JSON.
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
  },
  "assembly": {
    "slug": "assembly",
    "code": "CS214P",
    "name": "Assembly Language",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "Assembly Language: An Introduction",
        "demo": false,
        "source": "questions/assembly/lecture-01.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 5,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which program translates a program written in assembly language into machine language?",
            "options": [
              {
                "label": "A",
                "text": "The compiler"
              },
              {
                "label": "B",
                "text": "The assembler"
              },
              {
                "label": "C",
                "text": "The linker"
              },
              {
                "label": "D",
                "text": "The loader"
              }
            ],
            "answer": "B",
            "explanation": "The slides define the assembler as the program that translates assembly language into machine language. A compiler goes from a high-level language to assembly, and the linker and loader work on the object and executable files later in the chain.",
            "difficulty": "Easy",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "MCQ-002",
            "question": "How many machine instructions does one assembly language instruction correspond to?",
            "options": [
              {
                "label": "A",
                "text": "Exactly one"
              },
              {
                "label": "B",
                "text": "At least two"
              },
              {
                "label": "C",
                "text": "As many as the compiler decides"
              },
              {
                "label": "D",
                "text": "It depends on the length of the line"
              }
            ],
            "answer": "A",
            "explanation": "Assembly is a low-level language with a one-to-one correspondence to machine code: each assembly instruction is one machine instruction. This is the property that separates it from a high-level language, where one statement generates many low-level instructions.",
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "MCQ-003",
            "question": "The 8086 has 1MB of memory and, on these slides, a word size of one byte. How many bits wide is its address bus?",
            "options": [
              {
                "label": "A",
                "text": "16 bits"
              },
              {
                "label": "B",
                "text": "20 bits"
              },
              {
                "label": "C",
                "text": "24 bits"
              },
              {
                "label": "D",
                "text": "32 bits"
              }
            ],
            "answer": "B",
            "explanation": "1MB is 2^20 bytes, and with one byte per word that is 2^20 words, so 20 bits are needed to name every word. The slide's own question \"How many bits for address bus?\" is answered with 20 bits.",
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          },
          {
            "id": "MCQ-004",
            "question": "How is the value 0529H stored in memory on an x86 processor?",
            "options": [
              {
                "label": "A",
                "text": "05 at the lower address, 29 at the higher"
              },
              {
                "label": "B",
                "text": "29 at the lower address, 05 at the higher"
              },
              {
                "label": "C",
                "text": "Both bytes in the same location"
              },
              {
                "label": "D",
                "text": "05 only, since the low byte is dropped"
              }
            ],
            "answer": "B",
            "explanation": "x86 is little-endian: the least significant byte is stored at the lowest address. The low byte 29H goes to the lower address and the high byte 05H to the next one up.",
            "difficulty": "Easy",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          },
          {
            "id": "MCQ-005",
            "question": "A location is given as the segment:offset pair 04F00h:0003h. What absolute address does it name?",
            "options": [
              {
                "label": "A",
                "text": "04F03h"
              },
              {
                "label": "B",
                "text": "04F30h"
              },
              {
                "label": "C",
                "text": "4F003h"
              },
              {
                "label": "D",
                "text": "00034F00h"
              }
            ],
            "answer": "A",
            "explanation": "The two parts are added: 04F00h + 0003h = 04F03h. The result is the 20-bit absolute address of the location.",
            "difficulty": "Easy",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "MCQ-006",
            "question": "Where does the 8086's memory map place video RAM?",
            "options": [
              {
                "label": "A",
                "text": "640K starting at 00000h"
              },
              {
                "label": "B",
                "text": "128K starting at A0000h"
              },
              {
                "label": "C",
                "text": "256K starting at C0000h"
              },
              {
                "label": "D",
                "text": "The top of the 1MB space"
              }
            ],
            "answer": "B",
            "explanation": "The slide's memory map gives RAM 640K from 00000h, video RAM 128K from A0000h, and ROM 256K from C0000h.",
            "difficulty": "Medium",
            "topic": "The 8086 memory map",
            "source": "Lecture 1, the 8086 memory map"
          },
          {
            "id": "MCQ-007",
            "question": "What does the control unit of the processor do?",
            "options": [
              {
                "label": "A",
                "text": "It performs the arithmetic and logic operations"
              },
              {
                "label": "B",
                "text": "It stores the values being worked on"
              },
              {
                "label": "C",
                "text": "It directs the operation of the processor"
              },
              {
                "label": "D",
                "text": "It carries the address to memory"
              }
            ],
            "answer": "C",
            "explanation": "The slides separate the two parts of the processor: the ALU performs arithmetic and logic operations, and the control unit directs the operation.",
            "difficulty": "Easy",
            "topic": "The CPU",
            "source": "Lecture 1, the CPU and the three buses"
          },
          {
            "id": "MCQ-008",
            "question": "In which order does the processor carry out its three repeating steps?",
            "options": [
              {
                "label": "A",
                "text": "Decode, fetch, execute"
              },
              {
                "label": "B",
                "text": "Fetch, execute, decode"
              },
              {
                "label": "C",
                "text": "Fetch, decode, execute"
              },
              {
                "label": "D",
                "text": "Execute, fetch, decode"
              }
            ],
            "answer": "C",
            "explanation": "The processor reads the instruction (fetch), works out what it is (decode), and carries it out (execute), then repeats.",
            "difficulty": "Easy",
            "topic": "Fetch, decode, execute",
            "source": "Lecture 1, fetch, decode, execute"
          },
          {
            "id": "MCQ-009",
            "question": "Which statement about the 8086's data bus is correct?",
            "options": [
              {
                "label": "A",
                "text": "It is 8 bits wide, so one word is fetched at a time"
              },
              {
                "label": "B",
                "text": "It is 16 bits wide, so two words are fetched at a time"
              },
              {
                "label": "C",
                "text": "It is 20 bits wide, one bit per address line"
              },
              {
                "label": "D",
                "text": "It is 32 bits wide, so four words are fetched at a time"
              }
            ],
            "answer": "B",
            "explanation": "The data bus is 16 bits wide and a word is 8 bits on these slides, so two words are transferred at a time. That is the slide's answer to \"How many words can be fetched from a memory at a time?\".",
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A program written in assembly language for the 8086 can be assembled unchanged for a different processor family.",
            "answer": false,
            "correction": "A program written in assembly language is specific to one processor family; the instructions and registers it names belong to that processor, so it has to be rewritten or reassembled from different source for a different family.",
            "explanation": "Assembly is a low-level language designed for a specific processor, which is why the slides call it machine specific.",
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "TF-002",
            "statement": "One statement in a high-level language can generate many low-level instructions.",
            "answer": true,
            "correction": "N/A",
            "explanation": "A high-level language is designed to eliminate the technicality of low-level hardware details, and one statement expands into many low-level instructions through the compiler.",
            "difficulty": "Easy",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "TF-003",
            "statement": "An absolute address on the 8086 is a 20-bit value that directly references a specific memory location.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The 20-bit width follows from the 1MB address space, and an absolute address names one location directly, without a segment and an offset to add.",
            "difficulty": "Easy",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "TF-004",
            "statement": "Storing the value 0529H takes two words, because a word is one byte on these slides.",
            "answer": true,
            "correction": "N/A",
            "explanation": "With a word size of one byte, each byte of the value occupies one word, so 0529H occupies two words at consecutive addresses.",
            "difficulty": "Medium",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          },
          {
            "id": "TF-005",
            "statement": "The ROM region of the 8086 memory map is 256K starting at C0000h.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The map gives RAM 640K at 00000h, video RAM 128K at A0000h, and ROM 256K at C0000h.",
            "difficulty": "Medium",
            "topic": "The 8086 memory map",
            "source": "Lecture 1, the 8086 memory map"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is assembly language, and why is it called a low-level language?",
            "modelAnswer": "Assembly language is a programming language whose instructions are written in a symbolic format designed for one specific processor, and each of its instructions corresponds to exactly one machine instruction. It is called low-level because it sits one step above the machine's own binary code and keeps the processor's own view of the world: the programmer names registers, memory addresses and individual instructions, rather than describing a problem in general terms the way a high-level language does. The translation to machine language is done by the assembler.",
            "keyPoints": [
              "Instructions are symbolic but tied to one processor family.",
              "One assembly instruction equals one machine instruction.",
              "The assembler does the translation.",
              "A high-level language hides hardware detail and expands one statement into many instructions."
            ],
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the three levels of programming and how each level is translated into the level below it.",
            "modelAnswer": "The three levels are machine language, low-level assembly language, and high-level language. Machine language is the sequence of ones and zeros the processor executes directly, one instruction at a time. Assembly language writes those same instructions symbolically, so it needs only the assembler to become machine language. A high-level language removes the hardware detail, and one of its statements can generate many low-level instructions, so it needs the compiler to become assembly language and then the assembler to become machine language. The chain is therefore high-level to assembly by compiler, and assembly to machine by assembler.",
            "keyPoints": [
              "Machine language is executed directly.",
              "Assembly maps one instruction to one machine instruction and is translated by the assembler.",
              "A compiler turns high-level language into assembly.",
              "The full path is high-level, then assembly, then machine language."
            ],
            "difficulty": "Medium",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "ORAL-003",
            "question": "Given a memory size and a word size, how do you work out how many bits the address bus needs? Apply it to the 8086.",
            "modelAnswer": "Divide the memory size by the word size to get the number of words, then take the base-2 logarithm of that number, because each address bit doubles the number of words that can be named. On the 8086 the memory is 1MB and, on these slides, the word size is one byte, so there are 2^20 words and the address bus needs 20 bits. The same reasoning explains the data bus: it is 16 bits wide and a word is 8 bits, so two words are fetched at a time.",
            "keyPoints": [
              "Number of words equals memory size divided by word size.",
              "Address bits equal log base 2 of the number of words.",
              "1MB with one byte per word gives 2^20 words and 20 address bits.",
              "A 16-bit data bus with 8-bit words moves two words per transfer."
            ],
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          },
          {
            "id": "ORAL-004",
            "question": "Why does the 8086 use a segment and an offset instead of a single address, and how do the two combine?",
            "modelAnswer": "The 8086 has 16-bit registers, so a register can hold only 16 bits, while the address space needs 20 bits to reach all of 1MB. A single 16-bit register therefore cannot hold a complete address. The processor splits the address into two 16-bit parts, the start of a segment and an offset into it, and adds them to produce the 20-bit absolute address. For example 04F00h with offset 0003h gives 04F03h. This keeps every address expressible with the registers the processor actually has.",
            "keyPoints": [
              "Registers are 16 bits; the address space is 20 bits.",
              "A segment start plus an offset are added to form the absolute address.",
              "04F00h:0003h gives 04F03h.",
              "The pair lets 16-bit registers reach the whole 1MB."
            ],
            "difficulty": "Medium",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "ORAL-005",
            "question": "What does little-endian mean, and how is the value 0529H stored?",
            "modelAnswer": "Little-endian is the x86 rule that the least significant byte of a value is stored at the lowest address. For 0529H the least significant byte is 29H, so 29H goes at the lower address and 05H at the next address up. With a word size of one byte on these slides, each byte occupies one word, so the value takes two words: 29 at the first address and 05 at the one after it. Reading the two bytes back in address order would give 2905, so the processor must know the order to reassemble the value correctly.",
            "keyPoints": [
              "Least significant byte at the lowest address.",
              "29H at the lower address, 05H at the higher one.",
              "Two bytes means two words when a word is one byte.",
              "The order is a property of the processor, not of the value."
            ],
            "difficulty": "Medium",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Segments, Registers, the Stack and the Loader",
        "demo": false,
        "source": "questions/assembly/lecture-02.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 4,
          "total": 18
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A segment must begin on a paragraph boundary. Which of these addresses is a valid segment start?",
            "options": [
              {
                "label": "A",
                "text": "038E5H"
              },
              {
                "label": "B",
                "text": "038E0H"
              },
              {
                "label": "C",
                "text": "038E2H"
              },
              {
                "label": "D",
                "text": "038EFH"
              }
            ],
            "answer": "B",
            "explanation": "A paragraph boundary is an address divisible by decimal 16, which in hex means the rightmost digit is zero. 038E0H is the only one of the four whose last hex digit is zero, and it is the address the lecture restores from DS = 038E.",
            "difficulty": "Easy",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "MCQ-002",
            "question": "With DS = 038EH and offset 0032H, what is the actual memory address used by the processor?",
            "options": [
              {
                "label": "A",
                "text": "038E2H"
              },
              {
                "label": "B",
                "text": "03912H"
              },
              {
                "label": "C",
                "text": "0391EH"
              },
              {
                "label": "D",
                "text": "0410EH"
              }
            ],
            "answer": "B",
            "explanation": "The segment register does not store the trailing zero, so the segment start is 038E0H. Adding the offset gives 038E0H + 0032H = 03912H. This is the slide's own worked question.",
            "difficulty": "Easy",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "MCQ-003",
            "question": "Which pair of registers names the next instruction to be executed?",
            "options": [
              {
                "label": "A",
                "text": "SS:SP"
              },
              {
                "label": "B",
                "text": "DS:BX"
              },
              {
                "label": "C",
                "text": "CS:IP"
              },
              {
                "label": "D",
                "text": "ES:DI"
              }
            ],
            "answer": "C",
            "explanation": "CS holds the start of the code segment and IP holds the offset of the next instruction, so the instruction is at CS:IP. SS:SP names the top of the stack, not the next instruction.",
            "difficulty": "Easy",
            "topic": "The register families",
            "source": "Lecture 2, the register families"
          },
          {
            "id": "MCQ-004",
            "question": "Which general-purpose register is the only one that can be used for indirect addressing?",
            "options": [
              {
                "label": "A",
                "text": "AX"
              },
              {
                "label": "B",
                "text": "BX"
              },
              {
                "label": "C",
                "text": "CX"
              },
              {
                "label": "D",
                "text": "DX"
              }
            ],
            "answer": "B",
            "explanation": "BX is the only general-purpose register usable for indirect addressing. CX is used to count loops and shifts, and DX pairs with AX for MUL and DIV.",
            "difficulty": "Medium",
            "topic": "General purpose registers",
            "source": "Lecture 2, general purpose registers and their jobs"
          },
          {
            "id": "MCQ-005",
            "question": "What does PUSH do to the stack?",
            "options": [
              {
                "label": "A",
                "text": "It stores a word and then increments SP by 2"
              },
              {
                "label": "B",
                "text": "It decrements SP by 2 and stores a word at the new offset"
              },
              {
                "label": "C",
                "text": "It copies a word and leaves SP unchanged"
              },
              {
                "label": "D",
                "text": "It decrements SP by 1 and stores a byte"
              }
            ],
            "answer": "B",
            "explanation": "PUSH decrements SP by 2 first, then stores the word at the new offset, which is why the stack grows downward in memory. POP is the reverse: it copies the word and increments SP by 2.",
            "difficulty": "Medium",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "MCQ-006",
            "question": "How large is the program segment prefix that the loader builds, and which registers receive its address?",
            "options": [
              {
                "label": "A",
                "text": "16 bytes, into CS and IP"
              },
              {
                "label": "B",
                "text": "256 bytes, into DS and ES"
              },
              {
                "label": "C",
                "text": "64 bytes, into SS and SP"
              },
              {
                "label": "D",
                "text": "1KB, into DS and BX"
              }
            ],
            "answer": "B",
            "explanation": "The PSP is a 256-byte block the loader builds to store program state and the command line arguments, and its address is placed in DS and ES.",
            "difficulty": "Medium",
            "topic": ".COM, .EXE and the loader",
            "source": "Lecture 2, the program loader"
          },
          {
            "id": "MCQ-007",
            "question": "What is the first instruction address executed after power-on, and where does it come from?",
            "options": [
              {
                "label": "A",
                "text": "00000H in RAM"
              },
              {
                "label": "B",
                "text": "FFFF0H in ROM, from CS = FFFF and IP = 0000"
              },
              {
                "label": "C",
                "text": "00400H in the BIOS data area"
              },
              {
                "label": "D",
                "text": "0100H in the program segment"
              }
            ],
            "answer": "B",
            "explanation": "At power-on CS = FFFF and IP = 0000, so the first instruction is at FFFF0H in ROM, where the BIOS begins. The BIOS then clears and checks memory, sets up the IVT at 0 and the BIOS data area at 40[0], and loads the bootstrap loader.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          },
          {
            "id": "MCQ-008",
            "question": "A .COM program and a .EXE program differ in how many segments they use. Which is correct?",
            "options": [
              {
                "label": "A",
                "text": "COM uses one segment for code, data and stack; .EXE uses three"
              },
              {
                "label": "B",
                "text": "COM uses three segments; .EXE uses one"
              },
              {
                "label": "C",
                "text": "Both use exactly three segments"
              },
              {
                "label": "D",
                "text": "Both use one segment, and .EXE only differs in name"
              }
            ],
            "answer": "A",
            "explanation": "The lecture contrasts the two: a .COM file is one segment holding code, data and stack, while a .EXE file has three separate segments.",
            "difficulty": "Easy",
            "topic": ".COM, .EXE and the loader",
            "source": "Lecture 2, .COM and .EXE"
          },
          {
            "id": "MCQ-009",
            "question": "How many entries does the interrupt vector table hold, and how large is each entry?",
            "options": [
              {
                "label": "A",
                "text": "128 entries of two bytes"
              },
              {
                "label": "B",
                "text": "256 entries of four bytes"
              },
              {
                "label": "C",
                "text": "256 entries of two bytes"
              },
              {
                "label": "D",
                "text": "512 entries of four bytes"
              }
            ],
            "answer": "B",
            "explanation": "The table holds one entry per interrupt number from 0 to 255, so 256 entries, and each entry is a four-byte segment:offset address of the routine that handles that interrupt.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, the IVT and the BIOS data area"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The stack grows downward in memory, toward lower addresses.",
            "answer": true,
            "correction": "N/A",
            "explanation": "PUSH decrements SP by 2 before storing, so each new item goes to a lower address than the one before it.",
            "difficulty": "Easy",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "TF-002",
            "statement": "IP always advances by exactly two bytes after an instruction executes.",
            "answer": false,
            "correction": "IP advances by the length of the instruction that just executed, which depends on its operands: two bytes in the loader example, and three for mov AL,[0016].",
            "explanation": "The lecture's question on IP asks for the increment for mov AL,[0016], and the answer is 3 because that instruction is three bytes long.",
            "difficulty": "Medium",
            "topic": "Instruction execution",
            "source": "Lecture 2, instruction execution and addressing"
          },
          {
            "id": "TF-003",
            "statement": "DX pairs with AX for multiplication and division.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture assigns each general-purpose register a job: BX for indirect addressing, CX for counting loops and shifts, and DX paired with AX for MUL and DIV.",
            "difficulty": "Easy",
            "topic": "General purpose registers",
            "source": "Lecture 2, general purpose registers and their jobs"
          },
          {
            "id": "TF-004",
            "statement": "The segment register holds the full segment start address, including its trailing zero.",
            "answer": false,
            "correction": "The segment register holds only the first four hex digits; the trailing zero of the paragraph boundary is not stored and is restored when the address is formed.",
            "explanation": "This is why DS = 038E means the segment starts at 038E0H, and why the offset is added to that restored value.",
            "difficulty": "Medium",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "TF-005",
            "statement": "The BIOS data area begins at location 40[0] and holds the status of the attached devices.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture places the BIOS data area at 40[0], inside the interrupt vector table's first page, and it records the state of the attached devices.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "How is an absolute memory address formed from a segment and an offset, and why is the trailing zero not stored?",
            "modelAnswer": "A segment begins on a paragraph boundary, which is an address divisible by decimal 16, so in hex its last digit is zero. Because that digit is always zero, the segment register stores only the first four hex digits and the zero is restored when the address is formed. The processor takes the segment start, with the zero put back, and adds the offset to it. For DS = 038E and offset 0032H, the segment start is 038E0H and the absolute address is 03912H.",
            "keyPoints": [
              "Paragraph boundary means the last hex digit is zero.",
              "The register stores four hex digits; the zero is implied.",
              "Absolute address equals segment start plus offset.",
              "038E0H + 0032H = 03912H."
            ],
            "difficulty": "Medium",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "ORAL-002",
            "question": "List the register families of the 8086 and say what each family is for.",
            "modelAnswer": "The segment registers are CS, DS, SS and ES and they hold the starts of the code, data, stack and extra segments. The pointer registers are IP, SP and BP: IP holds the offset of the next instruction, SP the offset of the top of the stack, and BP a base for a stack frame. The general-purpose registers are AX, BX, CX and DX, used for the values being processed, with BX the only one usable for indirect addressing, CX counting loops and shifts, and DX pairing with AX for MUL and DIV. The index registers are SI and DI, used for positions in a string or table. The flag register records properties of the last result.",
            "keyPoints": [
              "Segment: CS, DS, SS, ES.",
              "Pointer: IP, SP, BP.",
              "General purpose: AX, BX, CX, DX, with BX for indirect addressing, CX for counts, DX with AX for MUL and DIV.",
              "Index: SI and DI. Plus the flag register."
            ],
            "difficulty": "Medium",
            "topic": "The register families",
            "source": "Lecture 2, the register families"
          },
          {
            "id": "ORAL-003",
            "question": "Explain what PUSH and POP do to the stack and to SP.",
            "modelAnswer": "PUSH decrements SP by 2 and then stores the word at the new offset, so the stack grows downward in memory and the newest item sits at the lowest address used so far. The word is stored low byte first, consistent with the processor's little-endian order. POP does the reverse: it copies the word from the current offset into its destination and then increments SP by 2, which returns the stack to the state before the matching PUSH. Because each operation moves SP by two, the stack stays word aligned.",
            "keyPoints": [
              "PUSH decrements SP by 2, then stores.",
              "The stack grows downward.",
              "POP copies, then increments SP by 2.",
              "The word is stored low byte first."
            ],
            "difficulty": "Medium",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "ORAL-004",
            "question": "What does the BIOS do from power-on until the program starts running?",
            "modelAnswer": "At power-on CS = FFFF and IP = 0000, so the processor begins at FFFF0H in ROM. The BIOS there clears and checks memory, then sets up the interrupt vector table at location 0 and the BIOS data area at 40[0], which holds the status of the attached devices. It then loads the bootstrap loader from disk into memory and transfers control to it. The loader in turn builds the 256-byte program segment prefix, puts its address in DS and ES, and starts the program.",
            "keyPoints": [
              "First instruction at FFFF0H from CS = FFFF, IP = 0000.",
              "The BIOS clears and checks memory.",
              "It sets up the IVT at 0 and the BIOS data area at 40[0].",
              "It loads the bootstrap loader, which builds the PSP and starts the program."
            ],
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "The Debug Program",
        "demo": false,
        "source": "questions/assembly/lecture-03.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 4,
          "total": 18
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "In DEBUG, what does the number 25 that you type mean?",
            "options": [
              {
                "label": "A",
                "text": "25 decimal"
              },
              {
                "label": "B",
                "text": "25H, which is 37 decimal"
              },
              {
                "label": "C",
                "text": "25 binary"
              },
              {
                "label": "D",
                "text": "An error, because numbers must be decimal"
              }
            ],
            "answer": "B",
            "explanation": "One of DEBUG's rules is that every number you type is hexadecimal, so 25 means 25H, which is 37 in decimal.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "MCQ-002",
            "question": "A dump line produced by the D command has three parts. Which are they?",
            "options": [
              {
                "label": "A",
                "text": "The command, the count and the checksum"
              },
              {
                "label": "B",
                "text": "The address of the first byte, sixteen bytes in hex, and the same sixteen bytes as ASCII"
              },
              {
                "label": "C",
                "text": "The segment, the offset and the flags"
              },
              {
                "label": "D",
                "text": "The opcode, the operands and the comment"
              }
            ],
            "answer": "B",
            "explanation": "Each dump line shows the address of its first byte, then sixteen bytes in hexadecimal, then the same sixteen bytes shown as ASCII characters.",
            "difficulty": "Easy",
            "topic": "The Display command: D",
            "source": "Lecture 3, the D command"
          },
          {
            "id": "MCQ-003",
            "question": "Which DEBUG command assembles symbolic instructions into machine code as you type them?",
            "options": [
              {
                "label": "A",
                "text": "A"
              },
              {
                "label": "B",
                "text": "U"
              },
              {
                "label": "C",
                "text": "E"
              },
              {
                "label": "D",
                "text": "T"
              }
            ],
            "answer": "A",
            "explanation": "A accepts symbolic assembly instructions and converts them into machine code in memory. U does the opposite: it turns machine code back into symbolic code.",
            "difficulty": "Easy",
            "topic": "The A command",
            "source": "Lecture 3, the A command"
          },
          {
            "id": "MCQ-004",
            "question": "What does the U command do?",
            "options": [
              {
                "label": "A",
                "text": "Uploads a file into memory"
              },
              {
                "label": "B",
                "text": "Unassembles machine code back into symbolic code, showing the address and the bytes"
              },
              {
                "label": "C",
                "text": "Updates the registers"
              },
              {
                "label": "D",
                "text": "Undoes the last command"
              }
            ],
            "answer": "B",
            "explanation": "Unassemble converts machine code back into symbolic code and shows the address and the bytes of each instruction, which is how you check what A actually produced.",
            "difficulty": "Easy",
            "topic": "The U command",
            "source": "Lecture 3, the U command"
          },
          {
            "id": "MCQ-005",
            "question": "The command `G=200 206` is given. What does 206 mean?",
            "options": [
              {
                "label": "A",
                "text": "The number of instructions to execute"
              },
              {
                "label": "B",
                "text": "The breakpoint where execution stops"
              },
              {
                "label": "C",
                "text": "The number of bytes to display"
              },
              {
                "label": "D",
                "text": "The value to put in IP at the start"
              }
            ],
            "answer": "B",
            "explanation": "G runs the program, and the address after the starting address is the breakpoint: execution stops when it is reached. Here it starts at 200 and stops at 206.",
            "difficulty": "Medium",
            "topic": "The G command",
            "source": "Lecture 3, commands and rules"
          },
          {
            "id": "MCQ-006",
            "question": "Before an INT that needs a specific service, where does the function code go?",
            "options": [
              {
                "label": "A",
                "text": "In AL"
              },
              {
                "label": "B",
                "text": "In AH"
              },
              {
                "label": "C",
                "text": "In the flags"
              },
              {
                "label": "D",
                "text": "In IP"
              }
            ],
            "answer": "B",
            "explanation": "A function code is a number placed in AH before an INT to request a specific action from the interrupt service, such as 2A for the date.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          },
          {
            "id": "MCQ-007",
            "question": "What does the PTR operator do?",
            "options": [
              {
                "label": "A",
                "text": "It states the size of an operand, as in WORD PTR or BYTE PTR"
              },
              {
                "label": "B",
                "text": "It points the assembler at a label"
              },
              {
                "label": "C",
                "text": "It prints the registers"
              },
              {
                "label": "D",
                "text": "It sets a breakpoint"
              }
            ],
            "answer": "A",
            "explanation": "PTR states the size of an operand when the instruction itself does not make it clear: WORD PTR for two bytes and BYTE PTR for one.",
            "difficulty": "Medium",
            "topic": "The PTR operator",
            "source": "Lecture 3, using the PTR operator"
          },
          {
            "id": "MCQ-008",
            "question": "Which command runs a single instruction and then shows the registers?",
            "options": [
              {
                "label": "A",
                "text": "R"
              },
              {
                "label": "B",
                "text": "T"
              },
              {
                "label": "C",
                "text": "P"
              },
              {
                "label": "D",
                "text": "E"
              }
            ],
            "answer": "B",
            "explanation": "T traces one instruction and shows the registers after it, including how far IP advanced. R shows and edits the registers without executing anything, and P runs a whole procedure or interrupt routine.",
            "difficulty": "Easy",
            "topic": "The T command",
            "source": "Lecture 3, E, R and T"
          },
          {
            "id": "MCQ-009",
            "question": "How many software interrupts can the INT instruction name?",
            "options": [
              {
                "label": "A",
                "text": "8"
              },
              {
                "label": "B",
                "text": "16"
              },
              {
                "label": "C",
                "text": "256"
              },
              {
                "label": "D",
                "text": "1024"
              }
            ],
            "answer": "C",
            "explanation": "The interrupt vector table has an entry for every interrupt number from 0 to 255, so INT X can name 256 different interrupts.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In DEBUG, upper case and lower case letters mean different things, so commands must be typed in capitals.",
            "answer": false,
            "correction": "Case does not matter in DEBUG: commands work the same whether typed in upper or lower case.",
            "explanation": "That is one of the four rules of DEBUG commands, along with hexadecimal numbers, spaces only separating parameters, and segment:offset addresses.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "TF-002",
            "statement": "The E command writes bytes into memory.",
            "answer": true,
            "correction": "N/A",
            "explanation": "E enters bytes at an address; R shows and edits registers; T traces one instruction.",
            "difficulty": "Easy",
            "topic": "The E command",
            "source": "Lecture 3, E, R and T"
          },
          {
            "id": "TF-003",
            "statement": "DEBUG writes addresses in the form segment:offset, with the segment before the colon.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is one of DEBUG's rules, and an address such as 073F:0100 has the segment 073F before the colon and the offset 0100 after it.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "TF-004",
            "statement": "The area at 40:00 holds the BIOS data area, which begins with four words of serial port addresses and four words of parallel port addresses.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture reads that area with D and shows the serial port addresses, then the parallel port addresses, then the equipment status word at offset 10.",
            "difficulty": "Medium",
            "topic": "Reading the ROM BIOS with D",
            "source": "Lecture 3, reading the ROM BIOS with D"
          },
          {
            "id": "TF-005",
            "statement": "DEBUG can only run a program from beginning to end; it cannot stop part way through.",
            "answer": false,
            "correction": "DEBUG can stop part way through: T executes one instruction at a time, and G runs until a breakpoint you give it.",
            "explanation": "Single-step mode and breakpoints are two of the reasons DEBUG is used to trace execution.",
            "difficulty": "Medium",
            "topic": "Tracing execution",
            "source": "Lecture 3, E, R and T; the G command"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is DEBUG, and what are its rules for typing commands?",
            "modelAnswer": "DEBUG is a program that lets you view memory, enter programs into memory and trace their execution, showing all code and data in hexadecimal. It follows four rules. Case does not matter, so commands may be typed in upper or lower case. Every number typed is hexadecimal, so 25 means 25H, which is 37 decimal. Spaces only separate parameters and carry no other meaning. Addresses are written as segment:offset, with the segment before the colon and the offset after it, as in 073F:0100.",
            "keyPoints": [
              "DEBUG views memory, enters programs and traces execution, all in hex.",
              "Case does not matter.",
              "All numbers are hexadecimal.",
              "Spaces only separate parameters.",
              "Addresses are segment:offset."
            ],
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "ORAL-002",
            "question": "Describe the commands used to enter and inspect a program in DEBUG, and what each one shows you.",
            "modelAnswer": "A assembles symbolic instructions into machine code in memory, and U unassembles those bytes back into symbolic code, showing each address and its bytes, so A and U check each other. E writes bytes directly into memory. R shows the registers and lets you edit them. T executes one instruction and displays the registers afterwards, which is how you watch IP advance by the length of that instruction. G runs the program until a breakpoint you name, as in G=200 206. P runs a whole procedure or interrupt routine instead of stepping into it.",
            "keyPoints": [
              "A assembles, U unassembles.",
              "E enters bytes; R shows and edits registers.",
              "T is single-step and shows IP advancing.",
              "G runs to a breakpoint.",
              "P runs a whole routine."
            ],
            "difficulty": "Medium",
            "topic": "DEBUG commands",
            "source": "Lecture 3, DEBUG commands"
          },
          {
            "id": "ORAL-003",
            "question": "How does the INT instruction work, and what is the function code for?",
            "modelAnswer": "INT X generates a software interrupt: the processor uses the number X to select an entry in the interrupt vector table, which holds 256 four-byte segment:offset addresses beginning at location 0, and transfers control to the routine that entry names. When the service needs to know which of its actions you want, you put a function code in AH before the INT, such as 2A to ask for the date. In DEBUG, T steps into the interrupt routine instruction by instruction while P runs the whole routine and returns.",
            "keyPoints": [
              "INT X is a software interrupt chosen by the number X.",
              "The IVT has 256 entries of four bytes each, from location 0.",
              "The function code goes in AH before the INT.",
              "T steps into the routine, P runs it whole."
            ],
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          },
          {
            "id": "ORAL-004",
            "question": "Why does assembly need a PTR operator, and when do you use WORD PTR rather than BYTE PTR?",
            "modelAnswer": "An instruction does not always make the size of its operand clear, and the assembler has to know whether it is working with one byte or two in order to choose the right instruction. The PTR operator states that size: WORD PTR says the operand is two bytes and BYTE PTR says it is one. It is used where the other operand does not settle the size, for example when a constant is being moved to a memory address whose declared type does not match the size you intend.",
            "keyPoints": [
              "The assembler must know the operand size.",
              "PTR states it explicitly.",
              "WORD PTR is two bytes, BYTE PTR is one.",
              "Used where the instruction alone does not settle the size."
            ],
            "difficulty": "Medium",
            "topic": "The PTR operator",
            "source": "Lecture 3, using the PTR operator"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "Requirements for Coding in Assembly Language",
        "demo": false,
        "source": "questions/assembly/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A statement line in assembly has four fields. Which is the correct order?",
            "options": [
              {
                "label": "A",
                "text": "Operation, identifier, operand, comment"
              },
              {
                "label": "B",
                "text": "[identifier] Operation [operand(s)] [; comment]"
              },
              {
                "label": "C",
                "text": "[comment] Operation [identifier] [operand(s)]"
              },
              {
                "label": "D",
                "text": "Operand, operation, identifier, comment"
              }
            ],
            "answer": "B",
            "explanation": "The identifier comes first when there is one, then the operation, then the operands, then a comment after a semicolon. The operation is either an instruction, which becomes machine code, or a directive, which generates none.",
            "difficulty": "Easy",
            "topic": "The statement line",
            "source": "Lecture 4, the statement line and its four fields"
          },
          {
            "id": "MCQ-002",
            "question": "Which of these is a directive rather than an instruction?",
            "options": [
              {
                "label": "A",
                "text": "MOV"
              },
              {
                "label": "B",
                "text": "ADD"
              },
              {
                "label": "C",
                "text": "MODEL"
              },
              {
                "label": "D",
                "text": "INC"
              }
            ],
            "answer": "C",
            "explanation": "A directive tells the assembler to perform an action and generates no machine code. MOV, ADD and INC are instructions that the assembler translates into machine code.",
            "difficulty": "Easy",
            "topic": "Directives",
            "source": "Lecture 4, directives and the statement line"
          },
          {
            "id": "MCQ-003",
            "question": "X is defined with `X DB 82`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "82H"
              },
              {
                "label": "B",
                "text": "52H"
              },
              {
                "label": "C",
                "text": "38H"
              },
              {
                "label": "D",
                "text": "0FH"
              }
            ],
            "answer": "B",
            "explanation": "Without a radix suffix or quotes, 82 is a decimal constant, and 82 decimal is 52H. This is the slide's own question and its marked answer.",
            "difficulty": "Medium",
            "topic": "Numeric constants",
            "source": "Lecture 4, numeric constants"
          },
          {
            "id": "MCQ-004",
            "question": "X is defined with `X DB '82'`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "82H"
              },
              {
                "label": "B",
                "text": "52H"
              },
              {
                "label": "C",
                "text": "38H"
              },
              {
                "label": "D",
                "text": "The address of X"
              }
            ],
            "answer": "C",
            "explanation": "In quotes the digits are a character string, so the byte stored is the ASCII code of the first character, '8', which is 38H.",
            "difficulty": "Medium",
            "topic": "Character strings",
            "source": "Lecture 4, character strings"
          },
          {
            "id": "MCQ-005",
            "question": "X is defined with `X DB 5 DUP(15)`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "15H"
              },
              {
                "label": "B",
                "text": "0FH"
              },
              {
                "label": "C",
                "text": "05H"
              },
              {
                "label": "D",
                "text": "The offset of X"
              }
            ],
            "answer": "B",
            "explanation": "5 DUP(15) stores the decimal value 15 five times, and 15 decimal is 0FH. MOV AL,X reads the first of those bytes.",
            "difficulty": "Medium",
            "topic": "DUP",
            "source": "Lecture 4, DUP"
          },
          {
            "id": "MCQ-006",
            "question": "Which data directive defines a data type of ten bytes?",
            "options": [
              {
                "label": "A",
                "text": "DB"
              },
              {
                "label": "B",
                "text": "DW"
              },
              {
                "label": "C",
                "text": "DD"
              },
              {
                "label": "D",
                "text": "DT"
              }
            ],
            "answer": "D",
            "explanation": "The five data directives are DB for a byte, DW for a word, DD for a doubleword, DQ for a quadword and DT for ten bytes.",
            "difficulty": "Easy",
            "topic": "Defining data types",
            "source": "Lecture 4, defining data types"
          },
          {
            "id": "MCQ-007",
            "question": "If CS = 1000H and IP = 2000H, what is the address of the next instruction executed?",
            "options": [
              {
                "label": "A",
                "text": "3000H"
              },
              {
                "label": "B",
                "text": "12000H"
              },
              {
                "label": "C",
                "text": "10200H"
              },
              {
                "label": "D",
                "text": "1002000H"
              }
            ],
            "answer": "B",
            "explanation": "The physical address is the segment shifted one hex digit, giving 10000H, plus the offset 2000H, which is 12000H.",
            "difficulty": "Medium",
            "topic": "Segment and offset arithmetic",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-008",
            "question": "`Std DD 1,6,5,8,9` begins at offset 2002H. What is the offset of the second value, 6?",
            "options": [
              {
                "label": "A",
                "text": "2003H"
              },
              {
                "label": "B",
                "text": "2004H"
              },
              {
                "label": "C",
                "text": "2006H"
              },
              {
                "label": "D",
                "text": "200AH"
              }
            ],
            "answer": "C",
            "explanation": "Each DD is four bytes, so the first value occupies 2002H to 2005H and the second value begins at 2006H.",
            "difficulty": "Medium",
            "topic": "Defining data types",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-009",
            "question": "AX contains 6521H. After `SUB AL, AH` executes, what does AX contain?",
            "options": [
              {
                "label": "A",
                "text": "65BCH"
              },
              {
                "label": "B",
                "text": "2165H"
              },
              {
                "label": "C",
                "text": "4400H"
              },
              {
                "label": "D",
                "text": "0065H"
              }
            ],
            "answer": "A",
            "explanation": "AH is 65H and AL is 21H. SUB AL,AH computes 21H - 65H = BCH with a borrow, and writes the result into AL, so AX becomes 65BCH while AH keeps its value.",
            "difficulty": "Hard",
            "topic": "Arithmetic and register halves",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-010",
            "question": "A microprocessor uses 6 bits for its operation code. How many different operations can it support?",
            "options": [
              {
                "label": "A",
                "text": "6"
              },
              {
                "label": "B",
                "text": "12"
              },
              {
                "label": "C",
                "text": "64"
              },
              {
                "label": "D",
                "text": "128"
              }
            ],
            "answer": "C",
            "explanation": "Six bits give 2^6, which is 64 different codes, so the system can support 64 operations.",
            "difficulty": "Easy",
            "topic": "Instruction encoding",
            "source": "Lecture 4, the exam program on the Q slide"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An identifier may begin with a digit as long as the rest of the name is valid.",
            "answer": false,
            "correction": "A digit may not be the first character of an identifier; letters, ?, _ and $ may, and @ should be avoided while . may appear but not first.",
            "explanation": "This rule is why $50 and 23AC are invalid data item names on the slide's own question.",
            "difficulty": "Easy",
            "topic": "Identifiers",
            "source": "Lecture 4, which characters an identifier may use"
          },
          {
            "id": "TF-002",
            "statement": "The EQU directive gives a name to a value, and the assembler substitutes that value wherever the name appears.",
            "answer": true,
            "correction": "N/A",
            "explanation": "`Val EQU 5` or `Val=5` makes Val stand for 5 throughout the program, substituted by the assembler rather than stored in memory.",
            "difficulty": "Easy",
            "topic": "EQUATE directives",
            "source": "Lecture 4, EQUATE directives"
          },
          {
            "id": "TF-003",
            "statement": "With PUBLIC combining, segments of the same name are placed at the same start address and their sizes are added.",
            "answer": false,
            "correction": "With PUBLIC combining, segments of the same name are joined end to end. Placing them at the same start address with the largest size is COMMON, and adding their sizes is STACK.",
            "explanation": "The three combine values behave differently: PUBLIC joins end to end, COMMON overlays at the same address, and STACK adds the sizes.",
            "difficulty": "Hard",
            "topic": "Segment directives",
            "source": "Lecture 4, PUBLIC, COMMON and STACK combining"
          },
          {
            "id": "TF-004",
            "statement": "ASSUME tells the assembler which segment register belongs to which segment, and it generates no machine code.",
            "answer": true,
            "correction": "N/A",
            "explanation": "ASSUME is a directive in the form ASSUME SS: stackname, DS: datasegname, CS: codesegname; it informs the assembler and produces nothing in the object code.",
            "difficulty": "Medium",
            "topic": "ASSUME",
            "source": "Lecture 4, ASSUME"
          },
          {
            "id": "TF-005",
            "statement": "A comment on a source line generates no machine code.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Text after a semicolon is a comment for the reader; the assembler ignores it and emits nothing for it.",
            "difficulty": "Easy",
            "topic": "Comments",
            "source": "Lecture 4, comments"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Describe the four fields of an assembly statement line and say which of them produce machine code.",
            "modelAnswer": "A statement line is [identifier] Operation [operand(s)] [; comment]. The identifier is optional and is a name for a data item or a label for an instruction, procedure or segment. The operation is required and is either an instruction, which the assembler translates into machine code, or a directive, which tells the assembler to do something and generates none. The operands give the data or addresses the operation works on. The comment starts with a semicolon and is for the reader only. So only the operation field, when it holds an instruction, produces machine code, together with whatever its operands encode.",
            "keyPoints": [
              "Order: identifier, operation, operands, comment.",
              "Identifier names a data item or labels an instruction.",
              "Operation is an instruction (machine code) or a directive (none).",
              "Comment follows a semicolon and generates nothing."
            ],
            "difficulty": "Easy",
            "topic": "The statement line",
            "source": "Lecture 4, the statement line and its four fields"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the difference between a name and a label, and give the identifier rules.",
            "modelAnswer": "Both are identifiers, which are names applied to items in the program that you expect to reference. A name refers to the address of a data item, as in COUNTER DB 0. A label refers to the address of an instruction, a procedure or a segment, as in B30: ADD BL,25. The rules for the characters are that an identifier may contain letters, digits, ?, _, $, @ and ., but a digit may not be the first character and neither may a period, and @ should be avoided. Reserved words cannot be used as identifiers at all, because the assembler has already claimed them.",
            "keyPoints": [
              "A name addresses data; a label addresses an instruction, procedure or segment.",
              "Letters, digits, ?, _, $, @ and . are allowed.",
              "No digit or period first; @ avoided.",
              "Reserved words are not available as names."
            ],
            "difficulty": "Medium",
            "topic": "Identifiers",
            "source": "Lecture 4, identifiers and which characters an identifier may use"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the SEGMENT directive and the three combine values PUBLIC, COMMON and STACK.",
            "modelAnswer": "A segment is declared with segment-name SEGMENT [align] [combine] ['class'] and closed with segment-name ENDS. The align value decides the boundary the segment starts on, with PARA causing it to begin on a paragraph boundary. The combine value decides how segments of the same name are joined at link time: PUBLIC joins them end to end, COMMON puts them at the same start address and takes the largest size, and STACK adds their sizes together. The class name groups segments of the same kind.",
            "keyPoints": [
              "Form: name SEGMENT [align] [combine] ['class'] and name ENDS.",
              "PARA aligns on a paragraph boundary.",
              "PUBLIC joins end to end, COMMON overlays at the same address, STACK adds sizes.",
              "The class groups segments of a kind."
            ],
            "difficulty": "Hard",
            "topic": "Segment directives",
            "source": "Lecture 4, SEGMENT and ENDS"
          },
          {
            "id": "ORAL-004",
            "question": "Explain the simplified segment directives .MODEL, .STACK, .DATA and .CODE and the defaults they carry.",
            "modelAnswer": "The simplified directives replace the full SEGMENT declarations. .MODEL comes first, before any segment, and states the memory model: Small, Medium, Compact, Large or Huge, which fixes how many code segments and how many data segments the program will use. .STACK then declares the stack segment, with a default size of 1024 bytes, and .DATA and .CODE declare the data and code segments with the default names _DATA and _TEXT, the stack taking the name STACK. .STARTUP and .EXIT generate the program's entry and exit code, so the programmer does not write them out.",
            "keyPoints": [
              ".MODEL comes first and names the memory model.",
              ".STACK defaults to 1024 bytes and the name STACK.",
              ".DATA and .CODE default to _DATA and _TEXT.",
              ".STARTUP and .EXIT generate entry and exit code."
            ],
            "difficulty": "Medium",
            "topic": "Simplified segment directives",
            "source": "Lecture 4, .MODEL, .STACK, .DATA and .CODE"
          },
          {
            "id": "ORAL-005",
            "question": "Explain how DB, DW, DD, DQ and DT define data, and what `?` and DUP do.",
            "modelAnswer": "Data is defined as [name] Dn expression, where the directive fixes how many bytes each value takes: DB one byte, DW a word, DD a doubleword, DQ a quadword and DT ten bytes. A question mark reserves space without giving it a value, so the contents are whatever was already in memory. DUP repeats a definition: n DUP(value) makes n copies of value, and DUPs can be nested, as in 3 DUP(2 DUP(2 DUP('5'))). Character strings go in quotes, where each character contributes its ASCII code.",
            "keyPoints": [
              "DB, DW, DD, DQ, DT give one, two, four, eight and ten bytes.",
              "`?` reserves space with no value.",
              "n DUP(value) makes n copies and may be nested.",
              "Quoted characters store their ASCII codes."
            ],
            "difficulty": "Medium",
            "topic": "Defining data types",
            "source": "Lecture 4, defining data types, DUP and character strings"
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Assembling, Linking, and Executing Programs",
        "demo": false,
        "source": "questions/assembly/lecture-05.md",
        "counts": {
          "mcq": 8,
          "tf": 5,
          "oral": 4,
          "total": 17
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which six phases take a program from source text to a running instruction?",
            "options": [
              {
                "label": "A",
                "text": "Editor, preprocessor, compiler, linker, loader, and the CPU executing each instruction"
              },
              {
                "label": "B",
                "text": "Editor, assembler, debugger, linker, loader, and the operating system"
              },
              {
                "label": "C",
                "text": "Compiler, assembler, debugger, linker, loader, and the BIOS"
              },
              {
                "label": "D",
                "text": "Editor, preprocessor, assembler, debugger, loader, and the CPU"
              }
            ],
            "answer": "A",
            "explanation": "The slide's six phases are the editor, the preprocessor, the compiler (the assembler in this course), the linker, the loader, and then the CPU executing each instruction.",
            "difficulty": "Easy",
            "topic": "Six phases",
            "source": "Lecture 5, six phases"
          },
          {
            "id": "MCQ-002",
            "question": "What does the assembler build during its first pass?",
            "options": [
              {
                "label": "A",
                "text": "The .EXE file"
              },
              {
                "label": "B",
                "text": "The symbol table of names and labels with their relative offsets"
              },
              {
                "label": "C",
                "text": "The map file"
              },
              {
                "label": "D",
                "text": "The program segment prefix"
              }
            ],
            "answer": "B",
            "explanation": "The first pass builds the symbol table, recording the names and labels with the number of bytes each occupies and its start and stop offsets in the segment, and determines how many bytes each instruction takes.",
            "difficulty": "Easy",
            "topic": "The first pass",
            "source": "Lecture 5, the assembler's first pass"
          },
          {
            "id": "MCQ-003",
            "question": "Which file tells you which instructions reference which data items?",
            "options": [
              {
                "label": "A",
                "text": "The .OBJ file"
              },
              {
                "label": "B",
                "text": "The .LIST file"
              },
              {
                "label": "C",
                "text": "The .CRF file"
              },
              {
                "label": "D",
                "text": "The .map file"
              }
            ],
            "answer": "C",
            "explanation": "The cross-reference file, .CRF, records which instructions reference which data items. The .LIST file is for the machine code of each instruction and for error diagnostics, and the .OBJ file is what the linker needs.",
            "difficulty": "Medium",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "MCQ-004",
            "question": "Which of these does the linker do?",
            "options": [
              {
                "label": "A",
                "text": "Translate assembly source into object code"
              },
              {
                "label": "B",
                "text": "Convert .OBJ into .EXE, complete unresolved offsets and combine separately assembled programs"
              },
              {
                "label": "C",
                "text": "Build the program segment prefix"
              },
              {
                "label": "D",
                "text": "Execute each instruction"
              }
            ],
            "answer": "B",
            "explanation": "Linking converts the object file into an executable, initialises the module with the specialized instructions for loading and execution, completes unresolved offsets, and can combine separately assembled programs. Building the PSP is the loader's job.",
            "difficulty": "Easy",
            "topic": "Linking",
            "source": "Lecture 5, linking and the .map file"
          },
          {
            "id": "MCQ-005",
            "question": "What does the loader put into CS and IP?",
            "options": [
              {
                "label": "A",
                "text": "The address of the PSP"
              },
              {
                "label": "B",
                "text": "The program entry point, shown on the map as 0005:0000"
              },
              {
                "label": "C",
                "text": "The stack segment and the stack pointer"
              },
              {
                "label": "D",
                "text": "The start of the data segment twice"
              }
            ],
            "answer": "B",
            "explanation": "The loader sets CS:IP to the program entry point, which the slide's Prog.map prints as 0005:0000. DS and ES receive the PSP address, and SS:SP the stack.",
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "MCQ-006",
            "question": "How large is the program segment prefix, and where does the .EXE go in relation to it?",
            "options": [
              {
                "label": "A",
                "text": "64 bytes, with the .EXE before it"
              },
              {
                "label": "B",
                "text": "256 bytes, with the .EXE stored after it"
              },
              {
                "label": "C",
                "text": "256 bytes, with the .EXE stored inside it"
              },
              {
                "label": "D",
                "text": "1KB, with the .EXE before it"
              }
            ],
            "answer": "B",
            "explanation": "The loader constructs the 256-byte PSP on the available segment and stores the .EXE after it, then loads DS and ES with the PSP's address.",
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "MCQ-007",
            "question": "What does the second pass of the assembler produce?",
            "options": [
              {
                "label": "A",
                "text": "Only the symbol table"
              },
              {
                "label": "B",
                "text": "The complete object code for each instruction, using the symbol table"
              },
              {
                "label": "C",
                "text": "The map file and the entry point"
              },
              {
                "label": "D",
                "text": "The PSP and the segment registers"
              }
            ],
            "answer": "B",
            "explanation": "The second pass reads the source again, uses the symbol table built in the first pass to generate the complete object code for each instruction, and writes the .OBJ, .LIST and .CRF files.",
            "difficulty": "Medium",
            "topic": "The second pass",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "MCQ-008",
            "question": "What does the map file list for each segment?",
            "options": [
              {
                "label": "A",
                "text": "Only its name"
              },
              {
                "label": "B",
                "text": "Its START, STOP and LENGTH with its NAME and CLASS, plus the program entry point"
              },
              {
                "label": "C",
                "text": "The machine code of every instruction"
              },
              {
                "label": "D",
                "text": "The names of the data items and the instructions that use them"
              }
            ],
            "answer": "B",
            "explanation": "Prog.map gives each segment's START, STOP and LENGTH along with its NAME and CLASS, and it prints the program entry point, which is what the loader uses for CS:IP.",
            "difficulty": "Medium",
            "topic": "Linking and the .map file",
            "source": "Lecture 5, linking and the .map file"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The .OBJ file is the assembler's output and is required for linking a program into an EXE.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The object file holds the object code and a header for unresolved offsets, and the linker needs it to produce the .EXE.",
            "difficulty": "Easy",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "TF-002",
            "statement": "Assembling a program means translating the source into object code, calculating the offsets of data and instructions, and creating a header for unresolved offsets.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Those three actions are the lecture's own definition of assembling.",
            "difficulty": "Medium",
            "topic": "Six phases",
            "source": "Lecture 5, six phases"
          },
          {
            "id": "TF-003",
            "statement": "The loader translates the assembly source into object code.",
            "answer": false,
            "correction": "The loader loads an executable into memory for execution: it resolves incomplete offsets, drops the header, builds the PSP and sets the segment registers and CS:IP. Translating source into object code is the assembler's job.",
            "explanation": "Each of the six phases does one job, and the loader is the last of them before the CPU executes the instructions.",
            "difficulty": "Easy",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "TF-004",
            "statement": "The .LIST file is used for knowing the generated machine code for each instruction and for error diagnostics.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is exactly how the lecture describes the listing file, as distinct from the .CRF file, which shows which instructions reference which data items.",
            "difficulty": "Easy",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "TF-005",
            "statement": "The linker builds the program segment prefix.",
            "answer": false,
            "correction": "The loader builds the 256-byte program segment prefix. The linker converts the .OBJ file into an .EXE and completes the unresolved offsets.",
            "explanation": "The PSP belongs to loading, which is the phase after linking.",
            "difficulty": "Medium",
            "topic": "Linking",
            "source": "Lecture 5, linking and loading"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Walk through the six phases a program passes through, naming the file each phase produces.",
            "modelAnswer": "The editor writes the source, prog.asm. The preprocessor prepares it, and the compiler, which in this course is the assembler, translates it into object code, prog.obj, with the optional listing prog.lst and cross-reference prog.crf. The linker converts the object file into an executable, prog.exe, and can also produce a library prog.lib and a map prog.map. The loader then loads the executable into memory, builds the PSP, drops the header and sets the registers so that execution can begin. Finally the CPU executes each instruction.",
            "keyPoints": [
              "Editor produces prog.asm.",
              "Assembler produces prog.obj, with optional .lst and .crf.",
              "Linker produces prog.exe, with optional .lib and .map.",
              "Loader loads and sets up; the CPU executes."
            ],
            "difficulty": "Easy",
            "topic": "Six phases",
            "source": "Lecture 5, six phases and the file flow"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the two passes of the assembler and why two are needed.",
            "modelAnswer": "On the first pass the assembler reads the source and builds the symbol table: every name and label with the number of bytes it occupies and its start and stop offsets within the segment, and it works out how many bytes each instruction will take. On the second pass it reads the source again and uses that table to generate the complete object code for each instruction, writing the .OBJ file for the linker, the .LIST file with the machine code and any errors, and the .CRF file showing which instructions reference which data items. Two passes are needed because a forward reference names something whose address is not yet known when the line is first read; the first pass records the name and the second fills in the address once every offset is settled.",
            "keyPoints": [
              "First pass builds the symbol table and the instruction sizes.",
              "Second pass generates object code from the table.",
              "Three files: .OBJ, .LIST, .CRF.",
              "Forward references need the second pass."
            ],
            "difficulty": "Medium",
            "topic": "The two passes",
            "source": "Lecture 5, the first and second passes"
          },
          {
            "id": "ORAL-003",
            "question": "What does the linker do, and what does its map file tell you?",
            "modelAnswer": "The linker converts the .OBJ file into an .EXE, initialises the module with the specialized instructions needed for loading and execution, completes the unresolved offsets left in the object file, and combines separately assembled programs into one executable. Its map file, Prog.map, lists each segment with its NAME and CLASS and its START, STOP and LENGTH addresses, and it prints the program entry point, the segment and offset the loader will put into CS:IP.",
            "keyPoints": [
              ".OBJ to .EXE.",
              "Adds the specialized loading instructions.",
              "Completes unresolved offsets and combines modules.",
              "The map lists START, STOP, LENGTH, NAME, CLASS and the entry point."
            ],
            "difficulty": "Medium",
            "topic": "Linking",
            "source": "Lecture 5, linking and the .map file"
          },
          {
            "id": "ORAL-004",
            "question": "What does the loader do to a program before the first instruction runs?",
            "modelAnswer": "The loader loads the executable into memory and resolves any incomplete offsets, then drops the header that the linker left at the start of the file. It builds the 256-byte program segment prefix on the available segment, stores the .EXE after it, and loads DS and ES with the PSP's address. It sets CS:IP to the program entry point, which the map file shows as 0005:0000, and SS:SP to the stack. When all of that is done the program's first instruction is ready to execute.",
            "keyPoints": [
              "Loads and resolves incomplete offsets.",
              "Drops the header.",
              "Builds the 256-byte PSP, stores the .EXE after it, puts its address in DS and ES.",
              "Sets CS:IP to the entry point and SS:SP to the stack."
            ],
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "Data Transfer Instructions and Addressing Modes",
        "demo": false,
        "source": "questions/assembly/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is the form of the MOV instruction, and what does it move?",
            "options": [
              {
                "label": "A",
                "text": "`MOV R/M, R/M/I`, moving data from the address of the second operand to the address of the first"
              },
              {
                "label": "B",
                "text": "`MOV R, M`, moving only from memory to a register"
              },
              {
                "label": "C",
                "text": "`MOV M, M`, moving from memory to memory"
              },
              {
                "label": "D",
                "text": "`MOV I, R`, moving an immediate into a register only"
              }
            ],
            "answer": "A",
            "explanation": "MOV takes a register or memory destination and a register, memory or immediate source, and copies the data from the source's address to the destination's address.",
            "difficulty": "Easy",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the MOV instruction and the size rule"
          },
          {
            "id": "MCQ-002",
            "question": "Which combination of operands does the assembler refuse?",
            "options": [
              {
                "label": "A",
                "text": "Register to register"
              },
              {
                "label": "B",
                "text": "Immediate to register"
              },
              {
                "label": "C",
                "text": "Memory to memory"
              },
              {
                "label": "D",
                "text": "Register to memory"
              }
            ],
            "answer": "C",
            "explanation": "The two operands of MOV must agree in size, and memory to memory is not allowed: at least one operand must be a register or an immediate. MOVS and CMPS are the only instructions that work with two memory operands.",
            "difficulty": "Easy",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the size rule"
          },
          {
            "id": "MCQ-003",
            "question": "What does LEA do?",
            "options": [
              {
                "label": "A",
                "text": "It loads the data stored at a memory address"
              },
              {
                "label": "B",
                "text": "It loads the offset address of a memory operand into a register"
              },
              {
                "label": "C",
                "text": "It exchanges two operands"
              },
              {
                "label": "D",
                "text": "It loads a segment register"
              }
            ],
            "answer": "B",
            "explanation": "LEA, `LEA R, M`, puts the offset address of the memory operand into a register instead of the data at that address. The assembler operator OFFSET does the same thing in a MOV.",
            "difficulty": "Medium",
            "topic": "LEA",
            "source": "Lecture 6, LEA"
          },
          {
            "id": "MCQ-004",
            "question": "Which flags do INC and DEC affect?",
            "options": [
              {
                "label": "A",
                "text": "OF, SF and ZF"
              },
              {
                "label": "B",
                "text": "AF, CF, PF, OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "Only ZF"
              },
              {
                "label": "D",
                "text": "Only CF"
              }
            ],
            "answer": "A",
            "explanation": "INC and DEC change the operand by 1 and affect OF, SF and ZF, which is why DEC combined with JNZ makes the countdown loop. The six-flag list belongs to ADD and SUB.",
            "difficulty": "Medium",
            "topic": "INC and DEC",
            "source": "Lecture 6, INC and DEC"
          },
          {
            "id": "MCQ-005",
            "question": "`DIV` is given a byte operand. Where do the two results go?",
            "options": [
              {
                "label": "A",
                "text": "Quotient in AL, remainder in AH"
              },
              {
                "label": "B",
                "text": "Quotient in AX, remainder in DX"
              },
              {
                "label": "C",
                "text": "Quotient in AH, remainder in AL"
              },
              {
                "label": "D",
                "text": "Quotient in DX, remainder in AX"
              }
            ],
            "answer": "A",
            "explanation": "DIV is unsigned. With a byte operand, AX is divided by the operand, the quotient goes to AL and the remainder to AH. With a word operand, the quotient goes to AX and the remainder to DX.",
            "difficulty": "Medium",
            "topic": "Arithmetic instructions",
            "source": "Lecture 6, the arithmetic instructions"
          },
          {
            "id": "MCQ-006",
            "question": "What does the INT instruction save on the stack?",
            "options": [
              {
                "label": "A",
                "text": "Only IP"
              },
              {
                "label": "B",
                "text": "The flags, then CS and IP"
              },
              {
                "label": "C",
                "text": "AX, BX, CX and DX"
              },
              {
                "label": "D",
                "text": "The segment registers only"
              }
            ],
            "answer": "B",
            "explanation": "INT pushes the flags, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine. IRET pops those registers back and returns to the instruction after the INT.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 6, the INT instruction"
          },
          {
            "id": "MCQ-007",
            "question": "Which registers may hold an address in indirect memory addressing, and which segment does BP use by default?",
            "options": [
              {
                "label": "A",
                "text": "BX, BP, DI, SI; BP uses SS"
              },
              {
                "label": "B",
                "text": "AX, BX, CX, DX; BP uses DS"
              },
              {
                "label": "C",
                "text": "BX, CX, DX, SI; BP uses ES"
              },
              {
                "label": "D",
                "text": "BX, BP, DI, SI; BP uses DS"
              }
            ],
            "answer": "A",
            "explanation": "Indirect addressing brackets one of BX, BP, DI or SI. The segment pairing follows the register: BX, SI and DI use DS, while BP uses SS.",
            "difficulty": "Medium",
            "topic": "Indirect memory addressing",
            "source": "Lecture 6, indirect memory addressing"
          },
          {
            "id": "MCQ-008",
            "question": "What is the segment override prefix for ES, and where does it go?",
            "options": [
              {
                "label": "A",
                "text": "26H, inserted immediately before the instruction"
              },
              {
                "label": "B",
                "text": "2EH, inserted after the instruction"
              },
              {
                "label": "C",
                "text": "26H, inserted at the end of the segment"
              },
              {
                "label": "D",
                "text": "36H, placed in a register first"
              }
            ],
            "answer": "A",
            "explanation": "The override is a one-byte prefix, 26H for ES, that the assembler inserts immediately before the instruction so it uses that segment instead of the default. It is written in source as ES: [BX].",
            "difficulty": "Hard",
            "topic": "The segment override prefix",
            "source": "Lecture 6, the segment override prefix"
          },
          {
            "id": "MCQ-009",
            "question": "What is the difference between a NEAR address and a FAR address?",
            "options": [
              {
                "label": "A",
                "text": "NEAR is a 16-bit offset that assumes DS for data and CS for instructions; FAR is segment:offset and can reach another segment"
              },
              {
                "label": "B",
                "text": "NEAR is segment:offset; FAR is an offset only"
              },
              {
                "label": "C",
                "text": "NEAR can reach any segment; FAR only the current one"
              },
              {
                "label": "D",
                "text": "There is no difference in the 8086"
              }
            ],
            "answer": "A",
            "explanation": "A NEAR address is only the 16-bit offset, so the instruction assumes DS for data and CS for instructions. A FAR address carries both a segment and an offset and can therefore reach another segment.",
            "difficulty": "Medium",
            "topic": "NEAR and FAR addresses",
            "source": "Lecture 6, NEAR and FAR addresses"
          },
          {
            "id": "MCQ-010",
            "question": "`Byte_TABEL[2]` and `Byte_TABEL+2` are written in source. How does the assembler treat them, and what does the 2 count?",
            "options": [
              {
                "label": "A",
                "text": "As different expressions; the 2 counts entries"
              },
              {
                "label": "B",
                "text": "As the same expression; the 2 counts bytes"
              },
              {
                "label": "C",
                "text": "As different expressions; the 2 counts words"
              },
              {
                "label": "D",
                "text": "As the same expression; the 2 counts bits"
              }
            ],
            "answer": "B",
            "explanation": "Direct-offset addressing writes a named address plus a constant, and the assembler treats the bracketed and added forms as the same expression. The offset counts bytes, not entries.",
            "difficulty": "Medium",
            "topic": "Direct-offset addressing",
            "source": "Lecture 6, direct-offset addressing"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "XCHG allows both of its operands to be memory locations.",
            "answer": false,
            "correction": "XCHG swaps the contents of its two operands, but only one of them may be memory; the other must be a register.",
            "explanation": "The same restriction that stops MOV from moving memory to memory applies to XCHG.",
            "difficulty": "Easy",
            "topic": "XCHG",
            "source": "Lecture 6, XCHG"
          },
          {
            "id": "TF-002",
            "statement": "In register addressing, both operands are registers, and the slide calls it the fastest type of operation because there is no reference to memory.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Register addressing is the (R,R) mode, and with no memory access the operation completes fastest.",
            "difficulty": "Easy",
            "topic": "Register addressing",
            "source": "Lecture 6, register addressing"
          },
          {
            "id": "TF-003",
            "statement": "In immediate addressing, the first operand defines the length of the data.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The second operand is the constant held in the instruction, and the destination, which is the first operand, settles whether one byte or two are involved.",
            "difficulty": "Medium",
            "topic": "Immediate addressing",
            "source": "Lecture 6, immediate addressing"
          },
          {
            "id": "TF-004",
            "statement": "Base-index addressing adds two of BX, BP, DI and SI to each other, as in [BX+SI].",
            "answer": true,
            "correction": "N/A",
            "explanation": "Base-index addressing combines two of those four registers, and adding a displacement as well, as in [BX+SI+10], makes it base-index with displacement.",
            "difficulty": "Easy",
            "topic": "Base-index addressing",
            "source": "Lecture 6, base-index addressing"
          },
          {
            "id": "TF-005",
            "statement": "MOVSX and MOVZX are original 8086 instructions for moving between sizes.",
            "answer": false,
            "correction": "MOVSX and MOVZX were introduced with the 80386 and later processors; they solve the size problem by copying a smaller operand into a larger one and filling the new high bits.",
            "explanation": "On the 8086 the two operands of MOV must agree in size, so a move between sizes needs a separate step.",
            "difficulty": "Medium",
            "topic": "MOVSX and MOVZX",
            "source": "Lecture 6, MOVSX and MOVZX"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the size rule for MOV and explain how MOVSX and MOVZX deal with it.",
            "modelAnswer": "The two operands of MOV must agree in size, and memory to memory is not allowed, so one operand is a register or an immediate. That rule means a byte cannot be moved directly into a word register. MOVSX and MOVZX, added with the 80386 and later, solve this: both copy a smaller operand into a larger one, and MOVSX fills the new high bits with copies of the sign bit so the value keeps its sign, while MOVZX fills them with zeros so the value is treated as unsigned.",
            "keyPoints": [
              "MOV operands must match in size; no memory to memory.",
              "MOVSX and MOVZX move a smaller operand into a larger one.",
              "MOVSX sign-extends; MOVZX zero-extends.",
              "They exist from the 80386 onward."
            ],
            "difficulty": "Medium",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the size rule and MOVSX/MOVZX"
          },
          {
            "id": "ORAL-002",
            "question": "Explain LEA and OFFSET, and why loading an address rather than data matters.",
            "modelAnswer": "LEA, `LEA R, M`, loads the offset address of a memory operand into a register instead of loading the data stored there. The assembler operator OFFSET does the same thing inside a MOV, as in `MOV BX,OFFSET DATA`. Loading an address rather than data is what makes indirect addressing and loops possible: once a register holds the address of a table entry, the program can use that register to reach the data, change the register to move along the table, and repeat. Only BX, DI and SI are used this way with LEA in the lecture's examples.",
            "keyPoints": [
              "LEA puts an offset address into a register.",
              "OFFSET is the assembler operator that returns a label's offset.",
              "The address, not the data, is what indirect addressing and loops need.",
              "BX, DI and SI are the registers used."
            ],
            "difficulty": "Medium",
            "topic": "LEA",
            "source": "Lecture 6, LEA"
          },
          {
            "id": "ORAL-003",
            "question": "Name the addressing modes of the 8086 as the lecture presents them and give one example of each.",
            "modelAnswer": "Register addressing has both operands as registers, as in MOV AX,BX. Immediate addressing has a constant in the instruction, as in MOV AL,25. Direct memory addressing names a memory location, as in MOV AL,[1234H]. Direct-offset addressing adds a constant to a name, as in Byte_TABEL[2] or Byte_TABEL+2. Indirect memory addressing puts the address in a register, as in [BX]. Base displacement addressing adds a displacement to one base register, as in [BX+2] or [DI+12]. Base-index addressing adds two registers, as in [BX+SI], and with a displacement as in [BX+SI+10] it is base-index with displacement.",
            "keyPoints": [
              "Register: both operands registers.",
              "Immediate: a constant in the instruction.",
              "Direct: a named address.",
              "Direct-offset: name plus constant, counted in bytes.",
              "Indirect: address in BX, BP, DI or SI.",
              "Base displacement and base index, with and without a displacement."
            ],
            "difficulty": "Medium",
            "topic": "Addressing modes",
            "source": "Lecture 6, the addressing mode sections"
          },
          {
            "id": "ORAL-004",
            "question": "Explain the INT instruction and its return.",
            "modelAnswer": "INT performs a program interrupt. It pushes the flags onto the stack, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine that handles that interrupt number. The routine does its work and returns with IRET, which pops IP, CS and the flags back, restoring the interrupted program so it continues at the instruction after the INT. In this lecture the three programs use INT to print characters, to read a character from the keyboard, and to exit to DOS.",
            "keyPoints": [
              "INT pushes the flags, clears IF and TF, then pushes CS and IP.",
              "Control goes to the interrupt routine.",
              "IRET pops IP, CS and the flags.",
              "Execution resumes after the INT."
            ],
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 6, the INT instruction"
          },
          {
            "id": "ORAL-005",
            "question": "How does the processor choose the segment for a memory operand, and how can that choice be changed?",
            "modelAnswer": "In the register-based addressing modes the segment is fixed by the register used: BX, SI and DI pair with DS, and BP pairs with SS. In direct memory addressing the operand names the address and DS is used. A NEAR address is only an offset and so follows the same rules, while a FAR address carries its own segment. To use a different segment for one instruction, the programmer writes a segment override such as ES: [BX], and the assembler inserts the one-byte prefix 26H immediately before the instruction.",
            "keyPoints": [
              "BX, SI and DI use DS; BP uses SS.",
              "Direct memory addressing uses DS.",
              "NEAR is an offset and follows the defaults; FAR carries its segment.",
              "The override prefix, 26H for ES, is inserted before the instruction."
            ],
            "difficulty": "Hard",
            "topic": "Segment override prefix",
            "source": "Lecture 6, the segment override prefix"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Short, Near and Far Jumps, Loops and Procedures",
        "demo": false,
        "source": "questions/assembly/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A short address in a jump instruction is one byte. What distance can it reach?",
            "options": [
              {
                "label": "A",
                "text": "128 (80H) to 127 (7FH), inside the same segment"
              },
              {
                "label": "B",
                "text": "32768 to 32767, inside the same segment"
              },
              {
                "label": "C",
                "text": "Anywhere in another segment"
              },
              {
                "label": "D",
                "text": "0 to 255 bytes forward only"
              }
            ],
            "answer": "A",
            "explanation": "A short address is one byte and its range is -128 to 127, written 80H to 7FH in two's complement, and it stays inside the current segment.",
            "difficulty": "Easy",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses"
          },
          {
            "id": "MCQ-002",
            "question": "Which instruction is available in short form only, with no near or far form?",
            "options": [
              {
                "label": "A",
                "text": "JMP"
              },
              {
                "label": "B",
                "text": "Jnnn"
              },
              {
                "label": "C",
                "text": "LOOP"
              },
              {
                "label": "D",
                "text": "CALL"
              }
            ],
            "answer": "C",
            "explanation": "The slide's table gives LOOP short only. JMP can be short, near or far; a conditional jump can be short or near from the 386 on but never far; CALL can be near or far but never short.",
            "difficulty": "Medium",
            "topic": "Which instruction can reach how far",
            "source": "Lecture 7, which instruction can reach how far"
          },
          {
            "id": "MCQ-003",
            "question": "What does LOOP do?",
            "options": [
              {
                "label": "A",
                "text": "It decrements CX and jumps back while CX is not zero"
              },
              {
                "label": "B",
                "text": "It increments CX and jumps while CX is not zero"
              },
              {
                "label": "C",
                "text": "It tests ZF and jumps if it is set"
              },
              {
                "label": "D",
                "text": "It compares two operands and stores the difference"
              }
            ],
            "answer": "A",
            "explanation": "LOOP decrements CX implicitly and jumps back to its target while CX is not zero, which makes it the counted loop of the processor.",
            "difficulty": "Easy",
            "topic": "LOOP",
            "source": "Lecture 7, LOOP and its two conditional variants"
          },
          {
            "id": "MCQ-004",
            "question": "What does LOOPNE (LOOPNZ) test in addition to CX?",
            "options": [
              {
                "label": "A",
                "text": "That ZF = 1"
              },
              {
                "label": "B",
                "text": "That ZF = 0"
              },
              {
                "label": "C",
                "text": "That CF = 1"
              },
              {
                "label": "D",
                "text": "That SF = 0"
              }
            ],
            "answer": "B",
            "explanation": "LOOPNZ/LOOPNE loops while CX > 0 and ZF = 0. Its counterpart LOOPZ/LOOPE loops while CX > 0 and ZF = 1.",
            "difficulty": "Medium",
            "topic": "LOOP variants",
            "source": "Lecture 7, LOOP and its two conditional variants"
          },
          {
            "id": "MCQ-005",
            "question": "What does CMP do with its result?",
            "options": [
              {
                "label": "A",
                "text": "It stores the difference in the first operand"
              },
              {
                "label": "B",
                "text": "It stores the difference in the second operand"
              },
              {
                "label": "C",
                "text": "It stores nothing; it only sets the flags"
              },
              {
                "label": "D",
                "text": "It stores the result in AX"
              }
            ],
            "answer": "C",
            "explanation": "CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing. The conditional jumps read those flags afterwards.",
            "difficulty": "Easy",
            "topic": "CMP",
            "source": "Lecture 7, CMP"
          },
          {
            "id": "MCQ-006",
            "question": "After CMP, which jump tests for unsigned \"above\"?",
            "options": [
              {
                "label": "A",
                "text": "JA / JNBE, which needs CF = 0 and ZF = 0"
              },
              {
                "label": "B",
                "text": "JG / JNLE, which needs OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "JB / JNAE, which needs CF = 1"
              },
              {
                "label": "D",
                "text": "JLE / JNG, which needs OF, SF and ZF"
              }
            ],
            "answer": "A",
            "explanation": "The unsigned words are above and below: JA/JNBE jumps when CF and ZF are both clear, which means the first operand was above the second. JG and JL belong to signed comparisons.",
            "difficulty": "Medium",
            "topic": "Conditional jumps on unsigned data",
            "source": "Lecture 7, conditional jumps on unsigned data"
          },
          {
            "id": "MCQ-007",
            "question": "Which flags does JG (JNLE) test?",
            "options": [
              {
                "label": "A",
                "text": "CF and ZF"
              },
              {
                "label": "B",
                "text": "OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "SF only"
              },
              {
                "label": "D",
                "text": "No flags at all"
              }
            ],
            "answer": "B",
            "explanation": "The signed jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three again.",
            "difficulty": "Medium",
            "topic": "Conditional jumps on signed data",
            "source": "Lecture 7, conditional jumps on signed data"
          },
          {
            "id": "MCQ-008",
            "question": "Which flag does JCXZ test?",
            "options": [
              {
                "label": "A",
                "text": "CF"
              },
              {
                "label": "B",
                "text": "ZF"
              },
              {
                "label": "C",
                "text": "SF"
              },
              {
                "label": "D",
                "text": "None; it tests CX itself"
              }
            ],
            "answer": "D",
            "explanation": "JCXZ is the odd one in the special tests: it jumps when CX is zero, so it needs no flag at all. The others test CF, OF, PF or SF.",
            "difficulty": "Medium",
            "topic": "Special arithmetic tests",
            "source": "Lecture 7, the special arithmetic tests"
          },
          {
            "id": "MCQ-009",
            "question": "What does CALL save, and what does RET do with it?",
            "options": [
              {
                "label": "A",
                "text": "CALL saves the flags; RET restores them"
              },
              {
                "label": "B",
                "text": "CALL saves the address of the next instruction on the stack; RET pops it and returns there"
              },
              {
                "label": "C",
                "text": "CALL saves the arguments; RET discards them"
              },
              {
                "label": "D",
                "text": "CALL saves BP; RET restores BP"
              }
            ],
            "answer": "B",
            "explanation": "CALL transfers control to the procedure and pushes the address of the instruction after the CALL. RET pops that address and returns, so nested calls return in the reverse order they were made.",
            "difficulty": "Easy",
            "topic": "CALL and RET",
            "source": "Lecture 7, CALL and RET"
          },
          {
            "id": "MCQ-010",
            "question": "After the standard prologue `PUSH BP` and `MOV BP,SP`, where is the return address?",
            "options": [
              {
                "label": "A",
                "text": "At BP"
              },
              {
                "label": "B",
                "text": "At BP+2"
              },
              {
                "label": "C",
                "text": "At BP+4"
              },
              {
                "label": "D",
                "text": "At BP+6"
              }
            ],
            "answer": "B",
            "explanation": "The saved BP is at BP, the return address at BP+2, and the arguments begin at BP+4 and above, which is why the by-value example reads [BP+6] and [BP+4].",
            "difficulty": "Medium",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A near address is two bytes and can reach another segment.",
            "answer": false,
            "correction": "A near address is two bytes, -32768 to 32767, but it stays inside the current segment. It is the far address, four bytes, that can reach another segment.",
            "explanation": "Short and near both remain in the segment and differ only in the distance they can encode; only far carries a segment.",
            "difficulty": "Easy",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses"
          },
          {
            "id": "TF-002",
            "statement": "A jump to a label that appears above it in the source goes backward and can be encoded on the first pass.",
            "answer": true,
            "correction": "N/A",
            "explanation": "A backward jump refers to a label the assembler has already seen, so the distance is known immediately. A forward jump needs the second pass to fill the distance in.",
            "difficulty": "Medium",
            "topic": "Backward and forward jumps",
            "source": "Lecture 7, backward and forward jumps"
          },
          {
            "id": "TF-003",
            "statement": "CMP can be used to compare character strings directly.",
            "answer": false,
            "correction": "CMP compares numeric data only; CMPS is the instruction for comparing strings.",
            "explanation": "The slide states both halves of the rule: only compare numeric data, and use CMPS for string comparing.",
            "difficulty": "Easy",
            "topic": "CMP",
            "source": "Lecture 7, CMP"
          },
          {
            "id": "TF-004",
            "statement": "A procedure that passes its arguments on the stack and returns with `RET 4` discards four bytes of arguments as it returns.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The optional immediate on RET is added to SP after the return address is popped, which removes the pushed arguments and restores the caller's stack.",
            "difficulty": "Medium",
            "topic": "CALL and RET",
            "source": "Lecture 7, CALL and RET"
          },
          {
            "id": "TF-005",
            "statement": "Passing a parameter by reference gives the procedure the data itself, so it works on a copy.",
            "answer": false,
            "correction": "Passing by reference gives the procedure the addresses of the data, with LEA or PUSH OFFSET, so it can read and change the original through indirect addressing. Giving the data itself is passing by value.",
            "explanation": "The lecture contrasts the two: by value sends a copy, by reference sends the address.",
            "difficulty": "Easy",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value and by reference"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the three address sizes in a jump instruction and which instructions may use each.",
            "modelAnswer": "A short address is one byte and reaches -128 to 127, staying in the segment. A near address is two bytes and reaches -32768 to 32767, also inside the segment. A far address is four bytes and carries a segment and an offset, so it can reach another segment. The instructions differ in what they may use: JMP can be short, near or far; a conditional jump can be short, or near from the 386 onward, but never far; LOOP is short only; and CALL can be near or far but never short.",
            "keyPoints": [
              "Short: one byte, -128 to 127, same segment.",
              "Near: two bytes, -32768 to 32767, same segment.",
              "Far: four bytes, segment:offset, another segment.",
              "JMP all three, Jnnn short or near, LOOP short only, CALL near or far."
            ],
            "difficulty": "Medium",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses and the reach table"
          },
          {
            "id": "ORAL-002",
            "question": "Explain CMP and how the conditional jumps use its flags, for unsigned and for signed data.",
            "modelAnswer": "CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing, so the operands are unchanged. The conditional jumps then read those flags. For unsigned data the words are above and below: JA/JNBE needs CF and ZF clear, JAE/JNB and JB/JNAE test CF, and JBE/JNA tests the flags that follow from the subtraction. For signed data the words are greater and less, and the jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three. Equality is ZF in both worlds, which is why JE and JNE appear in both tables.",
            "keyPoints": [
              "CMP subtracts and stores nothing, setting six flags.",
              "Unsigned: JA, JAE, JB, JBE with CF and ZF.",
              "Signed: JG, JGE, JL, JLE with OF, SF and ZF.",
              "JE and JNE test ZF and serve both."
            ],
            "difficulty": "Hard",
            "topic": "CMP and conditional jumps",
            "source": "Lecture 7, CMP and the two jump tables"
          },
          {
            "id": "ORAL-003",
            "question": "Explain what happens on the stack when one procedure calls another, using the lecture's nested-call program.",
            "modelAnswer": "The main program calls B10, so CALL pushes the address of the instruction after it, 0003, and jumps to B10. B10 calls C10, so its CALL pushes the address of its own next instruction, 000B, and jumps to C10. C10 returns first, and its RET pops 000B, so control comes back into B10 at the instruction after its CALL. B10's RET then pops 0003, returning to the main program. The stack therefore holds the return addresses in the order they were pushed and releases them in the reverse order, which is why the two RETs restore the calls correctly. With the stack starting at SP = 0040H, the first push moves SP to 003EH.",
            "keyPoints": [
              "CALL pushes the address of the next instruction.",
              "Nested calls push their return addresses in order.",
              "RET pops in the reverse order, so C10 returns to B10 and B10 to main.",
              "SP moves down by two for each push."
            ],
            "difficulty": "Hard",
            "topic": "CALL and the stack",
            "source": "Lecture 7, the nested-call program and the stack"
          },
          {
            "id": "ORAL-004",
            "question": "Explain passing parameters by value and by reference, in registers and on the stack.",
            "modelAnswer": "Passing by value gives the procedure the data itself, so it works on a copy. In registers that means loading the values into registers, as in MOV AX,MULTIPLICAND and MOV BX,MULTIPLIER, then calling the procedure. On the stack it means PUSH MULTIPLICAND and PUSH MULTIPLIER before the call, and the procedure sets up a frame with PUSH BP and MOV BP,SP so that it can read them at BP+6 and BP+4. Passing by reference gives the procedure the addresses instead: in registers with LEA BX,MULTIPLICAND and LEA SI,MULTIPLIER, or on the stack with PUSH OFFSET, after which the procedure loads the addresses into registers and reads through them. By reference lets the procedure change the caller's data; by value cannot.",
            "keyPoints": [
              "By value sends a copy, in registers or pushed on the stack.",
              "The frame makes the pushed arguments reachable at BP+4 and above.",
              "By reference sends addresses, with LEA or PUSH OFFSET.",
              "Only by reference can change the original data."
            ],
            "difficulty": "Medium",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value and by reference"
          },
          {
            "id": "ORAL-005",
            "question": "What is the standard prologue and epilogue for a called procedure, and what does it protect?",
            "modelAnswer": "The standard practice begins with PUSH BP and MOV BP,SP, which saves the caller's frame pointer and establishes a new frame for this procedure. Then PUSHF and PUSHA save the flags and the eight general registers, and at the end POPA and POPF restore them, followed by POP BP and RET. Saving the registers and flags means the procedure can use them freely without changing what the caller had, so the caller sees nothing of the procedure's work except its result.",
            "keyPoints": [
              "PUSH BP and MOV BP,SP set up the frame.",
              "PUSHF and PUSHA save flags and registers.",
              "POPA, POPF and POP BP restore them before RET.",
              "The caller's registers and flags come back unchanged."
            ],
            "difficulty": "Medium",
            "topic": "A common practice",
            "source": "Lecture 7, a common practice for a called procedure"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Machine Language: How Instructions Become Bytes",
        "demo": false,
        "source": "questions/assembly/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 4,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What are the four fields of a 16-bit mode instruction, in order?",
            "options": [
              {
                "label": "A",
                "text": "Opcode, MOD-REG-R/M, displacement, immediate"
              },
              {
                "label": "B",
                "text": "Opcode, displacement, immediate, MOD-REG-R/M"
              },
              {
                "label": "C",
                "text": "Immediate, displacement, opcode, MOD-REG-R/M"
              },
              {
                "label": "D",
                "text": "MOD-REG-R/M, opcode, immediate, displacement"
              }
            ],
            "answer": "A",
            "explanation": "The slide's Figure 4-1(a) gives opcode (1-2 bytes), MOD-REG-R/M (0-1 byte), displacement (0-1 byte) and immediate (0-2 bytes), in that order. A field that is not needed is left out.",
            "difficulty": "Easy",
            "topic": "The instruction format",
            "source": "Lecture 8, the 16-bit instruction format"
          },
          {
            "id": "MCQ-002",
            "question": "What does D = 1 mean in an instruction's opcode byte?",
            "options": [
              {
                "label": "A",
                "text": "The data flows to REG from R/M"
              },
              {
                "label": "B",
                "text": "The data flows from REG to R/M"
              },
              {
                "label": "C",
                "text": "A word moves"
              },
              {
                "label": "D",
                "text": "A byte moves"
              }
            ],
            "answer": "A",
            "explanation": "D is the direction bit: D = 1 means the data flows to REG from R/M, and D = 0 means it flows from REG to R/M. W is the separate size bit, 1 for word and above, 0 for a byte.",
            "difficulty": "Easy",
            "topic": "The D and W bits",
            "source": "Lecture 8, the D and W bits"
          },
          {
            "id": "MCQ-003",
            "question": "What does MOD = 01 mean in the MOD-REG-R/M byte?",
            "options": [
              {
                "label": "A",
                "text": "No displacement"
              },
              {
                "label": "B",
                "text": "An 8-bit sign-extended displacement follows"
              },
              {
                "label": "C",
                "text": "A 16-bit signed displacement follows"
              },
              {
                "label": "D",
                "text": "R/M is a register"
              }
            ],
            "answer": "B",
            "explanation": "Table 4-1 gives 00 as no displacement, 01 as an 8-bit sign-extended displacement, 10 as a 16-bit signed displacement, and 11 as R/M being a register.",
            "difficulty": "Easy",
            "topic": "The MOD field",
            "source": "Lecture 8, Table 4-1"
          },
          {
            "id": "MCQ-004",
            "question": "With MOD = 11, which register does the R/M code 101 name when W = 1?",
            "options": [
              {
                "label": "A",
                "text": "CH"
              },
              {
                "label": "B",
                "text": "BP"
              },
              {
                "label": "C",
                "text": "DI"
              },
              {
                "label": "D",
                "text": "SI"
              }
            ],
            "answer": "B",
            "explanation": "Table 4-3 gives 101 as CH with W = 0 and BP with W = 1. With MOD = 11 the R/M field is read from that table rather than from the memory modes of Table 4-4.",
            "difficulty": "Medium",
            "topic": "The REG and R/M codes",
            "source": "Lecture 8, Table 4-3"
          },
          {
            "id": "MCQ-005",
            "question": "What is MOV BP,SP encoded as?",
            "options": [
              {
                "label": "A",
                "text": "8BEC"
              },
              {
                "label": "B",
                "text": "8AC3"
              },
              {
                "label": "C",
                "text": "8CCB"
              },
              {
                "label": "D",
                "text": "885600"
              }
            ],
            "answer": "A",
            "explanation": "The opcode byte is 10001011, the MOV bits with D = 1 and W = 1, which is 8BH. The second byte is MOD = 11, REG = 101 for BP and R/M = 100 for SP, which is ECH.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV BP,SP"
          },
          {
            "id": "MCQ-006",
            "question": "What is MOV AL,BL encoded as?",
            "options": [
              {
                "label": "A",
                "text": "8BEC"
              },
              {
                "label": "B",
                "text": "8AC3"
              },
              {
                "label": "C",
                "text": "8A15"
              },
              {
                "label": "D",
                "text": "8CCB"
              }
            ],
            "answer": "B",
            "explanation": "The data flows from BL into AL, so D = 0, and both are bytes, so W = 0, giving the opcode byte 10001010, which is 8AH. The second byte is 11 011 000, MOD = 11, REG = BL, R/M = AL, which is C3H.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV AL,BL"
          },
          {
            "id": "MCQ-007",
            "question": "MOV DL,[DI] is 8A15 and MOV DL,[DI+1] is 8A5501. What makes the second one a byte longer?",
            "options": [
              {
                "label": "A",
                "text": "The opcode changed"
              },
              {
                "label": "B",
                "text": "MOD went from 00 to 01, so a one-byte displacement follows"
              },
              {
                "label": "C",
                "text": "W changed from 0 to 1"
              },
              {
                "label": "D",
                "text": "The REG field changed"
              }
            ],
            "answer": "B",
            "explanation": "The opcode byte and the REG and R/M fields are the same in both. The second byte differs only in MOD: 00 means no displacement, 01 means an 8-bit sign-extended displacement follows, which is the extra byte 01.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV DL,[DI] and MOV DL,[DI+1]"
          },
          {
            "id": "MCQ-008",
            "question": "What is MOV AX,F000H encoded as, and which template does it use?",
            "options": [
              {
                "label": "A",
                "text": "B800F0, from the immediate-to-register form 1 0 1 1 w reg"
              },
              {
                "label": "B",
                "text": "C78700103412, from the immediate-to-memory form"
              },
              {
                "label": "C",
                "text": "88160010, from the direct addressing form"
              },
              {
                "label": "D",
                "text": "058947, from the accumulator form"
              }
            ],
            "answer": "A",
            "explanation": "The immediate-to-register form is 1011 followed by w and reg. With w = 1 and reg = 000 for AX the opcode byte is B8H, and the constant F000H follows low byte first as 00 F0.",
            "difficulty": "Medium",
            "topic": "Immediate forms",
            "source": "Lecture 8, MOV AX,F000H"
          },
          {
            "id": "MCQ-009",
            "question": "Why is MOV [1000H],DL four bytes long while MOV [BP],DL is three, when both have R/M = 110?",
            "options": [
              {
                "label": "A",
                "text": "Because W differs between them"
              },
              {
                "label": "B",
                "text": "Because MOD = 00 with R/M = 110 is direct addressing, so a two-byte address follows"
              },
              {
                "label": "C",
                "text": "Because DL is a byte register in one of them"
              },
              {
                "label": "D",
                "text": "Because one of them uses a segment override"
              }
            ],
            "answer": "B",
            "explanation": "With MOD = 00 the R/M code 110 means direct addressing, the special addressing mode, so the instruction carries a two-byte address. With MOD = 01 the same code means SS:[BP] and only a one-byte displacement follows, which is 00.",
            "difficulty": "Hard",
            "topic": "Direct addressing",
            "source": "Lecture 8, MOV [1000H],DL and MOV [BP],DL"
          },
          {
            "id": "MCQ-010",
            "question": "What is INC AL encoded as, and what does the fixed REG field of its template mean?",
            "options": [
              {
                "label": "A",
                "text": "FEC0, and REG = 000 because INC names no second operand"
              },
              {
                "label": "B",
                "text": "40, and REG = 000 because INC names no second operand"
              },
              {
                "label": "C",
                "text": "FEC0, and REG = 000 names AX as the destination"
              },
              {
                "label": "D",
                "text": "8AC3, and REG = 011 names BL"
              }
            ],
            "answer": "A",
            "explanation": "The template is 1111111 W followed by Mod 000 R/M. With W = 0 the opcode byte is FEH, and the second byte is 11 000 000 for MOD = 11 and R/M = AL, which is C0H. The REG bits are fixed at 000 because INC has only one operand.",
            "difficulty": "Medium",
            "topic": "INC encoding",
            "source": "Lecture 8, INC"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Machine language instructions on the 8086 through the 80286 vary in length from one byte to as many as thirteen bytes.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives that range and adds that there are over 100,000 variations of machine language instructions, with no complete list of them.",
            "difficulty": "Easy",
            "topic": "What machine language is",
            "source": "Lecture 8, what machine language is"
          },
          {
            "id": "TF-002",
            "statement": "In Table 4-4, the R/M code 110 always means the operand is at SS:[BP].",
            "answer": false,
            "correction": "The code 110 means SS:[BP] only when MOD is not 00. With MOD = 00 it is the special addressing mode, direct addressing, and a two-byte address follows the operand byte.",
            "explanation": "The slide's table marks that row with a note pointing to the special addressing mode, and MOV [1000H],DL shows the case in practice.",
            "difficulty": "Hard",
            "topic": "The R/M codes",
            "source": "Lecture 8, Table 4-4 and the direct addressing slide"
          },
          {
            "id": "TF-003",
            "statement": "In the segment-register MOV, the general register is named in the R/M field and the segment register in the REG field.",
            "answer": true,
            "correction": "N/A",
            "explanation": "MOV BX,CS is 8C CB: MOD = 11, REG = 001 which Table 4-6 reads as CS, and R/M = 011 which Table 4-3 reads as BX.",
            "difficulty": "Medium",
            "topic": "Segment registers",
            "source": "Lecture 8, MOV BX,CS and Table 4-6"
          },
          {
            "id": "TF-004",
            "statement": "CS can be loaded with a MOV instruction.",
            "answer": false,
            "correction": "MOV CS,R/M and POP CS are not allowed. CS can be read, as in MOV BX,CS, but not loaded that way; a far jump or a far return changes it.",
            "explanation": "The note on the segment register table states the restriction explicitly.",
            "difficulty": "Medium",
            "topic": "Segment registers",
            "source": "Lecture 8, Table 4-6"
          },
          {
            "id": "TF-005",
            "statement": "The immediate-to-accumulator form of ADD needs no operand byte, so ADD AX,4789H is three bytes long.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The template is 0000010 W followed directly by the data. With W = 1 the opcode byte is 05H and the constant follows as 89 47, giving 05 89 47.",
            "difficulty": "Medium",
            "topic": "ADD encoding",
            "source": "Lecture 8, ADD AX,4789H"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Take MOV DL,[DI+1] apart into its bytes and explain what each field does.",
            "modelAnswer": "The instruction is 8A 55 01. The first byte 8AH is 1000 1010: the six MOV opcode bits 100010, then D = 0 and W = 0, which says a byte flows from the REG operand into the R/M operand, so the memory location is the destination. The second byte 55H is 01 010 101: MOD = 01 says a one-byte displacement follows, REG = 010 is DL from Table 4-3 with W = 0, and R/M = 101 is DS:[DI] from Table 4-4. The last byte 01H is the displacement, sign-extended to sixteen bits.",
            "keyPoints": [
              "8A: MOV, D = 0, W = 0, so a byte goes to memory.",
              "MOD = 01 means one displacement byte.",
              "REG = 010 is DL; R/M = 101 is DS:[DI].",
              "01 is the displacement."
            ],
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV DL,[DI+1]"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the MOD field, its four values, and why the R/M field has two meanings.",
            "modelAnswer": "MOD is the first two bits of the MOD-REG-R/M byte. 00 means there is no displacement, 01 means an 8-bit sign-extended displacement follows, 10 means a 16-bit signed displacement follows, and 11 means the R/M field names a register rather than a memory operand. That last value is why the R/M field has two meanings: with MOD = 11 it is read from Table 4-3, the register table, and with 00, 01 or 10 it is read from Table 4-4, the memory addressing modes. One three-bit field, two tables, and MOD decides which one applies.",
            "keyPoints": [
              "MOD = 00 no displacement, 01 one sign-extended byte, 10 two signed bytes, 11 register.",
              "MOD = 11 makes R/M a register from Table 4-3.",
              "Otherwise R/M is a memory mode from Table 4-4.",
              "MOD also decides the instruction's length."
            ],
            "difficulty": "Medium",
            "topic": "The MOD field",
            "source": "Lecture 8, Table 4-1 and the two register tables"
          },
          {
            "id": "ORAL-003",
            "question": "How do you encode an immediate into a memory location? Use MOV WORD PTR [BX+1000H],1234H.",
            "modelAnswer": "The immediate-to-R/M template is 1100011 W followed by Mod 000 R/M and then the data, and here W = 1 because a word is written, so the opcode byte is 11000111, which is C7H. The second byte is MOD = 10 because the displacement 1000H needs two bytes, REG = 000 as the fixed marker of this template, and R/M = 111 which is DS:[BX] in Table 4-4, giving 1000 0111, which is 87H. Then come the two displacement bytes 00 10 for 1000H and the two immediate bytes 34 12 for 1234H, both low byte first. The whole instruction is C7 87 00 10 34 12.",
            "keyPoints": [
              "Template 1100011 W with the REG bits fixed at 000.",
              "W = 1 gives the opcode C7.",
              "MOD = 10 and R/M = 111 give 87, the DS:[BX] mode with a two-byte displacement.",
              "Displacement then immediate, each low byte first."
            ],
            "difficulty": "Hard",
            "topic": "Immediate to memory",
            "source": "Lecture 8, MOV WORD PTR [BX+1000H],1234H"
          },
          {
            "id": "ORAL-004",
            "question": "Why does ADD have three code templates while INC has one?",
            "modelAnswer": "ADD has three because its operand pairs are too different for one encoding: R/M with R, 000000 d W, covers a register or memory destination with a register source and uses d for the direction; immediate to R/M, 100000 s W, covers a constant destination that is not the accumulator and uses s for the size of the constant; and immediate to AC, 0000010 W, is a short form for adding a constant to the accumulator, which needs no operand byte at all. INC has a single operand, so there is no direction to choose and no second register to name: its template is 1111111 W followed by Mod 000 R/M, with the REG bits fixed, and INC AL comes out as FE C0.",
            "keyPoints": [
              "ADD: R/M with R, immediate to R/M, immediate to accumulator.",
              "d chooses direction, s chooses the constant's size.",
              "The accumulator form needs no operand byte.",
              "INC has one operand, so its REG bits are fixed at 000."
            ],
            "difficulty": "Hard",
            "topic": "ADD and INC encoding",
            "source": "Lecture 8, the ADD and INC slides"
          }
        ]
      }
    }
  },
  "computer-networks": {
    "slug": "computer-networks",
    "code": "CS",
    "name": "Computer Networks",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "What the Internet Is: Nuts and Bolts, Protocols, Delay and Layering",
        "demo": false,
        "source": "questions/computer-networks/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of these is the definition of a protocol given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "The physical medium that carries bits between a transmitter and a receiver"
              },
              {
                "label": "B",
                "text": "The format and order of messages exchanged among network entities, and the actions taken on message transmission and receipt"
              },
              {
                "label": "C",
                "text": "A reserved circuit between a source and a destination for the duration of a call"
              },
              {
                "label": "D",
                "text": "The table inside a router that maps header values to output links"
              }
            ],
            "answer": "B",
            "explanation": "The protocol slide defines a protocol as the format and order of messages sent and received among network entities, plus the actions taken on message transmission, receipt, or other events. Option D describes a forwarding table and option C describes circuit switching, which are mechanisms a protocol may use, not the definition.",
            "difficulty": "Easy",
            "topic": "What is a protocol",
            "source": "Chapter 1, slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "A host sends a 10 Kbit packet into a link whose transmission rate is 100 Mbps. What is the packet transmission delay?",
            "options": [
              {
                "label": "A",
                "text": "0.1 ms"
              },
              {
                "label": "B",
                "text": "1 ms"
              },
              {
                "label": "C",
                "text": "10 ms"
              },
              {
                "label": "D",
                "text": "100 ms"
              }
            ],
            "answer": "A",
            "explanation": "Transmission delay is L/R. With L = 10 000 bit and R = 100 000 000 bit/s, L/R = 0.0001 s, which is 0.1 ms. This is the one-hop numerical example on the store-and-forward slide.",
            "difficulty": "Easy",
            "topic": "Transmission delay",
            "source": "Chapter 1, slide 30"
          },
          {
            "id": "MCQ-003",
            "question": "On a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10% of the time, how many users can be served under circuit switching?",
            "options": [
              {
                "label": "A",
                "text": "10 users"
              },
              {
                "label": "B",
                "text": "35 users"
              },
              {
                "label": "C",
                "text": "100 users"
              },
              {
                "label": "D",
                "text": "1 user"
              }
            ],
            "answer": "A",
            "explanation": "Circuit switching reserves 100 Mb/s per user, so a 1 Gb/s link holds 10 circuits. Packet switching, by contrast, serves 35 users with a probability below 0.0004 that more than 10 are active at once.",
            "difficulty": "Easy",
            "topic": "Packet switching versus circuit switching",
            "source": "Chapter 1, slide 35"
          },
          {
            "id": "MCQ-004",
            "question": "Which delay term depends on the length of the physical link and the propagation speed in the medium?",
            "options": [
              {
                "label": "A",
                "text": "Processing delay"
              },
              {
                "label": "B",
                "text": "Queueing delay"
              },
              {
                "label": "C",
                "text": "Transmission delay"
              },
              {
                "label": "D",
                "text": "Propagation delay"
              }
            ],
            "answer": "D",
            "explanation": "Propagation delay is d/s, where d is the length of the physical link and s is the propagation speed, about 2 x 10^8 m/s. Transmission delay is L/R and depends on packet length and link rate, not on distance.",
            "difficulty": "Easy",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slide 49"
          },
          {
            "id": "MCQ-005",
            "question": "What does the traffic intensity La/R measure?",
            "options": [
              {
                "label": "A",
                "text": "The ratio of the bit arrival rate at a link to the link's bit service rate"
              },
              {
                "label": "B",
                "text": "The number of packets lost in a router's buffer"
              },
              {
                "label": "C",
                "text": "The time a bit takes to cross the link"
              },
              {
                "label": "D",
                "text": "The number of users a circuit-switched link can serve"
              }
            ],
            "answer": "A",
            "explanation": "L is the packet length, a the average arrival rate and R the link rate, so L times a over R is the arrival rate of bits divided by the service rate of bits. When it approaches 1 the average queueing delay becomes large, and above 1 the average delay is infinite.",
            "difficulty": "Medium",
            "topic": "Queueing delay",
            "source": "Chapter 1, slide 52"
          },
          {
            "id": "MCQ-006",
            "question": "In the traceroute output on the slides, what does a line ending in three stars (`* * *`) mean?",
            "options": [
              {
                "label": "A",
                "text": "The router is the destination"
              },
              {
                "label": "B",
                "text": "No response: the probe was lost or the router does not reply"
              },
              {
                "label": "C",
                "text": "The delay is below one millisecond"
              },
              {
                "label": "D",
                "text": "The packet was retransmitted by the previous node"
              }
            ],
            "answer": "B",
            "explanation": "The slide's footnote says a star means no response, either because the probe was lost or because the router does not reply. In the example this happens at hops 17 and 18, after which the destination at hop 19 still answers.",
            "difficulty": "Easy",
            "topic": "Real Internet delays and routes",
            "source": "Chapter 1, slide 54"
          },
          {
            "id": "MCQ-007",
            "question": "A server link runs at Rs = 100 Mbps and the client link at Rc = 10 Mbps. What is the average end-to-end throughput?",
            "options": [
              {
                "label": "A",
                "text": "110 Mbps"
              },
              {
                "label": "B",
                "text": "100 Mbps"
              },
              {
                "label": "C",
                "text": "10 Mbps"
              },
              {
                "label": "D",
                "text": "55 Mbps"
              }
            ],
            "answer": "C",
            "explanation": "The average end-to-end throughput is min(Rs, Rc). The slower link constrains the path, so it is 10 Mbps, and the client link is the bottleneck.",
            "difficulty": "Easy",
            "topic": "Throughput",
            "source": "Chapter 1, slide 57"
          },
          {
            "id": "MCQ-008",
            "question": "Which two layers are present in the ISO/OSI reference model but missing from the Internet protocol stack?",
            "options": [
              {
                "label": "A",
                "text": "Presentation and session"
              },
              {
                "label": "B",
                "text": "Transport and network"
              },
              {
                "label": "C",
                "text": "Link and physical"
              },
              {
                "label": "D",
                "text": "Application and transport"
              }
            ],
            "answer": "A",
            "explanation": "The OSI model has seven layers. The two the Internet stack does not have are presentation, which lets applications interpret the meaning of data such as encryption and compression, and session, which handles synchronisation, checkpointing and recovery. The slides note that if these services are needed they must be implemented in the application.",
            "difficulty": "Easy",
            "topic": "ISO/OSI reference model",
            "source": "Chapter 1, slide 77"
          },
          {
            "id": "MCQ-009",
            "question": "In encapsulation, what is the unit called after the network layer adds its header?",
            "options": [
              {
                "label": "A",
                "text": "Message"
              },
              {
                "label": "B",
                "text": "Segment"
              },
              {
                "label": "C",
                "text": "Datagram"
              },
              {
                "label": "D",
                "text": "Frame"
              }
            ],
            "answer": "C",
            "explanation": "The application message M becomes a transport segment Ht|M, the segment becomes a network datagram Hn|Ht|M, and the datagram becomes a link frame Hl|Hn|Ht|M. So the network layer produces the datagram.",
            "difficulty": "Easy",
            "topic": "Encapsulation",
            "source": "Chapter 1, slides 71 to 75"
          },
          {
            "id": "MCQ-010",
            "question": "Which access technology gives each subscriber a dedicated line to the central office rather than sharing the medium with neighbours?",
            "options": [
              {
                "label": "A",
                "text": "Cable with HFC"
              },
              {
                "label": "B",
                "text": "DSL"
              },
              {
                "label": "C",
                "text": "WiFi in the home"
              },
              {
                "label": "D",
                "text": "4G cellular"
              }
            ],
            "answer": "B",
            "explanation": "The DSL slide says voice and data are transmitted at different frequencies over a dedicated line to the central office, which is the difference from cable, where homes share the access network to the cable headend.",
            "difficulty": "Easy",
            "topic": "Access networks",
            "source": "Chapter 1, slides 15 and 16"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Forwarding is the global action of determining the source-to-destination paths taken by packets.",
            "answer": false,
            "correction": "Forwarding is the local action of moving an arriving packet from a router's input link to the appropriate output link; routing is the global action that determines the paths.",
            "explanation": "The two core functions slide separates them exactly this way: forwarding uses the destination address in the header and the local forwarding table, while routing runs algorithms that determine paths.",
            "difficulty": "Easy",
            "topic": "The network core",
            "source": "Chapter 1, slide 27"
          },
          {
            "id": "TF-002",
            "statement": "In store-and-forward packet switching, an entire packet must arrive at a router before it can be transmitted on the next link.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the definition given on the store-and-forward slide, and it is why the transmission delay L/R is incurred at every hop.",
            "difficulty": "Easy",
            "topic": "Packet switching",
            "source": "Chapter 1, slide 30"
          },
          {
            "id": "TF-003",
            "statement": "In FDM each call is allocated periodic time slots, and in TDM each call is allocated its own frequency band.",
            "answer": false,
            "correction": "In FDM each call is allocated its own frequency band; in TDM time is divided into slots and each call is allocated periodic slots.",
            "explanation": "The slide defines FDM as dividing optical or electromagnetic frequencies into narrow bands with one band per call, and TDM as dividing time into slots with each call getting periodic slots.",
            "difficulty": "Easy",
            "topic": "Circuit switching: FDM and TDM",
            "source": "Chapter 1, slide 34"
          },
          {
            "id": "TF-004",
            "statement": "When the traffic intensity La/R exceeds 1, the average queueing delay becomes infinite.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The queueing delay slide states that when La/R is greater than 1 more work arrives than can be serviced, so the average delay is infinite.",
            "difficulty": "Easy",
            "topic": "Queueing delay",
            "source": "Chapter 1, slide 52"
          },
          {
            "id": "TF-005",
            "statement": "Packet loss happens because bits in the packet are corrupted in transit.",
            "answer": false,
            "correction": "Packet loss happens when a packet arrives at a full buffer and is dropped for lack of space; the packet itself need not be corrupted.",
            "explanation": "The packet loss slide says the queue preceding a link has finite capacity and a packet arriving at a full queue is dropped. Corruption is a different failure, handled by the error check in processing delay.",
            "difficulty": "Medium",
            "topic": "Packet loss",
            "source": "Chapter 1, slide 55"
          },
          {
            "id": "TF-006",
            "statement": "The slides state that the Internet protocol stack includes the presentation and session layers.",
            "answer": false,
            "correction": "The Internet protocol stack does not include the presentation and session layers; if those services are needed they must be implemented in the application.",
            "explanation": "The OSI slide lists the two layers as \"not found in Internet protocol stack\" and says the Internet stack is missing them.",
            "difficulty": "Easy",
            "topic": "ISO/OSI reference model",
            "source": "Chapter 1, slide 77"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the four sources of packet delay and say which one varies with congestion.",
            "modelAnswer": "The nodal delay at a router is the sum of four terms. Processing delay is the time to check the packet for bit errors and determine its output link, typically under a microsecond. Queueing delay is the time the packet waits at the output link for its turn to be transmitted, and it depends on the congestion level of the router. Transmission delay is L over R, the time needed to push the whole packet onto the link. Propagation delay is d over s, the time for the signal to travel the length of the physical link at the speed of the medium. Queueing is the term that varies with congestion, and it is the only one that can grow without bound as the traffic intensity approaches one.",
            "keyPoints": [
              "d_nodal = d_proc + d_queue + d_trans + d_prop",
              "Processing: bit errors and output link, under a microsecond",
              "Queueing: depends on congestion, the varying term",
              "Transmission L/R and propagation d/s are different delays"
            ],
            "difficulty": "Medium",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slides 48 and 49"
          },
          {
            "id": "ORAL-002",
            "question": "Why is packet switching a better fit for bursty data than circuit switching, and what does it cost?",
            "modelAnswer": "Packet switching shares the network's resources on demand instead of reserving them. A bursty application has data to send only some of the time, so reserving a circuit for it wastes capacity whenever it is silent. The slides' example makes the gain concrete: on a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10 percent of the time, circuit switching serves 10 users while packet switching serves 35 with a probability below 0.0004 that more than 10 are active at once. The cost is that congestion becomes possible: packets can queue and be lost through buffer overflow, which is why protocols for reliable data transfer and congestion control are needed.",
            "keyPoints": [
              "Resource sharing instead of reservation",
              "No call setup, simpler",
              "10 users with circuits versus 35 users with packets in the slide's example",
              "The cost is congestion, delay and loss"
            ],
            "difficulty": "Medium",
            "topic": "Packet switching versus circuit switching",
            "source": "Chapter 1, slides 35 and 36"
          },
          {
            "id": "ORAL-003",
            "question": "Explain how the Internet is structured as a network of networks, and why it evolved that way.",
            "modelAnswer": "Hosts connect through access ISPs, and access ISPs must be interconnected so that any two hosts can exchange packets. Connecting every access ISP directly to every other would need on the order of N squared links, which does not scale. Connecting each access ISP to one global transit ISP works until competitors appear; the competitors then need to interconnect, which is what Internet exchange points and peering links provide. Regional ISPs arise to aggregate access networks, and content provider networks build their own infrastructure to bring content close to users and often bypass the tier-1 and regional ISPs. At the centre are a small number of well-connected tier-1 ISPs with national and international coverage.",
            "keyPoints": [
              "Access ISPs, then regional, then tier-1 ISPs",
              "O(N squared) direct interconnection does not scale",
              "IXPs and peering links interconnect competing ISPs",
              "Content provider networks bypass the hierarchy to reach users directly"
            ],
            "difficulty": "Medium",
            "topic": "Internet structure",
            "source": "Chapter 1, slides 37 to 45"
          },
          {
            "id": "ORAL-004",
            "question": "What is encapsulation, and how does it explain the difference between what a switch and a router must read?",
            "modelAnswer": "Encapsulation is each layer adding its own header to the data it receives from the layer above. The application message M becomes a transport segment Ht followed by M, the segment becomes a network datagram Hn followed by Ht followed by M, and the datagram becomes a link frame Hl followed by Hn followed by Ht followed by M. Because each layer treats the layer above's data as opaque payload, a link-layer switch only needs to read the link header Hl to forward a frame to the next hop, while a router must read the network header Hn to decide the next hop across the network. This is also why a layer can be changed without changing the layers above it.",
            "keyPoints": [
              "Each layer adds its own header: Ht, Hn, Hl",
              "The names: message, segment, datagram, frame",
              "Switch reads the link header; router reads the network header",
              "Opacity is what gives layering its modularity"
            ],
            "difficulty": "Medium",
            "topic": "Encapsulation",
            "source": "Chapter 1, slides 71 to 76"
          },
          {
            "id": "ORAL-005",
            "question": "What is the difference between transmission delay and propagation delay, and why does the lecture insist they are different?",
            "modelAnswer": "Transmission delay is the time needed to push an entire packet onto the link, and it equals L over R, the packet length in bits divided by the link's transmission rate. Propagation delay is the time for a signal to travel the length of the physical link, and it equals d over s, the link length divided by the propagation speed, about 2 times 10 to the 8 metres per second. They are different because one depends on the packet and the link rate while the other depends on distance and the medium. A short link at a low rate can have a large transmission delay and a small propagation delay, so treating them as one delay would give the wrong answer.",
            "keyPoints": [
              "Transmission delay L/R, from packet length and link rate",
              "Propagation delay d/s, from distance and medium speed",
              "One depends on the packet, the other on the distance",
              "The slides stress \"dtrans and dprop very different\""
            ],
            "difficulty": "Medium",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slides 49 and 50"
          },
          {
            "id": "ORAL-006",
            "question": "How does traceroute measure delay to each router along a path?",
            "modelAnswer": "Traceroute sends three packets for each hop, and each of those packets has a time-to-live field set to the hop number i. When the time-to-live reaches zero at router i, that router returns a packet to the sender, and the sender measures the interval between sending the probe and receiving the reply. Doing this for i equal to 1, 2, 3 and so on gives the delay to each router along the path in turn, three measurements per hop. A star in the output means no reply came back, either because the probe was lost or because the router does not answer.",
            "keyPoints": [
              "Three probes per hop",
              "Time-to-live set to the hop number",
              "The router returns a packet; the sender times the round trip",
              "A star means no response"
            ],
            "difficulty": "Medium",
            "topic": "Real Internet delays and routes",
            "source": "Chapter 1, slides 53 and 54"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Applications on the Internet: HTTP, Cookies, DNS, P2P and Sockets",
        "demo": false,
        "source": "questions/computer-networks/lecture-02.md",
        "counts": {
          "mcq": 11,
          "tf": 6,
          "oral": 6,
          "total": 23
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which identifier does a process need in order to receive messages?",
            "options": [
              {
                "label": "A",
                "text": "The IP address of its host only"
              },
              {
                "label": "B",
                "text": "A port number only"
              },
              {
                "label": "C",
                "text": "Both the IP address of the host and a port number"
              },
              {
                "label": "D",
                "text": "The MAC address of its network card"
              }
            ],
            "answer": "C",
            "explanation": "The slides say the identifier includes both the IP address and the port numbers associated with the process on that host, because many processes can run on the same host. HTTP servers use port 80 and mail servers port 25.",
            "difficulty": "Easy",
            "topic": "Addressing processes",
            "source": "Chapter 2, slide 10"
          },
          {
            "id": "MCQ-002",
            "question": "What is the response time for one object under non-persistent HTTP?",
            "options": [
              {
                "label": "A",
                "text": "One RTT plus file transmission time"
              },
              {
                "label": "B",
                "text": "Two RTTs plus file transmission time"
              },
              {
                "label": "C",
                "text": "Three RTTs plus file transmission time"
              },
              {
                "label": "D",
                "text": "File transmission time only"
              }
            ],
            "answer": "B",
            "explanation": "One RTT is needed to initiate the TCP connection and one RTT for the HTTP request and the first bytes of the response, and then the file is transmitted. The slide writes it as 2RTT + file transmission time.",
            "difficulty": "Easy",
            "topic": "Non-persistent HTTP",
            "source": "Chapter 2, slide 24"
          },
          {
            "id": "MCQ-003",
            "question": "Which transport service does UDP provide according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "Reliable transfer with flow control"
              },
              {
                "label": "B",
                "text": "Congestion control and timing guarantees"
              },
              {
                "label": "C",
                "text": "Unreliable data transfer with no reliability, flow control, congestion control, timing or security"
              },
              {
                "label": "D",
                "text": "Encrypted transfer with connection setup"
              }
            ],
            "answer": "C",
            "explanation": "The UDP slide lists what UDP does not provide: reliability, flow control, congestion control, timing, throughput guarantee, security and connection setup. It offers unreliable data transfer between the sending and receiving process.",
            "difficulty": "Easy",
            "topic": "Internet transport services",
            "source": "Chapter 2, slide 14"
          },
          {
            "id": "MCQ-004",
            "question": "In the cookie example, what does the server send in the first HTTP response so the browser will identify itself later?",
            "options": [
              {
                "label": "A",
                "text": "`cookie: 1678`"
              },
              {
                "label": "B",
                "text": "`set-cookie: 1678`"
              },
              {
                "label": "C",
                "text": "`If-modified-since: 1678`"
              },
              {
                "label": "D",
                "text": "`Host: 1678`"
              }
            ],
            "answer": "B",
            "explanation": "The server creates ID 1678 and returns it in the response header `set-cookie: 1678`. Later requests from that browser carry `cookie: 1678`, which the server uses for a cookie-specific action.",
            "difficulty": "Easy",
            "topic": "Cookies",
            "source": "Chapter 2, slide 34"
          },
          {
            "id": "MCQ-005",
            "question": "In the caching example, the access link runs at 1.54 Mbps and the average data rate to browsers is 1.50 Mbps. What is the access link utilisation?",
            "options": [
              {
                "label": "A",
                "text": "0.0097"
              },
              {
                "label": "B",
                "text": "0.58"
              },
              {
                "label": "C",
                "text": "0.97"
              },
              {
                "label": "D",
                "text": "1.54"
              }
            ],
            "answer": "C",
            "explanation": "Utilisation is the average data rate divided by the link rate: 1.50/1.54 = 0.97. That high utilisation is the problem the slide describes, because queueing delays grow at high utilisation. With a cache and a 0.4 hit rate, the rate over the link becomes 0.9 Mbps and utilisation falls to 0.58.",
            "difficulty": "Medium",
            "topic": "Web caches",
            "source": "Chapter 2, slides 44 and 47"
          },
          {
            "id": "MCQ-006",
            "question": "What does an HTTP response with status code 304 mean?",
            "options": [
              {
                "label": "A",
                "text": "The requested object was not found"
              },
              {
                "label": "B",
                "text": "The object has not been modified since the date in If-modified-since, so no object is sent"
              },
              {
                "label": "C",
                "text": "The object moved permanently to a new location"
              },
              {
                "label": "D",
                "text": "The request was not understood by the server"
              }
            ],
            "answer": "B",
            "explanation": "The conditional GET slide shows `HTTP/1.0 304 Not Modified` as the response when the browser-cached copy is up to date, and 200 OK with the data when the object has changed.",
            "difficulty": "Easy",
            "topic": "Conditional GET",
            "source": "Chapter 2, slide 48"
          },
          {
            "id": "MCQ-007",
            "question": "Which HTTP/2 change addresses head-of-line blocking?",
            "options": [
              {
                "label": "A",
                "text": "Dividing objects into frames and scheduling the frames"
              },
              {
                "label": "B",
                "text": "Removing status codes"
              },
              {
                "label": "C",
                "text": "Requiring a new TCP connection for every object"
              },
              {
                "label": "D",
                "text": "Sending objects strictly in the order requested"
              }
            ],
            "answer": "A",
            "explanation": "HTTP/2 divides objects into frames and schedules those frames so that small objects are not stuck behind a large one. The slide shows O2, O3 and O4 delivered quickly while O1 is slightly delayed.",
            "difficulty": "Easy",
            "topic": "HTTP/2",
            "source": "Chapter 2, slides 51 and 52"
          },
          {
            "id": "MCQ-008",
            "question": "Which DNS record type maps a domain to the hostname of its authoritative name server?",
            "options": [
              {
                "label": "A",
                "text": "A"
              },
              {
                "label": "B",
                "text": "NS"
              },
              {
                "label": "C",
                "text": "CNAME"
              },
              {
                "label": "D",
                "text": "MX"
              }
            ],
            "answer": "B",
            "explanation": "The record slide gives type=A as hostname to IP address, type=NS as domain to the hostname of the authoritative name server for that domain, type=CNAME as alias to canonical name, and type=MX as the name of the SMTP mail server.",
            "difficulty": "Easy",
            "topic": "DNS records",
            "source": "Chapter 2, slide 75"
          },
          {
            "id": "MCQ-009",
            "question": "In BitTorrent, which peers does a peer send chunks to under tit-for-tat?",
            "options": [
              {
                "label": "A",
                "text": "Every peer in the torrent"
              },
              {
                "label": "B",
                "text": "The four peers currently sending it chunks at the highest rate"
              },
              {
                "label": "C",
                "text": "The peers with the lowest upload rate"
              },
              {
                "label": "D",
                "text": "Only the tracker"
              }
            ],
            "answer": "B",
            "explanation": "The slide says Alice sends chunks to those four peers currently sending her chunks at the highest rate, and the others are choked. The top four are re-evaluated every 10 seconds, and every 30 seconds one more peer is optimistically unchoked.",
            "difficulty": "Easy",
            "topic": "BitTorrent",
            "source": "Chapter 2, slide 88"
          },
          {
            "id": "MCQ-010",
            "question": "Why does the TCP server call `accept()` instead of using its welcoming socket for the conversation?",
            "options": [
              {
                "label": "A",
                "text": "Because `accept()` returns a new socket for that particular client, so the welcoming socket stays free for other clients"
              },
              {
                "label": "B",
                "text": "Because TCP requires two connections per client"
              },
              {
                "label": "C",
                "text": "Because the welcoming socket cannot send data at all"
              },
              {
                "label": "D",
                "text": "Because `accept()` converts the socket from UDP to TCP"
              }
            ],
            "answer": "A",
            "explanation": "The slides say that when contacted by a client, the server TCP creates a new socket for the server process to communicate with that particular client, which allows the server to talk with multiple clients. The client's source port and IP address distinguish the clients.",
            "difficulty": "Medium",
            "topic": "Socket programming with TCP",
            "source": "Chapter 2, slides 112 and 113"
          },
          {
            "id": "MCQ-011",
            "question": "What does DASH put on the client side?",
            "options": [
              {
                "label": "A",
                "text": "The encoding of the video into chunks"
              },
              {
                "label": "B",
                "text": "The decision of when to request a chunk, at what rate, and from which server"
              },
              {
                "label": "C",
                "text": "The storage of all rate encodings in one file"
              },
              {
                "label": "D",
                "text": "The manifest file itself"
              }
            ],
            "answer": "B",
            "explanation": "The DASH slides say the intelligence is at the client: the client determines when to request a chunk so the buffer neither starves nor overflows, what encoding rate to request, and where to request it from. The server divides the video into chunks, encodes each at several rates, and provides a manifest.",
            "difficulty": "Easy",
            "topic": "Streaming multimedia",
            "source": "Chapter 2, slides 98 and 99"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In the peer-to-peer architecture there is an always-on server that peers contact.",
            "answer": false,
            "correction": "In the peer-to-peer architecture there is no always-on server; arbitrary end systems communicate directly, each requesting service from other peers and providing service in return.",
            "explanation": "The P2P slide states there is no always-on server, and lists self scalability and intermittent connectivity as its properties. The always-on server belongs to the client-server architecture.",
            "difficulty": "Easy",
            "topic": "Architectures",
            "source": "Chapter 2, slides 6 and 7"
          },
          {
            "id": "TF-002",
            "statement": "HTTP is a stateless protocol: the server maintains no information about past client requests.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The HTTP overview slide says HTTP is stateless, and notes that protocols which maintain state are complex because past history must be maintained and reconciled after a crash.",
            "difficulty": "Easy",
            "topic": "HTTP overview",
            "source": "Chapter 2, slide 20"
          },
          {
            "id": "TF-003",
            "statement": "SMTP is a pull protocol: the client pulls messages from the server.",
            "answer": false,
            "correction": "SMTP is a push protocol: the sending mail server pushes the message to the receiving mail server. HTTP is the pull protocol in the comparison.",
            "explanation": "The SMTP observations slide compares the two directly: HTTP is client pull, SMTP is client push.",
            "difficulty": "Easy",
            "topic": "SMTP",
            "source": "Chapter 2, slide 60"
          },
          {
            "id": "TF-004",
            "statement": "In an iterated DNS query, the contacted server replies with the name of the server to contact next.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The iterated query slide defines it that way: the contacted server replies with the name of the server to contact, saying it does not know the name but the requester should ask that server.",
            "difficulty": "Easy",
            "topic": "DNS resolution",
            "source": "Chapter 2, slide 72"
          },
          {
            "id": "TF-005",
            "statement": "In P2P file distribution, the minimum distribution time grows linearly with the number of peers, just as it does in client-server.",
            "answer": false,
            "correction": "The P2P time stays nearly flat as the number of peers grows, because each peer adds upload capacity as well as demand. It is the client-server time that grows linearly in N.",
            "explanation": "The comparison graph shows the client-server curve rising linearly and the P2P curve levelling off. The P2P formula has NF in the numerator but also the sum of peer upload rates in the denominator.",
            "difficulty": "Medium",
            "topic": "File distribution",
            "source": "Chapter 2, slides 83 to 85"
          },
          {
            "id": "TF-006",
            "statement": "With UDP sockets the client must attach the server address to every datagram it sends.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The UDP slide says there is no connection and the sender explicitly attaches the IP destination address and port number to each packet. The TCP client, by contrast, connects once and then sends without an address.",
            "difficulty": "Easy",
            "topic": "Socket programming with UDP",
            "source": "Chapter 2, slide 108"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain what a cookie is made of and how the four components work together to keep state.",
            "modelAnswer": "A cookie has four components: a cookie header line in the HTTP response message, a cookie header line in the next HTTP request message, a cookie file kept on the user's host and managed by the browser, and a back-end database at the web site. When the first request arrives, the site creates a unique identifier, stores an entry for it in its database, and returns it in the response with set-cookie. The browser writes it into its cookie file and includes it in every later request to that site. The server reads the identifier, looks up its entry, and performs a cookie-specific action. That is how a stateless protocol supports multi-step transactions such as a shopping cart or an authenticated session.",
            "keyPoints": [
              "Set-cookie in the response, cookie in later requests",
              "A cookie file on the client, a database on the server",
              "State is carried in the messages, not held at the protocol endpoints",
              "Used for authorization, carts, recommendations and session state"
            ],
            "difficulty": "Medium",
            "topic": "Cookies",
            "source": "Chapter 2, slides 32 to 35"
          },
          {
            "id": "ORAL-002",
            "question": "Walk through the caching example and say whether a cache or a faster link is the better answer.",
            "modelAnswer": "The institution has a 1.54 Mbps access link, a 2 second RTT to the origin server, objects of 100 Kbit and 15 requests per second, so the average data rate is 1.50 Mbps and the access link runs at 0.97 utilisation. At that utilisation queueing delays become large, and the end-to-end delay is 2 seconds plus minutes. Buying a 154 Mbps link drops utilisation to 0.0097 and the delay to milliseconds, but the link is expensive. Installing a cache is cheap: with a hit rate of 0.4, only 60 percent of requests reach the origin, so the rate over the access link is 0.6 times 1.50, which is 0.9 Mbps, and utilisation is 0.9 divided by 1.54, which is 0.58, low enough that queueing is milliseconds. The average end-to-end delay becomes 0.6 times 2.01 plus 0.4 times about a millisecond, roughly 1.2 seconds, which is better than the fast link and cheaper.",
            "keyPoints": [
              "1.50/1.54 = 0.97 utilisation is the problem",
              "Faster link: 0.0097 utilisation, expensive",
              "Cache with 0.4 hit rate: 0.58 utilisation, cheap",
              "Average delay about 1.2 s, better than the fast link"
            ],
            "difficulty": "Hard",
            "topic": "Web caches",
            "source": "Chapter 2, slides 44 to 47"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the DNS hierarchy and explain the difference between an iterated and a recursive query.",
            "modelAnswer": "DNS is a distributed hierarchical database. At the top are the root name servers, the contact of last resort for names that cannot be resolved; then the top-level domain servers responsible for .com, .org, .edu and the country domains; then the authoritative servers of each organisation, which hold the actual hostname-to-IP mappings. A host sends its query to its local DNS server, which does not strictly belong to the hierarchy. In an iterated query that local server asks each level in turn and each reply names the next server to contact, so the local server does the walking. In a recursive query the contacted server takes on the work of resolution itself and returns the final answer, which places the load on the upper levels of the hierarchy. Caching in any of these servers shortens both, until the record's TTL expires.",
            "keyPoints": [
              "Root, top-level domain, authoritative servers, plus the local DNS server",
              "Iterated: each reply names the next server to ask",
              "Recursive: the contacted server resolves the name itself",
              "Caching with TTL shortens resolution but can be stale"
            ],
            "difficulty": "Medium",
            "topic": "DNS",
            "source": "Chapter 2, slides 64 to 74"
          },
          {
            "id": "ORAL-004",
            "question": "Why is P2P file distribution faster than client-server as N grows, and what does BitTorrent's tit-for-tat add?",
            "modelAnswer": "In client-server the server must upload N copies, so the distribution time is at least NF over us and grows linearly with N. In P2P the server uploads only one copy, and although the peers together must download NF bits, they also together provide upload capacity, so the bound is NF over us plus the sum of the peers' upload rates. The numerator grows with N and so does the denominator, because each new peer brings capacity as well as demand, which is why the P2P curve stays nearly flat. Tit-for-tat adds the incentive that makes peers actually contribute: a peer sends chunks to the four peers sending to it at the highest rate and chokes the rest, re-evaluating every 10 seconds, and every 30 seconds it optimistically unchokes a random peer so that newcomers can join the top four. A higher upload rate therefore buys better trading partners and a faster download.",
            "keyPoints": [
              "Client-server: NF/us, linear in N",
              "P2P: NF/(us + sum ui), so capacity grows with N",
              "Tit-for-tat: send to the top four uploaders, choke the rest",
              "Re-evaluate every 10 s, optimistic unchoke every 30 s"
            ],
            "difficulty": "Medium",
            "topic": "P2P and BitTorrent",
            "source": "Chapter 2, slides 82 to 89"
          },
          {
            "id": "ORAL-005",
            "question": "Compare the UDP and TCP client-server socket interactions from the slides.",
            "modelAnswer": "With UDP there is no connection. The server creates a datagram socket, binds it to a port, and then loops on recvfrom, which returns both the message and the client's address; it replies with sendto to that address. The client creates a datagram socket, reads a line, and sends it with sendto, attaching the server name and port every time, then receives the reply and closes. With TCP the server creates a welcoming socket, binds it and listens, then loops on accept; accept returns a new socket for that particular client, and the conversation happens on that socket, so the welcoming socket stays free for others. The client creates a stream socket, connects once to the server's address and port, and then just sends and receives bytes without attaching an address, because the connection already identifies the other end.",
            "keyPoints": [
              "UDP: no connection, address attached to each datagram, address learned from recvfrom",
              "TCP: connect once, then a byte stream",
              "TCP server: welcoming socket plus a new socket per client from accept",
              "Both examples uppercase a line and send it back"
            ],
            "difficulty": "Medium",
            "topic": "Socket programming",
            "source": "Chapter 2, slides 108 to 115"
          },
          {
            "id": "ORAL-006",
            "question": "What problem does playout buffering solve in streaming stored video?",
            "modelAnswer": "Streaming stored video has a continuous playout constraint: during playout the timing must match the original timing, but network delays vary from moment to moment, which is jitter. If the client played each frame as it arrived, jitter would show up as stutter. The client therefore buffers received video and starts playout after a delay, so that the buffer can absorb the variation in arrival times while playout continues at the constant encoded rate. The cost is that extra initial delay, and the benefit is smooth playback as long as the buffer never empties.",
            "keyPoints": [
              "Continuous playout constraint versus variable network delay (jitter)",
              "Client-side buffer plus playout delay",
              "Trade: added start-up delay for smooth playback",
              "Streaming = encoding + DASH + playout buffering"
            ],
            "difficulty": "Medium",
            "topic": "Video streaming",
            "source": "Chapter 2, slides 95 to 99"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "The Transport Layer: Multiplexing, Reliable Transfer, TCP and Congestion",
        "demo": false,
        "source": "questions/computer-networks/lecture-03.md",
        "counts": {
          "mcq": 11,
          "tf": 6,
          "oral": 6,
          "total": 23
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which fields does TCP use to demultiplex an arriving segment to the correct socket?",
            "options": [
              {
                "label": "A",
                "text": "The destination port number only"
              },
              {
                "label": "B",
                "text": "The source and destination IP addresses and port numbers"
              },
              {
                "label": "C",
                "text": "The sequence number and acknowledgement number"
              },
              {
                "label": "D",
                "text": "The checksum and the receive window"
              }
            ],
            "answer": "B",
            "explanation": "The slides say a TCP socket is identified by the 4-tuple of source IP address, source port number, destination IP address and destination port number, and the receiver uses all four values. UDP, by contrast, uses the destination port only.",
            "difficulty": "Easy",
            "topic": "Connection-oriented demultiplexing",
            "source": "Chapter 3, slides 25 to 27"
          },
          {
            "id": "MCQ-002",
            "question": "What does the UDP checksum field contain?",
            "options": [
              {
                "label": "A",
                "text": "The length of the segment in bytes"
              },
              {
                "label": "B",
                "text": "The one's complement sum of the segment's contents treated as 16-bit integers"
              },
              {
                "label": "C",
                "text": "The destination port number"
              },
              {
                "label": "D",
                "text": "A sequence number for the datagram"
              }
            ],
            "answer": "B",
            "explanation": "The Internet checksum slide says the sender treats the contents of the UDP segment, including header fields and IP addresses, as a sequence of 16-bit integers and puts the one's complement sum in the checksum field.",
            "difficulty": "Easy",
            "topic": "UDP checksum",
            "source": "Chapter 3, slides 36 to 38"
          },
          {
            "id": "MCQ-003",
            "question": "What is the fatal flaw of rdt2.0?",
            "options": [
              {
                "label": "A",
                "text": "It has no checksum"
              },
              {
                "label": "B",
                "text": "It cannot handle a corrupted ACK or NAK"
              },
              {
                "label": "C",
                "text": "It sends more than one packet at a time"
              },
              {
                "label": "D",
                "text": "It has no timer"
              }
            ],
            "answer": "B",
            "explanation": "If the ACK or NAK is corrupted the sender does not know what happened at the receiver, and it cannot simply retransmit because that may duplicate a packet the receiver already delivered. rdt2.1 fixes this with sequence numbers.",
            "difficulty": "Easy",
            "topic": "rdt2.0",
            "source": "Chapter 3, slide 55"
          },
          {
            "id": "MCQ-004",
            "question": "In Go-Back-N, what does the sender do on timeout(n)?",
            "options": [
              {
                "label": "A",
                "text": "Retransmits only packet n"
              },
              {
                "label": "B",
                "text": "Retransmits packet n and all higher sequence number packets in the window"
              },
              {
                "label": "C",
                "text": "Retransmits nothing and waits for a duplicate ACK"
              },
              {
                "label": "D",
                "text": "Retransmits the whole file"
              }
            ],
            "answer": "B",
            "explanation": "The Go-Back-N sender slide states that timeout(n) retransmits packet n and all higher sequence number packets in the window. Selective Repeat, by contrast, retransmits only the single packet whose timer expired.",
            "difficulty": "Easy",
            "topic": "Go-Back-N",
            "source": "Chapter 3, slide 72"
          },
          {
            "id": "MCQ-005",
            "question": "What does the TCP acknowledgement number contain?",
            "options": [
              {
                "label": "A",
                "text": "The sequence number of the last byte received"
              },
              {
                "label": "B",
                "text": "The sequence number of the next byte expected from the other side"
              },
              {
                "label": "C",
                "text": "The number of bytes in the receive buffer"
              },
              {
                "label": "D",
                "text": "The number of segments received so far"
              }
            ],
            "answer": "B",
            "explanation": "The slides say the acknowledgement number is the seq # of the next byte expected from the other side, and that TCP ACKs are cumulative. The sequence number, by contrast, counts bytes of data into the byte stream.",
            "difficulty": "Easy",
            "topic": "TCP sequence numbers and ACKs",
            "source": "Chapter 3, slide 84"
          },
          {
            "id": "MCQ-006",
            "question": "With EstimatedRTT = 100 ms and DevRTT = 10 ms, what is the TCP timeout interval?",
            "options": [
              {
                "label": "A",
                "text": "100 ms"
              },
              {
                "label": "B",
                "text": "110 ms"
              },
              {
                "label": "C",
                "text": "140 ms"
              },
              {
                "label": "D",
                "text": "400 ms"
              }
            ],
            "answer": "C",
            "explanation": "TimeoutInterval = EstimatedRTT + 4 times DevRTT, so 100 + 4(10) = 140 ms. The safety margin grows with the variation in the RTT estimate.",
            "difficulty": "Medium",
            "topic": "TCP timeout",
            "source": "Chapter 3, slide 88"
          },
          {
            "id": "MCQ-007",
            "question": "What triggers TCP fast retransmit?",
            "options": [
              {
                "label": "A",
                "text": "A timeout on the oldest unacknowledged segment"
              },
              {
                "label": "B",
                "text": "Receipt of three additional ACKs for the same data"
              },
              {
                "label": "C",
                "text": "A zero receive window"
              },
              {
                "label": "D",
                "text": "A SYN segment arriving out of order"
              }
            ],
            "answer": "B",
            "explanation": "The fast retransmit slide says that if the sender receives three additional ACKs for the same data (triple duplicate ACKs), it resends the unacknowledged segment with the smallest sequence number without waiting for the timer.",
            "difficulty": "Easy",
            "topic": "TCP fast retransmit",
            "source": "Chapter 3, slide 93"
          },
          {
            "id": "MCQ-008",
            "question": "What does the rwnd field in the TCP header advertise?",
            "options": [
              {
                "label": "A",
                "text": "The congestion window the sender should use"
              },
              {
                "label": "B",
                "text": "The number of bytes the receiver is willing to accept, based on free buffer space"
              },
              {
                "label": "C",
                "text": "The maximum segment size"
              },
              {
                "label": "D",
                "text": "The number of retransmissions allowed"
              }
            ],
            "answer": "B",
            "explanation": "The flow control slides say the receiver advertises free buffer space in the rwnd field, and the sender limits unacknowledged in-flight data to the received rwnd, which guarantees the receive buffer will not overflow.",
            "difficulty": "Easy",
            "topic": "TCP flow control",
            "source": "Chapter 3, slide 99"
          },
          {
            "id": "MCQ-009",
            "question": "How does TCP Tahoe react to a loss detected by timeout?",
            "options": [
              {
                "label": "A",
                "text": "It cuts cwnd in half"
              },
              {
                "label": "B",
                "text": "It cuts cwnd to 1 MSS"
              },
              {
                "label": "C",
                "text": "It keeps cwnd unchanged"
              },
              {
                "label": "D",
                "text": "It doubles cwnd"
              }
            ],
            "answer": "B",
            "explanation": "The AIMD slide says the sending rate is cut in half on loss detected by triple duplicate ACK (TCP Reno) and cut to 1 MSS when loss is detected by timeout (TCP Tahoe).",
            "difficulty": "Easy",
            "topic": "TCP congestion control",
            "source": "Chapter 3, slide 125"
          },
          {
            "id": "MCQ-010",
            "question": "How many round trips does QUIC need to establish reliability, congestion control, authentication and encryption state?",
            "options": [
              {
                "label": "A",
                "text": "One"
              },
              {
                "label": "B",
                "text": "Two serial handshakes"
              },
              {
                "label": "C",
                "text": "Three"
              },
              {
                "label": "D",
                "text": "None"
              }
            ],
            "answer": "A",
            "explanation": "The QUIC slides say connection establishment sets up reliability, congestion control, authentication, encryption and state in one RTT, compared with HTTP over TCP which needs a TCP handshake followed by a TLS handshake, two serial handshakes.",
            "difficulty": "Easy",
            "topic": "QUIC",
            "source": "Chapter 3, slides 143 and 144"
          },
          {
            "id": "MCQ-011",
            "question": "What is the utilization of stop-and-wait on a 1 Gbps link with a 15 ms propagation delay and 8000-bit packets?",
            "options": [
              {
                "label": "A",
                "text": "About 0.027 percent"
              },
              {
                "label": "B",
                "text": "About 27 percent"
              },
              {
                "label": "C",
                "text": "About 2.7 percent"
              },
              {
                "label": "D",
                "text": "About 100 percent"
              }
            ],
            "answer": "A",
            "explanation": "Transmission time is 8000/10^9 = 8 microseconds and the round trip is 30 ms, so utilization is about 0.008/30.008, which is 0.00027 or 0.027 percent. The slides use this number to conclude that rdt3.0's performance stinks.",
            "difficulty": "Medium",
            "topic": "Stop-and-wait performance",
            "source": "Chapter 3, slides 67 to 69"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "UDP demultiplexes arriving segments using the destination port number only.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The summary slide states that UDP demultiplexing uses the destination port number only, so datagrams with the same destination port but different source addresses go to the same socket.",
            "difficulty": "Easy",
            "topic": "Multiplexing and demultiplexing",
            "source": "Chapter 3, slides 23 and 27"
          },
          {
            "id": "TF-002",
            "statement": "In rdt2.2 the receiver sends a NAK when a packet arrives corrupted.",
            "answer": false,
            "correction": "rdt2.2 is NAK-free: instead of a NAK the receiver sends an ACK for the last packet received correctly, including its sequence number, and a duplicate ACK at the sender causes a retransmission.",
            "explanation": "The rdt2.2 slide says it has the same functionality as rdt2.1 using ACKs only, and that TCP uses this approach to be NAK-free.",
            "difficulty": "Easy",
            "topic": "rdt2.2",
            "source": "Chapter 3, slide 59"
          },
          {
            "id": "TF-003",
            "statement": "Selective Repeat retransmits only the packet whose timer expired.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The Selective Repeat slide says the sender maintains a timer for each unacknowledged packet and on timeout retransmits the single unacknowledged packet associated with that timeout.",
            "difficulty": "Easy",
            "topic": "Selective Repeat",
            "source": "Chapter 3, slide 75"
          },
          {
            "id": "TF-004",
            "statement": "TCP acknowledgements are cumulative.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The TCP overview lists cumulative ACKs, and the sequence and ACK slide shows an ACK covering an earlier lost ACK: a cumulative ACK for 120 covers the earlier data.",
            "difficulty": "Easy",
            "topic": "TCP overview",
            "source": "Chapter 3, slides 82 and 92"
          },
          {
            "id": "TF-005",
            "statement": "Congestion control and flow control are the same thing.",
            "answer": false,
            "correction": "Flow control is about one sender being too fast for one receiver; congestion control is about too many senders sending too fast for the network.",
            "explanation": "The congestion slide draws the distinction directly: congestion control is too many senders, sending too fast, while flow control is one sender too fast for one receiver.",
            "difficulty": "Easy",
            "topic": "Congestion",
            "source": "Chapter 3, slide 110"
          },
          {
            "id": "TF-006",
            "statement": "The TCP three-way handshake lets the client send data in the third segment.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The three-way handshake slide says the third segment, the ACK for the SYNACK, may contain client-to-server data.",
            "difficulty": "Medium",
            "topic": "TCP connection management",
            "source": "Chapter 3, slide 106"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain how rdt2.0 evolves into rdt3.0, and why each step is needed.",
            "modelAnswer": "rdt2.0 handles a channel that can corrupt bits. It uses a checksum to detect corruption, ACKs and NAKs for feedback, and stop-and-wait so only one packet is in flight. Its fatal flaw is that the ACK or NAK itself can be corrupted, leaving the sender unable to tell what the receiver did; it cannot just retransmit, because that may duplicate a packet already delivered. rdt2.1 adds a sequence number of 0 or 1 to each packet and each acknowledgement so the receiver can detect duplicates, at the cost of twice as many states, since each side must remember which sequence number it expects. rdt2.2 removes the NAK by acknowledging the sequence number of the last correctly received packet, so a duplicate ACK acts as a NAK. rdt3.0 then assumes the channel can also lose packets: it adds a timer, and the sender retransmits if no ACK arrives in a reasonable time, with the sequence numbers handling the duplicates a premature timeout can create.",
            "keyPoints": [
              "rdt2.0: checksum, ACK/NAK, stop-and-wait",
              "Flaw: corrupted feedback is ambiguous",
              "rdt2.1: sequence numbers and duplicate detection",
              "rdt2.2: ACK-only, NAK-free",
              "rdt3.0: timers for loss"
            ],
            "difficulty": "Medium",
            "topic": "Reliable data transfer",
            "source": "Chapter 3, slides 49 to 64"
          },
          {
            "id": "ORAL-002",
            "question": "Compare Go-Back-N and Selective Repeat, and explain the window-size requirement in Selective Repeat.",
            "modelAnswer": "Both protocols pipeline, keeping a window of up to N consecutive sequence numbers, and both need a larger sequence number space than stop-and-wait. Go-Back-N uses cumulative acknowledgements and a single timer for the oldest in-flight packet; on a timeout it retransmits that packet and every higher packet in the window, and the receiver only acknowledges the highest in-order packet, discarding or buffering out-of-order ones. Selective Repeat acknowledges each correctly received packet individually, keeps a timer per packet, buffers out-of-order packets, and on a timeout resends only the missing packet, so it does not waste bandwidth. The cost is more state, and it needs a sequence number space at least twice the window size: with four sequence numbers and a window of three, the slides show a retransmitted packet being accepted as a new one, because the receiver cannot tell the old copy from a new packet.",
            "keyPoints": [
              "Both use a window of N and pipeline",
              "GBN: cumulative ACKs, one timer, resends n and above",
              "SR: individual ACKs, per-packet timers, resends only n",
              "SR needs sequence space larger than the window"
            ],
            "difficulty": "Hard",
            "topic": "Pipelined protocols",
            "source": "Chapter 3, slides 72 to 80"
          },
          {
            "id": "ORAL-003",
            "question": "How does TCP estimate the round-trip time and choose its timeout?",
            "modelAnswer": "TCP measures SampleRTT as the time from transmitting a segment to receiving its acknowledgement, ignoring retransmissions. Because SampleRTT varies, TCP keeps an exponential weighted moving average, EstimatedRTT, updated as (1 minus alpha) times the old estimate plus alpha times the new sample, with alpha typically 0.125, so the influence of past samples decays exponentially. It also keeps DevRTT, an EWMA of the absolute difference between SampleRTT and EstimatedRTT, with beta typically 0.25. The timeout interval is EstimatedRTT plus four times DevRTT: the estimate plus a safety margin that grows when the RTT is varying a lot, so TCP does not retransmit prematurely.",
            "keyPoints": [
              "SampleRTT, retransmissions ignored",
              "EstimatedRTT is an EWMA with alpha 0.125",
              "DevRTT is an EWMA of the deviation, beta 0.25",
              "TimeoutInterval = EstimatedRTT + 4 DevRTT"
            ],
            "difficulty": "Medium",
            "topic": "TCP timeout",
            "source": "Chapter 3, slides 86 to 88"
          },
          {
            "id": "ORAL-004",
            "question": "Explain how TCP's congestion control works from connection start to steady state.",
            "modelAnswer": "TCP starts in slow start with cwnd = 1 MSS and doubles cwnd every RTT, so the rate grows exponentially until it reaches ssthresh. From then on it is in congestion avoidance and increases cwnd linearly, by about one MSS per RTT. On a loss event it reacts multiplicatively: a timeout sets ssthresh to half of cwnd and cwnd to 1 MSS, while three duplicate ACKs set ssthresh to half of cwnd and cwnd to ssthresh plus three and retransmit the missing segment immediately, which is fast retransmit. The result is the AIMD sawtooth, rising linearly and dropping at each loss, which probes for available bandwidth and has been shown to optimise flow rates network-wide and to be stable.",
            "keyPoints": [
              "Slow start: cwnd = 1 MSS, doubling every RTT",
              "Switch to linear at ssthresh",
              "Multiplicative decrease on loss: half on triple duplicate ACK, 1 MSS on timeout",
              "AIMD produces the sawtooth and is stable"
            ],
            "difficulty": "Medium",
            "topic": "TCP congestion control",
            "source": "Chapter 3, slides 124 to 129"
          },
          {
            "id": "ORAL-005",
            "question": "Why is a two-way handshake not enough, and what does the third message add?",
            "modelAnswer": "A two-way handshake fails because the network has variable delays, retransmitted messages after loss, and reordering, and neither side can see the other. The slides show two failures: a half-open connection, where the server keeps state for a client that has already terminated after a retransmitted request, and a case where duplicate data is accepted. The third message of the three-way handshake fixes this. The client sends a SYN with its initial sequence number x, the server replies with a SYNACK carrying its own initial sequence number y and acknowledging x+1, and the client acknowledges y+1. Now each side knows the other's initial sequence number has arrived and that the other is live, and the third segment may already carry data.",
            "keyPoints": [
              "Two-way fails: variable delay, retransmission, reordering, no visibility",
              "Failures: half-open connection, duplicate data accepted",
              "Three-way: SYN, SYNACK, ACK",
              "Third segment can carry data"
            ],
            "difficulty": "Medium",
            "topic": "TCP connection management",
            "source": "Chapter 3, slides 102 to 108"
          },
          {
            "id": "ORAL-006",
            "question": "What are the costs of congestion, and how do end-end and network-assisted control differ?",
            "modelAnswer": "Congestion means too many sources sending too much data too fast. Its costs build up in the slides' three scenarios: with infinite buffers, delay grows as the arrival rate approaches capacity; with finite buffers, retransmissions and unneeded duplicates waste capacity and lower the achievable throughput; and with multi-hop paths, a packet dropped downstream has already consumed upstream transmission capacity and buffering, so that work is wasted. End-end congestion control, which TCP uses, gets no explicit feedback from the network and infers congestion from observed loss or delay. Network-assisted control has routers give direct feedback to the hosts, either indicating the congestion level or explicitly setting a sending rate, as with TCP ECN, ATM and DECbit.",
            "keyPoints": [
              "Costs: delay, loss, wasted retransmissions, wasted upstream capacity",
              "End-end: infer from loss or delay, no explicit feedback",
              "Network-assisted: routers signal congestion, e.g. ECN",
              "TCP uses AIMD as its end-end approach"
            ],
            "difficulty": "Medium",
            "topic": "Congestion control",
            "source": "Chapter 3, slides 110 to 122"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "The Network Layer, Data Plane: Routers, IP, NAT and Generalized Forwarding",
        "demo": false,
        "source": "questions/computer-networks/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of these is a function of the data plane rather than the control plane?",
            "options": [
              {
                "label": "A",
                "text": "Running a routing algorithm that computes paths across the network"
              },
              {
                "label": "B",
                "text": "Deciding, for each arriving datagram, which output port it goes to"
              },
              {
                "label": "C",
                "text": "Installing forwarding tables from a remote controller"
              },
              {
                "label": "D",
                "text": "Deciding the route from source host to destination host"
              }
            ],
            "answer": "B",
            "explanation": "The slides define the data plane as the local, per-router function that determines how a datagram arriving on an input port is forwarded to an output port, working in nanoseconds. Routing algorithms, remote controllers and end-to-end path decisions are control-plane functions working in milliseconds.",
            "difficulty": "Easy",
            "topic": "Data plane and control plane",
            "source": "Chapter 4, slide 6"
          },
          {
            "id": "MCQ-002",
            "question": "What does longest prefix matching do?",
            "options": [
              {
                "label": "A",
                "text": "Uses the longest address prefix that matches the destination address"
              },
              {
                "label": "B",
                "text": "Uses the first entry in the forwarding table"
              },
              {
                "label": "C",
                "text": "Uses the shortest matching prefix"
              },
              {
                "label": "D",
                "text": "Matches the whole 32-bit address exactly"
              }
            ],
            "answer": "A",
            "explanation": "The slide defines it directly: when looking for the forwarding table entry for a given destination address, use the longest address prefix that matches the destination address. It is what handles ranges that do not divide up neatly.",
            "difficulty": "Easy",
            "topic": "Longest prefix matching",
            "source": "Chapter 4, slides 18 and 19"
          },
          {
            "id": "MCQ-003",
            "question": "What is head-of-line blocking?",
            "options": [
              {
                "label": "A",
                "text": "A packet at the front of a queue preventing the packets behind it from moving forward"
              },
              {
                "label": "B",
                "text": "A packet being dropped because the buffer is full"
              },
              {
                "label": "C",
                "text": "A routing loop between two routers"
              },
              {
                "label": "D",
                "text": "A link being slower than the switch fabric"
              }
            ],
            "answer": "A",
            "explanation": "The input port queuing slide defines HOL blocking as a queued datagram at the front of a queue preventing others in the queue from moving forward, even when their own output ports are free.",
            "difficulty": "Easy",
            "topic": "Input port queuing",
            "source": "Chapter 4, slide 30"
          },
          {
            "id": "MCQ-004",
            "question": "Which scheduling policy gives each class a share of service proportional to a weight, providing a minimum bandwidth guarantee per class?",
            "options": [
              {
                "label": "A",
                "text": "FCFS"
              },
              {
                "label": "B",
                "text": "Priority scheduling"
              },
              {
                "label": "C",
                "text": "Round robin"
              },
              {
                "label": "D",
                "text": "Weighted fair queueing"
              }
            ],
            "answer": "D",
            "explanation": "The WFQ slide says each class has a weight wi and receives a weighted amount of service in each cycle, which gives a minimum bandwidth guarantee per traffic class. Round robin sends one complete packet from each class in turn, without weights.",
            "difficulty": "Easy",
            "topic": "Packet scheduling",
            "source": "Chapter 4, slide 38"
          },
          {
            "id": "MCQ-005",
            "question": "In an IPv4 datagram, which field is decremented at each router and used by traceroute?",
            "options": [
              {
                "label": "A",
                "text": "The fragment offset"
              },
              {
                "label": "B",
                "text": "The time to live"
              },
              {
                "label": "C",
                "text": "The header checksum"
              },
              {
                "label": "D",
                "text": "The type of service"
              }
            ],
            "answer": "B",
            "explanation": "The IP datagram format slide labels the time to live as the remaining max hops, decremented at each router. The earlier chapter's traceroute works by setting it to each hop number in turn.",
            "difficulty": "Easy",
            "topic": "IP datagram format",
            "source": "Chapter 4, slide 44"
          },
          {
            "id": "MCQ-006",
            "question": "What is a subnet, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "All the hosts in one building"
              },
              {
                "label": "B",
                "text": "Device interfaces that can physically reach each other without passing through an intervening router"
              },
              {
                "label": "C",
                "text": "Any group of addresses with the same first octet"
              },
              {
                "label": "D",
                "text": "The set of routers in one ISP"
              }
            ],
            "answer": "B",
            "explanation": "The subnet slide defines a subnet as device interfaces that can physically reach each other without passing through an intervening router, and gives the recipe: detach each interface, and each isolated network is a subnet.",
            "difficulty": "Easy",
            "topic": "Subnets",
            "source": "Chapter 4, slide 48"
          },
          {
            "id": "MCQ-007",
            "question": "How does 200.23.16.0/23 differ from 200.23.16.0/20?",
            "options": [
              {
                "label": "A",
                "text": "The /23 has a longer subnet portion, so fewer host addresses"
              },
              {
                "label": "B",
                "text": "The /23 has a shorter subnet portion"
              },
              {
                "label": "C",
                "text": "They are the same block"
              },
              {
                "label": "D",
                "text": "The /23 is an IPv6 address"
              }
            ],
            "answer": "A",
            "explanation": "In CIDR the number after the slash is the number of bits in the subnet portion. /23 means 23 subnet bits, leaving 9 host bits, while /20 leaves 12 host bits, so the /23 is the smaller block.",
            "difficulty": "Medium",
            "topic": "CIDR",
            "source": "Chapter 4, slides 51 and 59"
          },
          {
            "id": "MCQ-008",
            "question": "What does the NAT router change in an outgoing datagram?",
            "options": [
              {
                "label": "A",
                "text": "The destination IP address only"
              },
              {
                "label": "B",
                "text": "The source IP address and source port number"
              },
              {
                "label": "C",
                "text": "The TTL only"
              },
              {
                "label": "D",
                "text": "The checksum only"
              }
            ],
            "answer": "B",
            "explanation": "The NAT slides say the router replaces the (source IP address, port number) of every outgoing datagram with (NAT IP address, new port number), records the pair in the translation table, and reverses it for incoming datagrams.",
            "difficulty": "Easy",
            "topic": "NAT",
            "source": "Chapter 4, slides 67 and 68"
          },
          {
            "id": "MCQ-009",
            "question": "Which fields are missing from the IPv6 header compared with IPv4?",
            "options": [
              {
                "label": "A",
                "text": "Source and destination addresses"
              },
              {
                "label": "B",
                "text": "The checksum, fragmentation and options"
              },
              {
                "label": "C",
                "text": "The version and payload length"
              },
              {
                "label": "D",
                "text": "The hop limit and next header"
              }
            ],
            "answer": "B",
            "explanation": "The IPv6 datagram slide lists what is missing: no checksum, to speed processing at routers; no fragmentation or reassembly; and no options, which are available as an upper-layer next-header protocol.",
            "difficulty": "Easy",
            "topic": "IPv6",
            "source": "Chapter 4, slide 71"
          },
          {
            "id": "MCQ-010",
            "question": "In the match-plus-action abstraction, what does the action field of a flow table entry allow?",
            "options": [
              {
                "label": "A",
                "text": "Only forward or drop"
              },
              {
                "label": "B",
                "text": "Forward to a port, drop, modify header fields, or send the packet to a controller"
              },
              {
                "label": "C",
                "text": "Only modify header fields"
              },
              {
                "label": "D",
                "text": "Only send to a controller"
              }
            ],
            "answer": "B",
            "explanation": "The OpenFlow flow table slide lists four actions: forward the packet to port(s), drop the packet, modify fields in header(s), and encapsulate and forward to the controller.",
            "difficulty": "Easy",
            "topic": "Generalized forwarding",
            "source": "Chapter 4, slide 82"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The Internet's network-layer service model guarantees in-order delivery of datagrams.",
            "answer": false,
            "correction": "The Internet's model is best effort, with no guarantees on bandwidth, loss, order or timing.",
            "explanation": "The service model table gives the Internet \"best effort\" with none for bandwidth and no for loss, order and timing, while architectures such as ATM Constant Bit Rate and Internet Intserv guarantee more.",
            "difficulty": "Easy",
            "topic": "Service model",
            "source": "Chapter 4, slides 10 and 11"
          },
          {
            "id": "TF-002",
            "statement": "Switching via memory is limited by memory bandwidth because each datagram crosses the bus twice.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The switching via memory slide says the packet is copied to system memory and that speed is limited by memory bandwidth, with two bus crossings per datagram.",
            "difficulty": "Easy",
            "topic": "Switching fabrics",
            "source": "Chapter 4, slide 26"
          },
          {
            "id": "TF-003",
            "statement": "An IP address is associated with a host rather than with an interface.",
            "answer": false,
            "correction": "An IP address is a 32-bit identifier associated with each host or router interface; a router typically has multiple interfaces, and each has its own address.",
            "explanation": "The IP addressing introduction slide defines the address as associated with an interface, and notes that routers typically have multiple interfaces while hosts have one or two.",
            "difficulty": "Easy",
            "topic": "IP addressing",
            "source": "Chapter 4, slide 45"
          },
          {
            "id": "TF-004",
            "statement": "DHCP can return the address of the first-hop router and the address of a DNS server, not just an IP address.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The DHCP slide says it can return the address of the first-hop router for the client, the name and IP address of the DNS server, and the network mask.",
            "difficulty": "Easy",
            "topic": "DHCP",
            "source": "Chapter 4, slide 56"
          },
          {
            "id": "TF-005",
            "statement": "Tunneling carries an IPv6 datagram as the payload of an IPv4 datagram between IPv4 routers.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The transition slide describes tunneling as the IPv6 datagram carried as payload in an IPv4 datagram among IPv4 routers, a packet within a packet.",
            "difficulty": "Easy",
            "topic": "IPv6 transition",
            "source": "Chapter 4, slide 72"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Walk through what happens to a datagram inside a router, from the input port to the output link.",
            "modelAnswer": "The datagram arrives at an input port, which terminates the physical line and processes the link-layer header. The port then does decentralized switching: it uses header field values, in destination-based forwarding the destination IP address, to look up the output port in the forwarding table held in the port's memory, which is the match-plus-action abstraction. The goal is to finish that at line speed. The switching fabric then moves the datagram to the chosen output port, and the output port buffers it if the fabric delivers faster than the link can transmit, then schedules it for transmission. If the fabric is slower than the input ports combined, queues build at the inputs, and if the output link is slower than the fabric, queues build at the outputs; both cause delay and loss, and head-of-line blocking can hold up packets behind a blocked one.",
            "keyPoints": [
              "Input port: line termination, link layer, lookup at line speed",
              "Match plus action, destination-based forwarding",
              "Switching fabric: memory, bus or interconnection network",
              "Output port: buffering and scheduling",
              "Queues at both sides, and head-of-line blocking at the input"
            ],
            "difficulty": "Medium",
            "topic": "Router internals",
            "source": "Chapter 4, slides 14 to 32"
          },
          {
            "id": "ORAL-002",
            "question": "Explain longest prefix matching and why hierarchical addressing depends on it.",
            "modelAnswer": "Longest prefix matching means that when a router looks up a destination address, it uses the longest address prefix in the table that matches, which is the most specific entry. That is how routers handle address ranges that do not divide up neatly: the table holds prefixes rather than exact ranges, and the most specific one wins. Hierarchical addressing depends on it because an ISP can advertise one aggregate prefix for all its customers, and when one customer moves to another ISP, the new ISP advertises a more specific prefix for that customer alone. Longest prefix matching then sends that customer's traffic to the new ISP while everything else still follows the aggregate route, with no change to any other router's table.",
            "keyPoints": [
              "Longest matching prefix wins",
              "Handles ranges that do not divide neatly",
              "Aggregation: one route for a whole ISP block",
              "More specific route for a moved customer, chosen automatically"
            ],
            "difficulty": "Medium",
            "topic": "Forwarding",
            "source": "Chapter 4, slides 19 to 23 and 60 to 62"
          },
          {
            "id": "ORAL-003",
            "question": "What is NAT, how does it work, and what are its costs?",
            "modelAnswer": "NAT lets all the devices in a local network share one IPv4 address as far as the outside world is concerned. Inside, the devices use private addresses from the 10/8, 172.16/12 or 192.168/16 spaces. The NAT router rewrites the source IP address and port number of every outgoing datagram to its own public address and a new port number, and records the mapping in a translation table. When a reply comes back to that public address and port, the router rewrites the destination fields back to the internal address and port. It saves addresses, hides the internal network and lets the ISP change without changing internal addresses. The costs are that the router is modifying transport-layer fields, which violates the layer boundary and the end-to-end argument, and that a client outside cannot easily connect to a server behind NAT.",
            "keyPoints": [
              "One public address for many private devices",
              "Rewrite source IP and port outbound, destination inbound",
              "Translation table records the pairs",
              "Costs: layer violation, end-to-end argument, NAT traversal"
            ],
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 4, slides 65 to 69"
          },
          {
            "id": "ORAL-004",
            "question": "What is the end-to-end argument, and how does it explain the Internet's best-effort network layer?",
            "modelAnswer": "The end-to-end argument says that some functions, such as reliable data transfer and congestion control, can be implemented completely and correctly only with the knowledge and help of the applications standing at the endpoints of the communication. Providing such a function as a feature of the communication system itself is therefore not possible, although an incomplete version inside the network may still be useful as a performance enhancement. It explains why the Internet's network layer is best effort: reliability, ordering and congestion response are implemented in the endpoints, in TCP, rather than in the routers. It also explains why middleboxes that inspect and modify transport headers are treated as a departure from the architecture, even though they are now everywhere.",
            "keyPoints": [
              "Function needs endpoint knowledge to be complete",
              "In-network version can only be a performance enhancement",
              "Best effort plus TCP at the endpoints",
              "Middleboxes are the architectural exception"
            ],
            "difficulty": "Medium",
            "topic": "Architectural principles",
            "source": "Chapter 4, slides 95 to 97"
          },
          {
            "id": "ORAL-005",
            "question": "How does a host get an IP address, and how does a network get its block of addresses?",
            "modelAnswer": "A host gets its address either hard-coded by an administrator in a configuration file or dynamically through DHCP. DHCP has four messages: the host broadcasts a discover, the server offers an address, the host requests it, and the server acknowledges it, and the first two can be skipped when a client reuses a previously allocated address. DHCP can also return the first-hop router, the DNS server and the network mask. A network gets its block from its provider ISP, which allocates a portion of its own address space, for example an ISP with 200.23.16.0/20 handing out eight /23 blocks. Above that, ISPs get blocks from ICANN through five regional registries, and ICANN also manages the DNS root zone.",
            "keyPoints": [
              "Host: hard-coded or DHCP",
              "DHCP: discover, offer, request, ack",
              "Network: allocated from the provider ISP's block",
              "ISP: from ICANN through regional registries"
            ],
            "difficulty": "Medium",
            "topic": "Address allocation",
            "source": "Chapter 4, slides 52 to 63"
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Network Protocols in Practice: ARP to TCP/IP and the LAN Standards",
        "demo": false,
        "source": "questions/computer-networks/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "The slide asks whether an address in a packet header identifies the way forward or the message's final destination. Which element of a protocol does that question belong to?",
            "options": [
              {
                "label": "A",
                "text": "Syntax"
              },
              {
                "label": "B",
                "text": "Semantics"
              },
              {
                "label": "C",
                "text": "Timing"
              },
              {
                "label": "D",
                "text": "Topology"
              }
            ],
            "answer": "B",
            "explanation": "Semantics is the semantic meaning of each bit section: how a pattern is interpreted and what actions to take based on that interpretation. Syntax is the data structure and the order in which the parts occur, and timing is the third element, so the meaning of a field is a semantic question.",
            "difficulty": "Easy",
            "topic": "Protocol elements",
            "source": "Chapter 5, slides 104 and 105"
          },
          {
            "id": "MCQ-002",
            "question": "In the layer comparison on the slide, which OSI layers are marked as not present in the TCP/IP model?",
            "options": [
              {
                "label": "A",
                "text": "Data link and physical"
              },
              {
                "label": "B",
                "text": "Transport and network"
              },
              {
                "label": "C",
                "text": "Presentation and session"
              },
              {
                "label": "D",
                "text": "Application only"
              }
            ],
            "answer": "C",
            "explanation": "The slide's two-column figure maps OSI's application, presentation and session layers onto the single TCP/IP application layer and marks presentation and session as not present in the model. Data link and physical are present, folded into host-to-network.",
            "difficulty": "Easy",
            "topic": "OSI and TCP/IP models",
            "source": "Chapter 5, slide 107"
          },
          {
            "id": "MCQ-003",
            "question": "A host needs to send a frame to another host on the same LAN and knows only its IP address. What does ARP do first?",
            "options": [
              {
                "label": "A",
                "text": "Broadcasts an ARP request to the whole network"
              },
              {
                "label": "B",
                "text": "Checks its ARP cache for an IP-to-MAC mapping"
              },
              {
                "label": "C",
                "text": "Asks a DNS server for the MAC address"
              },
              {
                "label": "D",
                "text": "Sends the frame with a broadcast MAC address"
              }
            ],
            "answer": "B",
            "explanation": "The slide's ARP sequence starts with the cache: the device first checks its ARP cache, a table of IP-to-MAC mappings, and only if the address is not there does it broadcast an ARP request. The reply then updates the cache so later traffic needs no new request.",
            "difficulty": "Medium",
            "topic": "ARP",
            "source": "Chapter 5, slides 108, 109 and 121"
          },
          {
            "id": "MCQ-004",
            "question": "RARP is used when a device knows its physical address and needs its logical address. Where does the answer come from?",
            "options": [
              {
                "label": "A",
                "text": "The device's own configuration file on disk"
              },
              {
                "label": "B",
                "text": "Another device acting as a server that holds the IP addresses"
              },
              {
                "label": "C",
                "text": "The DNS server for the domain"
              },
              {
                "label": "D",
                "text": "The default gateway, in the frame header"
              }
            ],
            "answer": "B",
            "explanation": "The slide says the device creates a RARP request packet and transmits it, and another device on the network that works as a server and has all the IP addresses responds with a RARP response packet containing the sender's IP address. The configuration file on disk is the normal place for a logical address, which is exactly what a device that needs RARP does not have.",
            "difficulty": "Medium",
            "topic": "RARP",
            "source": "Chapter 5, slides 108 and 110"
          },
          {
            "id": "MCQ-005",
            "question": "How do ICMP messages travel, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "In their own link-layer frame type, separate from IP"
              },
              {
                "label": "B",
                "text": "Inside IP datagrams, in the datagram's data area"
              },
              {
                "label": "C",
                "text": "As TCP segments on port 1"
              },
              {
                "label": "D",
                "text": "As raw bits on the physical medium, below IP"
              }
            ],
            "answer": "B",
            "explanation": "The slide shows the ICMP message inside an IP packet after the IP header, and states that datagrams carrying ICMP messages are routed exactly like datagrams carrying user data, so they may be lost or discarded; the only difference is that they will not generate another ICMP message.",
            "difficulty": "Easy",
            "topic": "ICMP",
            "source": "Chapter 5, slide 111"
          },
          {
            "id": "MCQ-006",
            "question": "What is the size of the UDP header, and what follows it?",
            "options": [
              {
                "label": "A",
                "text": "4 bytes, then the port numbers"
              },
              {
                "label": "B",
                "text": "8 bytes, then the data"
              },
              {
                "label": "C",
                "text": "20 bytes, then the data"
              },
              {
                "label": "D",
                "text": "8 bytes, then the IP header"
              }
            ],
            "answer": "B",
            "explanation": "The slide draws the user datagram as an eight-byte header plus data, and the header holds source port number, destination port number, total length and checksum, 16 bits each. The IP header is not part of the UDP header.",
            "difficulty": "Easy",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 and 114"
          },
          {
            "id": "MCQ-007",
            "question": "Which protocol uses two separate channels, one for commands and responses and one for the actual file?",
            "options": [
              {
                "label": "A",
                "text": "SMTP"
              },
              {
                "label": "B",
                "text": "TFTP"
              },
              {
                "label": "C",
                "text": "FTP"
              },
              {
                "label": "D",
                "text": "SNMP"
              }
            ],
            "answer": "C",
            "explanation": "FTP uses a control channel, which handles commands and responses between client and server, and a data channel, which is responsible for transferring the actual files. TFTP is a smaller utility, and SMTP and SNMP are mail and management protocols.",
            "difficulty": "Easy",
            "topic": "FTP",
            "source": "Chapter 5, slides 130 and 131"
          },
          {
            "id": "MCQ-008",
            "question": "In the DHCP exchange shown on the slide, what is the order of the four messages?",
            "options": [
              {
                "label": "A",
                "text": "DISCOVER, OFFER, REQUEST, ACK"
              },
              {
                "label": "B",
                "text": "OFFER, DISCOVER, ACK, REQUEST"
              },
              {
                "label": "C",
                "text": "DISCOVER, REQUEST, OFFER, ACK"
              },
              {
                "label": "D",
                "text": "REQUEST, OFFER, DISCOVER, ACK"
              }
            ],
            "answer": "A",
            "explanation": "The figure numbers the messages: 1 DHCP DISCOVER, an IP address request; 2 DHCP OFFER, an IP address offer; 3 DHCP REQUEST, an IP address selection; 4 DHCP Ack, an IP address acknowledgement. That order is the DORA sequence.",
            "difficulty": "Easy",
            "topic": "DHCP",
            "source": "Chapter 5, slide 134"
          },
          {
            "id": "MCQ-009",
            "question": "Which IEEE standard does the slide give for Token Ring?",
            "options": [
              {
                "label": "A",
                "text": "802.3"
              },
              {
                "label": "B",
                "text": "802.2"
              },
              {
                "label": "C",
                "text": "802.5"
              },
              {
                "label": "D",
                "text": "802.1Q"
              }
            ],
            "answer": "C",
            "explanation": "The slide states that the IEEE has defined the Token Ring technology as standard 802.5, and the table beside it lists token passing, 4 and 16 Mbps, star topology and differential Manchester encoding. 802.3 is Ethernet and 802.2 is the LLC header inside an 802.3 frame.",
            "difficulty": "Easy",
            "topic": "Frame specifications",
            "source": "Chapter 5, slides 146 and 147"
          },
          {
            "id": "MCQ-010",
            "question": "In the CSMA/CD flowchart, what happens immediately after a collision is detected?",
            "options": [
              {
                "label": "A",
                "text": "The transmission continues to the end of the frame"
              },
              {
                "label": "B",
                "text": "A jam signal is sent, then the host waits according to the backoff strategy"
              },
              {
                "label": "C",
                "text": "The host sends the frame again at once"
              },
              {
                "label": "D",
                "text": "The host gives up and drops the frame"
              }
            ],
            "answer": "B",
            "explanation": "On the flowchart, the collision branch goes to \"Send Jam signal\", then up to \"Wait according to Backoff strategy\", and back to the test of whether the transmission medium is free. The slide's text adds that after a collision each host waits a short time interval and broadcasts the data again.",
            "difficulty": "Medium",
            "topic": "CSMA/CD",
            "source": "Chapter 5, slides 160 and 161"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "UDP provides sequencing and acknowledgements to make delivery reliable.",
            "answer": false,
            "correction": "UDP has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; datagrams are sent independently and the receiving side gets no guarantee of order or reliability.",
            "explanation": "The UDP slides list the absence of windowing, sequencing and acknowledgements as the protocol's defining properties, and say it suits applications that put low latency first, such as audio and video streaming or online gaming.",
            "difficulty": "Easy",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 to 114"
          },
          {
            "id": "TF-002",
            "statement": "According to the comparison table, the OSI transport layer guarantees delivery of packets while the TCP/IP transport layer does not.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Point 2 of the slide's ten-point comparison says exactly that: in the OSI model the transport layer guarantees the delivery of packets, and in the TCP/IP model the transport layer does not guarantee delivery of packets.",
            "difficulty": "Easy",
            "topic": "OSI and TCP/IP compared",
            "source": "Chapter 5, slide 157"
          },
          {
            "id": "TF-003",
            "statement": "HDLC is a bit-oriented protocol that can run in both half-duplex and full-duplex.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The DLC slide describes HDLC as a bit-oriented protocol, where the data frame is interpreted as a series of bits, which can be communicated in both half-duplex and full-duplex and ensures the data is received in the correct order without error losses.",
            "difficulty": "Easy",
            "topic": "Data link control",
            "source": "Chapter 5, slides 117 and 118"
          },
          {
            "id": "TF-004",
            "statement": "SMTP uses TCP port 25 by default.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The SMTP slide ends with the line \"Default SMTP uses TCP port 25\", and adds that the protocol is simple and text-based and that Telnet can be used to verify the connection.",
            "difficulty": "Easy",
            "topic": "SMTP",
            "source": "Chapter 5, slide 128"
          },
          {
            "id": "TF-005",
            "statement": "An FDDI network contains two token rings, with the main ring running at 100 Mbit/s.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The FDDI slide says an FDDI network contains two token rings, that the main ring has a 100 Mbit/s capacity, and that FDDI is an ANSI standard supporting 500 stations at 2 kilometres.",
            "difficulty": "Easy",
            "topic": "FDDI",
            "source": "Chapter 5, slide 137"
          },
          {
            "id": "TF-006",
            "statement": "ATM transmits data in variable-length packets, unlike other protocols that use fixed-size packets.",
            "answer": false,
            "correction": "ATM transmits all data into small packets of a fixed size, while other protocols transfer variable-length packets.",
            "explanation": "The ATM slide states the fixed-size cell as the protocol's defining difference from other protocols, along with its 155 Mbps rate and its compatibility with video, CD and image.",
            "difficulty": "Easy",
            "topic": "ATM",
            "source": "Chapter 5, slide 143"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a protocol, and what are its essential elements? Give the slide's example of each.",
            "modelAnswer": "A protocol is a set of rules for communication between computers on a network: rules that regulate and govern the characteristics of the network, the allowed physical topologies, the access method and the cable type. Its essential elements are semantics, syntax and timing. Syntax is the data structure or format and the order in which the parts occur; the slide's example is a simple protocol that expects the first eight bits of data to be the sender's address, the second eight bits to be the destination address, and the rest of the stream to be the message itself. Semantics is the meaning of each bit section, how a pattern is interpreted and what actions follow from that interpretation; the slide's example is whether an address identifies the way forward or the message's final destination. Protocols are implemented in either hardware or software, and a protocol stack is a collection of protocols defining the interfaces between all the layers.",
            "keyPoints": [
              "Rules covering topologies, access method and cable type",
              "Syntax: structure, format and order of the fields",
              "Semantics: meaning of each bit section and the action it triggers",
              "Timing as the third element",
              "Protocols in hardware or software, collected into a stack with interfaces"
            ],
            "difficulty": "Medium",
            "topic": "Protocol elements",
            "source": "Chapter 5, slides 104 to 106"
          },
          {
            "id": "ORAL-002",
            "question": "Explain ARP and RARP, including the packets each one sends.",
            "modelAnswer": "Data packets travel through different physical networks, and on the physical level routers and hosts are identified by a physical address, a local address that can only reach a target on the same network. Communication between different networks needs both the physical MAC address and the logical IP address, so a host must be able to give one from the other. ARP maps the logical address to a physical address: each time a server or router needs the physical address of another host or router, it broadcasts an ARP query packet containing the IP address, all devices on the network receive it and check the address, and the device that owns it replies with an ARP response packet carrying its IP and physical address, after which the sender can send everything addressed to that receiver. The second ARP slide adds the cache: the device checks its ARP cache first, broadcasts only on a miss, and stores the reply so later traffic needs no new request. RARP does the reverse, assigning the physical address to a logical address: a device starts and reads the physical address of its NIC, creates a RARP request packet and transmits it, and another device working as a server, which holds all the IP addresses, answers with a RARP response packet containing the sender's IP address.",
            "keyPoints": [
              "Physical address is local; reaching another network needs both addresses",
              "ARP: broadcast query with the IP address, unicast reply with the MAC address",
              "ARP cache checked first, updated from the reply",
              "RARP: request from a device that has just booted, answered by a server holding the address table"
            ],
            "difficulty": "Medium",
            "topic": "ARP and RARP",
            "source": "Chapter 5, slides 108 to 110 and 121 to 122"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the UDP header and explain what UDP does not provide.",
            "modelAnswer": "UDP is a transport layer connectionless protocol that uses port numbers to make process-to-process communication available. Its user datagram is an eight-byte header plus the data, and the header holds the source port number (16 bits), the destination port number (16 bits), the total length (16 bits) and the checksum (16 bits). UDP supports smaller process units, and if it detects errors in a data unit that unit is dropped. Datagrams are sent independently and are unrelated to each other even when they come from the same application code and arrive at the same destination. It has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; it uses IP as its transport and sits at layer 4. On the receiving side the destination port number identifies the application or service, and the datagrams are passed up independently without any guarantee of order or reliability, which suits applications that prioritise low latency and real-time data, such as audio and video streaming or online gaming. The slide's note is that TCP and UDP both carry source and destination port numbers and a checksum field.",
            "keyPoints": [
              "Eight-byte header: two ports, total length, checksum",
              "Connectionless, no windowing, no sequencing, no acknowledgements",
              "Datagrams independent of each other, dropped on error",
              "Port numbers do process-to-process multiplexing",
              "Fits low-latency real-time traffic"
            ],
            "difficulty": "Medium",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 to 114"
          },
          {
            "id": "ORAL-004",
            "question": "Explain DHCP and the DORA exchange, and say what else besides an address a client gets.",
            "modelAnswer": "DHCP, the Dynamic Host Configuration Protocol, is a set of rules used by a communication device such as a router adapter or a computer on a network that allows the device to request and obtain an IP address from a server. It gives the device an IP address and other settings: a gateway, DNS and the subnet mask. DHCP ensures that all IP addresses are unique and that address management is done centrally, and the allocation of addresses expires after a determined time. It works in four phases known as DORA: the client sends a DHCP DISCOVER, which the figure labels an IP address request; the server answers with a DHCP OFFER, an IP address offer; the client sends a DHCP REQUEST, an IP address selection; and the server closes with a DHCP ACK, an IP address acknowledgement. The figure shows the exchange on one LAN segment, a server and a client joined by a hub, with a sniffer attached, which is possible because the early messages are broadcast.",
            "keyPoints": [
              "DHCP hands out an address plus gateway, DNS and subnet mask",
              "Addresses are unique and centrally managed, and leases expire",
              "Four messages: DISCOVER, OFFER, REQUEST, ACK",
              "The client asks, the server offers, the client chooses, the server confirms"
            ],
            "difficulty": "Medium",
            "topic": "DHCP",
            "source": "Chapter 5, slides 133 and 134"
          },
          {
            "id": "ORAL-005",
            "question": "Compare the Ethernet and Token Ring frame specifications as the slides present them.",
            "modelAnswer": "The two main frame types are Ethernet and Token Ring, and there are four different types of Ethernet frames, the most popular being the one described in the IEEE 802.3 standards. The Ethernet frame is a preamble of 8 bytes, of which the last byte is the start-of-frame delimiter, a 6-byte destination address, a 6-byte source address, a 2-byte field that is a type in older Ethernet standards or a length in 802.3, 46 to 1500 bytes of data, and a 4-byte frame check sequence. In the 802.3 form an 802.2 LLC header of 3 or 8 bytes follows the addresses, carrying information about the protocols framed by the packet, which is not present in older Ethernet packets. Token Ring is IEEE standard 802.5: data rates of 4 and 16 Mbps, up to 260 stations per segment on shielded twisted pair or 250 on unshielded, star topology, twisted pair medium, baseband signalling, token passing as the access method, and differential Manchester encoding.",
            "keyPoints": [
              "Ethernet and Token Ring are the two frame families",
              "Ethernet frame: preamble, addresses, type or length, data, FCS",
              "802.3 replaces the type field's role with a length and adds an 802.2 LLC header",
              "Token Ring is 802.5: token passing, 4 and 16 Mbps, star on twisted pair, differential Manchester"
            ],
            "difficulty": "Hard",
            "topic": "Frame specifications",
            "source": "Chapter 5, slides 145 to 147"
          },
          {
            "id": "ORAL-006",
            "question": "How does the TCP/IP suite relate to the OSI model, and how does a message travel through TCP/IP?",
            "modelAnswer": "TCP/IP is considered an enhanced mode for the OSI model, but OSI has a standard of seven layers and TCP/IP has four. OSI provides layer functioning and defines the functions of all the layers, while TCP/IP is more based on protocols and its protocols are not flexible with other layers; OSI's transport layer guarantees delivery while TCP/IP's does not; OSI follows a horizontal approach and TCP/IP a vertical one; OSI has a separate presentation layer and TCP/IP does not; OSI is a general model and TCP/IP cannot be used in any other application; OSI's network layer gives both connection-oriented and connectionless service while TCP/IP's gives connectionless; OSI has the problem of fitting protocols into the model while TCP/IP does not fit any protocol; protocols are hidden in OSI and easily replaced while in TCP/IP replacing a protocol is not easy; and OSI separates services, interfaces and protocols clearly while TCP/IP does not. Inside TCP/IP, the top layer, TCP, manages assembling a message or file, breaks it into smaller packets for transmission and reassembles the received packets into the original message; the lower layer, IP, handles the address part of each packet so it reaches the right destination, and each gateway checks that address to decide where to forward the message. Packets of the same message may be routed differently, but all reassembly happens at the destination. The suite's application layer holds Telnet, FTP, SMTP, DNS, RIP and SNMP, the transport layer holds TCP, UDP, IGMP and ICMP, the internet layer holds IP and IPSEC, and the network interface layer holds Ethernet, Token Ring, Frame Relay and ATM.",
            "keyPoints": [
              "Seven layers against four, with presentation and session folded in",
              "OSI is a general model; TCP/IP is protocol-based and hard to change",
              "TCP segments and reassembles; IP addresses and routes",
              "Packets may take different paths, reassembly at the destination",
              "The suite's four layers and the protocols in each"
            ],
            "difficulty": "Hard",
            "topic": "TCP/IP and OSI",
            "source": "Chapter 5, slides 148 to 157"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "IP Addressing: Classes, Masks, Subnets, NAT and IPv6",
        "demo": false,
        "source": "questions/computer-networks/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What does the first three bytes of an Ethernet MAC address hold?",
            "options": [
              {
                "label": "A",
                "text": "The vendor-assigned serial number"
              },
              {
                "label": "B",
                "text": "The 24-bit OUI that identifies the manufacturer"
              },
              {
                "label": "C",
                "text": "The host's IP address"
              },
              {
                "label": "D",
                "text": "The subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "The OUI is a 24-bit number that uniquely identifies a supplier or manufacturer, bought from the IEEE authority. In a MAC address it is combined with a 24-bit vendor-assigned number, and the first three bytes are the OUI.",
            "difficulty": "Easy",
            "topic": "MAC addresses",
            "source": "Chapter 7, slide 178"
          },
          {
            "id": "MCQ-002",
            "question": "Which part of an IP address identifies the network a computer is connected to?",
            "options": [
              {
                "label": "A",
                "text": "The suffix"
              },
              {
                "label": "B",
                "text": "The prefix"
              },
              {
                "label": "C",
                "text": "The checksum"
              },
              {
                "label": "D",
                "text": "The port number"
              }
            ],
            "answer": "B",
            "explanation": "An IP address consists of a prefix and a suffix: the prefix identifies the network to which the computer is connected, and the suffix identifies the computer within that network.",
            "difficulty": "Easy",
            "topic": "IP address structure",
            "source": "Chapter 7, slide 179"
          },
          {
            "id": "MCQ-003",
            "question": "What class is the address 193.131.27.255?",
            "options": [
              {
                "label": "A",
                "text": "Class A"
              },
              {
                "label": "B",
                "text": "Class B"
              },
              {
                "label": "C",
                "text": "Class C"
              },
              {
                "label": "D",
                "text": "Class D"
              }
            ],
            "answer": "C",
            "explanation": "The class comes from the first dotted decimal number: 0 to 127 is A, 128 to 191 is B, 192 to 223 is C, 224 to 239 is D and 240 to 255 is E. 193 falls in the class C range.",
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slides 184 and 191"
          },
          {
            "id": "MCQ-004",
            "question": "What does an address with a network prefix and an all-1s suffix mean?",
            "options": [
              {
                "label": "A",
                "text": "This computer, used during bootstrap"
              },
              {
                "label": "B",
                "text": "The network itself"
              },
              {
                "label": "C",
                "text": "A directed broadcast on the specified network"
              },
              {
                "label": "D",
                "text": "Loopback, used for testing"
              }
            ],
            "answer": "C",
            "explanation": "The special address table gives: network prefix with all-1s suffix is a directed broadcast on the specified network, while all-1s prefix with all-1s suffix is the limited broadcast on the local network.",
            "difficulty": "Easy",
            "topic": "Special addresses",
            "source": "Chapter 7, slide 185"
          },
          {
            "id": "MCQ-005",
            "question": "A router is connected to three networks. How many IP addresses does it have?",
            "options": [
              {
                "label": "A",
                "text": "One, the address of the box"
              },
              {
                "label": "B",
                "text": "One per interface, so three"
              },
              {
                "label": "C",
                "text": "One per host on each network"
              },
              {
                "label": "D",
                "text": "None, routers are addressed by MAC only"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that an IP address specifies an interface or network attachment point, not a computer, and a router has multiple IP addresses, one for each interface. The figure shows one router with 131.108.99.5, 223.240.129.17 and 78.0.0.17.",
            "difficulty": "Medium",
            "topic": "Routers and addressing",
            "source": "Chapter 7, slide 186"
          },
          {
            "id": "MCQ-006",
            "question": "What is the default mask of a class B network, and what CIDR prefix does it correspond to?",
            "options": [
              {
                "label": "A",
                "text": "255.0.0.0, /8"
              },
              {
                "label": "B",
                "text": "255.255.0.0, /16"
              },
              {
                "label": "C",
                "text": "255.255.255.0, /24"
              },
              {
                "label": "D",
                "text": "255.255.255.255, /32"
              }
            ],
            "answer": "B",
            "explanation": "The slide's structure table gives class A as 255.0.0.0 with /8, class B as 255.255.0.0 with /16 and class C as 255.255.255.0 with /24.",
            "difficulty": "Easy",
            "topic": "Masks",
            "source": "Chapter 7, slide 188"
          },
          {
            "id": "MCQ-007",
            "question": "Which of these addresses is written incorrectly?",
            "options": [
              {
                "label": "A",
                "text": "111.56.45.78"
              },
              {
                "label": "B",
                "text": "221.34.7.8.20"
              },
              {
                "label": "C",
                "text": "75.45.301.14"
              },
              {
                "label": "D",
                "text": "14.23.120.8"
              }
            ],
            "answer": "B",
            "explanation": "An address has at most four numbers, so 221.34.7.8.20 is malformed. The other errors the slide names are a leading zero (111.56.045.78), a number above 255 (75.45.301.14) and mixing binary with dotted decimal.",
            "difficulty": "Medium",
            "topic": "Dotted decimal notation",
            "source": "Chapter 7, slide 190"
          },
          {
            "id": "MCQ-008",
            "question": "For the block 205.16.37.39/28, what is the last address?",
            "options": [
              {
                "label": "A",
                "text": "205.16.37.32"
              },
              {
                "label": "B",
                "text": "205.16.37.47"
              },
              {
                "label": "C",
                "text": "205.16.37.63"
              },
              {
                "label": "D",
                "text": "205.16.37.255"
              }
            ],
            "answer": "B",
            "explanation": "Setting the rightmost 32 - 28 = 4 bits to 1 gives 11001101 00010000 00100101 00101111, which is 205.16.37.47. The first address, with those bits set to 0, is 205.16.37.32.",
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slides 196 and 197"
          },
          {
            "id": "MCQ-009",
            "question": "In the ISP example, the block 190.100.0.0/16 is divided among three groups. How many addresses are still available afterwards?",
            "options": [
              {
                "label": "A",
                "text": "8,192"
              },
              {
                "label": "B",
                "text": "16,384"
              },
              {
                "label": "C",
                "text": "24,576"
              },
              {
                "label": "D",
                "text": "40,960"
              }
            ],
            "answer": "C",
            "explanation": "The three groups take 16,384, 16,384 and 8,192 addresses, which is 40,960 allocated. Of the 65,536 granted, 65,536 minus 40,960 leaves 24,576 available.",
            "difficulty": "Hard",
            "topic": "Subnet design",
            "source": "Chapter 7, slides 198 to 200"
          },
          {
            "id": "MCQ-010",
            "question": "Why does a NAT translation table need the transport port as well as the addresses?",
            "options": [
              {
                "label": "A",
                "text": "To encrypt the payload"
              },
              {
                "label": "B",
                "text": "To tell apart two internal hosts that share the same external address"
              },
              {
                "label": "C",
                "text": "To give each host a MAC address"
              },
              {
                "label": "D",
                "text": "To choose the subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "The table has private address, private port, external address, external port and protocol, and the slide's two rows map 172.18.3.1:1400 and 172.18.3.2:1401 to the same external address and port. Without the port the router could not know which internal host a reply belongs to.",
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 7, slide 202"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Host addresses cannot be reused on different networks, because every host address must be globally unique.",
            "answer": false,
            "correction": "Host addresses can be reused on different networks; it is the combination of network number prefix and host address suffix that is unique, and host allocation can be managed locally.",
            "explanation": "The properties slide lists network numbers as globally coordinated and host addresses as locally managed, precisely because the prefix makes the whole address unique.",
            "difficulty": "Easy",
            "topic": "IP address properties",
            "source": "Chapter 7, slide 180"
          },
          {
            "id": "TF-002",
            "statement": "Class D addresses are used for multicast, where routers deliver a single packet from the source to all members of the group.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide describes class D as multicast, a limited form of broadcast: internet hosts join a multicast group, packets are delivered to all members, and routers manage the delivery of a single packet to all members.",
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slide 182"
          },
          {
            "id": "TF-003",
            "statement": "A classless block must have a number of addresses that is a power of 2, and its first address must be evenly divisible by that number.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Those are two of the three restrictions the slide gives, the third being that the addresses in the block must be contiguous.",
            "difficulty": "Easy",
            "topic": "Classless addressing",
            "source": "Chapter 7, slide 195"
          },
          {
            "id": "TF-004",
            "statement": "The first address of a classless block is found by ORing the given address with the mask.",
            "answer": false,
            "correction": "The first address is found by ANDing the address with the mask; the last address is found by ORing the address with the complement of the mask.",
            "explanation": "The slide works both: address AND mask gives 205.16.37.32, address OR mask complement gives 205.16.37.47 for the block 205.16.37.39/28.",
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slide 197"
          },
          {
            "id": "TF-005",
            "statement": "IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives 128 bits as 16 bytes or 32 hex digits, and hexadecimal colon notation as eight groups separated by colons, with leading zeros droppable and one run of zero groups replaceable by a double colon.",
            "difficulty": "Easy",
            "topic": "IPv6",
            "source": "Chapter 7, slide 203"
          },
          {
            "id": "TF-006",
            "statement": "In classful addressing the address space is divided into five classes, and the class is identified by the first four bits.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says the class of an address is identified by the first four bits, and that classful addressing divides the space into classes A, B, C, D and E.",
            "difficulty": "Easy",
            "topic": "Classful addressing",
            "source": "Chapter 7, slides 181 and 189"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the structure of an IP address and why the designers split the 32 bits into classes.",
            "modelAnswer": "An IP address is a 32-bit number assigned to each host and unique throughout the internet. It consists of a prefix and a suffix: the prefix identifies the network the computer is connected to, and the suffix identifies the computer within that network, which is what makes routing efficient. Each network has a unique number and each host on that network has a unique number; network numbers must be coordinated globally, while host addresses can be reused on different networks and managed locally, because the prefix and suffix together are what has to be unique. The designers chose 32 bits and then had to allocate some to the prefix and some to the suffix: a large prefix with a small suffix gives many networks with few hosts each, and a small prefix with a large suffix gives few networks with many hosts each. Because a variety of technologies needed both large and small networks, they chose a compromise of multiple address formats, the classes A, B and C, with class D for multicast and class E reserved.",
            "keyPoints": [
              "32 bits, unique throughout the internet",
              "Prefix names the network, suffix names the host",
              "Network numbers coordinated globally, host addresses managed locally",
              "Big prefix means many small networks, small prefix means few large ones",
              "Classes are the compromise, identified by the first four bits"
            ],
            "difficulty": "Medium",
            "topic": "IP address structure",
            "source": "Chapter 7, slides 179 to 182"
          },
          {
            "id": "ORAL-002",
            "question": "How do you find the class of an address, and what is each class used for?",
            "modelAnswer": "The class is identified by the first four bits: class A starts with 0, class B with 10, class C with 110, class D with 1110 and class E with 1111. In dotted decimal it is enough to look at the first number: 0 through 127 is class A, 128 through 191 is B, 192 through 223 is C, 224 through 239 is D and 240 through 255 is E. Classes A, B and C are the primary classes, used for ordinary host addressing, and they break between prefix and suffix on a byte boundary: one byte of network in A, two in B, three in C. Class D is used for multicast, a limited form of broadcast in which hosts join a multicast group, packets go to all members, and routers manage the delivery of a single packet from the source to all members. Class E is reserved.",
            "keyPoints": [
              "First four bits, or the first dotted decimal number",
              "A 0 to 127, B 128 to 191, C 192 to 223, D 224 to 239, E 240 to 255",
              "A, B and C are primary classes with byte-boundary splits",
              "D is multicast, E is reserved"
            ],
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slides 181, 182 and 184"
          },
          {
            "id": "ORAL-003",
            "question": "What do the special IP addresses mean?",
            "modelAnswer": "Five combinations of prefix and suffix are reserved. An all-0s prefix with an all-0s suffix means this computer, and is used during bootstrap. A network prefix with an all-0s suffix identifies a network. A network prefix with an all-1s suffix is a directed broadcast, broadcast on the specified network. An all-1s prefix with an all-1s suffix is the limited broadcast, broadcast on the local network. A prefix of 127 with any suffix is loopback, used for testing. The difference between the two broadcasts is reach: the directed broadcast names one network and goes to every host on it, while the limited broadcast stays on the local network.",
            "keyPoints": [
              "All-0s, all-0s: this computer, bootstrap",
              "Network, all-0s: the network itself",
              "Network, all-1s: directed broadcast on that network",
              "All-1s, all-1s: limited broadcast, local only",
              "127 with any suffix: loopback"
            ],
            "difficulty": "Easy",
            "topic": "Special addresses",
            "source": "Chapter 7, slide 185"
          },
          {
            "id": "ORAL-004",
            "question": "Work through the block 205.16.37.39/28: give the mask, the first address, the last address and the number of addresses.",
            "modelAnswer": "A /28 mask is 28 consecutive 1s followed by 4 zeros, which is 11111111 11111111 11111111 11110000, or 255.255.255.240. The first address is the given address ANDed with the mask: 11001101 00010000 00100101 00100111 AND the mask gives 11001101 00010000 00100101 00100000, which is 205.16.37.32. The last address is the given address ORed with the complement of the mask, 00000000 00000000 00000000 00001111, giving 11001101 00010000 00100101 00101111, which is 205.16.37.47. The number of addresses is the complement read as a decimal plus 1, so 15 plus 1, which is 16, the same as 2 to the power 32 minus 28. The block therefore runs from 205.16.37.32 to 205.16.37.47 and holds 16 addresses.",
            "keyPoints": [
              "/28 mask is 255.255.255.240",
              "First address: address AND mask gives 205.16.37.32",
              "Last address: address OR mask complement gives 205.16.37.47",
              "Number of addresses: 2^4 = 16, or complement plus 1",
              "The three classless restrictions: contiguous, power of two, first address divisible by the size"
            ],
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slides 195 to 198"
          },
          {
            "id": "ORAL-005",
            "question": "Explain NAT and the translation table.",
            "modelAnswer": "Network Address Translation lets a site use private addresses internally and a single address externally. Its benefits are that one IP address can be shared among many devices in a network, and that a home user can share a dynamic IP address. The private ranges are 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255 and 192.168.0.0 to 192.168.255.255. In the slide's figure, hosts at 172.18.3.1, 172.18.3.2 and 172.18.3.20 sit behind a NAT router whose inside address is 172.18.3.30 and whose outside address is 200.24.5.8: a packet leaving the site has its source translated to the public address, and the reply has its destination translated back. The translation table has five columns, private address, private port, external address, external port and transport protocol, and the port is what distinguishes two internal hosts that are both talking to the same external address and port.",
            "keyPoints": [
              "One public address for many private hosts",
              "Private ranges 10/8, 172.16/12, 192.168/16",
              "Source rewritten on the way out, destination on the way back",
              "Five-column table: private address and port, external address and port, protocol"
            ],
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 7, slides 200 to 202"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Routing: Delivery Schemes, Distance Vector, Link State and Path Vector",
        "demo": false,
        "source": "questions/computer-networks/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which delivery scheme sends a message to a single specific node?",
            "options": [
              {
                "label": "A",
                "text": "Anycast"
              },
              {
                "label": "B",
                "text": "Unicast"
              },
              {
                "label": "C",
                "text": "Multicast"
              },
              {
                "label": "D",
                "text": "Geocast"
              }
            ],
            "answer": "B",
            "explanation": "The slide lists unicast as delivery to a single specific node, anycast to anyone out of a group, multicast to a group that has expressed interest, geocast to a geographic area and broadcast to all nodes. Unicast is the dominant form on the Internet.",
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "MCQ-002",
            "question": "Which algorithm does distance vector routing use?",
            "options": [
              {
                "label": "A",
                "text": "Dijkstra's shortest path"
              },
              {
                "label": "B",
                "text": "Bellman-Ford"
              },
              {
                "label": "C",
                "text": "A* search"
              },
              {
                "label": "D",
                "text": "Valiant's paradigm"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that the distance vector algorithm uses the Bellman-Ford algorithm, assigning a cost number to each link and sending information along the route with the lowest total cost.",
            "difficulty": "Easy",
            "topic": "Distance vector",
            "source": "Chapter 8, slide 209"
          },
          {
            "id": "MCQ-003",
            "question": "In link state routing, what does each node build before computing paths?",
            "options": [
              {
                "label": "A",
                "text": "A vector of distances from its neighbours"
              },
              {
                "label": "B",
                "text": "A graphical map of the network from flooded link information"
              },
              {
                "label": "C",
                "text": "An administrative distance table"
              },
              {
                "label": "D",
                "text": "A path attribute listing routing domains"
              }
            ],
            "answer": "B",
            "explanation": "Each node floods the network with information about its neighbouring nodes and each node independently constructs a map from that information, then runs a shortest path algorithm such as Dijkstra's on it.",
            "difficulty": "Easy",
            "topic": "Link state",
            "source": "Chapter 8, slide 213"
          },
          {
            "id": "MCQ-004",
            "question": "What does OLSR use to detect 2-hop neighbour information and select multipoint relays?",
            "options": [
              {
                "label": "A",
                "text": "Hello messages"
              },
              {
                "label": "B",
                "text": "Dijkstra's algorithm"
              },
              {
                "label": "C",
                "text": "Routing table broadcasts"
              },
              {
                "label": "D",
                "text": "Path attributes"
              }
            ],
            "answer": "A",
            "explanation": "Using hello messages, each node detects 2-hop neighbour information and selects a series of multipoint relays, and MPR is what distinguishes OLSR from other link-state routing protocols. TC messages propagate the link state.",
            "difficulty": "Medium",
            "topic": "OLSR",
            "source": "Chapter 8, slides 213 and 214"
          },
          {
            "id": "MCQ-005",
            "question": "Why are distance vector and link state routing not used between autonomous systems?",
            "options": [
              {
                "label": "A",
                "text": "They cannot carry IP addresses"
              },
              {
                "label": "B",
                "text": "Distance vector is unstable beyond a few hops and link state needs huge resources and floods traffic"
              },
              {
                "label": "C",
                "text": "They only work on circuit-switched networks"
              },
              {
                "label": "D",
                "text": "They have no metrics"
              }
            ],
            "answer": "B",
            "explanation": "The slide says both are cumbersome on large networks: distance vector routing is unstable if there are more than a few jumps in the domain, and link state routing requires huge resources to calculate the routing table, with more traffic from flooding. Path vector routing is used for interdomain routing instead.",
            "difficulty": "Medium",
            "topic": "Path vector",
            "source": "Chapter 8, slide 214"
          },
          {
            "id": "MCQ-006",
            "question": "In path vector routing, what does a speaker node advertise to neighbouring autonomous systems?",
            "options": [
              {
                "label": "A",
                "text": "The metric to each node inside its system"
              },
              {
                "label": "B",
                "text": "Its route, as a destination with the path of domains it crossed"
              },
              {
                "label": "C",
                "text": "The full topology map"
              },
              {
                "label": "D",
                "text": "The MAC addresses of its border routers"
              }
            ],
            "answer": "B",
            "explanation": "The speaker node announces its route, not the metric of a node, and the advertisement is a destination address with a route description: the sequence of routing domains the reachability information passed through, carried in a path attribute.",
            "difficulty": "Medium",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "MCQ-007",
            "question": "Two routes to the same destination differ in prefix length. Which one is preferred?",
            "options": [
              {
                "label": "A",
                "text": "The one with the shorter prefix"
              },
              {
                "label": "B",
                "text": "The one with the longer prefix"
              },
              {
                "label": "C",
                "text": "The one with the lower administrative distance"
              },
              {
                "label": "D",
                "text": "The one learned most recently"
              }
            ],
            "answer": "B",
            "explanation": "The slide gives prefix length as the first selection factor: the long subnet mask takes precedence, regardless of whether the routes are within one routing protocol or another.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "MCQ-008",
            "question": "What is administrative distance used for?",
            "options": [
              {
                "label": "A",
                "text": "Comparing metrics inside one routing protocol"
              },
              {
                "label": "B",
                "text": "Choosing between routes learned from different routing protocols"
              },
              {
                "label": "C",
                "text": "Counting hops in a distance vector table"
              },
              {
                "label": "D",
                "text": "Measuring the length of a subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "Administrative distance is valid only between different routing protocols: routes learned from more reliable protocols have priority, and on Cisco routers the lower the administrative distance the more the route is trusted. Metric comparison is valid only within one protocol.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "MCQ-009",
            "question": "What does convergence mean?",
            "options": [
              {
                "label": "A",
                "text": "Two routers using the same metric"
              },
              {
                "label": "B",
                "text": "Routers agreeing on the best path and updating their tables after a change"
              },
              {
                "label": "C",
                "text": "A network using both static and dynamic routing"
              },
              {
                "label": "D",
                "text": "The moment a routing loop forms"
              }
            ],
            "answer": "B",
            "explanation": "The twenty-line summary defines convergence as routers agreeing on the best path and updating their routing tables after a network change or failure.",
            "difficulty": "Easy",
            "topic": "Routing concepts",
            "source": "Chapter 8, slide 212"
          },
          {
            "id": "MCQ-010",
            "question": "Why do large-scale systems use hop-by-hop routing?",
            "options": [
              {
                "label": "A",
                "text": "Because a central device can compute every path quickly"
              },
              {
                "label": "B",
                "text": "Because there are too many connections, changing too often, to know how all devices are connected"
              },
              {
                "label": "C",
                "text": "Because hop-by-hop routing needs no routing table"
              },
              {
                "label": "D",
                "text": "Because circuit switching is cheaper"
              }
            ],
            "answer": "B",
            "explanation": "The slide says that in a large-scale system there are too many connections between devices, and they change frequently, so it is impossible to know how all the devices are connected; these systems generally use hop-by-hop routing.",
            "difficulty": "Medium",
            "topic": "Routing models",
            "source": "Chapter 8, slides 217 and 218"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Multicast delivers a message to all nodes in the network.",
            "answer": false,
            "correction": "Multicast delivers to a group of nodes that have expressed interest in receiving the message; broadcast delivers to all nodes in the network.",
            "explanation": "The slide separates the two: multicast is for a group that asked for the traffic, broadcast is everyone.",
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "TF-002",
            "statement": "Dynamic routing builds the routing table automatically from information carried by routing protocols, and it dominates the Internet.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says dynamic routing automatically constructs the routing table from the information carried by the routing protocols, keeps the network running almost autonomously to avoid faults and blocks, and dominates the Internet, with examples RIP, OSPF and EIGRP.",
            "difficulty": "Easy",
            "topic": "Static and dynamic routing",
            "source": "Chapter 8, slides 208 and 209"
          },
          {
            "id": "TF-003",
            "statement": "In link state routing, the result of the shortest path computation is a tree rooted at the current node.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says the result is a tree graph with the current node as the root, and the path through the tree from the root to another node is the minimum cost path to that node, used to build the routing table.",
            "difficulty": "Easy",
            "topic": "Link state",
            "source": "Chapter 8, slide 213"
          },
          {
            "id": "TF-004",
            "statement": "Path vector routing is described in RFC 1322 and is used for intradomain routing.",
            "answer": false,
            "correction": "Path vector routing is used for interdomain routing; the slide says it is described in RFC 1322.",
            "explanation": "The slide introduces path vector precisely because distance vector and link state are intradomain protocols that cannot be used between autonomous systems.",
            "difficulty": "Easy",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "TF-005",
            "statement": "Metric comparison between routes is valid only within the same routing protocol.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide marks the metric factor as valid only within the same routing protocol, and says that because a metric is specific to its protocol, a multiprotocol router must use external heuristics such as administrative distance to choose between protocols.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "TF-006",
            "statement": "A deterministic routing algorithm always selects the same route to a given endpoint until it learns that another route is superior.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is the slide's description of deterministic dynamic routing, contrasted with randomised algorithms such as Valiant's paradigm that route through randomly chosen intermediate targets to avoid hotspots.",
            "difficulty": "Easy",
            "topic": "Routing models",
            "source": "Chapter 8, slide 218"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain routing, packet forwarding and the routing table.",
            "modelAnswer": "Routing is choosing the traffic route within a network or across multiple networks, and it happens in circuit-switched networks such as the PSTN, in computer networks such as the Internet, and in transport networks. In a packet-switched network, routing is the high-level decision to forward packets from a source to a destination through an intermediate network node using a specific packet-forwarding mechanism. Packet forwarding is the narrower act of transferring logically directed packets from one network interface to another. The intermediate nodes are network hardware devices such as routers, bridges, gateways, firewalls and switches, and a general-purpose computer can also transfer packets and route without specialised hardware. Routing directs packets according to a routing table that tracks routes to multiple network destinations, which is why constructing and maintaining the table in the router's memory matters for efficient routing. Routing is often contrasted with bridging, on the assumption that network addresses are structured and that similar addresses mean proximity, and a structured address lets one table entry represent a route to a group of devices.",
            "keyPoints": [
              "Routing chooses the route, forwarding moves the packet between interfaces",
              "Intermediate nodes: routers, bridges, gateways, firewalls, switches",
              "The routing table in the router's memory drives the decision",
              "Structured addresses let one entry stand for many devices, which is why routing beats bridging in large networks"
            ],
            "difficulty": "Medium",
            "topic": "Routing basics",
            "source": "Chapter 8, slides 207 and 208"
          },
          {
            "id": "ORAL-002",
            "question": "Describe the five delivery schemes and say which one the Internet uses most.",
            "modelAnswer": "Routing schemes differ in how they deliver messages. Unicast delivers a message to a single specific node. Anycast delivers a message to anyone out of a group of nodes, typically the one nearest to the source. Multicast delivers to a group of nodes that have expressed interest in receiving the message. Geocast delivers to a geographic area. Broadcast delivers to all nodes in the network. Unicast is the dominant form of message delivery on the Internet, and the chapter's routing algorithms are unicast algorithms.",
            "keyPoints": [
              "Unicast: one specific node",
              "Anycast: one of a group, typically the nearest",
              "Multicast: a group that expressed interest",
              "Geocast: a geographic area",
              "Broadcast: all nodes; unicast dominates the Internet"
            ],
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "ORAL-003",
            "question": "Compare distance vector and link state routing.",
            "modelAnswer": "Distance vector routing uses the Bellman-Ford algorithm: it assigns a cost number to each link, and a node sends information through the route that gives the lowest total cost. A node starts knowing only its immediate neighbours and the direct cost of reaching them, and holds a distance table of destination, total cost and next hop; each node regularly evaluates its cost against what its neighbours send, keeps the information only when it is an improvement, and over time every node learns the best next hop and lowest cost to every destination. When a node goes down, the node that used it as a next hop discards the entry and propagates the update. Link state routing works differently: each node floods the entire network with information about its neighbouring nodes, every node independently builds a graphical map of the network, and each router runs a standard shortest path algorithm such as Dijkstra's to find its minimum cost path to all other nodes, producing a tree rooted at that node, which is used to build the routing table. So distance vector exchanges vectors of distances with neighbours, while link state distributes the topology and computes from the map.",
            "keyPoints": [
              "Distance vector: Bellman-Ford, distance vectors from neighbours, next hop and total cost",
              "Link state: flood link information, build a map, run Dijkstra, get a shortest path tree",
              "Distance vector knows only what neighbours claim; link state knows the whole topology",
              "Link state costs more resources and floods more traffic"
            ],
            "difficulty": "Hard",
            "topic": "Routing algorithms",
            "source": "Chapter 8, slides 209 to 213"
          },
          {
            "id": "ORAL-004",
            "question": "Why does interdomain routing use path vector, and how does it work?",
            "modelAnswer": "Distance vector and link state are both intradomain routing protocols: they are used within an autonomous system and are not used between autonomous systems, and both are cumbersome on large networks. Distance vector routing is unstable if there are more than a few hops in the domain, and link state routing requires huge resources to calculate the routing table and adds traffic through flooding. Path vector routing is used for interdomain routing. It is similar to distance vector routing, but assumes that one node, possibly several, in each autonomous system operates on behalf of the whole system: the speaker node. The speaker node creates a routing table and advertises it to speaker nodes in neighbouring autonomous systems, so only speaker nodes communicate with each other, and a speaker announces its route rather than a metric. The advertisement is a destination address plus a route description, the sequence of routing domains the reachability information has crossed, carried in a path attribute. Path vector routing is described in RFC 1322.",
            "keyPoints": [
              "Distance vector and link state are intradomain and do not scale to interdomain",
              "One speaker node per autonomous system advertises on its behalf",
              "What is advertised is a destination with a path of domains, not a metric",
              "Described in RFC 1322"
            ],
            "difficulty": "Hard",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "ORAL-005",
            "question": "In what order are overlapping routes selected?",
            "modelAnswer": "To select a route you apply routing metrics to several routes and pick the best. Metrics are calculated by the routing algorithms and can include bandwidth, network delay, number of hops, path cost, load, MTU, reliability and cost of communication; the routing table stores only the best route, while the link-state database can hold all the information. For overlapping or equivalent routes the algorithm considers three factors in order. First, prefix length: the longer subnet mask takes precedence, whether the routes are within one routing protocol or from different ones. Second, metric: the lower metric or cost has priority, and this is valid only within the same routing protocol. Third, administrative distance: routes learned from more reliable routing protocols have priority, valid only between different routing protocols. Because a metric is specific to its protocol, a multiprotocol router needs external heuristics, and on Cisco routers an administrative distance is assigned to each route, where lower means more trusted.",
            "keyPoints": [
              "Prefix length first, longer mask wins, within or across protocols",
              "Metric second, lower wins, only within one protocol",
              "Administrative distance third, only between protocols, lower is more trusted",
              "Metrics include bandwidth, delay, hop count, cost, load, MTU, reliability"
            ],
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slides 215 and 216"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Ethernet Technologies: CSMA/CD, Fast Ethernet and Gigabit Ethernet",
        "demo": false,
        "source": "questions/computer-networks/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which IEEE standard defines Ethernet?",
            "options": [
              {
                "label": "A",
                "text": "802.3"
              },
              {
                "label": "B",
                "text": "802.5"
              },
              {
                "label": "C",
                "text": "802.11"
              },
              {
                "label": "D",
                "text": "802.2"
              }
            ],
            "answer": "A",
            "explanation": "The slide says Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5, and that IEEE 802.3 LANs are now the dominant LAN type.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "MCQ-002",
            "question": "Which two media access control methods does the slide name?",
            "options": [
              {
                "label": "A",
                "text": "CSMA/CD and token passing"
              },
              {
                "label": "B",
                "text": "TDMA and FDMA"
              },
              {
                "label": "C",
                "text": "CSMA/CA and ALOHA"
              },
              {
                "label": "D",
                "text": "Polling and priority queuing"
              }
            ],
            "answer": "A",
            "explanation": "To share bandwidth equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing.",
            "difficulty": "Easy",
            "topic": "Media access control",
            "source": "Chapter 9, slide 220"
          },
          {
            "id": "MCQ-003",
            "question": "Why does the slide say IEEE 802.3 LANs became the dominant LAN type?",
            "options": [
              {
                "label": "A",
                "text": "Because they need no addressing"
              },
              {
                "label": "B",
                "text": "Because CSMA/CD can operate at much higher bit rates"
              },
              {
                "label": "C",
                "text": "Because they use only fibre optic cable"
              },
              {
                "label": "D",
                "text": "Because they use a central controller"
              }
            ],
            "answer": "B",
            "explanation": "The slide says 802.3 LANs are now dominant mainly because the CSMA/CD MAC method can operate at much higher bit rates, which became possible thanks to advances in transmission technology.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "MCQ-004",
            "question": "How does an Ethernet network coordinate transmission?",
            "options": [
              {
                "label": "A",
                "text": "A central controller grants turns to each station"
              },
              {
                "label": "B",
                "text": "All stations participate in a distributed scheme called CSMA"
              },
              {
                "label": "C",
                "text": "Each station has a fixed time slot"
              },
              {
                "label": "D",
                "text": "A token circulates around the cable"
              }
            ],
            "answer": "B",
            "explanation": "An Ethernet network does not have a centralised controller that tells each station how to take its turn. Instead all computers connected to the network participate in a distributed coordinated scheme called Carrier Sense Multiple Access.",
            "difficulty": "Easy",
            "topic": "CSMA",
            "source": "Chapter 9, slides 222 and 223"
          },
          {
            "id": "MCQ-005",
            "question": "In the CSMA/CD flowchart, what does a station do when it detects a collision?",
            "options": [
              {
                "label": "A",
                "text": "Finishes the current frame and stops"
              },
              {
                "label": "B",
                "text": "Sends a jam signal, then waits according to the backoff strategy"
              },
              {
                "label": "C",
                "text": "Switches to the token method"
              },
              {
                "label": "D",
                "text": "Increases its transmission speed"
              }
            ],
            "answer": "B",
            "explanation": "On the collision branch the station sends a jam signal, then waits according to the backoff strategy and returns to checking whether the medium is free.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slide 225"
          },
          {
            "id": "MCQ-006",
            "question": "What happens to data when two stations transmit at the same time on a shared Ethernet medium?",
            "options": [
              {
                "label": "A",
                "text": "The frames are queued and both are delivered"
              },
              {
                "label": "B",
                "text": "They collide and are destroyed, so the data must be retransmitted"
              },
              {
                "label": "C",
                "text": "The later frame is discarded and the earlier one delivered"
              },
              {
                "label": "D",
                "text": "The medium switches to full duplex"
              }
            ],
            "answer": "B",
            "explanation": "The slide says that if two sets of data are placed on the environment at the same time they will collide, destroying data, and if data are destroyed during transmission they must be retransmitted; after the collision each host waits a short time interval and broadcasts again.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "MCQ-007",
            "question": "What transmission speed does Fast Ethernet support?",
            "options": [
              {
                "label": "A",
                "text": "10 Mbps"
              },
              {
                "label": "B",
                "text": "100 Mbps"
              },
              {
                "label": "C",
                "text": "1 Gbps"
              },
              {
                "label": "D",
                "text": "155 Mbps"
              }
            ],
            "answer": "B",
            "explanation": "The Ethernet protocol gained a new standard supporting 100 Mbps, commonly called Fast Ethernet, which requires more expensive concentrators and hubs as well as network interface cards.",
            "difficulty": "Easy",
            "topic": "Fast Ethernet",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "MCQ-008",
            "question": "What is Gigabit Ethernet mainly used for at the time of the slide?",
            "options": [
              {
                "label": "A",
                "text": "Connections to workstations"
              },
              {
                "label": "B",
                "text": "Backbones on a network"
              },
              {
                "label": "C",
                "text": "Wireless access points"
              },
              {
                "label": "D",
                "text": "Telephone lines"
              }
            ],
            "answer": "B",
            "explanation": "Gigabit Ethernet, at 1 Gbps, is mainly used for backbones on a network at this time, and in the future it is likely to be used for connections to workstations and servers.",
            "difficulty": "Easy",
            "topic": "Gigabit Ethernet",
            "source": "Chapter 9, slide 226"
          },
          {
            "id": "MCQ-009",
            "question": "Which wireless LAN standard does the slide say is compatible with IEEE 802.3 LANs?",
            "options": [
              {
                "label": "A",
                "text": "IEEE 802.11"
              },
              {
                "label": "B",
                "text": "IEEE 802.5"
              },
              {
                "label": "C",
                "text": "IEEE 802.2"
              },
              {
                "label": "D",
                "text": "IEEE 802.1Q"
              }
            ],
            "answer": "A",
            "explanation": "The slide says several wireless LANs have been developed and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.",
            "difficulty": "Easy",
            "topic": "Wireless LANs",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "MCQ-010",
            "question": "Why is a LAN usually built from several segments rather than one shared cable?",
            "options": [
              {
                "label": "A",
                "text": "Because each MAC method fixes a maximum number of stations and a maximum medium length"
              },
              {
                "label": "B",
                "text": "Because segments are cheaper than cable"
              },
              {
                "label": "C",
                "text": "Because routing requires multiple segments"
              },
              {
                "label": "D",
                "text": "Because Ethernet cannot use repeaters"
              }
            ],
            "answer": "A",
            "explanation": "Both MAC methods have a defined maximum number of connected stations and a maximum length of the transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple segments interconnected by repeaters, bridges or high-speed switches.",
            "difficulty": "Medium",
            "topic": "LAN structure",
            "source": "Chapter 9, slide 220"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An Ethernet network has a centralised controller that decides which station transmits next.",
            "answer": false,
            "correction": "An Ethernet network does not have a centralised controller; all computers participate in a distributed coordinated scheme called Carrier Sense Multiple Access.",
            "explanation": "The slide makes the absence of a central controller the interesting part of Ethernet's coordination mechanism.",
            "difficulty": "Easy",
            "topic": "CSMA",
            "source": "Chapter 9, slides 222 and 223"
          },
          {
            "id": "TF-002",
            "statement": "Token Ring LANs are defined in IEEE 802.5.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "TF-003",
            "statement": "All IEEE 802.3 LANs use fixed wiring, such as coaxial cable, twisted pair or optical fibre.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says all IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and that wireless LANs were developed separately, with 802.11 compatible with 802.3.",
            "difficulty": "Easy",
            "topic": "Media",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "TF-004",
            "statement": "After a collision, a station sends a jam signal before waiting according to the backoff strategy.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The flowchart's collision branch goes to Send Jam signal and then to Wait according to Backoff strategy, before the station tests the medium again.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slide 225"
          },
          {
            "id": "TF-005",
            "statement": "Gigabit Ethernet supports 1 Gbps and can run over both fibre optic cable and copper.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives 1 Gbps for Gigabit Ethernet and says it can be used with fibre optic cables and copper, naming 1000BaseTX as the copper wire whose formal standard was expected in 1999.",
            "difficulty": "Easy",
            "topic": "Gigabit Ethernet",
            "source": "Chapter 9, slide 226"
          },
          {
            "id": "TF-006",
            "statement": "Fast Ethernet requires cheaper hubs and network interface cards than earlier Ethernet.",
            "answer": false,
            "correction": "Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards.",
            "explanation": "The slide's point is that the tenfold speed increase was bought with new, more expensive hardware at both the hub and the network card.",
            "difficulty": "Easy",
            "topic": "Fast Ethernet",
            "source": "Chapter 9, slides 225 and 226"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the IEEE 802 series and how bandwidth is shared on a LAN.",
            "modelAnswer": "The body responsible for international LAN standards is the IEEE, and all the different types of LAN are part of the IEEE 802 series. They operate over one network of high-speed shared transmission of bits, with all stations and their associated information frames sharing the transmission sessions. To ensure the transmission bandwidth is shared equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing. Both have a defined maximum number of connected stations and a maximum length of the associated transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple LAN segments interconnected by devices such as repeaters or bridges and high-speed switches.",
            "keyPoints": [
              "IEEE sets the LAN standards, all in the 802 series",
              "One shared high-speed medium, bandwidth shared among stations",
              "Two MAC methods: CSMA/CD and token passing",
              "Each method fixes a maximum station count and medium length",
              "Therefore LANs are multiple segments joined by repeaters, bridges or switches"
            ],
            "difficulty": "Medium",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 220"
          },
          {
            "id": "ORAL-002",
            "question": "Compare IEEE 802.3 and IEEE 802.5, and explain why one became dominant.",
            "modelAnswer": "Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5. The 802.3 family uses the CSMA/CD media access method, while the 802.5 family uses token control. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates, which have become possible thanks to advances in transmission technology in recent years. All IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and the wireless standard compatible with 802.3 is defined in IEEE 802.11.",
            "keyPoints": [
              "802.3 is Ethernet with CSMA/CD, 802.5 is Token Ring with a token",
              "802.3 dominates because CSMA/CD scales to higher bit rates",
              "802.3 media: coax, twisted pair, fibre",
              "802.11 is the compatible wireless standard"
            ],
            "difficulty": "Medium",
            "topic": "LAN standards",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "ORAL-003",
            "question": "Explain CSMA and then CSMA/CD, including what happens after a collision.",
            "modelAnswer": "CSMA is Carrier Sense Multiple Access. The most interesting aspect of Ethernet is the mechanism used to coordinate transmission: there is no centralised controller telling each station how to take its turn on the shared cable, and instead all computers connected to the network participate in a distributed coordinated scheme. Carrier sense means a station listens to the medium before sending; multiple access means every station is attached to the same medium and can transmit on it. CSMA/CD adds collision detection: a node ready to transmit asks whether the medium is free, waits according to a backoff strategy if it is not, and starts sending if it is. While sending it checks for a collision; if two sets of data were placed on the environment at the same time they collide and are destroyed, so the station sends a jam signal, waits according to the backoff strategy, and tries again. If there is no collision it waits for the end of transmission, and network access is finished. After a collision each host waits a short time interval and broadcasts the data again.",
            "keyPoints": [
              "No central controller, a distributed scheme",
              "Carrier sense: listen before sending; multiple access: everyone on the medium",
              "Collision detection: two transmissions destroy each other",
              "Jam signal, then backoff, then retry",
              "Data destroyed in a collision must be retransmitted"
            ],
            "difficulty": "Medium",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slides 222 to 226"
          },
          {
            "id": "ORAL-004",
            "question": "Describe Fast Ethernet and Gigabit Ethernet and what each one requires.",
            "modelAnswer": "The Ethernet protocol gained a new standard that supports 100 Mbps, developed to enable a higher transmission speed, commonly called Fast Ethernet. Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards, and the slide adds a requirement about the cable. The latest development in the Ethernet standard is a protocol with a transmission speed of 1 Gbps, Gigabit Ethernet, which is mainly used for backbones on a network at this time and is likely in future to be used for connections to workstations and servers. It can be used with fibre optic cables and copper, and the 1000BaseTX copper wire used for Gigabit Ethernet expects its formal standard in 1999. In both cases the MAC method stays the same and the hardware and medium change.",
            "keyPoints": [
              "Fast Ethernet: 100 Mbps, needs more expensive hubs, concentrators and NICs",
              "Gigabit Ethernet: 1 Gbps, used for backbones, fibre or copper",
              "1000BaseTX is the copper standard, expected in 1999",
              "Same MAC method, faster hardware underneath"
            ],
            "difficulty": "Medium",
            "topic": "Ethernet speeds",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "ORAL-005",
            "question": "What does the slide say about wireless LANs and their relation to Ethernet?",
            "modelAnswer": "All IEEE 802.3 LANs use fixed wiring as a transmission medium: coaxial cable, twisted pair, and, most recently, optical fibre. However, the advent of sophisticated palmtops and laptops means that in addition to operating as handheld devices they often need to communicate with computers connected to a wired LAN, so several wireless LANs have been developed, and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.",
            "keyPoints": [
              "802.3 is wired: coax, twisted pair, fibre",
              "Laptops and palmtops need to reach the wired LAN",
              "Several wireless LANs were developed",
              "802.11 is the one compatible with 802.3"
            ],
            "difficulty": "Easy",
            "topic": "Wireless LANs",
            "source": "Chapter 9, slides 221 and 222"
          }
        ]
      }
    }
  },
  "logic-programming": {
    "slug": "logic-programming",
    "code": "CS313P",
    "name": "Logic Programming",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "Declarative vs Imperative Programming, Logic and Reasoning",
        "demo": false,
        "source": "questions/logic-programming/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "In imperative programs, how are WHAT is to be computed and HOW it is to be computed related?",
            "options": [
              {
                "label": "A",
                "text": "WHAT is separated from HOW, and the interpreter decides HOW"
              },
              {
                "label": "B",
                "text": "The description of WHAT is intertwined with HOW, which involves organizing data and sequencing instructions"
              },
              {
                "label": "C",
                "text": "HOW is left entirely to the compiler and never appears in the program"
              },
              {
                "label": "D",
                "text": "WHAT is expressed as predicates and HOW as constraints"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines imperative programs as those where the description of WHAT is to be computed is intertwined with HOW it is to be computed, the latter involving organization of data and sequencing of instructions in one module or more.",
            "difficulty": "Easy",
            "topic": "Imperative vs declarative programming",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "In declarative programming, who is responsible for HOW the computation is carried out?",
            "options": [
              {
                "label": "A",
                "text": "The programmer"
              },
              {
                "label": "B",
                "text": "The interpreter or compiler"
              },
              {
                "label": "C",
                "text": "The operating system scheduler"
              },
              {
                "label": "D",
                "text": "The database administrator"
              }
            ],
            "answer": "B",
            "explanation": "Declarative programs separate WHAT from HOW: the former is the programmer's responsibility, whereas the latter is the interpreter's or compiler's responsibility, like Prolog and Visual Prolog.",
            "difficulty": "Easy",
            "topic": "Imperative vs declarative programming",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-003",
            "question": "According to the comparison table, which statement describes control flow in declarative programming?",
            "options": [
              {
                "label": "A",
                "text": "Explicit control flow using loops, conditionals and function calls"
              },
              {
                "label": "B",
                "text": "Control flow is impossible to express"
              },
              {
                "label": "C",
                "text": "Implicit control flow: the language runtime determines the order of execution"
              },
              {
                "label": "D",
                "text": "Control flow is written by the programmer in assembly"
              }
            ],
            "answer": "C",
            "explanation": "The table lists declarative control flow as implicit, with the language runtime determining the order of execution, while imperative control flow is explicit using loops, conditionals and function calls.",
            "difficulty": "Easy",
            "topic": "Comparison of the two paradigms",
            "source": "Slide 4"
          },
          {
            "id": "MCQ-004",
            "question": "Which group lists only declarative paradigm examples as given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Procedural programming, object-oriented programming"
              },
              {
                "label": "B",
                "text": "Functional programming, logic programming, database query languages"
              },
              {
                "label": "C",
                "text": "Structured programming, modular programming"
              },
              {
                "label": "D",
                "text": "Assembly, machine code"
              }
            ],
            "answer": "B",
            "explanation": "The table gives functional programming, logic programming and database query languages as declarative paradigm examples, and procedural and object-oriented programming on the imperative side.",
            "difficulty": "Easy",
            "topic": "Comparison of the two paradigms",
            "source": "Slide 5"
          },
          {
            "id": "MCQ-005",
            "question": "In the declarative style, what does a variable stand for?",
            "options": [
              {
                "label": "A",
                "text": "A memory location that can be reassigned"
              },
              {
                "label": "B",
                "text": "An arbitrary value, used to abbreviate an infinite collection of equations"
              },
              {
                "label": "C",
                "text": "A pointer to another variable"
              },
              {
                "label": "D",
                "text": "A loop counter"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that in declarative style a variable stands for an arbitrary value and is used to abbreviate an infinite collection of equations, as in `for all x : 0 + x = x`.",
            "difficulty": "Medium",
            "topic": "Role of variables and immutability",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-006",
            "question": "The lecture describes a declarative variable as which of the following?",
            "options": [
              {
                "label": "A",
                "text": "An assign-only-once imperative variable"
              },
              {
                "label": "B",
                "text": "A variable that can be assigned any number of times"
              },
              {
                "label": "C",
                "text": "A constant with no value"
              },
              {
                "label": "D",
                "text": "A function of time"
              }
            ],
            "answer": "A",
            "explanation": "The slide states that a declarative variable can be viewed as an assign-only-once imperative variable, because it is not a location whose contents are replaced.",
            "difficulty": "Medium",
            "topic": "Role of variables and immutability",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-007",
            "question": "How does the lecture define logic?",
            "options": [
              {
                "label": "A",
                "text": "A programming language for databases"
              },
              {
                "label": "B",
                "text": "A means of formalizing the human thought process, the science of reasoning"
              },
              {
                "label": "C",
                "text": "A method of measuring the complexity of algorithms"
              },
              {
                "label": "D",
                "text": "A branch of mathematics concerned only with numbers"
              }
            ],
            "answer": "B",
            "explanation": "The definition on the slide is that logic means a means of formalizing the human thought process, that is, it is the science of reasoning, or the study of correct reasoning.",
            "difficulty": "Easy",
            "topic": "Logic definition",
            "source": "Slide 8"
          },
          {
            "id": "MCQ-008",
            "question": "Which statement about informal logic is correct according to the lecture?",
            "options": [
              {
                "label": "A",
                "text": "It uses deductive reasoning and requires premises that must be true"
              },
              {
                "label": "B",
                "text": "It is what is typically used in daily reasoning and may yield incorrect conclusions"
              },
              {
                "label": "C",
                "text": "It replaces ambiguous words with the symbols ∧, ∨ and →"
              },
              {
                "label": "D",
                "text": "It is the broader category that contains formal logic"
              }
            ],
            "answer": "B",
            "explanation": "Informal logic is the reasoning used in personal exchanges; it teaches quick methods for detecting bad reasoning and may yield incorrect conclusions, as in the penicillin example.",
            "difficulty": "Easy",
            "topic": "Logic types",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-009",
            "question": "What is the relationship between formal logic and symbolic logic?",
            "options": [
              {
                "label": "A",
                "text": "They are unrelated subjects"
              },
              {
                "label": "B",
                "text": "Symbolic logic is the broader category and formal logic is one of its types"
              },
              {
                "label": "C",
                "text": "Formal logic is the broader category, and symbolic logic is a type of formal logic that uses symbols as its primary tool"
              },
              {
                "label": "D",
                "text": "Formal logic uses only natural language and symbolic logic uses only arithmetic"
              }
            ],
            "answer": "C",
            "explanation": "The slide states that formal logic is the broader category, the study of reasoning using formal systems with precise rules, and that symbolic logic is a type of formal logic, the specific implementation that uses symbols as its primary tool.",
            "difficulty": "Medium",
            "topic": "Logic types",
            "source": "Slide 15"
          },
          {
            "id": "MCQ-010",
            "question": "\"The grass is wet. The most likely explanation is that it rained.\" Which type of reasoning does the lecture use this example for?",
            "options": [
              {
                "label": "A",
                "text": "Deductive reasoning"
              },
              {
                "label": "B",
                "text": "Inductive reasoning"
              },
              {
                "label": "C",
                "text": "Abductive reasoning"
              },
              {
                "label": "D",
                "text": "Reasoning by analogy"
              }
            ],
            "answer": "C",
            "explanation": "Abductive reasoning begins with an observation and seeks the simplest and most likely explanation, which provides the best prediction; the wet grass example is the slide's example of it.",
            "difficulty": "Medium",
            "topic": "Reasoning types",
            "source": "Slide 17"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Declarative programming avoids or minimizes mutable state and emphasizes immutability.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the \"State\" row of the lecture's comparison table.",
            "difficulty": "Easy",
            "topic": "Comparison of the two paradigms",
            "source": "Slide 4"
          },
          {
            "id": "TF-002",
            "statement": "The lecture lists \"harder to parallelize\" among the advantages of imperative programming.",
            "answer": false,
            "correction": "The lecture lists \"harder to parallelize\" among the disadvantages (cons) of imperative programming; easier parallelization is an advantage of declarative programming.",
            "explanation": "The pros and cons slide places \"harder to parallelize\" under imperative cons and \"easier to parallelize (due to immutability)\" under declarative pros.",
            "difficulty": "Easy",
            "topic": "Pros and cons",
            "source": "Slide 6"
          },
          {
            "id": "TF-003",
            "statement": "Formal logic eliminates natural-language difficulties by using a formal language for encoding information.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states exactly this, and gives propositional logic and predicate logic as examples of formal logic.",
            "difficulty": "Easy",
            "topic": "Logic types",
            "source": "Slide 11"
          },
          {
            "id": "TF-004",
            "statement": "Symbolic logic was developed before logic was ever studied using natural language.",
            "answer": false,
            "correction": "Before the development of symbolic logic, logic was studied primarily using natural language, which is often ambiguous.",
            "explanation": "The slide says logic was studied primarily using natural language before symbolic logic was developed.",
            "difficulty": "Easy",
            "topic": "Logic types",
            "source": "Slide 13"
          },
          {
            "id": "TF-005",
            "statement": "An inductive conclusion is certain when the premises are true.",
            "answer": false,
            "correction": "An inductive conclusion is probabilistic; it is deductive reasoning that reaches a certain conclusion when the premises are true.",
            "explanation": "The reasoning-types diagram labels deductive conclusions \"(Certain)\" and inductive conclusions \"(Probabilistic)\".",
            "difficulty": "Medium",
            "topic": "Reasoning types",
            "source": "Slide 16"
          },
          {
            "id": "TF-006",
            "statement": "The lecture gives program verification and proving properties as uses of the logic of computation.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Under uses of logic, the slide lists logic of computation as program verification and proving properties, and computational logic as the direct use of logic as a programming tool.",
            "difficulty": "Easy",
            "topic": "Logic definition",
            "source": "Slide 8"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the difference between declarative and imperative programming, with an example of the same task in both.",
            "modelAnswer": "In imperative programming the description of what is to be computed is intertwined with how it is to be computed: the programmer organizes the data and sequences the instructions, as in structured or object-oriented programming. In declarative programming the what is separated from the how: the programmer states the logic, and the interpreter or compiler determines the order of execution, as in Prolog. To sum a list, the imperative programmer writes a counter and a loop over the elements, while the declarative programmer writes `sum(list)` or a relation and leaves the traversal to the engine.",
            "keyPoints": [
              "Imperative: WHAT and HOW intertwined, programmer controls the sequence.",
              "Declarative: WHAT separated from HOW, runtime decides execution order.",
              "Same example in both styles, for instance summing or filtering a list."
            ],
            "difficulty": "Medium",
            "topic": "Imperative vs declarative programming",
            "source": "Slides 3-5"
          },
          {
            "id": "ORAL-002",
            "question": "What are the types of logic, and how do they differ?",
            "modelAnswer": "Logic is divided into formal, informal and symbolic. Informal logic is the reasoning used in daily life and personal exchanges; it teaches quick methods for detecting bad reasoning but may yield incorrect conclusions. Formal logic uses deductive reasoning with premises that must be true, and eliminates natural-language difficulties through a formal language; propositional logic and predicate logic are examples of it. Symbolic logic is the use of symbolic notation and a calculus of mechanical rules, and it is a type of formal logic, the specific implementation that uses symbols as its primary tool.",
            "keyPoints": [
              "Three types: formal, informal, symbolic.",
              "Informal: daily reasoning, may be incorrect.",
              "Formal: deductive, premises must be true, formal language.",
              "Symbolic: symbols plus a calculus; a type of formal logic."
            ],
            "difficulty": "Medium",
            "topic": "Logic types",
            "source": "Slides 9-15"
          },
          {
            "id": "ORAL-003",
            "question": "Name the types of reasoning and give the lecture's example of each.",
            "modelAnswer": "Deductive reasoning starts with a general rule and applies it to a specific situation: all men are mortal, Socrates is a man, therefore Socrates is mortal. Inductive reasoning draws a general conclusion from specific observations: every swan I have seen is white, therefore all swans are white. Abductive reasoning begins with an observation and seeks the most likely explanation: the grass is wet, so it most likely rained. The lecture also names reasoning by analogy, which reasons from the similarity of two situations, as when wires are treated like pipes and the current is concluded to be proportional to the diameter.",
            "keyPoints": [
              "Deductive: general rule to certain specific conclusion.",
              "Inductive: specific observations to probable general conclusion.",
              "Abductive: observation to most likely explanation.",
              "Analogy: similarity of two situations."
            ],
            "difficulty": "Medium",
            "topic": "Reasoning types",
            "source": "Slides 17-18"
          },
          {
            "id": "ORAL-004",
            "question": "What does the lecture mean by immutability, and how does it explain the difference between a declarative and an imperative variable?",
            "modelAnswer": "In declarative style a variable stands for an arbitrary value and is used to abbreviate an infinite collection of equations, so `for all x : 0 + x = x` describes every value of x at once and is never updated. In imperative style a variable is a location that can hold a value and can be changed through an assignment such as `x := x + 1`. That is why a declarative variable can be viewed as an assign-only-once imperative variable, and why declarative programs emphasize immutability and are easier to parallelize.",
            "keyPoints": [
              "Declarative variable: name for any value, abbreviates infinitely many equations.",
              "Imperative variable: a location changed by assignment.",
              "Declarative variable equals an assign-only-once imperative variable.",
              "Immutability is why declarative code parallelizes more easily."
            ],
            "difficulty": "Medium",
            "topic": "Role of variables and immutability",
            "source": "Slides 4, 6, 7"
          },
          {
            "id": "ORAL-005",
            "question": "Why is logic important for computer science? Give the applications the lecture lists.",
            "modelAnswer": "Logic formalizes human reasoning, so it allows us to reason about the correctness of programs and to represent problems and solve them. The lecture separates the logic of computation, which is program verification and proving properties, from computational logic, which is the direct use of logic as a programming tool. It applies logic in artificial intelligence, mathematics, where automated reasoning programs can check and even produce proofs, software analysis, where properties such as correctness, termination and complexity are verified, law and business through expert systems, hardware engineering for simulation, configuration, simplification and diagnosis, and databases.",
            "keyPoints": [
              "Logic gives a formal basis for reasoning about programs.",
              "Logic of computation: verification and proving properties.",
              "Computational logic: logic as a programming tool.",
              "Applications: AI, mathematics, software analysis, law and business, hardware engineering, databases."
            ],
            "difficulty": "Easy",
            "topic": "Applications of logic",
            "source": "Slides 8, 19-21"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Propositional Logic: Syntax and Semantics",
        "demo": false,
        "source": "questions/logic-programming/lecture-02.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 5,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What are the fundamental building blocks of propositional logic?",
            "options": [
              {
                "label": "A",
                "text": "Predicates and quantifiers"
              },
              {
                "label": "B",
                "text": "Entire propositions, declarative statements that can be either true or false"
              },
              {
                "label": "C",
                "text": "Functions and variables"
              },
              {
                "label": "D",
                "text": "Clauses and literals"
              }
            ],
            "answer": "B",
            "explanation": "Propositional logic's building blocks are entire propositions combined with logical operators, and it treats each proposition as an indivisible unit.",
            "difficulty": "Easy",
            "topic": "Propositional logic definition",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "Which connective is represented by the symbol →?",
            "options": [
              {
                "label": "A",
                "text": "Conjunction, AND"
              },
              {
                "label": "B",
                "text": "Disjunction, OR"
              },
              {
                "label": "C",
                "text": "Implication, IF...THEN"
              },
              {
                "label": "D",
                "text": "Biconditional, IF AND ONLY IF"
              }
            ],
            "answer": "C",
            "explanation": "The connectives table gives implication as →, meaning IF...THEN, with the example \"If it is raining, then the ground is wet\" as P → Q.",
            "difficulty": "Easy",
            "topic": "Connectives",
            "source": "Slide 4"
          },
          {
            "id": "MCQ-003",
            "question": "According to the syntax rules, which of these is a well-formed formula?",
            "options": [
              {
                "label": "A",
                "text": "pqr"
              },
              {
                "label": "B",
                "text": "¬pv"
              },
              {
                "label": "C",
                "text": "¬pv¬p"
              },
              {
                "label": "D",
                "text": "(p&q)v(p¬&q)"
              }
            ],
            "answer": "C",
            "explanation": "The lecture's check table marks ¬pv¬p as wff, and marks pqr, ¬pv and (p&q)v(p¬&q) as not wff.",
            "difficulty": "Medium",
            "topic": "Syntax",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-004",
            "question": "How many truth assignments does a sentence with three distinct statement letters have?",
            "options": [
              {
                "label": "A",
                "text": "3"
              },
              {
                "label": "B",
                "text": "6"
              },
              {
                "label": "C",
                "text": "8"
              },
              {
                "label": "D",
                "text": "9"
              }
            ],
            "answer": "C",
            "explanation": "If a wff has n distinct statement letters the number of possible assignments is 2^n, so for three letters it is 2^3 = 8.",
            "difficulty": "Easy",
            "topic": "Semantics",
            "source": "Slide 18"
          },
          {
            "id": "MCQ-005",
            "question": "Under what single condition is the implication P → Q false?",
            "options": [
              {
                "label": "A",
                "text": "P is true and Q is false"
              },
              {
                "label": "B",
                "text": "P is false and Q is true"
              },
              {
                "label": "C",
                "text": "Both are false"
              },
              {
                "label": "D",
                "text": "Both are true"
              }
            ],
            "answer": "A",
            "explanation": "Implication is defined to be false only when P is true and Q is false; the slide's way of remembering it is \"a true promise cannot be broken\".",
            "difficulty": "Easy",
            "topic": "Truth tables",
            "source": "Slide 16"
          },
          {
            "id": "MCQ-006",
            "question": "What is satisfaction, as the lecture defines it?",
            "options": [
              {
                "label": "A",
                "text": "Determining the truth value of a compound sentence given an assignment"
              },
              {
                "label": "B",
                "text": "Beginning with one or more compound sentences and finding which truth assignments satisfy them"
              },
              {
                "label": "C",
                "text": "Replacing a formula by a shorter equivalent one"
              },
              {
                "label": "D",
                "text": "Assigning letters to atomic propositions"
              }
            ],
            "answer": "B",
            "explanation": "Satisfaction is the opposite of evaluation: we begin with one or more compound sentences and try to figure out which truth assignments satisfy those sentences.",
            "difficulty": "Medium",
            "topic": "Semantics",
            "source": "Slide 18"
          },
          {
            "id": "MCQ-007",
            "question": "Which formula is the lecture's example of a tautology?",
            "options": [
              {
                "label": "A",
                "text": "P ∧ ¬P"
              },
              {
                "label": "B",
                "text": "P ∨ ¬P"
              },
              {
                "label": "C",
                "text": "P ∧ Q"
              },
              {
                "label": "D",
                "text": "¬(P ∧ Q)"
              }
            ],
            "answer": "B",
            "explanation": "The table gives P ∨ ¬P, the Law of Excluded Middle, as the tautology, and P ∧ ¬P, the Law of Non-Contradiction, as the self-contradiction.",
            "difficulty": "Easy",
            "topic": "Logical properties",
            "source": "Slide 22"
          },
          {
            "id": "MCQ-008",
            "question": "In PL', how is conjunction (α & β) defined using only negation and implication?",
            "options": [
              {
                "label": "A",
                "text": "¬α → β"
              },
              {
                "label": "B",
                "text": "¬(α → ¬β)"
              },
              {
                "label": "C",
                "text": "¬α → ¬β"
              },
              {
                "label": "D",
                "text": "α → ¬β"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines AND as ¬(α → ¬β): \"φ and ψ\" is equivalent to \"It is not true that if φ then not ψ\", and the equivalence table confirms the two columns match.",
            "difficulty": "Medium",
            "topic": "PL' (reduced language)",
            "source": "Slides 25, 26"
          },
          {
            "id": "MCQ-009",
            "question": "The sign '|' in PL'' is called the Sheffer stroke and is equivalent to which operator?",
            "options": [
              {
                "label": "A",
                "text": "NOR"
              },
              {
                "label": "B",
                "text": "XOR"
              },
              {
                "label": "C",
                "text": "NAND"
              },
              {
                "label": "D",
                "text": "Biconditional"
              }
            ],
            "answer": "C",
            "explanation": "The slide states that '|' is the Sheffer stroke and is equivalent to NAND; '↓' is the Sheffer dagger and is equivalent to NOR.",
            "difficulty": "Easy",
            "topic": "PL'' (single operator)",
            "source": "Slides 30, 32"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Propositional logic focuses on the internal structure of statements, such as their subject and predicate.",
            "answer": false,
            "correction": "Propositional logic focuses on the relationships between whole statements, not the internal structure of those statements; it treats each proposition as an indivisible unit.",
            "explanation": "The definition slide says exactly that it treats each proposition as an indivisible unit, which is why it is the simplest form of formal logic.",
            "difficulty": "Easy",
            "topic": "Propositional logic definition",
            "source": "Slide 3"
          },
          {
            "id": "TF-002",
            "statement": "A statement letter is any lower-case letter written with or without a numerical subscript, so p, q, p2 and p14 are all statement letters.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the note on the syntax slide, with the same examples.",
            "difficulty": "Easy",
            "topic": "Syntax",
            "source": "Slide 6"
          },
          {
            "id": "TF-003",
            "statement": "Negation has the lowest precedence of the five logical operators.",
            "answer": false,
            "correction": "Negation has the highest precedence; the order from highest to lowest is negation, conjunction, disjunction, implication, biconditional.",
            "explanation": "The precedence slide lists negation first, then conjunction, disjunction, implication and biconditional.",
            "difficulty": "Easy",
            "topic": "Precedence",
            "source": "Slide 14"
          },
          {
            "id": "TF-004",
            "statement": "PL has no simple sign for \"or\" in the exclusive sense, but exclusive or can be represented by negating the biconditional.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that (α ↔ β) can be used to represent the exclusive or relation by negating it, and its table shows ¬(P ↔ Q) true exactly when the two differ.",
            "difficulty": "Medium",
            "topic": "Semantics",
            "source": "Slide 20"
          },
          {
            "id": "TF-005",
            "statement": "The advantage of PL' and PL'' is that they conform better with our ordinary reasoning and thinking habits.",
            "answer": false,
            "correction": "That is the advantage of PL. The advantage of PL' and PL'' is that they simplify the logical language, which makes the work of the deductive systems easier.",
            "explanation": "The comparison slide gives ordinary reasoning habits to PL and simpler deductive work to PL' and PL''.",
            "difficulty": "Medium",
            "topic": "PL versus PL' and PL''",
            "source": "Slide 34"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the syntax rules of propositional logic and use them to show that ¬p ∧ (q → s) is a well-formed formula.",
            "modelAnswer": "The rules are: any statement letter is a WFF; if α is a WFF then (α) is a WFF; if α is a WFF then ¬α is a WFF; if α and β are WFFs then α & β, α v β, α → β and α ↔ β are WFFs; and nothing that cannot be built by these rules is a WFF. For ¬p ∧ (q → s): p, q and s are WFFs by rule 1; ¬p is a WFF by rule 3; q → s is a WFF by rule 4; (q → s) is a WFF by rule 2; and since ¬p and (q → s) are both WFFs, ¬p ∧ (q → s) is a WFF by rule 4.",
            "keyPoints": [
              "The five syntax rules, in order.",
              "Atoms first, then negation, then the implication, then the parentheses.",
              "The final step joins two WFFs with a binary connective."
            ],
            "difficulty": "Medium",
            "topic": "Syntax",
            "source": "Slides 7-9"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the truth tables of the five connectives and why implication is defined as it is.",
            "modelAnswer": "Negation gives the opposite truth value. Conjunction is true only when both parts are true. Disjunction is true when at least one part is true, in the inclusive sense. Implication is false only when the antecedent is true and the consequent false, and true in the other three rows. The biconditional is true only when the two parts have the same truth value. Implication is defined that way because a promise is only broken when the condition holds and the result does not; if the antecedent is false, nothing was promised, so the implication is not false.",
            "keyPoints": [
              "Negation flips; conjunction needs both; disjunction needs one.",
              "Implication false only in the T-F row.",
              "Biconditional is equality of truth values.",
              "\"A true promise cannot be broken\" is the lecture's memory aid."
            ],
            "difficulty": "Medium",
            "topic": "Truth tables",
            "source": "Slides 15-16"
          },
          {
            "id": "ORAL-003",
            "question": "What is the difference between evaluation and satisfaction, and how many assignments does a formula with n letters need?",
            "modelAnswer": "Evaluation determines the truth values of compound sentences given a truth assignment for the truth values of the propositional constants, so it substitutes known values and reduces the formula. Satisfaction is the opposite: we begin with one or more compound sentences and try to figure out which truth assignments satisfy them. A wff with n distinct statement letters has 2^n possible assignments, which is why a formula such as (p & q) → ¬r with three letters needs eight rows.",
            "keyPoints": [
              "Evaluation: assignment known, formula's value computed.",
              "Satisfaction: formula known, assignments that make it true found.",
              "Number of assignments is 2^n."
            ],
            "difficulty": "Medium",
            "topic": "Semantics",
            "source": "Slides 17-19"
          },
          {
            "id": "ORAL-004",
            "question": "Define tautology, self-contradiction, contingency and logical equivalence, with an example of each from the lecture.",
            "modelAnswer": "A tautology is a wff that is true in every possible interpretation, so every row of its truth table is T, for example P ∨ ¬P, the Law of Excluded Middle. A self-contradiction is false in every interpretation, for example P ∧ ¬P, the Law of Non-Contradiction. A contingency is true in some interpretations and false in others, for example P ∧ Q. Two wffs are logically equivalent when they have the same truth value in every possible assignment, for example p → q and ¬p ∨ q, or ¬(P ∧ Q) ≡ ¬P ∨ ¬Q by De Morgan's Law.",
            "keyPoints": [
              "Tautology: always true, P ∨ ¬P.",
              "Self-contradiction: always false, P ∧ ¬P.",
              "Contingency: mixed, P ∧ Q.",
              "Equivalence: identical tables, p → q ≡ ¬p ∨ q."
            ],
            "difficulty": "Medium",
            "topic": "Logical properties",
            "source": "Slide 22"
          },
          {
            "id": "ORAL-005",
            "question": "What is PL'', and how can all the operators of PL be defined using a single operator?",
            "modelAnswer": "PL'' reduces all logical operators down to a single primitive operator. The Sheffer stroke '|' is equivalent to NAND, and the Sheffer dagger '↓' is equivalent to NOR. One operator is enough because negation comes free: α | α is the negation of α. From negation plus the stroke, conjunction is (α | β) | (α | β), disjunction is (α | α) | (β | β), implication is α | (β | β), and the biconditional is ((α | α) | (β | β)) | (α | β). The lecture's advantage of this form is that simplifying the logical language makes the work of deductive systems easier.",
            "keyPoints": [
              "PL'': one primitive operator.",
              "'|' is NAND (Sheffer stroke), '↓' is NOR (Sheffer dagger).",
              "α | α gives negation, and the rest follow.",
              "Simpler language, easier deductive systems."
            ],
            "difficulty": "Hard",
            "topic": "PL'' (single operator)",
            "source": "Slides 30-34"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "Natural Deduction: Inference Rules, Replacement Rules and Reasoning Procedures",
        "demo": false,
        "source": "questions/logic-programming/lecture-03.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 5,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is the main goal of natural deduction?",
            "options": [
              {
                "label": "A",
                "text": "To enumerate every truth assignment of a formula"
              },
              {
                "label": "B",
                "text": "To prove the validity of arguments by mirroring the way humans naturally reason"
              },
              {
                "label": "C",
                "text": "To translate formulas into Prolog programs"
              },
              {
                "label": "D",
                "text": "To compute the complexity of a proof"
              }
            ],
            "answer": "B",
            "explanation": "Natural deduction is a formal system of logic for proving the validity of arguments, and its main goal is to mirror the way humans naturally reason and construct arguments.",
            "difficulty": "Easy",
            "topic": "Natural deduction",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "Which rule has the form P → Q, ¬Q ∴ ¬P?",
            "options": [
              {
                "label": "A",
                "text": "Modus Ponens"
              },
              {
                "label": "B",
                "text": "Disjunctive Syllogism"
              },
              {
                "label": "C",
                "text": "Modus Tollens"
              },
              {
                "label": "D",
                "text": "Hypothetical Syllogism"
              }
            ],
            "answer": "C",
            "explanation": "Modus Tollens, \"the mode of denying\", says that from a conditional and the denial of its consequent you may conclude the denial of the antecedent.",
            "difficulty": "Easy",
            "topic": "Rules of inference",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-003",
            "question": "\"Either my phone is broken, or the network is down. If my phone is broken, then I need to buy a new one. If the network is down, then I need to find a Wi-Fi spot. Therefore, either I need to buy a new phone, or I need to find a Wi-Fi spot.\" Which rule does this illustrate?",
            "options": [
              {
                "label": "A",
                "text": "Absorption"
              },
              {
                "label": "B",
                "text": "Constructive Dilemma, standard form"
              },
              {
                "label": "C",
                "text": "Addition"
              },
              {
                "label": "D",
                "text": "Simplification"
              }
            ],
            "answer": "B",
            "explanation": "Constructive Dilemma's standard form is (P ∨ Q), (P → R), (Q → S) ∴ (R ∨ S), which is exactly the shape of this argument.",
            "difficulty": "Medium",
            "topic": "Rules of inference",
            "source": "Slides 19-20"
          },
          {
            "id": "MCQ-004",
            "question": "What distinguishes rules of replacement from rules of inference?",
            "options": [
              {
                "label": "A",
                "text": "Replacement rules work only on whole lines and only in one direction"
              },
              {
                "label": "B",
                "text": "Replacement rules substitute a logically equivalent expression anywhere in a proof, in either direction"
              },
              {
                "label": "C",
                "text": "Replacement rules are used only in indirect proofs"
              },
              {
                "label": "D",
                "text": "Replacement rules derive new conclusions from premises"
              }
            ],
            "answer": "B",
            "explanation": "Replacement rules allow a logical expression to be replaced with a perfectly equivalent one anywhere in a proof, even part of a larger expression, and they are two-way and based on logical equivalence.",
            "difficulty": "Medium",
            "topic": "Rules of replacement",
            "source": "Slides 23-27"
          },
          {
            "id": "MCQ-005",
            "question": "Which replacement rule states that (P → Q) :: (¬Q → ¬P)?",
            "options": [
              {
                "label": "A",
                "text": "Material Implication"
              },
              {
                "label": "B",
                "text": "Exportation"
              },
              {
                "label": "C",
                "text": "Transposition"
              },
              {
                "label": "D",
                "text": "Distribution"
              }
            ],
            "answer": "C",
            "explanation": "The replacement table lists Transposition as (P → Q) :: (¬Q → ¬P).",
            "difficulty": "Easy",
            "topic": "Rules of replacement",
            "source": "Slide 24"
          },
          {
            "id": "MCQ-006",
            "question": "In the lecture's conditional proof example, what is assumed on line 4?",
            "options": [
              {
                "label": "A",
                "text": "¬p"
              },
              {
                "label": "B",
                "text": "p, the antecedent of the conclusion p → r"
              },
              {
                "label": "C",
                "text": "r"
              },
              {
                "label": "D",
                "text": "q ∨ r"
              }
            ],
            "answer": "B",
            "explanation": "Line 4 assumes p as the antecedent, because the conclusion to prove is the conditional p → r; the proof then derives r and closes with CP.",
            "difficulty": "Medium",
            "topic": "Conditional proof",
            "source": "Slides 32-35"
          },
          {
            "id": "MCQ-007",
            "question": "In an indirect proof, what form must the derived contradiction take?",
            "options": [
              {
                "label": "A",
                "text": "α → ¬α"
              },
              {
                "label": "B",
                "text": "α & ¬α"
              },
              {
                "label": "C",
                "text": "α ∨ ¬α"
              },
              {
                "label": "D",
                "text": "¬α"
              }
            ],
            "answer": "B",
            "explanation": "The lecture says that if on the basis of the assumption we can demonstrate an obvious contradiction, a statement of the form α & ¬α, we conclude that the assumed statement must be false.",
            "difficulty": "Easy",
            "topic": "Indirect proof",
            "source": "Slide 36"
          },
          {
            "id": "MCQ-008",
            "question": "In the lecture's second direct deduction, which rule produces line 6 (d) from lines 1 (c ∨ d) and 5 (¬c)?",
            "options": [
              {
                "label": "A",
                "text": "Modus Ponens"
              },
              {
                "label": "B",
                "text": "Modus Tollens"
              },
              {
                "label": "C",
                "text": "Disjunctive Syllogism"
              },
              {
                "label": "D",
                "text": "Conjunction"
              }
            ],
            "answer": "C",
            "explanation": "Line 6 applies DS to the disjunction c ∨ d and the denial of one disjunct, leaving d.",
            "difficulty": "Medium",
            "topic": "Direct deduction",
            "source": "Slides 28-29"
          },
          {
            "id": "MCQ-009",
            "question": "What does the lecture say about the number of derivations for a given conclusion from a given set of premises?",
            "options": [
              {
                "label": "A",
                "text": "There is exactly one"
              },
              {
                "label": "B",
                "text": "There is no unique derivation"
              },
              {
                "label": "C",
                "text": "There are at most two"
              },
              {
                "label": "D",
                "text": "A derivation exists only for conditionals"
              }
            ],
            "answer": "B",
            "explanation": "The lecture gives a second solution to the same example and states that there is no unique derivation for a given conclusion from a given set of premises.",
            "difficulty": "Easy",
            "topic": "Direct deduction",
            "source": "Slide 30"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An inference rule is validity-preserving when, if the premises are true, the conclusion must be true.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the characteristic of inference rules given on the reasoning-procedures slide.",
            "difficulty": "Easy",
            "topic": "Rules of inference",
            "source": "Slide 7"
          },
          {
            "id": "TF-002",
            "statement": "Addition allows you to infer P from P ∨ Q.",
            "answer": false,
            "correction": "Addition allows you to infer P ∨ Q from P; going the other way is not valid, because a disjunction does not say which disjunct is true.",
            "explanation": "The rule is P ∴ P ∨ Q, as in \"It is Tuesday, therefore it is either Tuesday or Wednesday\".",
            "difficulty": "Easy",
            "topic": "Rules of inference",
            "source": "Slide 12"
          },
          {
            "id": "TF-003",
            "statement": "Constructive Dilemma in its common consequence form concludes R from (P ∨ Q), (P → R) and (Q → R).",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture's \"heads I win, tails you lose\" example uses exactly this form and concludes R.",
            "difficulty": "Medium",
            "topic": "Rules of inference",
            "source": "Slide 19"
          },
          {
            "id": "TF-004",
            "statement": "A direct deduction may contain an assumption that is discharged later in the same derivation.",
            "answer": false,
            "correction": "A direct deduction is an ordered sequence in which each line is a premise or is derived from earlier lines by an inference or replacement rule; assumptions that are later discharged belong to conditional proof and indirect proof.",
            "explanation": "The definition of DD lists premises and derived lines only, with the conclusion as the final step; CP and IP are the procedures that use sub-derivations.",
            "difficulty": "Medium",
            "topic": "Reasoning procedures",
            "source": "Slides 26-29"
          },
          {
            "id": "TF-005",
            "statement": "In an indirect proof, the sub-derivation begins by assuming the opposite of the WFF that is being proved.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says we begin by assuming the opposite of that which we are trying to prove, and conclude that the assumed statement must be false when it leads to a contradiction.",
            "difficulty": "Easy",
            "topic": "Indirect proof",
            "source": "Slide 36"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the rules of inference Modus Ponens, Modus Tollens and Disjunctive Syllogism with their forms, and explain why each is valid.",
            "modelAnswer": "Modus Ponens: from P → Q and P, infer Q; it is valid because the only row where a conditional is false is the row where the antecedent is true and the consequent false, and P rules that row out. Modus Tollens: from P → Q and ¬Q, infer ¬P; if P were true the consequent would have to be true, contradicting ¬Q, so P must be false. Disjunctive Syllogism: from P ∨ Q and ¬P, infer Q; a disjunction needs at least one true disjunct, and ¬P removes the first, leaving the second.",
            "keyPoints": [
              "MP: P → Q, P ∴ Q.",
              "MT: P → Q, ¬Q ∴ ¬P.",
              "DS: P ∨ Q, ¬P ∴ Q.",
              "Each is validity-preserving: true premises force a true conclusion."
            ],
            "difficulty": "Medium",
            "topic": "Rules of inference",
            "source": "Slides 9-11"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the difference between rules of inference and rules of replacement, using the lecture's comparison.",
            "modelAnswer": "A rule of inference derives a new conclusion from premises, is applied to entire lines of a proof, is one-way from premises to conclusion, and rests on argument validity; it is like a chess move, where a piece goes to a new square. A rule of replacement substitutes an expression with a perfectly equivalent one, may be applied to whole lines or to parts of a line, is reversible in both directions, and rests on logical equivalence written with the double colon; it is like an algebraic identity, where x + y is rewritten as y + x.",
            "keyPoints": [
              "Inference: new conclusion, whole lines, one-way, validity.",
              "Replacement: equivalent substitution, any part of a line, two-way, equivalence.",
              "Chess move versus algebraic identity."
            ],
            "difficulty": "Medium",
            "topic": "Rules of replacement",
            "source": "Slide 27"
          },
          {
            "id": "ORAL-003",
            "question": "Prove by conditional proof: from p → (q ∨ r), p → ¬s and s ↔ q, derive p → r.",
            "modelAnswer": "Assume p as the antecedent. By MP on lines 1 and 4 we get q ∨ r, and by MP on lines 2 and 4 we get ¬s. From s ↔ q, Material Equivalence gives (s → q) & (q → s), and Simplification gives q → s. With ¬s, Modus Tollens gives ¬q. From q ∨ r and ¬q, Disjunctive Syllogism gives r, which is the consequent. The sub-derivation is then closed by CP to give p → r, with the assumption discharged.",
            "keyPoints": [
              "Assume the antecedent p.",
              "Use MP twice, then Equiv and Simp.",
              "MT gives ¬q, and DS gives r.",
              "CP closes lines 4 to 10 as p → r."
            ],
            "difficulty": "Hard",
            "topic": "Conditional proof",
            "source": "Slides 32-35"
          },
          {
            "id": "ORAL-004",
            "question": "Prove by indirect proof: from p → q and p → (q → ¬p), derive ¬p.",
            "modelAnswer": "Assume p, the negation of the conclusion. By MP on line 1 we get q, and by MP on line 2 we get q → ¬p. Applying MP to those two gives ¬p. Conjoining the assumption and its negation gives p & ¬p, which is the contradiction. Since the assumption leads to a contradiction, the assumption is false, so ¬p is proved by indirect proof.",
            "keyPoints": [
              "Assume the opposite of the goal.",
              "Two applications of MP produce q and q → ¬p.",
              "A third MP gives ¬p, which contradicts the assumption.",
              "The contradiction licenses the negation of the assumption."
            ],
            "difficulty": "Hard",
            "topic": "Indirect proof",
            "source": "Slides 37-38"
          },
          {
            "id": "ORAL-005",
            "question": "Explain direct deduction and give the lecture's first example in full.",
            "modelAnswer": "A direct deduction of a conclusion from a set of premises is an ordered sequence of WFFs in which each line is a premise, or is derived from earlier lines by an inference rule, or is derived from an earlier line by a replacement rule, and the conclusion is the final step. In the lecture's example the premises are t ∨ w, ¬d and w → d, and the goal is t. Modus Tollens on lines 2 and 3 gives ¬w, and Disjunctive Syllogism on lines 1 and 4 gives t, which is the conclusion.",
            "keyPoints": [
              "Definition: ordered sequence of WFFs, each justified, conclusion last.",
              "MT on ¬d and w → d gives ¬w.",
              "DS on t ∨ w and ¬w gives t.",
              "No assumptions are used inside a direct deduction."
            ],
            "difficulty": "Medium",
            "topic": "Direct deduction",
            "source": "Slides 29-30"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "First Order Logic: Predicates, Quantifiers and Reasoning",
        "demo": false,
        "source": "questions/logic-programming/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of the following is NOT one of the drawbacks of propositional logic listed in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Inability to represent the internal structure of propositions"
              },
              {
                "label": "B",
                "text": "Inability to express quantifiers"
              },
              {
                "label": "C",
                "text": "Combinatorial explosion"
              },
              {
                "label": "D",
                "text": "Inability to assign truth values to connectives"
              }
            ],
            "answer": "D",
            "explanation": "The lecture's list of drawbacks is: inability to represent internal structure, inability to express quantifiers, combinatorial explosion, cannot model relations, and inefficient reasoning. PL does assign truth values to connectives perfectly well; that is what its truth tables do.",
            "difficulty": "Easy",
            "topic": "Propositional logic drawbacks",
            "source": "\"Propositional Logic Drawbacks\" slides"
          },
          {
            "id": "MCQ-002",
            "question": "In the formula `give(ahmed, book, ali)`, what is the arity of the predicate?",
            "options": [
              {
                "label": "A",
                "text": "1"
              },
              {
                "label": "B",
                "text": "2"
              },
              {
                "label": "C",
                "text": "3"
              },
              {
                "label": "D",
                "text": "4"
              }
            ],
            "answer": "C",
            "explanation": "The predicate has three arguments (ahmed, book, ali), so it is a ternary predicate with arity 3.",
            "difficulty": "Easy",
            "topic": "Predicates and arity",
            "source": "\"Predicates\" slides, ternary predicate example"
          },
          {
            "id": "MCQ-003",
            "question": "Why is `x > 1` not a proposition?",
            "options": [
              {
                "label": "A",
                "text": "Because it uses a relation rather than a predicate"
              },
              {
                "label": "B",
                "text": "Because the variable x has no assigned value or quantifier, so it has no truth value"
              },
              {
                "label": "C",
                "text": "Because it is not written with an uppercase variable"
              },
              {
                "label": "D",
                "text": "Because comparisons cannot appear in first order logic"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states that a predicate with variables is not a proposition, and that for `x > 1` to be a proposition either a value must be assigned to the variable or the variable must be quantified.",
            "difficulty": "Easy",
            "topic": "Predicates and propositions",
            "source": "\"Quantifiers\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "Over a universe that can be listed, `∀x P(X)` is equivalent to which formula?",
            "options": [
              {
                "label": "A",
                "text": "`P(x₁) ∨ P(x₂) ∨ ... ∨ P(xₙ)`"
              },
              {
                "label": "B",
                "text": "`P(x₁) & P(x₂) & ... & P(xₙ)`"
              },
              {
                "label": "C",
                "text": "`¬P(x₁) & ¬P(x₂) & ... & ¬P(xₙ)`"
              },
              {
                "label": "D",
                "text": "`P(x₁) → P(x₂) → ... → P(xₙ)`"
              }
            ],
            "answer": "B",
            "explanation": "The universal quantifier behaves like a conjunction over the universe: `∀x P(X)` is equivalent to `P(x₁) & P(x₂) & P(x₃) & ... P(xₙ)`.",
            "difficulty": "Easy",
            "topic": "Universal quantifier",
            "source": "\"Universal Quantifier\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "Which formula correctly translates \"Some integers are odd\", with `I(X)`: x is an integer and `O(X)`: x is odd?",
            "options": [
              {
                "label": "A",
                "text": "`∃X[I(X) → O(X)]`"
              },
              {
                "label": "B",
                "text": "`∃X[I(X) & O(X)]`"
              },
              {
                "label": "C",
                "text": "`∀X[I(X) → O(X)]`"
              },
              {
                "label": "D",
                "text": "`∀X[I(X) & O(X)]`"
              }
            ],
            "answer": "B",
            "explanation": "\"Some\" takes the existential quantifier with a conjunction, so the formula says there is an object that is both an integer and odd. Option A would be true for any non-integer, because the implication would have a false antecedent.",
            "difficulty": "Medium",
            "topic": "Translation",
            "source": "Translation slides"
          },
          {
            "id": "MCQ-006",
            "question": "In the formula `∀x[∃y P(x,y) v Q(x,y)]`, which variable is free?",
            "options": [
              {
                "label": "A",
                "text": "x, because it is bound by ∀x only inside the brackets"
              },
              {
                "label": "B",
                "text": "The y in `P(x,y)`"
              },
              {
                "label": "C",
                "text": "The y in `Q(x,y)`"
              },
              {
                "label": "D",
                "text": "No variable is free"
              }
            ],
            "answer": "C",
            "explanation": "The scope of `∃y` is only `P(x,y)`, so the y inside P is bound. The y in `Q(x,y)` is outside that scope and no other quantifier binds it, so it is free. The x is bound by `∀x`, whose scope is the whole bracket.",
            "difficulty": "Hard",
            "topic": "Bound and free variables",
            "source": "\"Scope of a Quantifier\" slide"
          },
          {
            "id": "MCQ-007",
            "question": "The WFF `∀x P(X)`, with `P(X)` meaning \"x is positive\", is false under which interpretation?",
            "options": [
              {
                "label": "A",
                "text": "Universe {1, 2, 3}"
              },
              {
                "label": "B",
                "text": "Universe {-1, 3, 5}"
              },
              {
                "label": "C",
                "text": "Universe {2, 4, 6}"
              },
              {
                "label": "D",
                "text": "Universe {7}"
              }
            ],
            "answer": "B",
            "explanation": "Over {-1, 3, 5} the instance for -1 is false, so the conjunction of instances is false. The other three universes contain only positive numbers, so every instance is true.",
            "difficulty": "Medium",
            "topic": "Interpretation",
            "source": "\"Interpretation\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "For a language with m relations of arity k and a universe of n objects, how many facts can a binary relation have at most?",
            "options": [
              {
                "label": "A",
                "text": "m × n"
              },
              {
                "label": "B",
                "text": "m × n²"
              },
              {
                "label": "C",
                "text": "m × n³"
              },
              {
                "label": "D",
                "text": "m + n²"
              }
            ],
            "answer": "B",
            "explanation": "The maximum-facts table gives m × n^k for a k-ary relation. For a binary relation k = 2, so the maximum is m × n².",
            "difficulty": "Medium",
            "topic": "Satisfaction and number of facts",
            "source": "\"Satisfaction\" slides"
          },
          {
            "id": "MCQ-009",
            "question": "Which rule allows the step from `∃x P(x)` to `P(c)`?",
            "options": [
              {
                "label": "A",
                "text": "Universal Instantiation"
              },
              {
                "label": "B",
                "text": "Universal Generalization"
              },
              {
                "label": "C",
                "text": "Existential Generalization"
              },
              {
                "label": "D",
                "text": "Existential Instantiation"
              }
            ],
            "answer": "D",
            "explanation": "Existential instantiation goes from an existential statement to an instance with a new constant. Universal instantiation needs a universal premise, and existential generalization goes in the opposite direction.",
            "difficulty": "Easy",
            "topic": "Quantifier rules",
            "source": "\"Axioms\" slides"
          },
          {
            "id": "MCQ-010",
            "question": "Which of these is equivalent to `¬∀x P(x)`?",
            "options": [
              {
                "label": "A",
                "text": "`∀x ¬P(x)`"
              },
              {
                "label": "B",
                "text": "`∃x ¬P(x)`"
              },
              {
                "label": "C",
                "text": "`¬∃x P(x)`"
              },
              {
                "label": "D",
                "text": "`∃x P(x)`"
              }
            ],
            "answer": "B",
            "explanation": "Negating a universal statement flips the quantifier to existential and moves the negation onto the body: `¬∀x P(x) ≡ ∃x ¬P(x)`. Option A is stronger (\"everything is not P\"), and option C is the negation of the existential.",
            "difficulty": "Easy",
            "topic": "Negation of quantified statements",
            "source": "\"Negation of Quantified Statements\" slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A predicate with variables, such as `P(X)`, is a proposition.",
            "answer": false,
            "correction": "A predicate with variables is an atomic formula, not a proposition; it becomes a proposition only when its variables are assigned values or quantified.",
            "explanation": "The lecture states explicitly that a predicate with variables is not a proposition, which is why quantification or assignment is needed.",
            "difficulty": "Easy",
            "topic": "Predicates",
            "source": "\"Quantifiers\" slide"
          },
          {
            "id": "TF-002",
            "statement": "The universal quantifier distributes over conjunction, so `∀x[P(x) & Q(x)]` is equivalent to `∀x P(x) & ∀x Q(x)`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This equivalence is listed on the equivalence slide and is the one the first reasoning example relies on. The universal quantifier does not distribute over disjunction.",
            "difficulty": "Medium",
            "topic": "Quantifier equivalences",
            "source": "Equivalence slides"
          },
          {
            "id": "TF-003",
            "statement": "The scope of a quantifier, when no square brackets are used, is the whole formula that follows it.",
            "answer": false,
            "correction": "Without square brackets the scope is understood to be the smallest WFF following the quantifier, not the whole formula.",
            "explanation": "The lecture defines the scope as the extent of the quantifier's effect, indicated by brackets, and otherwise as the smallest WFF following the quantifier.",
            "difficulty": "Medium",
            "topic": "Scope",
            "source": "\"Scope of a Quantifier\" slide"
          },
          {
            "id": "TF-004",
            "statement": "A formula is valid when at least one interpretation and variable assignment makes it true.",
            "answer": false,
            "correction": "That is satisfiability. A formula is valid when every interpretation and variable assignment makes it true.",
            "explanation": "The lecture distinguishes the two: satisfiable needs some interpretation, valid needs all of them, unsatisfiable needs none.",
            "difficulty": "Easy",
            "topic": "Satisfiability and validity",
            "source": "Satisfiability slides"
          },
          {
            "id": "TF-005",
            "statement": "Universal generalization requires that the constant being generalized is arbitrary, with no special assumption made about it.",
            "answer": true,
            "correction": "N/A",
            "explanation": "UG moves from `P(c)` to `∀x P(x)`, which is only sound if c could have been any object. If c were special, the universal conclusion would not follow.",
            "difficulty": "Medium",
            "topic": "Quantifier rules",
            "source": "\"Axioms\" slides"
          },
          {
            "id": "TF-006",
            "statement": "`¬∃x P(x)` is equivalent to `∀x ¬P(x)`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is one of the four negation rules: \"nothing is P\" is the same as \"everything is not P\".",
            "difficulty": "Easy",
            "topic": "Negation of quantified statements",
            "source": "\"Negation of Quantified Statements\" slides"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "List the drawbacks of propositional logic and explain how predicates and quantifiers address them.",
            "modelAnswer": "The lecture gives five drawbacks: PL cannot represent the internal structure of propositions, cannot express quantifiers, suffers combinatorial explosion, cannot model relations, and reasons inefficiently because truth tables grow exponentially. Predicates fix the first and the fourth: \"is blue\" becomes `blue(x)` and \"Ahmed is the parent of Ali\" becomes `parent(ahmed, ali)`, so objects and relations are visible. Quantifiers fix the second: `∀x (Student(x) → Passed(x))` says something about all students in one formula instead of one letter per student. Together they fix the third and fifth, because one quantified rule replaces many separate propositions and the reasoning no longer needs enumeration over every letter.",
            "keyPoints": [
              "Five drawbacks: internal structure, quantifiers, combinatorial explosion, relations, inefficient reasoning.",
              "Predicates expose properties and relations, with arity for the number of arguments.",
              "Quantifiers express \"for all\" and \"for some\" over a universe.",
              "One FOL formula replaces many PL letters, which is why reasoning becomes manageable."
            ],
            "difficulty": "Medium",
            "topic": "Motivation for FOL",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Explain the universal and existential quantifiers, including the connective each pairs with, and why that pairing is correct.",
            "modelAnswer": "`∀x P(X)` says P holds for every object in the universe; over a listable universe it equals the conjunction of all instances. `∃x P(X)` says P holds for at least one object; it equals the disjunction of all instances. Because of this, \"all integers are even\" is `∀x[I(x) → E(x)]`, not `∀x[I(x) & E(x)]`: the conjunction version would claim every object in the universe is an integer and even, which is stronger than the sentence. \"Some integers are odd\" is `∃x[I(x) & O(x)]`, because the object must satisfy both properties at once; with an implication, any non-integer would make the statement true for the wrong reason.",
            "keyPoints": [
              "∀ is a long AND, ∃ is a long OR.",
              "All + implication: `∀x[I(x) → E(x)]`.",
              "Some + conjunction: `∃x[I(x) & O(x)]`.",
              "Using the wrong connective changes the meaning and the truth conditions."
            ],
            "difficulty": "Medium",
            "topic": "Quantifiers and translation",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "Define bound and free variables and the scope of a quantifier, and illustrate with `∀x[∃y P(x,y) v Q(x,y)]`.",
            "modelAnswer": "A variable is bound if a value is assigned to it or it is quantified, and free otherwise. The scope of a quantifier is the part of the formula it governs, marked by square brackets, or, without brackets, the smallest WFF that follows the quantifier. In `∀x[∃y P(x,y) v Q(x,y)]` the outer quantifier's scope is the whole bracket, so the x is bound. Inside, `∃y` governs only `P(x,y)`, so the y in P is bound while the y in `Q(x,y)` lies outside that scope and is free.",
            "keyPoints": [
              "Bound: assigned a value or quantified. Free: neither.",
              "Scope marked by brackets; without brackets, the smallest following WFF.",
              "x bound by ∀x over the whole bracket.",
              "y in P(x,y) bound by ∃y; y in Q(x,y) free."
            ],
            "difficulty": "Hard",
            "topic": "Bound and free variables",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "What is an interpretation, and how does evaluation use it? Illustrate with `∀x [p(X) → q(X,X)]` over the universe {a, b}.",
            "modelAnswer": "An interpretation fixes the universe of discourse and assigns values to the free variables, turning a WFF into a proposition. Evaluation then computes the truth value: over a finite universe, a universal formula becomes the conjunction of its instances and an existential formula the disjunction. With `p(a): T`, `p(b): F`, `q(a,a): T`, `q(b,b): F`, the formula becomes `[p(a) → q(a,a)] & [p(b) → q(b,b)]`, then `(T → T) & (F → F)`, then `T & T`, which is true.",
            "keyPoints": [
              "Interpretation = universe + assignment to free variables.",
              "Universal quantifier expands to a conjunction over the universe.",
              "`(T → T) = T` and `(F → F) = T`, so both instances are true.",
              "The conjunction of true instances is true."
            ],
            "difficulty": "Medium",
            "topic": "Interpretation and evaluation",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "State the four quantifier rules with their restrictions, and explain why the restrictions on UG and EI matter.",
            "modelAnswer": "UI: from `∀x P(x)` infer `P(c)` for any object c. UG: from `P(c)` infer `∀x P(x)`, where c must be arbitrary, with no special assumption made about it. EG: from `P(c)` infer `∃x P(x)`. EI: from `∃x P(x)` infer `P(c)`, where c must be a new name. The UG restriction matters because generalizing from a special object would prove more than the premises support: from \"Socrates is mortal\" one may not conclude that everything is mortal. The EI restriction matters because the existential statement only says some object exists; reusing an existing name would silently assume that the known object is that one, which the premises do not say.",
            "keyPoints": [
              "UI: ∀x P(x) ∴ P(c), any c.",
              "UG: P(c) ∴ ∀x P(x), c arbitrary.",
              "EG: P(c) ∴ ∃x P(x).",
              "EI: ∃x P(x) ∴ P(c), c new.",
              "UG restriction prevents over-generalizing; EI restriction prevents identifying an unknown object with a named one."
            ],
            "difficulty": "Hard",
            "topic": "Quantifier rules",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "Reconstruct the check argument and explain each rule used in it.",
            "modelAnswer": "The premises are that this check is a check (`C(this_check)`), that it has not been cashed within 30 days (`¬T(this_check)`), that any check not cashed within 30 days is void (`∀X[[C(X)&¬T(X)] → V(X)]`), and that any void check cannot be cashed (`∀X[[C(X)&V(X)] → ¬S(X)]`). Conjoining the two facts gives the antecedent of the first universal, and universal instantiation plus modus ponens give `V(this_check)`. Conjoining that with `C(this_check)` gives the antecedent of the second universal, and again UI plus modus ponens give `¬S(this_check)`. Conjunction with the original fact gives a check that cannot be cashed, and existential generalization gives `∃X[C(X)&¬S(X)]`.",
            "keyPoints": [
              "Four premises; two universal implications.",
              "Conjunction builds each antecedent, UI instantiates the premise, MP yields the consequent.",
              "Final step is EG from the instance.",
              "The conclusion is the existential statement the argument asks for."
            ],
            "difficulty": "Hard",
            "topic": "Reasoning in FOL",
            "source": ""
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Propositional Resolution and Clausal Form",
        "demo": false,
        "source": "questions/logic-programming/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is a literal?",
            "options": [
              {
                "label": "A",
                "text": "A disjunction of statement letters"
              },
              {
                "label": "B",
                "text": "A statement letter or a negation of a statement letter"
              },
              {
                "label": "C",
                "text": "A conjunction of clauses"
              },
              {
                "label": "D",
                "text": "The empty clause"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines a literal as either a statement letter or a negation of a statement letter, such as P or ¬P. A disjunction of literals is a clause expression, not a literal.",
            "difficulty": "Easy",
            "topic": "Clausal form",
            "source": "\"Clausal Form\" slide"
          },
          {
            "id": "MCQ-002",
            "question": "What does the empty clause `{ }` represent?",
            "options": [
              {
                "label": "A",
                "text": "A clause that is always true"
              },
              {
                "label": "B",
                "text": "A clause with one literal"
              },
              {
                "label": "C",
                "text": "Contradiction (False)"
              },
              {
                "label": "D",
                "text": "A formula that has not been converted yet"
              }
            ],
            "answer": "C",
            "explanation": "The lecture states that contradiction (False) is represented by the empty clause { } or □. A clause with one literal is a unit clause.",
            "difficulty": "Easy",
            "topic": "Clausal form",
            "source": "\"Clausal Form\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "Which of these formulas is in conjunctive normal form?",
            "options": [
              {
                "label": "A",
                "text": "`P → Q`"
              },
              {
                "label": "B",
                "text": "`¬(P & Q)`"
              },
              {
                "label": "C",
                "text": "`(P v Q) & (¬R v S)`"
              },
              {
                "label": "D",
                "text": "`P ↔ Q`"
              }
            ],
            "answer": "C",
            "explanation": "CNF requires only v, & and ¬, with negation applied only to letters, in an AND of ORs. Option C meets all three conditions; A and D use arrows, and B applies negation to a conjunction.",
            "difficulty": "Easy",
            "topic": "CNF",
            "source": "\"Converting PL to CNF\" slides"
          },
          {
            "id": "MCQ-004",
            "question": "Which conversion rule turns `α → β` into `¬α v β`?",
            "options": [
              {
                "label": "A",
                "text": "Implications (I)"
              },
              {
                "label": "B",
                "text": "Negations (N)"
              },
              {
                "label": "C",
                "text": "Distribution (D)"
              },
              {
                "label": "D",
                "text": "Operators (O)"
              }
            ],
            "answer": "A",
            "explanation": "The I group removes implications, with α → β ≡ ¬α v β and α ↔ β ≡ (¬α v β) & (α v ¬β). It is applied first, before negations are pushed inward.",
            "difficulty": "Easy",
            "topic": "Conversion to CNF",
            "source": "\"Converting PL to CNF\" slides"
          },
          {
            "id": "MCQ-005",
            "question": "Resolving `{p, q}` with `{¬p, r}` on p gives which clause?",
            "options": [
              {
                "label": "A",
                "text": "`{q, r}`"
              },
              {
                "label": "B",
                "text": "`{p, q, r}`"
              },
              {
                "label": "C",
                "text": "`{q}`"
              },
              {
                "label": "D",
                "text": "`{ }`"
              }
            ],
            "answer": "A",
            "explanation": "The resolvent contains all the literals of both clauses except the complementary pair, so p and ¬p are removed and q and r remain.",
            "difficulty": "Easy",
            "topic": "Resolution rule",
            "source": "\"Propositional Resolution\" slides"
          },
          {
            "id": "MCQ-006",
            "question": "Why is resolving `{p, q}` with `{¬p, ¬q}` to get `{ }` in one step wrong?",
            "options": [
              {
                "label": "A",
                "text": "Because the two clauses have no complementary literals"
              },
              {
                "label": "B",
                "text": "Because only one pair of literals may be resolved at a time"
              },
              {
                "label": "C",
                "text": "Because the resolvent must contain at least one literal"
              },
              {
                "label": "D",
                "text": "Because q and ¬q cannot appear in the same clause set"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states that only one pair of literals may be resolved at a time even when several resolvable pairs exist. The correct proof resolves on p first, then on q.",
            "difficulty": "Medium",
            "topic": "Resolution rule",
            "source": "\"Propositional Resolution\" slides"
          },
          {
            "id": "MCQ-007",
            "question": "In a resolution refutation, what is the first thing done with the conclusion you want to prove?",
            "options": [
              {
                "label": "A",
                "text": "It is converted to CNF and added to the premises as it is"
              },
              {
                "label": "B",
                "text": "It is negated, converted to CNF, and added to the premises"
              },
              {
                "label": "C",
                "text": "It is removed from the clause set"
              },
              {
                "label": "D",
                "text": "It is used as the root of the proof tree"
              }
            ],
            "answer": "B",
            "explanation": "Resolution refutation is proof by contradiction: convert the premises to CNF, negate the conclusion, add it, and resolve until the empty clause appears. If { } is derived, the original argument is valid.",
            "difficulty": "Easy",
            "topic": "Resolution refutation",
            "source": "\"Resolution Refutation\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "In a resolution proof tree, what does the root represent?",
            "options": [
              {
                "label": "A",
                "text": "The first premise"
              },
              {
                "label": "B",
                "text": "The negated goal"
              },
              {
                "label": "C",
                "text": "The empty clause { }"
              },
              {
                "label": "D",
                "text": "The largest clause in the set"
              }
            ],
            "answer": "C",
            "explanation": "The lecture defines the graph with clauses as nodes, resolution steps as edges, the original clauses as leaves, and the empty clause as the root.",
            "difficulty": "Easy",
            "topic": "Resolution proof tree",
            "source": "\"Resolution Proof Tree\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "Why does unit preference tend to produce shorter clauses?",
            "options": [
              {
                "label": "A",
                "text": "Because it deletes clauses from the set"
              },
              {
                "label": "B",
                "text": "Because resolving with a one-literal clause removes that literal and leaves only the other clause's remaining literals"
              },
              {
                "label": "C",
                "text": "Because it always resolves on the negated goal"
              },
              {
                "label": "D",
                "text": "Because it converts clauses back to CNF"
              }
            ],
            "answer": "B",
            "explanation": "A unit clause has one literal, so a resolution step with it removes that literal from the other clause. Since the target is the zero-length clause, shorter clauses move toward the contradiction.",
            "difficulty": "Medium",
            "topic": "Resolution strategies",
            "source": "\"Unit Preference\" slides"
          },
          {
            "id": "MCQ-010",
            "question": "Which strategy is complete, so that a contradiction can always be found with it if one exists?",
            "options": [
              {
                "label": "A",
                "text": "Unit preference"
              },
              {
                "label": "B",
                "text": "Set of support"
              },
              {
                "label": "C",
                "text": "Resolving the first two clauses in the list"
              },
              {
                "label": "D",
                "text": "Resolving only unit clauses"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states that resolution with the set of support strategy is complete. Unit preference is explicitly not complete, as the (q v r), (q v ¬q), (¬q v q) example shows.",
            "difficulty": "Medium",
            "topic": "Resolution strategies",
            "source": "\"Set of Support\" slide"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A clause is the set of literals in a clause expression.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The clause expression (P v q) corresponds to the clause {P, q}: the expression is the written formula, the clause is its set of literals.",
            "difficulty": "Easy",
            "topic": "Clausal form",
            "source": "\"Clausal Form\" slide"
          },
          {
            "id": "TF-002",
            "statement": "In CNF, a negation may be applied to a compound formula such as `(P & Q)`.",
            "answer": false,
            "correction": "In CNF the negation applies only to statement letters; ¬(P & Q) must be rewritten as ¬P v ¬Q by the negation rules.",
            "explanation": "One of the three conditions for CNF is that the ¬ operator applies only to statement letters, which is why the N rules are applied before distribution.",
            "difficulty": "Medium",
            "topic": "CNF",
            "source": "\"Converting PL to CNF\" slides"
          },
          {
            "id": "TF-003",
            "statement": "When two clauses share a literal, the two occurrences are merged into one in the resolvent.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture's \"multiple occurrences\" slide states that shared literals are merged, so resolving {p, q} with {p, r} does not produce two copies of p.",
            "difficulty": "Easy",
            "topic": "Resolution rule",
            "source": "\"Propositional Resolution\" slides"
          },
          {
            "id": "TF-004",
            "statement": "Two clauses can have more than one resolvent, depending on which complementary pair is chosen.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture states that if two clauses resolve, they may have more than one resolvent, as with {p, q} and {¬p, ¬q}, which give {q, ¬q} on p or {p, ¬p} on q.",
            "difficulty": "Medium",
            "topic": "Resolution rule",
            "source": "\"Propositional Resolution\" slides"
          },
          {
            "id": "TF-005",
            "statement": "If a resolution refutation derives the empty clause from the premises plus the negated conclusion, the original argument is valid.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the last step of the refutation strategy as the lecture states it: deriving { } shows the premises with the negated conclusion are inconsistent, so the conclusion follows.",
            "difficulty": "Easy",
            "topic": "Resolution refutation",
            "source": "\"Resolution Refutation\" slide"
          },
          {
            "id": "TF-006",
            "statement": "Unit resolution is complete, so it can always find a contradiction if one exists.",
            "answer": false,
            "correction": "Unit resolution is not complete. When no clause in the set is a unit clause, unit resolution cannot even start, though a contradiction may still exist.",
            "explanation": "The lecture's counterexample uses the premises (q v r), (q v ¬q) and (¬q v q), none of which contains a unit clause.",
            "difficulty": "Medium",
            "topic": "Resolution strategies",
            "source": "\"Unit Preference\" slides"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Define literal, clause expression, clause, unit clause and empty clause, and explain why resolution is stated over sets of literals.",
            "modelAnswer": "A literal is a statement letter or a negation of a statement letter. A clause expression is a literal or a disjunction of literals, such as (P) or (P v q). A clause is the set of literals of a clause expression, so (P v q) gives {P, q}. A unit clause has one literal, and the empty clause { }, written □, represents contradiction. Sets are used because resolution only deletes a complementary pair and unions the rest, and in a set the order and repetition of literals do not matter, so the rule can be stated as a simple operation on sets.",
            "keyPoints": [
              "Literal: letter or negated letter.",
              "Clause expression: a literal or a disjunction of literals.",
              "Clause: the set of literals.",
              "Unit clause: one literal; empty clause: contradiction.",
              "Sets make merging of repeated literals automatic."
            ],
            "difficulty": "Easy",
            "topic": "Clausal form",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Give the four groups of CNF conversion rules with their formulas, and explain why they are applied in that order.",
            "modelAnswer": "Implications (I): α → β ≡ ¬α v β and α ↔ β ≡ (¬α v β) & (α v ¬β). Negations (N): ¬¬α ≡ α, ¬(α & β) ≡ ¬α v ¬β, ¬(α v β) ≡ ¬α & ¬β. Distribution (D): α v (β & γ) ≡ (α v β) & (α v γ). Operators (O): a disjunction of literals becomes one clause, a conjunction becomes a set of clauses. The order matters because implications must go before anything else can apply, negations must be pushed onto letters before distribution would copy them, distribution produces the AND of ORs shape, and only then can the formula be read off as clauses.",
            "keyPoints": [
              "I removes arrows; N pushes negation to letters; D multiplies out; O reads off clauses.",
              "Arrows first because the other rules do not mention them.",
              "Negation before distribution, or the negation would be duplicated.",
              "O is bookkeeping on the finished CNF formula."
            ],
            "difficulty": "Medium",
            "topic": "Conversion to CNF",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "State the resolution rule, give an example, and list the three restrictions on applying it.",
            "modelAnswer": "Given a clause containing a literal and another containing its negation, infer the clause of all literals of both clauses without the complementary pair: from {p, q} and {¬p, r} infer {q, r}. The three restrictions are: repeated literals are merged into one occurrence; only one complementary pair may be resolved per step, even if several are available; and two clauses may have more than one resolvent because the pair to resolve can be chosen in more than one way, as {p, q} and {¬p, ¬q} give {q, ¬q} or {p, ¬p}.",
            "keyPoints": [
              "Rule: drop the complementary pair, union the rest.",
              "Merge duplicate literals.",
              "One pair per step; resolving two pairs at once is invalid.",
              "Multiple resolvents are possible from the same two clauses."
            ],
            "difficulty": "Medium",
            "topic": "Resolution rule",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "Explain resolution refutation step by step, and work the argument P → Q, Q → R, P ∴ R.",
            "modelAnswer": "The strategy is: convert every formula to CNF, negate the conclusion, add it to the premises, resolve repeatedly until the empty clause appears, and conclude the argument is valid when { } is derived. For P → Q, Q → R, P ∴ R the clause set is {¬P, Q}, {¬Q, R}, {P} and the negated conclusion {¬R}. Resolving {¬P, Q} with {P} on P gives {Q}; resolving {Q} with {¬Q, R} on Q gives {R}; resolving {R} with {¬R} on R gives { }. Since the premises together with the negation of the conclusion are unsatisfiable, the argument is valid.",
            "keyPoints": [
              "Five steps: CNF, negate, add, resolve, read the empty clause.",
              "Clause set: {¬P, Q}, {¬Q, R}, {P}, {¬R}.",
              "Three resolutions: {Q}, {R}, { }.",
              "The empty clause proves validity by contradiction."
            ],
            "difficulty": "Medium",
            "topic": "Resolution refutation",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "What is a resolution proof tree, and why does deriving the empty clause prove a clause set unsatisfiable?",
            "modelAnswer": "A resolution graph, also called a proof tree or refutation graph, is a directed acyclic graph of the resolution process: nodes are clauses, edges are resolution steps, the leaves are the original clauses, and the root is the empty clause. A set of clauses is unsatisfiable when no interpretation makes all of them true at once. The empty clause contains no literals, so no assignment can satisfy it; if it is derivable by a sound rule from the original clauses, then any assignment satisfying the originals would satisfy it too, which is impossible. So the original set has no model.",
            "keyPoints": [
              "Nodes are clauses, edges are steps, leaves are the premises, root is { }.",
              "Empty clause is unsatisfiable under every assignment.",
              "Resolution is sound, so the empty clause transfers unsatisfiability to the premises.",
              "Therefore the clause set has no model."
            ],
            "difficulty": "Hard",
            "topic": "Resolution proof tree",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "Compare unit preference, set of support and the Davis-Putnam Procedure as resolution strategies.",
            "modelAnswer": "All three answer the question of which pair of clauses to resolve next, because the order strongly affects how long the search takes. Unit preference chooses a step involving a unit clause, preferring clauses not yet used, since that shortens the clause and the goal is the zero-length clause; it is not complete, as the premises (q v r), (q v ¬q) and (¬q v q) show, since none is a unit clause. Set of support resolves only with the negated goal or clauses derived from it, on the grounds that those are the relevant clauses, and it is complete. The Davis-Putnam Procedure is the third strategy named on the strategies slide; its detail slides are an image in the deck and are not reproduced here.",
            "keyPoints": [
              "The strategies control the order of resolution, which affects search time.",
              "Unit preference: unit clause, shorter clauses, incomplete.",
              "Set of support: negated goal and its descendants, complete.",
              "DPP is the third named strategy; the deck's DPP slides did not extract."
            ],
            "difficulty": "Hard",
            "topic": "Resolution strategies",
            "source": ""
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "Relational Resolution: Substitution, Unification and CNF",
        "demo": false,
        "source": "questions/logic-programming/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 7,
          "total": 23
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which rule is unsound?",
            "options": [
              {
                "label": "A",
                "text": "Modus Ponens"
              },
              {
                "label": "B",
                "text": "Modus Tollens"
              },
              {
                "label": "C",
                "text": "Affirming the consequent: from `R → W` and `W`, conclude `R`"
              },
              {
                "label": "D",
                "text": "Disjunctive Syllogism"
              }
            ],
            "answer": "C",
            "explanation": "The lecture's unsound example is affirming the consequent. The streets could be wet for other reasons, such as sprinklers or street cleaning, so the premises can be true while the conclusion is false.",
            "difficulty": "Easy",
            "topic": "Soundness",
            "source": "\"Introduction - Soundness\" slide"
          },
          {
            "id": "MCQ-002",
            "question": "Why is a system with only modus ponens incomplete?",
            "options": [
              {
                "label": "A",
                "text": "Because modus ponens is not validity-preserving"
              },
              {
                "label": "B",
                "text": "Because some true formulas, such as the tautology `P v ¬P`, cannot be derived with it"
              },
              {
                "label": "C",
                "text": "Because modus ponens cannot be applied twice"
              },
              {
                "label": "D",
                "text": "Because modus ponens needs a negated premise"
              }
            ],
            "answer": "B",
            "explanation": "Modus ponens needs an implication and its antecedent. `P v ¬P` has neither, so the proof cannot even start, even though the formula is always true. That is what makes the system incomplete.",
            "difficulty": "Medium",
            "topic": "Completeness",
            "source": "\"Introduction - Incompleteness\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "For the substitution `{X ← a, Y ← b, Z ← v}`, what are the domain and the range?",
            "options": [
              {
                "label": "A",
                "text": "Domain {a, b, v}, range {X, Y, Z}"
              },
              {
                "label": "B",
                "text": "Domain {X, Y, Z}, range {a, b, v}"
              },
              {
                "label": "C",
                "text": "Domain {X, Y, Z, a, b, v}, range empty"
              },
              {
                "label": "D",
                "text": "Domain {a}, range {X}"
              }
            ],
            "answer": "B",
            "explanation": "The variables being replaced constitute the domain, and the terms replacing them constitute the range, so the domain is {X, Y, Z} and the range is {a, b, v}.",
            "difficulty": "Easy",
            "topic": "Substitution",
            "source": "\"Substitution\" slides"
          },
          {
            "id": "MCQ-004",
            "question": "Which substitution is impure?",
            "options": [
              {
                "label": "A",
                "text": "`{X ← a, Y ← b, Z ← v}`"
              },
              {
                "label": "B",
                "text": "`{X ← a, Y ← b, Z ← x}`"
              },
              {
                "label": "C",
                "text": "`{X ← c}`"
              },
              {
                "label": "D",
                "text": "`{Y ← F(a)}`"
              }
            ],
            "answer": "B",
            "explanation": "A substitution is impure if a term in its range contains a variable from its domain. Here x is a domain variable and appears in the range, so the substitution is impure. Option A is the lecture's pure example.",
            "difficulty": "Easy",
            "topic": "Pure vs impure substitution",
            "source": "\"Pure vs. Impure Substitution\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "Why is a pure substitution idempotent?",
            "options": [
              {
                "label": "A",
                "text": "Because it maps every variable to a constant"
              },
              {
                "label": "B",
                "text": "Because its range contains none of its domain variables, so applying it again changes nothing"
              },
              {
                "label": "C",
                "text": "Because it has an empty domain"
              },
              {
                "label": "D",
                "text": "Because it is always composable with itself"
              }
            ],
            "answer": "B",
            "explanation": "Applying a pure substitution leaves no domain variable in the result, so a second application has nothing to replace. An impure substitution can reintroduce a domain variable, as when `{X ← a, Y ← b, Z ← x}` produces an X that a second application then replaces.",
            "difficulty": "Medium",
            "topic": "Idempotence",
            "source": "\"Substitution - Idempotent\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "Two substitutions σ and τ are composable if and only if:",
            "options": [
              {
                "label": "A",
                "text": "Their domains are identical"
              },
              {
                "label": "B",
                "text": "The domain of σ and the range of τ are disjoint"
              },
              {
                "label": "C",
                "text": "Both are pure"
              },
              {
                "label": "D",
                "text": "Their ranges are identical"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines composability as disjointness of the domain of one and the range of the other, which ensures preservation of purity. `{x ← a, y ← b, z ← v}` with `{u ← d, v ← x}` is noncomposable because the second range contains x.",
            "difficulty": "Medium",
            "topic": "Composition",
            "source": "\"Composition of Substitution\" slides"
          },
          {
            "id": "MCQ-007",
            "question": "Which pair of expressions is NOT unifiable?",
            "options": [
              {
                "label": "A",
                "text": "`Loves(X,Y)` and `Loves(a,b)`"
              },
              {
                "label": "B",
                "text": "`Loves(X,Y)` and `Loves(Z,W)`"
              },
              {
                "label": "C",
                "text": "`Loves(a,b)` and `Loves(a,c)`"
              },
              {
                "label": "D",
                "text": "`p(X,Y)` and `p(a,Z)`"
              }
            ],
            "answer": "C",
            "explanation": "Constants can only be unified if they are identical. b and c are different constants, so no substitution makes the two atomic formulas the same. The other three pairs unify by the variable rules.",
            "difficulty": "Easy",
            "topic": "Unification",
            "source": "\"Unification with Predicates\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "How is `∀x ∃y Mother(y, x)` converted at the Existentials-out step?",
            "options": [
              {
                "label": "A",
                "text": "`∀x Mother(a, x)` with a new constant a"
              },
              {
                "label": "B",
                "text": "`∀x Mother(mother_of(x), x)` with a new function"
              },
              {
                "label": "C",
                "text": "`∃y Mother(y, x)`"
              },
              {
                "label": "D",
                "text": "`Mother(mother_of, x)`"
              }
            ],
            "answer": "B",
            "explanation": "Because the existential sits inside a universal, the witness for y may depend on x, so a Skolem function of x is used. A constant would be right only if no universal enclosed the existential, as with `∃x King(x)` becoming `King(Arthur)`.",
            "difficulty": "Medium",
            "topic": "Skolemization",
            "source": "\"Converting FOL to CNF\" slides"
          },
          {
            "id": "MCQ-009",
            "question": "In the predicate resolution rule, what role does σ play?",
            "options": [
              {
                "label": "A",
                "text": "It renames the clauses so they can be stored"
              },
              {
                "label": "B",
                "text": "It is the unifier for the two complementary literals, and it is applied to the resolvent"
              },
              {
                "label": "C",
                "text": "It removes duplicate clauses"
              },
              {
                "label": "D",
                "text": "It converts the resolvent back to CNF"
              }
            ],
            "answer": "B",
            "explanation": "The rule infers `{φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ` where σ is the unifier for φ and ¬ψ, so σ both enables the cancellation and applies to the remaining literals.",
            "difficulty": "Medium",
            "topic": "Predicate resolution",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-010",
            "question": "In the answer-extraction example, what does the final clause `{goal(art)}` mean?",
            "options": [
              {
                "label": "A",
                "text": "That the proof failed"
              },
              {
                "label": "B",
                "text": "That the answer to the question `P(Z, jon)` is art"
              },
              {
                "label": "C",
                "text": "That goal is a new premise"
              },
              {
                "label": "D",
                "text": "That Z is still unbound"
              }
            ],
            "answer": "B",
            "explanation": "The negated goal carries `goal(Z)`, and the refutation succeeds only with Z bound to art, so `{goal(art)}` records that art is the value satisfying the question.",
            "difficulty": "Medium",
            "topic": "Answer extraction",
            "source": "\"Propositional Resolution\" slides (answer extraction example)"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An inference rule is complete if every conclusion it derives is true.",
            "answer": false,
            "correction": "That is soundness. Completeness means that if something is logically implied by the premises, the rule can derive it.",
            "explanation": "The lecture separates the two properties: soundness is about derived conclusions being true, completeness is about all true conclusions being derivable.",
            "difficulty": "Easy",
            "topic": "Soundness and completeness",
            "source": "\"Introduction\" slides"
          },
          {
            "id": "TF-002",
            "statement": "`q(X,X)` under the substitution `{X ← a, Y ← b}` becomes `q(a,a)`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Every occurrence of a domain variable is replaced, so both occurrences of X become a. The Y pair has no effect because Y does not occur in the expression.",
            "difficulty": "Easy",
            "topic": "Applying a substitution",
            "source": "\"Substitution\" slides"
          },
          {
            "id": "TF-003",
            "statement": "The composition of two impure substitutions is always impure.",
            "answer": false,
            "correction": "The composition of two impure substitutions may be pure, and vice versa. That problem does not occur when the substitutions are composable.",
            "explanation": "This is stated on the composition slide, which is why composability is defined as a condition that ensures preservation of purity.",
            "difficulty": "Medium",
            "topic": "Composition",
            "source": "\"Composition of Substitution\" slides"
          },
          {
            "id": "TF-004",
            "statement": "A substitution σ is a unifier for φ and ψ when φσ = ψσ.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is the lecture's definition. If two expressions have a unifier they are unifiable, otherwise nonunifiable.",
            "difficulty": "Easy",
            "topic": "Unification",
            "source": "\"Unification\" slide"
          },
          {
            "id": "TF-005",
            "statement": "At the Alls-out step, the universal quantifiers are dropped because the remaining variables are universally quantified, so no ambiguity is introduced.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's justification for step 5. It is safe only because step 4 already removed the existential quantifiers.",
            "difficulty": "Medium",
            "topic": "FOL to CNF",
            "source": "\"Converting FOL to CNF\" slides"
          },
          {
            "id": "TF-006",
            "statement": "In predicate resolution, several complementary pairs may be resolved in a single step if one unifier covers them all.",
            "answer": false,
            "correction": "Only one pair of literals may be resolved at a time. Resolving `{P(X,Y), q(Z,W)}` with `{¬P(a,b), ¬q(c,d)}` to get `{ }` is wrong; it must be done in two steps.",
            "explanation": "The lecture's resolvent slides show the two legal single-pair resolvents and mark the combined step Wrong.",
            "difficulty": "Medium",
            "topic": "Predicate resolution",
            "source": "\"Propositional Resolution\" slides"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Define soundness and completeness, and give the lecture's counterexample for each.",
            "modelAnswer": "Soundness means any conclusion derived from the premises is true according to the relationships specified in the logic; a rule is unsound if it can derive a false or invalid conclusion from true premises. The lecture's example is affirming the consequent: from R → W and W, concluding R, when the streets could be wet for other reasons such as sprinklers or street cleaning. Completeness means that if something is logically implied by the premises, the process can derive it. The lecture's example is trying to prove P v ¬P with only modus ponens: modus ponens needs an implication and its antecedent, neither of which is present, so the proof cannot start although the formula is always true.",
            "keyPoints": [
              "Soundness: derived conclusions are true.",
              "Unsound example: affirming the consequent.",
              "Completeness: all logical consequences are derivable.",
              "Incomplete example: P v ¬P with modus ponens only."
            ],
            "difficulty": "Medium",
            "topic": "Soundness and completeness",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Explain substitution, its domain and range, purity, and why purity gives idempotence.",
            "modelAnswer": "A substitution is a finite mapping of variables to terms, such as {X ← a, Y ← b, Z ← v}. The variables being replaced form the domain and the terms replacing them form the range, so the domain is {X, Y, Z} and the range is {a, b, v}. It is pure if the range terms are free of the domain variables, and impure otherwise. A pure substitution is idempotent: applying it to q(X,X,Y,W,Z) gives q(a,a,b,W,v), which contains no domain variable, so applying it again changes nothing. An impure substitution such as {X ← a, Y ← b, Z ← x} leaves an X in the result, so a second application replaces that X too and the outcome differs.",
            "keyPoints": [
              "Substitution: finite mapping of variables to terms.",
              "Domain: variables replaced; range: terms used.",
              "Pure: no domain variable in the range.",
              "Pure substitutions are idempotent; impure ones are not."
            ],
            "difficulty": "Medium",
            "topic": "Substitution",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "How is a substitution composed, and what does composability guarantee?",
            "modelAnswer": "To compose σ with τ, apply τ to the range of σ, then adjoin to σ all pairs from τ whose domain variables are different. Composing {x ← a, y ← f(u), z ← f(y), u ← d, v ← e, z ← g} with {u ← d, v ← e, z ← g} gives {x ← a, y ← f(d), z ← e, u ← d, v ← e}. Two substitutions are composable when the domain of the first and the range of the second are disjoint, and noncomposable otherwise. Composability guarantees preservation of purity, because with no overlap the composition cannot reintroduce a domain variable.",
            "keyPoints": [
              "Compose in two steps: apply the second to the first's range, then adjoin new pairs.",
              "Composable: first domain and second range disjoint.",
              "Noncomposable example: {x ← a, y ← b, z ← v} with {u ← d, v ← x}.",
              "Composability preserves purity."
            ],
            "difficulty": "Hard",
            "topic": "Composition",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "What is unification, what is a unifier, and how do the three unification cases work?",
            "modelAnswer": "Unification is determining whether two expressions can be made identical by appropriate substitutions, which is essential to resolution. A substitution σ is a unifier for φ and ψ when φσ = ψσ. For predicates: a constant unifies with a free variable by substituting the variable with the constant, so Loves(X,Y) and Loves(a,b) unify to X ← a, Y ← b; a free variable unifies with a free variable by substituting one for the other, so Loves(X,Y) and Loves(Z,W) unify to X ← Z, Y ← W; and constants unify only when identical, so Loves(a,b) unifies with Loves(a,b) but not with Loves(a,c).",
            "keyPoints": [
              "Unification: making two expressions identical by substitution.",
              "Unifier: σ with φσ = ψσ.",
              "Variable takes a constant; variable takes a variable; constant matches only itself."
            ],
            "difficulty": "Medium",
            "topic": "Unification",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "Give the eight FOL-to-CNF steps and explain Skolemization with the lecture's examples.",
            "modelAnswer": "The steps are INSEADOR: implications out, negations in, standardize variables, existentials out, alls out, distribution, operators, rename variables. Skolemization replaces each existentially quantified variable with a Skolem constant when no universal encloses it, or with a Skolem function of the enclosing universal variables when one does. So ∃x King(x) becomes King(Arthur); ∀x ∃y Mother(y, x) becomes ∀x Mother(mother_of(x), x), because the witness for y may depend on x; and ∃x ∀y Loves(x, y) becomes ∀y Loves(God, y), because the witness does not depend on y. Then the universal quantifiers can be dropped, the formula distributed into an AND of ORs, read off as clauses, and the variables renamed so none appears in two clauses.",
            "keyPoints": [
              "INSEADOR in order.",
              "Skolem constant when the existential is outermost.",
              "Skolem function of the universals when it sits inside one.",
              "Alls out is safe only after existentials are gone."
            ],
            "difficulty": "Hard",
            "topic": "FOL to CNF",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "State the predicate resolution rule, explain its restrictions, and work the proof of `∀x[p(X) ⇒ r(X)]` from the two implications.",
            "modelAnswer": "From {φ₁, ..., φ, ..., φₘ} and {ψ₁, ..., ¬ψ, ..., ψₙ} infer {φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ where σ is the unifier for φ and ¬ψ. Only one complementary pair may be resolved per step, and the unifier applies to the whole resolvent. The premises become {¬p(X), q(X)} and {¬q(Y), r(Y)}, and the negated goal supplies {P(a)} and {¬r(a)}. Resolving 2 and 4 on r with {Y/a} gives {¬q(a)}; resolving 1 and 5 on q with {X/a} gives {¬p(a)}; resolving 3 and 6 gives { }. The empty clause proves the conclusion, with the unifier {Y/a, X/a}.",
            "keyPoints": [
              "Rule: cancel one complementary pair under a unifier, keep the rest with σ applied.",
              "One pair per step.",
              "Clause set: {¬p(X), q(X)}, {¬q(Y), r(Y)}, {P(a)}, {¬r(a)}.",
              "Steps: {¬q(a)}, {¬p(a)}, { }."
            ],
            "difficulty": "Hard",
            "topic": "Predicate resolution",
            "source": ""
          },
          {
            "id": "ORAL-007",
            "question": "What is answer extraction, and how does it produce the answer art to the question \"who is Jon's parent?\"",
            "modelAnswer": "Answer extraction adds a goal literal carrying the asked variable to the negated goal. With the premises F(art, jon), F(bob, kim) and ∀x∀y[F(X,Y) → P(X,Y)], the question P(Z, jon) gives the negated goal {¬P(Z, jon), goal(Z)}. Resolving the rule {¬F(X,Y), P(X,Y)} with it under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving that with {F(art, jon)} under {Z/art} gives {goal(art)}. The refutation only succeeds with Z bound to art, so the answer is art.",
            "keyPoints": [
              "The goal literal records what is being asked.",
              "Resolve the rule with the negated goal, then with the fact.",
              "The unifier binds Z to art.",
              "The final clause {goal(art)} is the answer."
            ],
            "difficulty": "Hard",
            "topic": "Answer extraction",
            "source": ""
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Predicate Resolution: The Procedure and Its Proofs",
        "demo": false,
        "source": "questions/logic-programming/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "In the predicate resolution rule, what is σ?",
            "options": [
              {
                "label": "A",
                "text": "The clause that is added to the premise set"
              },
              {
                "label": "B",
                "text": "The unifier for Φ and Φ', the substitution that makes the two literals identical"
              },
              {
                "label": "C",
                "text": "The set of all variables in the two clauses"
              },
              {
                "label": "D",
                "text": "The negated goal"
              }
            ],
            "answer": "B",
            "explanation": "The rule resolves a clause containing Φ with a clause containing ¬Φ' where σ is the unifier for Φ and Φ'. The deck's one-line statement of the whole idea is that unification is a step in the resolution process.",
            "difficulty": "Easy",
            "topic": "The resolution rule",
            "source": "\"Predicate Resolution\" slides"
          },
          {
            "id": "MCQ-002",
            "question": "What are the deck's four steps of a resolution step, in order?",
            "options": [
              {
                "label": "A",
                "text": "Unification, resolution process, empty clause, performing resolution"
              },
              {
                "label": "B",
                "text": "Resolution process, unification, performing resolution, empty clause"
              },
              {
                "label": "C",
                "text": "Performing resolution, empty clause, unification, resolution process"
              },
              {
                "label": "D",
                "text": "Negated goal, distribution, resolution process, unification"
              }
            ],
            "answer": "B",
            "explanation": "The slide lists Step 1: Resolution Process, Step 2: Unification, Step 3: Performing Resolution, Step 4: Empty Clause, on the {P(x)} and {¬P(a)} example that resolves to {} under {X←a}.",
            "difficulty": "Easy",
            "topic": "The resolution procedure",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "Why is resolving `{P(b)}` against `{¬P(a)}` to `{}` marked Wrong?",
            "options": [
              {
                "label": "A",
                "text": "Because the two clauses contain too many literals"
              },
              {
                "label": "B",
                "text": "Because a and b are constants that do not match, so the pair has no unifier"
              },
              {
                "label": "C",
                "text": "Because the resolvent should keep both literals"
              },
              {
                "label": "D",
                "text": "Because the goal must be negated first"
              }
            ],
            "answer": "B",
            "explanation": "The slide's reason is that the terms a and b are constants and do not match; unification cannot make the literals identical, so no resolution step is available. Its closing line is that unification is used before a step to make sure the literals really match.",
            "difficulty": "Medium",
            "topic": "Failed resolution steps",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "Resolving `{P(X, Y), q(X, g)}` with `{¬P(c, b)}` gives which resolvent, and under which unifier?",
            "options": [
              {
                "label": "A",
                "text": "`{q(X, g)}` with no substitution"
              },
              {
                "label": "B",
                "text": "`{q(c, g)}` with `{X←c, Y←b}`"
              },
              {
                "label": "C",
                "text": "`{}` with `{X←c, Y←b}`"
              },
              {
                "label": "D",
                "text": "`{P(c, b), q(c, g)}` with `{X←c, Y←b}`"
              }
            ],
            "answer": "B",
            "explanation": "The unifier {X←c, Y←b} makes P(X, Y) identical to P(c, b), the complementary pair cancels, and the substitution applies to the whole resolvent, so q(X, g) comes through as q(c, g).",
            "difficulty": "Medium",
            "topic": "Resolvents",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "Resolving `{P(X,Y), q(Z,W)}` with `{¬P(a,b), ¬q(c,d)}` in a single step to `{}` is marked Wrong because:",
            "options": [
              {
                "label": "A",
                "text": "The unifier is missing"
              },
              {
                "label": "B",
                "text": "Only one pair of literals may be resolved at a time"
              },
              {
                "label": "C",
                "text": "The clauses are not in clausal form"
              },
              {
                "label": "D",
                "text": "Constants cannot appear in resolvents"
              }
            ],
            "answer": "B",
            "explanation": "The slide states the restriction directly: only one pair of literals may be resolved at a time. The corrected slide gives two resolvents, {q(Z,W), ¬q(c,d)} and {P(X,Y), ¬p(a,b)}, one per choice of pair.",
            "difficulty": "Medium",
            "topic": "Failed resolution steps",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "In the proof of `∀x[p(X) ⇒ r(X)]` from the two implications, why does the negated goal need two clauses?",
            "options": [
              {
                "label": "A",
                "text": "Because both premises are universally quantified"
              },
              {
                "label": "B",
                "text": "Because negating the universal gives an existential, Skolemized to the constant a, and p(a) ∧ ¬r(a) splits into two clauses"
              },
              {
                "label": "C",
                "text": "Because resolution requires at least four clauses"
              },
              {
                "label": "D",
                "text": "Because the goal contains two variables"
              }
            ],
            "answer": "B",
            "explanation": "The proof lists {P(a)} and {¬r(a)} as the two parts of the negated goal, which is the Skolemized negation of ∀x[p(X) ⇒ r(X)] split at its conjunction.",
            "difficulty": "Hard",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-007",
            "question": "In that same proof, what is the unifier the deck prints for the whole derivation?",
            "options": [
              {
                "label": "A",
                "text": "{X/a}"
              },
              {
                "label": "B",
                "text": "{Y/a, X/a}"
              },
              {
                "label": "C",
                "text": "{X/Y}"
              },
              {
                "label": "D",
                "text": "{a/X, a/Y}"
              }
            ],
            "answer": "B",
            "explanation": "Line 5 uses {Y/a} to resolve lines 2 and 4, line 6 uses {X/a} to resolve lines 1 and 5, and the deck closes with \"The unifier is {Y/a, X/a}\".",
            "difficulty": "Medium",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "In the Art and Jon proof, why is the premise `{F(bob, kim)}` never used?",
            "options": [
              {
                "label": "A",
                "text": "Because it contradicts the rule clause"
              },
              {
                "label": "B",
                "text": "Because the goal concerns only Art and Jon, and a refutation may leave premises unused"
              },
              {
                "label": "C",
                "text": "Because it is not in clausal form"
              },
              {
                "label": "D",
                "text": "Because Bob is not a parent"
              }
            ],
            "answer": "B",
            "explanation": "The derivation runs from {F(art,jon)} and the rule to {P(art,jon)} and then to {}. The Bob and Kim fact is there to show the rule is general, not to contribute to this particular refutation.",
            "difficulty": "Medium",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "What does the extra `goal(Z)` literal in the negated goal `{¬P(Z, jon), goal(Z)}` accomplish?",
            "options": [
              {
                "label": "A",
                "text": "It makes the proof shorter by skipping unification"
              },
              {
                "label": "B",
                "text": "It carries the binding through the derivation, so the last line is {goal(art)} and the answer is art"
              },
              {
                "label": "C",
                "text": "It prevents the empty clause from being derived"
              },
              {
                "label": "D",
                "text": "It converts the clause to Horn form"
              }
            ],
            "answer": "B",
            "explanation": "Without the extra literal the derivation would close on {} and say only that somebody is Jon's parent. With it, the derivation ends on {goal(art)} and the answer is the term Z was bound to.",
            "difficulty": "Hard",
            "topic": "Answer extraction",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "MCQ-010",
            "question": "What do the last four slides of this deck add?",
            "options": [
              {
                "label": "A",
                "text": "Four new proofs not seen earlier in the deck"
              },
              {
                "label": "B",
                "text": "The same four proofs with the unifier column filled in and highlighted"
              },
              {
                "label": "C",
                "text": "A conversion of FOL to CNF"
              },
              {
                "label": "D",
                "text": "The definition of soundness and completeness"
              }
            ],
            "answer": "B",
            "explanation": "The final four slides repeat the goal(Z) question, the Art and Jon proof, the p ⇒ r proof and the two-resolvent example, adding the unifiers {X/Z, Y/jon}, {Z/art}, {X/art, Y/jon}, {Y/a}, {X/a} and the full four-variable substitution.",
            "difficulty": "Easy",
            "topic": "The deck's structure",
            "source": "\"Predicate Resolution\" slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "This lecture and Lecture 6 carry the same chapter, and Lecture 6 should be read first.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Both decks are Chapter -6-, with the same outline of substitution, unification, conjunctive normal form and predicate resolution. Lecture 6 works the foundations in full and this deck is the practice copy with the answer key at the end.",
            "difficulty": "Easy",
            "topic": "The deck's structure",
            "source": "Title slide and outline slide of both decks"
          },
          {
            "id": "TF-002",
            "statement": "In a predicate resolution step, the substitution is applied only to the two literals being cancelled.",
            "answer": false,
            "correction": "The substitution is applied to the whole resolvent, which is why {P(X,Y), q(X,g)} and {¬P(c,b)} give {q(c,g)} and not {q(X,g)}.",
            "explanation": "The unifier binds the variables of both clauses, and every literal of both clauses carries those bindings into the resolvent.",
            "difficulty": "Medium",
            "topic": "Resolvents",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "TF-003",
            "statement": "`{P(X, Y)}` and `{¬P(c, b)}` resolve to `{}` under the unifier `{X←c, Y←b}`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The predicates are the same and the signs differ, and the substitution makes the arguments identical, so the complementary pair cancels and the resolvent is empty. The slide's caption argues otherwise and is the deck's own error.",
            "difficulty": "Medium",
            "topic": "Resolvents",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "TF-004",
            "statement": "When two clauses contain two independently resolvable pairs of literals, one resolution step produces the empty clause.",
            "answer": false,
            "correction": "One step cancels exactly one pair, so two resolvable pairs give two resolvents, one per choice, as the corrected slide shows.",
            "explanation": "The failed attempt writes {} and is marked Wrong with the rule \"only one pair of literals may be resolved at a time\".",
            "difficulty": "Medium",
            "topic": "Failed resolution steps",
            "source": "\"Predicate Resolution\" slides"
          },
          {
            "id": "TF-005",
            "statement": "In the goal(Z) proof, the last line is `{goal(art)}` rather than `{}`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The goal literal is carried through the derivation so the binding survives, and the deck's conclusion is \"Which mean that the answer is art\".",
            "difficulty": "Easy",
            "topic": "Answer extraction",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "TF-006",
            "statement": "In the p ⇒ q, q ⇒ r proof, the two premises are written with different variables, X and Y, so the first step can bind Y to a without touching X.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Clause 1 is {¬p(X), q(X)} and clause 2 is {¬q(Y), r(Y)}; the step from 2 and 4 binds Y to a, and the step from 1 and 5 then binds X to a. Standardizing variables is what makes that possible.",
            "difficulty": "Hard",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the predicate resolution rule, and explain why unification is part of it.",
            "modelAnswer": "From a clause containing Φ and a clause containing ¬Φ', with σ the unifier for Φ and Φ', the resolvent is the union of the two clauses with Φσ and ¬Φ'σ removed. Unification is part of the rule because at predicate level the two literals need not be identical, only unifiable: P(X, Y) and ¬P(c, b) become a complementary pair under {X←c, Y←b}. The substitution is applied to the whole resolvent, so literals that were not cancelled carry the bindings too. The deck's summary is that unification is a step in the resolution process.",
            "keyPoints": [
              "The rule and the role of σ",
              "Unifiable rather than identical literals",
              "The substitution applies to the whole resolvent",
              "Unification as a step in the process"
            ],
            "difficulty": "Medium",
            "topic": "The resolution rule",
            "source": "\"Predicate Resolution\" slides"
          },
          {
            "id": "ORAL-002",
            "question": "Give the four steps of a resolution step and work the deck's example.",
            "modelAnswer": "Step 1, the resolution process: choose the two clauses and the complementary pair. Step 2, unification: find the substitution that makes the two literals identical. Step 3, performing resolution: apply the substitution and cancel. Step 4, the empty clause: the derivation closes on {}. On the deck's example, {P(x)} and {¬P(a)} are chosen, unified under {X←a}, the pair is cancelled, and the result is {}. The order matters because cancelling before unifying is what produces a false empty clause, as in the failed P(b) against ¬P(a) attempt.",
            "keyPoints": [
              "The four steps in order",
              "{P(x)} and {¬P(a)} with {X←a} giving {}",
              "Why the order matters"
            ],
            "difficulty": "Easy",
            "topic": "The resolution procedure",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the two ways a resolution step can fail, using the deck's examples.",
            "modelAnswer": "First, a pair with no unifier: {P(b)} against {¬P(a)} is written as resolving to {} and marked Wrong, because a and b are constants that do not match, so no substitution can make the literals identical. Unification must establish the match before the step is taken. Second, cancelling two pairs in one step: {P(X,Y), q(Z,W)} against {¬P(a,b), ¬q(c,d)} is written as {} under {X←a, Y←b, Z←c, W←d} and marked Wrong, because only one pair may be resolved at a time; the correct version yields two resolvents, {q(Z,W), ¬q(c,d)} and {P(X,Y), ¬p(a,b)}.",
            "keyPoints": [
              "Constants that do not match: P(b) against ¬P(a)",
              "Unification must come before cancelling",
              "Two pairs at once is illegal",
              "The two legal single steps"
            ],
            "difficulty": "Medium",
            "topic": "Failed resolution steps",
            "source": "\"Predicate Resolution\" slides"
          },
          {
            "id": "ORAL-004",
            "question": "Work the proof of ∀x[p(X) ⇒ r(X)] from ∀x[p(X) ⇒ q(X)] and ∀x[q(X) ⇒ r(X)].",
            "modelAnswer": "The clauses are 1) {¬p(X), q(X)} premise, 2) {¬q(Y), r(Y)} premise, 3) {P(a)} negated goal, 4) {¬r(a)} negated goal. The negated goal takes two clauses because negating the universal gives an existential, Skolemized to the constant a, and p(a) ∧ ¬r(a) splits. Line 5 resolves 2 with 4 under {Y/a} to give {¬q(a)}. Line 6 resolves 1 with 5 under {X/a} to give {¬p(a)}. Line 7 resolves 3 with 6 to give {}. The unifier for the derivation is {Y/a, X/a}.",
            "keyPoints": [
              "The four clauses and where the negated goal comes from",
              "{Y/a} then {X/a}",
              "Closing on {}",
              "The printed unifier {Y/a, X/a}"
            ],
            "difficulty": "Hard",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "ORAL-005",
            "question": "Work the Art and Jon proof and explain the unused premise.",
            "modelAnswer": "The premises are 1) {F(art,jon)}, 2) {F(bob,kim)}, and 3) {¬F(X,Y), P(X,Y)} for \"fathers are parents\"; the negated goal is 4) {¬P(art, jon)}. Line 5 resolves 1 with 3 under {X/art, Y/jon} to give {P(art, jon)}. Line 6 resolves 4 with 5 to give {}. The Bob and Kim fact is never used because the goal concerns only Art and Jon, and a refutation may leave premises unused; it is there to show that the rule applies to anyone, not just to Art.",
            "keyPoints": [
              "The three premises in clause form",
              "Line 5 with {X/art, Y/jon}",
              "Line 6 closing the refutation",
              "Unused premises are allowed"
            ],
            "difficulty": "Medium",
            "topic": "Proofs",
            "source": "\"Predicate Resolution\" slide"
          },
          {
            "id": "ORAL-006",
            "question": "Explain answer extraction with goal(Z), and say how this lecture relates to Lecture 6.",
            "modelAnswer": "To ask about Jon's parent the deck negates the question p(Z, jon), giving {¬P(Z, jon), goal(Z)}. The extra goal(Z) literal is carried through so the derivation does not end on {}: resolving with {¬F(X,Y), P(X,Y)} under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving with {F(art, jon)} under {Z/art} gives {goal(art)}, so the answer is art. Because Z is unbound in the negated goal, the answer comes out of the proof. As for the relation between the lectures: both decks are the same chapter, Chapter -6-, so Lecture 6 should be read first for substitution, purity, composition, the unifier and the eight CNF steps. This deck is the practice copy, adding the four-step procedure, the two failure modes, and four extra slides that repeat the proofs with the unifiers filled in as an answer key.",
            "keyPoints": [
              "The negated question and the goal literal",
              "{X/Z, Y/jon} then {Z/art}, answer art",
              "Same chapter as Lecture 6, read that first",
              "What this deck adds: procedure, failures, answer key"
            ],
            "difficulty": "Hard",
            "topic": "Answer extraction",
            "source": "\"Predicate Resolution\" slides"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Horn Clauses and Prolog Programs",
        "demo": false,
        "source": "questions/logic-programming/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is a Horn clause?",
            "options": [
              {
                "label": "A",
                "text": "A clause with at most one negative literal"
              },
              {
                "label": "B",
                "text": "A clause with at most one positive literal"
              },
              {
                "label": "C",
                "text": "A clause with exactly two positive literals"
              },
              {
                "label": "D",
                "text": "Any disjunction of literals"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines a Horn clause as a special type of clause, a disjunction of literals, with at most one positive literal. That single restriction is what separates Horn clauses from general clauses.",
            "difficulty": "Easy",
            "topic": "Horn clauses",
            "source": "\"Horn Clause\" slides"
          },
          {
            "id": "MCQ-002",
            "question": "Which clause is a negated goal?",
            "options": [
              {
                "label": "A",
                "text": "`{Father(ali, ahmed)}`"
              },
              {
                "label": "B",
                "text": "`{¬father(X,Y), parent(X,Y)}`"
              },
              {
                "label": "C",
                "text": "`{¬male(X), ¬Father(ali,X)}`"
              },
              {
                "label": "D",
                "text": "`{ }`"
              }
            ],
            "answer": "C",
            "explanation": "A negated goal has no positive literal and one or more negative literals. Option A is a fact, option B is a rule (one positive literal), and option D is the null clause.",
            "difficulty": "Easy",
            "topic": "Horn clause categories",
            "source": "\"Horn Clause Forms\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "By the lecture's literal count, how many positive and negative literals does a rule have?",
            "options": [
              {
                "label": "A",
                "text": "0 positive, 1 or more negative"
              },
              {
                "label": "B",
                "text": "1 positive, 0 negative"
              },
              {
                "label": "C",
                "text": "1 positive, 1 or more negative"
              },
              {
                "label": "D",
                "text": "0 positive, 0 negative"
              }
            ],
            "answer": "C",
            "explanation": "A rule has one positive literal and one or more negative literals, as in {¬father(X,Y), parent(X,Y)}. The other counts describe a negated goal, a fact and the null clause respectively.",
            "difficulty": "Easy",
            "topic": "Horn clause categories",
            "source": "\"Horn Clause Forms\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "After whom are Horn clauses named, and when were their properties first studied?",
            "options": [
              {
                "label": "A",
                "text": "Davis and Putnam, 1960"
              },
              {
                "label": "B",
                "text": "Alfred Horn, 1951"
              },
              {
                "label": "C",
                "text": "Alan Turing, 1936"
              },
              {
                "label": "D",
                "text": "Robinson, 1965"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states they are named after Alfred Horn, who first studied their properties in 1951.",
            "difficulty": "Easy",
            "topic": "Horn clauses",
            "source": "\"Horn Clause\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "Which equivalence converts the Horn clause `¬A ∨ ¬B ∨ ¬C ∨ D` into implication form?",
            "options": [
              {
                "label": "A",
                "text": "`(A ∧ B ∧ C) → D`"
              },
              {
                "label": "B",
                "text": "`D → (A ∧ B ∧ C)`"
              },
              {
                "label": "C",
                "text": "`(A ∨ B ∨ C) → D`"
              },
              {
                "label": "D",
                "text": "`¬D → (A ∧ B ∧ C)`"
              }
            ],
            "answer": "A",
            "explanation": "The conversion rule is ¬A ∨ ¬B ∨ ¬C ∨ D ≡ (A ∧ B ∧ C) → D: the negative literals become the antecedent and the single positive literal the consequent.",
            "difficulty": "Easy",
            "topic": "Implication form",
            "source": "\"Horn Clause\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "Why is the resolvent of two Horn clauses always a Horn clause?",
            "options": [
              {
                "label": "A",
                "text": "Because resolution deletes all negative literals"
              },
              {
                "label": "B",
                "text": "Because the positive literal of one clause resolves against a negative literal in the other, so at most one positive literal survives"
              },
              {
                "label": "C",
                "text": "Because Horn clauses never contain variables"
              },
              {
                "label": "D",
                "text": "Because resolution only combines facts"
              }
            ],
            "answer": "B",
            "explanation": "This is the lecture's argument: each parent has at most one positive literal and one is consumed by the resolution step, so the only positive literal left is the one from the other clause, if any.",
            "difficulty": "Medium",
            "topic": "Resolution of Horn clauses",
            "source": "\"Horn Clause\" slides"
          },
          {
            "id": "MCQ-007",
            "question": "Which of these is NOT one of the four reasons the lecture gives for the importance of Horn clauses?",
            "options": [
              {
                "label": "A",
                "text": "Computational efficiency: Horn clause logic is decidable"
              },
              {
                "label": "B",
                "text": "Foundation of logic programming: Prolog is a Horn clause interpreter"
              },
              {
                "label": "C",
                "text": "Basis for database query languages: Datalog"
              },
              {
                "label": "D",
                "text": "Horn clauses make every query return a single answer"
              }
            ],
            "answer": "D",
            "explanation": "The four reasons are efficiency, logic programming, database query languages and expert systems. Nothing in the deck claims Horn clauses limit a query to one answer; the worked example's `male(X)` returns three.",
            "difficulty": "Medium",
            "topic": "Importance of Horn clauses",
            "source": "\"Why Are Horn Clauses So Important?\" slides"
          },
          {
            "id": "MCQ-008",
            "question": "Which Prolog clause corresponds to the Horn clause `¬P ∨ ¬Q ∨ R`?",
            "options": [
              {
                "label": "A",
                "text": "`p.`"
              },
              {
                "label": "B",
                "text": "`r :- p, q.`"
              },
              {
                "label": "C",
                "text": "`?- p, q.`"
              },
              {
                "label": "D",
                "text": "`q :- r, p.`"
              }
            ],
            "answer": "B",
            "explanation": "The rule form `¬P ∨ ¬Q ∨ R` is `(P ∧ Q) → R`, written `r :- p, q.` in Prolog. `p.` is the fact P, and `?- p, q.` is the goal ¬P ∨ ¬Q.",
            "difficulty": "Easy",
            "topic": "Prolog syntax",
            "source": "\"Prolog\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "What is the anonymous variable in Prolog, and what does it do?",
            "options": [
              {
                "label": "A",
                "text": "A capital-letter name that stores a value"
              },
              {
                "label": "B",
                "text": "A single underscore that matches anything and never gets a value"
              },
              {
                "label": "C",
                "text": "A predicate with no arguments"
              },
              {
                "label": "D",
                "text": "A constant written in lower case"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines the anonymous variable as a single underscore: it can ignore values you do not need, it never gets a value, and it matches anything.",
            "difficulty": "Easy",
            "topic": "Variables",
            "source": "\"Anonymous Variables\" slide"
          },
          {
            "id": "MCQ-010",
            "question": "In the worked program, which goal is a yes/no question?",
            "options": [
              {
                "label": "A",
                "text": "`male(X)`"
              },
              {
                "label": "B",
                "text": "`father(X,Y)`"
              },
              {
                "label": "C",
                "text": "`male(ali)`"
              },
              {
                "label": "D",
                "text": "`brother(X,Y)`"
              }
            ],
            "answer": "C",
            "explanation": "A yes/no question has no variables in the goal, and the lecture's example is `male(ali)`, answered yes. The other three contain variables and are fill-in-the-blank questions.",
            "difficulty": "Easy",
            "topic": "Prolog queries",
            "source": "\"Prolog Program - Example\" slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A fact is a Horn clause with one positive literal and no negative literals.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's first category, illustrated by {Father(ali, ahmed)}, and it is also one of the three forms listed for Horn clauses.",
            "difficulty": "Easy",
            "topic": "Horn clause categories",
            "source": "\"Horn Clause Forms\" slide"
          },
          {
            "id": "TF-002",
            "statement": "The null clause contains no positive literal and one negative literal.",
            "answer": false,
            "correction": "The null clause contains no literals at all, 0 positive and 0 negative, written { }, and it is the clause that appears at the end of a resolution proof.",
            "explanation": "The four-category table gives the null clause as 0 positive and 0 negative; a clause with no positive and one or more negative literals is a negated goal.",
            "difficulty": "Easy",
            "topic": "Horn clause categories",
            "source": "\"Horn Clause Forms\" slide"
          },
          {
            "id": "TF-003",
            "statement": "Prolog resolves with the set of support strategy, so no resolution step ever resolves two premise clauses together.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture states that Prolog adopts Horn clause resolution with the set of support strategy, in which every resolution step combines a negated goal with a fact or rule from the premises.",
            "difficulty": "Medium",
            "topic": "Prolog resolution",
            "source": "\"Why Are Horn Clauses So Important?\" slides"
          },
          {
            "id": "TF-004",
            "statement": "In Prolog, a variable name may begin with a lower-case letter.",
            "answer": false,
            "correction": "A variable name must begin with a capital letter or an underscore. A lower-case name is a constant, which is why constants in facts are written in lower case.",
            "explanation": "The lecture's variables slide states the naming rule, and the facts slides state that constants are lower case.",
            "difficulty": "Easy",
            "topic": "Variables",
            "source": "\"Variables\" slide"
          },
          {
            "id": "TF-005",
            "statement": "In Prolog you can store information by giving a value to a variable.",
            "answer": false,
            "correction": "You cannot store information by giving a value to a variable. Variables get their values by being matched to constants in facts or rules through unification, and they are used to express general rules and to ask questions.",
            "explanation": "This is stated directly on the variables slide, and it is why Prolog variables are not variables in the imperative sense.",
            "difficulty": "Medium",
            "topic": "Variables",
            "source": "\"Variables\" slide"
          },
          {
            "id": "TF-006",
            "statement": "An internal goal is written in the goal section inside the program and cannot be changed during execution.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The goal section slide distinguishes the two kinds: an internal goal runs automatically and cannot be changed during execution, while an external goal is written outside the program and can be changed each time it runs.",
            "difficulty": "Easy",
            "topic": "Prolog program sections",
            "source": "\"Goal Section\" slide"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Define a Horn clause, give its three forms and the four categories by literal count, and explain the implication conversion.",
            "modelAnswer": "A Horn clause is a clause with at most one positive literal. Its three forms are the fact P, a single positive literal; the rule ¬P ∨ ¬Q ∨ ... ∨ ¬R ∨ S, equivalent to (P ∧ Q ∧ ... ∧ R) → S; and the goal ¬P ∨ ¬Q ∨ ... ∨ ¬R, equivalent to ¬(P ∧ Q ∧ ... ∧ R). Counting literals gives four categories: fact 1 positive and 0 negative, negated goal 0 positive and one or more negative, null clause 0 and 0, and rule 1 positive with one or more negative. Every Horn clause converts to implication form by ¬A ∨ ¬B ∨ ¬C ∨ D ≡ (A ∧ B ∧ C) → D, so the negative literals become the antecedent and the positive literal the consequent, which is why Prolog rules read as if-then statements.",
            "keyPoints": [
              "At most one positive literal.",
              "Three forms: fact, rule, goal.",
              "Four categories by count, including the null clause.",
              "Implication conversion: negatives to the antecedent, positive to the consequent."
            ],
            "difficulty": "Medium",
            "topic": "Horn clauses",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Prove that the resolvent of two Horn clauses is a Horn clause, and explain why that property makes Prolog possible.",
            "modelAnswer": "Each Horn clause has at most one positive literal. In a resolution step, a literal is cancelled against its negation. If the positive literal of the first clause is cancelled, the only positive literal that can remain in the resolvent is the second clause's, if it has one; if the first clause's positive literal is not the one cancelled, then the second clause's positive literal was cancelled and only the first's remains. Either way at most one positive literal survives, so the resolvent is a Horn clause. The property makes Prolog possible because the clause set never leaves the Horn fragment: general first order logic is semi-decidable and a search may not terminate, while Horn clause logic is decidable and always terminates for queries, which is what allows a language to answer queries by resolution.",
            "keyPoints": [
              "At most one positive literal per parent.",
              "One literal is consumed per step, so at most one positive survives.",
              "The clause set stays inside the Horn fragment.",
              "That is why Horn logic is decidable and Prolog queries terminate."
            ],
            "difficulty": "Hard",
            "topic": "Resolution of Horn clauses",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "Give the four reasons the lecture gives for the importance of Horn clauses, and explain Prolog's resolution discipline.",
            "modelAnswer": "The four reasons are computational efficiency, because general FOL is semi-decidable while Horn clause logic is decidable and always terminates for queries; foundation of logic programming, because Prolog is essentially a Horn clause interpreter and every Prolog program is a set of Horn clauses; basis for database query languages, because Datalog uses Horn clauses for queries in deductive databases; and expert systems, because rule-based systems use Horn clause logic and if-then rules are naturally expressed as Horn clauses. Prolog's discipline is Horn clause resolution with the set of support strategy: no resolution ever involves resolving two clauses from the premises together, and every step combines a negated goal with a fact or rule.",
            "keyPoints": [
              "Efficiency, logic programming, database queries, expert systems.",
              "Prolog is a Horn clause interpreter.",
              "Set of support: never two premises together.",
              "Every step uses the negated goal plus a fact or rule."
            ],
            "difficulty": "Medium",
            "topic": "Importance of Horn clauses",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "Contrast imperative and declarative languages and explain where logic programming fits.",
            "modelAnswer": "Imperative languages, also called procedural, are about how a problem is solved: the programmer gives all the steps and must know an algorithm, as with C, C++, VB, C# and Java, and the lecture's example is finding an average by inputting numbers, computing the total, dividing by the count and printing. Declarative languages are about what the problem is: the programmer describes the problem without control flow and the system solves it, and must know the relations between objects rather than an algorithm, as with Prolog and Lisp. Logic programming is declarative programming with facts and rules that define relationships between entities, from which the system derives conclusions, and it is used in AI for natural language processing, expert systems, games and knowledge representation.",
            "keyPoints": [
              "Imperative: how, steps, algorithm required.",
              "Declarative: what, relations, no algorithm required.",
              "Logic programming is declarative: facts and rules, system derives conclusions.",
              "Uses: NLP, expert systems, games, knowledge representation."
            ],
            "difficulty": "Easy",
            "topic": "Programming paradigms",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "Describe the sections of a Prolog program, including what the domains and predicates sections do and the two kinds of goal.",
            "modelAnswer": "The sections are database, to declare a database of facts; domains, to declare the domains of variables, which gives meaningful names to domains and declares data structures not defined by the standard domains; constants, for symbolic constants declared as \u003cid> = \u003cvalue>, such as pi = 3.14159; predicates, listing each predicate with the domains of its arguments, with no period after the name and argument types that may be standard or user-defined; clauses, the body of the program containing facts and rules; and goal, for what runs. A goal is internal when written in the goal section inside the program: it runs automatically and cannot be changed during execution. It is external when written outside the program, and it can be changed each time the program is executed.",
            "keyPoints": [
              "Six sections: database, domains, constants, predicates, clauses, goal.",
              "Domains names types and declares new data structures.",
              "Predicates lists signatures, no period after the name.",
              "Internal goal is fixed; external goal is typed at run time."
            ],
            "difficulty": "Medium",
            "topic": "Prolog program sections",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "Explain Prolog variables, the anonymous variable, compound objects and functors, using the worked program and its queries.",
            "modelAnswer": "A variable name begins with a capital letter or an underscore, and variables get their values by being matched to constants in facts or rules through unification; you cannot store information by assigning to a variable, and variables are used to write general rules and to ask questions. The anonymous variable is a single underscore: it matches anything, never gets a value, and ignores values you do not need. In the worked program, male(ali) is a yes/no question answered yes, male(muhammad) is answered no, male(X) returns X = ali, X = ahmed and X = sleem, father(X,Y) returns the two father pairs, father(_,Y) returns only the Y values because the father is ignored, and brother(X,Y) returns X = ali, Y = ahmed through the rule. A compound data object treats several pieces of information as one item that can be taken apart again, declared as a domain such as date_cmp = myDate(string, integer, integer) and used as Person(ali, myDate(\"October\", 4, 1993)); the functor myDate is the name that identifies the compound object and holds its arguments together.",
            "keyPoints": [
              "Variables start with a capital letter or underscore; values come from unification, not assignment.",
              "`_` matches anything and never takes a value.",
              "Yes/no questions have no variables; fill-in-the-blank questions do.",
              "Compound objects group values under a functor and can be taken apart."
            ],
            "difficulty": "Hard",
            "topic": "Variables and compound objects",
            "source": ""
          }
        ]
      },
      "lecture-09": {
        "lectureId": "lecture-09",
        "index": 8,
        "title": "Prolog Program Execution: Unification, Backtracking, Cut and Negation",
        "demo": false,
        "source": "questions/logic-programming/lecture-09.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is unification in Prolog?",
            "options": [
              {
                "label": "A",
                "text": "Copying a value into a variable, as in assignment"
              },
              {
                "label": "B",
                "text": "Comparing two finished values for equality"
              },
              {
                "label": "C",
                "text": "Matching two terms and assigning values to variables to make them identical"
              },
              {
                "label": "D",
                "text": "Converting a clause into clausal form"
              }
            ],
            "answer": "C",
            "explanation": "The lecture defines unification as the process by which Prolog attempts to match two terms, facts, rules or queries, and assign values to variables to make them identical. It is structural matching, which is why it is more powerful than assignment or equality checking.",
            "difficulty": "Easy",
            "topic": "Unification",
            "source": "\"Unification and Backtracking\" slide"
          },
          {
            "id": "MCQ-002",
            "question": "Two structures unify only if they have the same predicate name and the same arity. What is the third condition?",
            "options": [
              {
                "label": "A",
                "text": "All corresponding arguments are identical atoms"
              },
              {
                "label": "B",
                "text": "All corresponding arguments recursively unify"
              },
              {
                "label": "C",
                "text": "The structures contain no variables"
              },
              {
                "label": "D",
                "text": "The arguments are of the same type"
              }
            ],
            "answer": "B",
            "explanation": "The lecture's third unification rule for structures requires the same functor, the same arity, and that all corresponding arguments recursively unify. The arguments need not be identical atoms, which is exactly how a variable in a goal picks up a value from a fact.",
            "difficulty": "Medium",
            "topic": "Unification rules",
            "source": "\"Unification-Example\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "Against the facts `parent(pam, bob).` and `parent(tom, bob).`, what does the query `parent(tom, Child)` return?",
            "options": [
              {
                "label": "A",
                "text": "`false.`, because the first clause fails"
              },
              {
                "label": "B",
                "text": "`Child = pam`"
              },
              {
                "label": "C",
                "text": "`Child = bob`"
              },
              {
                "label": "D",
                "text": "Two answers, `Child = bob` and `Child = pam`"
              }
            ],
            "answer": "C",
            "explanation": "The first clause fails on `tom` against `pam`, so Prolog backtracks to `parent(tom, bob)`, where the predicate names unify, `tom` unifies with `tom`, and `Child` unifies with `bob`. The final answer is `Child = bob`.",
            "difficulty": "Medium",
            "topic": "Backtracking",
            "source": "\"Unification and Backtracking - Example\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "What does the built-in predicate `fail/0` do?",
            "options": [
              {
                "label": "A",
                "text": "It always succeeds and stops the search"
              },
              {
                "label": "B",
                "text": "It always fails and forces backtracking to the previous choice point"
              },
              {
                "label": "C",
                "text": "It prints an error and halts the program"
              },
              {
                "label": "D",
                "text": "It prevents backtracking to earlier goals"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states that `fail/0` is a goal that always fails, and that when Prolog encounters it, it immediately stops trying to satisfy the current clause and forces backtracking to the previous choice point.",
            "difficulty": "Easy",
            "topic": "fail",
            "source": "\"Controlling the Search for Solutions ( FAIL )\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "In `print_all_colors`, what is the role of the bodyless clause `print_all_colors.` that follows the clause ending in `fail`?",
            "options": [
              {
                "label": "A",
                "text": "It is the generator that finds the first colour"
              },
              {
                "label": "B",
                "text": "It is the stopper, reached only after `fail` has exhausted every possibility"
              },
              {
                "label": "C",
                "text": "It prints the final message"
              },
              {
                "label": "D",
                "text": "It prevents backtracking into the colour facts"
              }
            ],
            "answer": "B",
            "explanation": "The slide labels the parts of the program: `color(C)` is the generator, `writeln(C)` the action, `fail` the controller, and the bare clause is the stopper, reached only after `fail` fails all possibilities. It is what lets the predicate succeed and the query answer `true.`",
            "difficulty": "Medium",
            "topic": "Fail-driven loop",
            "source": "\"Controlling the Search for Solutions ( FAIL ) - Example\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "Which choice points does a cut remove?",
            "options": [
              {
                "label": "A",
                "text": "The goals to its right in the same clause body"
              },
              {
                "label": "B",
                "text": "The remaining clauses of the predicate and the choice points of the goals to its left"
              },
              {
                "label": "C",
                "text": "Every clause of every predicate in the program"
              },
              {
                "label": "D",
                "text": "Only the clauses that have already failed"
              }
            ],
            "answer": "B",
            "explanation": "The cut prevents Prolog from trying other clauses or re-satisfying goals to the left of the cut. The goals to its right are untouched and can still be redone, which is what distinguishes the cut from a plain failure.",
            "difficulty": "Medium",
            "topic": "Cut",
            "source": "\"Controlling the Search for Solutions ( CUT )\" slides"
          },
          {
            "id": "MCQ-007",
            "question": "Why is the cut in `max(X, Y, X) :- X >= Y, !.` classified as a green cut?",
            "options": [
              {
                "label": "A",
                "text": "Because it changes the set of solutions the predicate returns"
              },
              {
                "label": "B",
                "text": "Because it removes a branch that can only fail, leaving the solutions unchanged"
              },
              {
                "label": "C",
                "text": "Because it appears in the first clause of the predicate"
              },
              {
                "label": "D",
                "text": "Because it replaces the second clause entirely"
              }
            ],
            "answer": "B",
            "explanation": "The slide's comment reads \"With Green Cut: Efficient and Correct\": if `X >= Y` succeeds, the cut commits and prevents checking `X \u003c Y`, because logically `X \u003c Y` is already false. A green cut removes wasted search without changing the set of solutions, which is the definition the lecture gives for that category.",
            "difficulty": "Hard",
            "topic": "Green cut",
            "source": "\"Green Cut\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "What distinguishes an external goal from an internal goal?",
            "options": [
              {
                "label": "A",
                "text": "An external goal is written in the clauses section; an internal goal is written in the goal section"
              },
              {
                "label": "B",
                "text": "An external goal is called from outside the program with one or more instantiated variables to find values for; an internal goal is called from within a clause with all arguments already instantiated, to verify them"
              },
              {
                "label": "C",
                "text": "An external goal always fails; an internal goal always succeeds"
              },
              {
                "label": "D",
                "text": "An external goal uses `fail`; an internal goal uses the cut"
              }
            ],
            "answer": "B",
            "explanation": "The lecture defines an external goal as one called from outside the program, where one or more arguments are instantiated variables, so the goal is asked to find values. An internal goal is called from within a clause, from the goal section, where all arguments are already instantiated, so it is asked to verify or test those values.",
            "difficulty": "Medium",
            "topic": "Internal and external goals",
            "source": "\"Internal Goal vs. External Goal\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "What does `\\+ G` mean in Prolog?",
            "options": [
              {
                "label": "A",
                "text": "Classical negation: G is false in the logical model"
              },
              {
                "label": "B",
                "text": "Negation as failure: `\\+ G` succeeds if G fails and fails if G succeeds"
              },
              {
                "label": "C",
                "text": "That G must be proved twice"
              },
              {
                "label": "D",
                "text": "That G is a built-in predicate"
              }
            ],
            "answer": "B",
            "explanation": "The lecture states that `not` (or `\\+`) is not logical negation in the classical sense but negation as failure: `not(G)` succeeds if G fails, and fails if G succeeds.",
            "difficulty": "Easy",
            "topic": "Not-predicate",
            "source": "\"Not- Predicate\" slides"
          },
          {
            "id": "MCQ-010",
            "question": "Why can `\\+ dog(X)` not be used with `X` unbound?",
            "options": [
              {
                "label": "A",
                "text": "Because `dog/1` is not a declared predicate"
              },
              {
                "label": "B",
                "text": "Because `dog(X)` succeeds for some binding, so the negation fails, and a negation can never bind a variable"
              },
              {
                "label": "C",
                "text": "Because `\\+` only works with numbers"
              },
              {
                "label": "D",
                "text": "Because `\\+` needs a cut after it"
              }
            ],
            "answer": "B",
            "explanation": "The slide's answer is that you cannot use `\\+` with unbound variables expecting them to be bound by negation. Prolog tries `dog(X)`, which succeeds with `X = spike`, so `\\+ dog(X)` fails and the binding is discarded. The hint is to instantiate the variable first, or to collect the candidates with `findall` and then test membership.",
            "difficulty": "Hard",
            "topic": "Not-predicate",
            "source": "\"Not- Predicate\" slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Unification in Prolog is the same operation as assignment in an imperative language.",
            "answer": false,
            "correction": "Unification is structural matching, not assignment. It matches two terms and assigns values to variables to make them identical, and the lecture says explicitly that it is more powerful than simple assignment or equality checking.",
            "explanation": "Assignment copies a value into a variable that has no structure to match against. Unification compares the shape of two terms and works in both directions.",
            "difficulty": "Easy",
            "topic": "Unification",
            "source": "\"Unification and Backtracking\" slide"
          },
          {
            "id": "TF-002",
            "statement": "When fulfilling a goal, Prolog searches the clauses section from the top.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture's slide states that Prolog will search from the top of the CLAUSES section, which is why clause order is part of how a program behaves.",
            "difficulty": "Easy",
            "topic": "Backtracking",
            "source": "\"Unification and Backtracking\" slide"
          },
          {
            "id": "TF-003",
            "statement": "A cut can be undone by backtracking into the goals that appear to its left in the same clause body.",
            "answer": false,
            "correction": "The cut prevents re-satisfying the goals to its left. Once the cut is reached, those choice points are discarded, and the remaining clauses of the predicate are discarded with them.",
            "explanation": "That is the whole purpose of the cut: it prunes the branches of the search tree so that no alternative path to the left is ever tried. Only the goals to its right can still be redone.",
            "difficulty": "Medium",
            "topic": "Cut",
            "source": "\"Controlling the Search for Solutions ( CUT )\" slides"
          },
          {
            "id": "TF-004",
            "statement": "`fail/0` is used to force backtracking so that a predicate can generate all possible solutions.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture says the most common use of `fail` is to force a predicate to generate all possible solutions and perform a side effect for each one, the pattern it calls the fail-driven loop or generate-and-test.",
            "difficulty": "Easy",
            "topic": "fail",
            "source": "\"Controlling the Search for Solutions ( FAIL )\" slide"
          },
          {
            "id": "TF-005",
            "statement": "In the program with `Print(X, Y) :- num(X), letter(Y), write(X, \"   \", Y, \"\\n\").` and an internal goal `Print(X, Y)`, the output shows all four combinations.",
            "answer": false,
            "correction": "The internal goal gives one solution, the single line `10   a`. The four combinations appear only once `fail` is added after the `write`, or when the goal is external and Prolog reports all possible solutions with their bindings.",
            "explanation": "The internal goal runs the clause once and reports the first solution it finds. The slide's note adds that Prolog will not display the results of the variables unless explicitly instructed, which is why the output is the printed line and not a set of bindings.",
            "difficulty": "Medium",
            "topic": "Internal and external goals",
            "source": "\"Internal Goal\" and \"Internal Goal with fail\" slides"
          },
          {
            "id": "TF-006",
            "statement": "The answer `true.` to `\\+ cat(jerry)` proves that jerry is not a cat.",
            "answer": false,
            "correction": "It proves only that `cat(jerry)` cannot be satisfied from the clauses present. The slide's own comment says we do not know jerry isn't a cat, but `cat(jerry)` fails.",
            "explanation": "This is negation as failure, not classical negation. The system reports that the goal could not be proved, which under the closed-world assumption is treated as false, but that is weaker than a proof of the negative.",
            "difficulty": "Hard",
            "topic": "Not-predicate",
            "source": "\"Not- Predicate\" slides"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain unification and state the three unification rules with an example of each.",
            "modelAnswer": "Unification is the process by which Prolog matches two terms, facts, rules or queries, and assigns values to variables to make them identical. It is structural matching, so it is more powerful than assignment or equality checking, and the lecture calls it the matching engine of the language. The three rules cover the three kinds of term. Atom and number unification: two identical atoms or numbers unify if and only if they are exactly the same, so `pam` unifies with `pam` and fails with `bob`. Variable unification: a variable unifies with anything, so `X` unifies with `pam` and becomes bound to it, and `X` unifies with `Y` with the two linked or mutually bound. Structure unification: two structures unify if they have the same predicate name, the same arity, and all corresponding arguments recursively unify, as when `parent(X, bob)` unifies with `parent(Y, bob)` giving `X = Y`.",
            "keyPoints": [
              "Unification makes two terms identical by binding variables; it is structural, not assignment or equality.",
              "Atoms and numbers unify only if identical.",
              "A variable unifies with anything, including another unbound variable.",
              "Structures need the same functor, the same arity, and recursively unifying arguments.",
              "The third rule is recursive, so the three rules together cover every term."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Trace the query `parent(tom, Child)` against the facts `parent(pam, bob).` and `parent(tom, bob).`, and say where backtracking happens and why.",
            "modelAnswer": "Prolog goes to the `parent/2` clauses from the top. Against `parent(pam, bob)` the predicate names unify, since both are `parent` with arity two, but the first arguments `tom` and `pam` are different atoms, so unification fails. That failure forces backtracking to the next available clause. Against `parent(tom, bob)` the names unify, `tom` unifies with `tom` under the atom rule, and `Child`, a variable, unifies with `bob` under the variable rule, binding `Child` to `bob`. The final answer is `Child = bob`. The backtracking happened once, after a constant failed against a constant, and not because of the variable.",
            "keyPoints": [
              "Prolog matches predicate name and arity first, then the arguments in order.",
              "`tom` against `pam` fails under atom unification.",
              "Backtracking moves to the next clause for the same goal.",
              "The second clause binds `Child = bob`.",
              "The answer is a binding because the query contained a variable."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "Describe the fail-driven loop, using `print_all_colors`, and explain why the stopper clause is necessary.",
            "modelAnswer": "`fail/0` is a goal that always fails, and when Prolog reaches it, it stops satisfying the current clause and backtracks to the previous choice point. That is used to visit every solution: `print_all_colors :- color(C), writeln(C), fail.` has a generator, `color(C)`, that finds the first solution, an action, `writeln(C)`, that prints it, and a controller, `fail`, that immediately fails and sends control back for the next one. The lecture labels these three roles and calls the pattern the fail-driven loop or generate-and-test. Because the clause always ends in failure, it can never succeed on its own, so a bodyless clause `print_all_colors.` follows it as the stopper: it is reached only after `fail` has exhausted every colour, and it is what lets the query answer `true.` Without it the predicate would have no successful clause at all.",
            "keyPoints": [
              "`fail` always fails and forces backtracking to the previous choice point.",
              "Generator, action, controller: `color(C)`, `writeln(C)`, `fail`.",
              "No explicit recursion; the engine's backtracking does the enumeration.",
              "The clause never succeeds, so a stopper clause is required.",
              "The stopper is reached only after all solutions are exhausted, and gives `true.`"
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "What does the cut do, and how do a green cut and a red cut differ? Use the lecture's `max/3` example.",
            "modelAnswer": "The cut, `!`, is a control flow predicate that influences the search for solutions by pruning branches of the search tree and preventing backtracking. It stops Prolog from trying other clauses of the predicate, or re-satisfying the goals to its left, when you are already certain that no alternative path will lead to a new correct solution. The lecture classifies cuts by their effect on the declarative meaning of the program. A green cut is used when certain possibilities will never give meaningful solutions, so looking for alternatives is a waste of time; the solutions are unchanged. A red cut is one the logic of the program demands, to prevent consideration of alternate sub-goals, and it does change the set of solutions or the declarative meaning. In `max(X, Y, X) :- X >= Y, !.` with `max(X, Y, Y) :- X \u003c Y.`, once `X >= Y` has succeeded the test `X \u003c Y` is already logically false, so the cut only removes a branch that could never produce a new answer. That makes it green: the slide calls it efficient and correct.",
            "keyPoints": [
              "The cut prunes the search tree and prevents backtracking.",
              "It discards the remaining clauses and the choice points to its left, not the goals to its right.",
              "Classification is by effect on the declarative meaning.",
              "Green cut: no change to the solutions, only less wasted search.",
              "Red cut: the logic depends on it, and the set of solutions changes.",
              "`max/3`: the cut after `X >= Y` makes the second clause's test unnecessary."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "Using the `num`, `Letter` and `Print` program, explain the difference between an internal goal and an external goal, with the output each produces.",
            "modelAnswer": "An external goal is called from outside the program, or from another predicate, with one or more arguments that are instantiated variables, and it is asked to find values for those variables. An internal goal is called from within a clause, from the goal section, where all arguments are already instantiated to specific values, and it is asked to verify or test those values. In the program, `num(10).`, `num(20).`, `Letter('a').` and `Letter('b').` give four combinations, and `Print(X, Y) :- num(X), letter(Y), write(X, \"   \", Y, \"\\n\").` prints them. With the internal goal `Print(X, Y)` in the goal section the program runs once and prints a single line, `10   a`, which the slide labels one solution; the slide notes that Prolog will not display the results of the variables unless explicitly instructed. Adding `fail` after the `write` makes it print all four lines, `10 a`, `10 b`, `20 a`, `20 b`, because the failure forces backtracking. Written as an external goal, `print(X, Y)`, the same program gives all possible solutions and reports the bindings, `X = 10, Y = a` and so on for the four combinations.",
            "keyPoints": [
              "External: unbound arguments, asked to find values, reports bindings.",
              "Internal: all arguments instantiated, asked to verify or test.",
              "Internal goal in the goal section: one solution, `10   a`, printed by `write`.",
              "Adding `fail` gives all four lines.",
              "External goal: all possible solutions with the bindings shown."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "What is the not-predicate, and why can it not be used with unbound variables? Give the lecture's remedy.",
            "modelAnswer": "The not-predicate, written `not` or `\\+`, is not logical negation in the classical sense but negation as failure: `not(G)` succeeds if `G` fails, and fails if `G` succeeds. Prolog tests it by attempting `G`. With `cat(tom)` in the knowledge base, `?- cat(tom).` answers `true.` and `?- \\+ cat(tom).` answers `false.`; `?- cat(jerry).` answers `false.` and `?- \\+ cat(jerry).` answers `true.`, which shows only that `cat(jerry)` could not be proved, not that jerry is not a cat. The restriction appears with an unbound variable: `?- dog(X).` gives `X = spike.`, but `?- \\+ dog(X).` cannot be executed, because `dog(X)` succeeds for a binding, so the negation fails, and a negation can never bind a variable for you. The lecture's rule is to instantiate the variable first, as in `?- \\+ dog(tom).` which answers `true.`, or to collect the candidates first with `findall`, as in `?- findall(X, dog(X), Dogs), \\+ member(spike, Dogs).` which answers `false.` because spike is the only dog.",
            "keyPoints": [
              "`\\+` is negation as failure, not classical negation.",
              "It succeeds when the goal fails and fails when the goal succeeds.",
              "`\\+ cat(jerry)` answers `true.` because the goal cannot be proved, not because jerry is known not to be a cat.",
              "With an unbound variable the goal succeeds, so the negation fails and no binding is produced.",
              "Instantiate first, or collect with `findall` and test membership."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          }
        ]
      },
      "lecture-10": {
        "lectureId": "lecture-10",
        "index": 9,
        "title": "Recursion, Tail Recursion and List Processing",
        "demo": false,
        "source": "questions/logic-programming/lecture-10.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which key characteristic of a recursive predicate requires the arguments to progress toward the base case?",
            "options": [
              {
                "label": "A",
                "text": "Self-reference"
              },
              {
                "label": "B",
                "text": "Problem reduction"
              },
              {
                "label": "C",
                "text": "Termination guarantee"
              },
              {
                "label": "D",
                "text": "Result composition"
              }
            ],
            "answer": "C",
            "explanation": "The lecture lists four characteristics: self-reference, problem reduction, termination guarantee and result composition. Termination guarantee is the one stated as \"arguments must progress toward base case\", which is what stops the recursion.",
            "difficulty": "Easy",
            "topic": "Recursion",
            "source": "\"Recursion\" slide"
          },
          {
            "id": "MCQ-002",
            "question": "What is the role of the base case in a recursive predicate?",
            "options": [
              {
                "label": "A",
                "text": "It calls the same predicate with modified arguments"
              },
              {
                "label": "B",
                "text": "It is the simplest case, solved directly, and it prevents infinite recursion"
              },
              {
                "label": "C",
                "text": "It holds the accumulator's initial value"
              },
              {
                "label": "D",
                "text": "It combines the results of the recursive calls"
              }
            ],
            "answer": "B",
            "explanation": "The base case is the simplest case that can be solved directly, it prevents infinite recursion, and it usually involves the smallest or simplest input. Option A describes the recursive case, and option D describes result composition.",
            "difficulty": "Easy",
            "topic": "Recursion",
            "source": "\"Recursion in Prolog\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "In the ordinary recursive factorial, what is pending while the call `factorial(2, F1)` waits for `factorial(1, F2)`?",
            "options": [
              {
                "label": "A",
                "text": "Nothing, the call is the last operation"
              },
              {
                "label": "B",
                "text": "`F1 is 2 * F2`"
              },
              {
                "label": "C",
                "text": "`F3 = 1`"
              },
              {
                "label": "D",
                "text": "`F is 3 * F1`"
              }
            ],
            "answer": "B",
            "explanation": "The lecture's stack table pairs each frame with its pending operation: `factorial(3, F)` leaves `F is 3 * F1` pending, `factorial(2, F1)` leaves `F1 is 2 * F2` pending, and `factorial(1, F2)` leaves `F2 is 1 * F3` pending.",
            "difficulty": "Medium",
            "topic": "Call stack",
            "source": "\"Recursion- Stack Over-Flow Problem\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "Why does ordinary recursion risk a stack overflow?",
            "options": [
              {
                "label": "A",
                "text": "Because Prolog cannot multiply large numbers"
              },
              {
                "label": "B",
                "text": "Because each level stays on the stack while it waits for the level below, so the stack grows with the depth of the recursion"
              },
              {
                "label": "C",
                "text": "Because the base case is always tried last"
              },
              {
                "label": "D",
                "text": "Because backtracking re-runs every clause"
              }
            ],
            "answer": "B",
            "explanation": "Each frame has an unfinished operation and cannot be discarded until the call below returns, so memory grows with depth. The slide's conclusion is that recursion eats memory, and the solution is tail recursion optimization.",
            "difficulty": "Medium",
            "topic": "Call stack",
            "source": "\"Recursion- Stack Over-Flow Problem\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "When is a predicate tail recursive?",
            "options": [
              {
                "label": "A",
                "text": "When the recursive call is the first goal in the clause"
              },
              {
                "label": "B",
                "text": "When the recursive call is the last operation in the predicate"
              },
              {
                "label": "C",
                "text": "When the predicate has no base case"
              },
              {
                "label": "D",
                "text": "When the predicate returns a list"
              }
            ],
            "answer": "B",
            "explanation": "Tail recursion occurs when the recursive call is the last operation in the predicate, which lets Prolog optimize it to constant stack space. The lecture's key differences add that no computation happens after the call and there are no backtracking points in the clause.",
            "difficulty": "Easy",
            "topic": "Tail recursion",
            "source": "\"Tail Recursion\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "What is the job of the interface predicate `factorial(N, Result) :- factorial(N, 1, Result).`?",
            "options": [
              {
                "label": "A",
                "text": "It performs the multiplications"
              },
              {
                "label": "B",
                "text": "It hides the accumulator argument by calling the tail-recursive helper with its initial value"
              },
              {
                "label": "C",
                "text": "It is the base case of the recursion"
              },
              {
                "label": "D",
                "text": "It counts the depth of the recursion"
              }
            ],
            "answer": "B",
            "explanation": "The interface predicate is what the user calls; it supplies the initial accumulator value, here 1, which is the identity for multiplication, and calls the helper that carries the extra argument. This is one of the lecture's key points for writing tail recursion.",
            "difficulty": "Medium",
            "topic": "Tail recursion",
            "source": "\"Tail Recursion-Example\" slide"
          },
          {
            "id": "MCQ-007",
            "question": "What does the list pattern `[X|Y]` bind when unified with `[1,2,3]`?",
            "options": [
              {
                "label": "A",
                "text": "`X=1`, `Y=2`"
              },
              {
                "label": "B",
                "text": "`X=1`, `Y=[2,3]`"
              },
              {
                "label": "C",
                "text": "`X=[1]`, `Y=[2,3]`"
              },
              {
                "label": "D",
                "text": "`X=1`, `Y=3`"
              }
            ],
            "answer": "B",
            "explanation": "The bar separates the head from the tail, and the tail is always a list. The lecture's binding table gives `[1,2,3]` against `[X|Y]` as `X=1`, `Y=[2,3]`.",
            "difficulty": "Easy",
            "topic": "Lists",
            "source": "\"List Processing\" slides"
          },
          {
            "id": "MCQ-008",
            "question": "In the lecture's exercise, what is the output of `copy([1,2,3,4], X)` when the clause `copy([],[])` is commented out?",
            "options": [
              {
                "label": "A",
                "text": "`X=[1,2,3,4]`"
              },
              {
                "label": "B",
                "text": "`X=[1,1,2,2,3,3,4,4]`"
              },
              {
                "label": "C",
                "text": "No Solution"
              },
              {
                "label": "D",
                "text": "`X=[]`"
              }
            ],
            "answer": "C",
            "explanation": "Without the base case the recursion has no clause for the empty list, so every branch ends at `copy([],_)` and fails, and the query has no solution. With the base case restored the same program gives `X=[1,1,2,2,3,3,4,4]`, because its destination pattern is `[H,H|T2]`.",
            "difficulty": "Medium",
            "topic": "Recursion",
            "source": "\"Analyze the Program and Determine Its Output\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "What does `findall(Age, person(_, Age), L)` return for the clauses `Person(\"ali\",20).`, `Person(\"omar\",28).` and `Person(\"ali\",25).`?",
            "options": [
              {
                "label": "A",
                "text": "`L=20`"
              },
              {
                "label": "B",
                "text": "`L=[20,28,25]`"
              },
              {
                "label": "C",
                "text": "`L=[20,25]`"
              },
              {
                "label": "D",
                "text": "`L=[\\\"ali\\\",\\\"omar\\\",\\\"ali\\\"]`"
              }
            ],
            "answer": "B",
            "explanation": "`findall` collects all solutions of the goal into a single list, in search order, keeping duplicates. The first argument is the variable collected, the second the predicate, the third the resulting list, so the ages come back as `[20,28,25]`.",
            "difficulty": "Easy",
            "topic": "findall",
            "source": "\"Collect List Elements at Once\" slides"
          },
          {
            "id": "MCQ-010",
            "question": "In the membership predicate `member(Element, [Element|_]).` and `member(Element, [_|Tail]) :- member(Element, Tail).`, why is the first clause not the empty list?",
            "options": [
              {
                "label": "A",
                "text": "Because the element can be found at any depth, so the search stops when the head matches"
              },
              {
                "label": "B",
                "text": "Because the empty list cannot be matched in Prolog"
              },
              {
                "label": "C",
                "text": "Because the tail of a list is not a list"
              },
              {
                "label": "D",
                "text": "Because the element must be a list"
              }
            ],
            "answer": "A",
            "explanation": "Membership stops as soon as the head equals the element being sought, so the terminating clause is the head match rather than the empty list. The execution tree shows exactly this: clause 1 fails on `apple`, clause 2 recurses, and clause 1 succeeds on the next level.",
            "difficulty": "Hard",
            "topic": "Lists",
            "source": "\"List Element Membership\" slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Prolog provides a loop construct for repetition, so recursion is optional.",
            "answer": false,
            "correction": "Prolog has no loop construct. Repetition comes from backtracking, controlled by fail and cut, or from recursion, which is either non-tail or tail.",
            "explanation": "The lecture's repetition diagram splits repetition into those two branches only, and recursion is the technique used to walk structures of unknown length such as lists.",
            "difficulty": "Easy",
            "topic": "Recursion",
            "source": "\"Recursion-Repetition\" slide"
          },
          {
            "id": "TF-002",
            "statement": "In a tail-recursive predicate, no computation happens after the recursive call.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture lists it as one of the key differences of tail recursion: the recursive call is the last operation, no computation happens after it, and there are no backtracking points in the clause, which is what allows constant stack space.",
            "difficulty": "Easy",
            "topic": "Tail recursion",
            "source": "\"Tail Recursion\" slide"
          },
          {
            "id": "TF-003",
            "statement": "The tail of a list is always a list.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture states it directly when defining the two parts of a list. Its table confirms it: the tail of `['a','b','c']` is `['b','c']`, and the tail of `['a']` is `[]`.",
            "difficulty": "Easy",
            "topic": "Lists",
            "source": "\"List Processing\" slide"
          },
          {
            "id": "TF-004",
            "statement": "`findall` returns only the first solution of the goal it is given.",
            "answer": false,
            "correction": "`findall` collects all of the solutions of the goal into a single list, gathering them through backtracking.",
            "explanation": "Its third argument is the list of values collected through backtracking, which is why `findall(Age, person(_, Age), L)` returns all three ages rather than the first one.",
            "difficulty": "Easy",
            "topic": "findall",
            "source": "\"Collect List Elements at Once\" slides"
          },
          {
            "id": "TF-005",
            "statement": "In the tail-recursive factorial, the base case `factorial(0, Acc, Acc).` returns the accumulated result.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The same variable appears in both argument positions, so the clause succeeds only when the two are already identical, and it hands the accumulator back as the result. Nothing is computed on the return path, which is why all three returns in the slide's trace print `Result = 6`.",
            "difficulty": "Medium",
            "topic": "Tail recursion",
            "source": "\"Tail Recursion-Example\" and \"Tail Recursion-Stack Growth Visualization\" slides"
          },
          {
            "id": "TF-006",
            "statement": "A semicolon in a Prolog clause body means OR, and the lecture's advice is to name the disjunction as a separate rule and call it from the ANDing rule.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture says that to combine ANDing and ORing sub-goals you should create a separate rule for the ORing sub-goal and include that rule within the ANDing rule, as in `or_goal :- subgoal(1); subgoal(2).` and `parent_goal :- subgoal(3), subgoal(4), or_goal.`",
            "difficulty": "Medium",
            "topic": "AND and OR sub-goals",
            "source": "\"Combining AND , OR Sub-Goals\" slide"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Define a recursive predicate, give its four key characteristics, and explain why Prolog needs recursion.",
            "modelAnswer": "A predicate P is recursive if its definition contains a goal that invokes P itself, either directly or through intermediate predicates, with modified arguments that eventually satisfy the base case conditions. Its four key characteristics are self-reference, that the predicate calls itself; problem reduction, that each call works on a smaller problem through the recursive case; termination guarantee, that the arguments must progress toward the base case; and result composition, that it combines the results from the recursive calls. Prolog needs recursion because it has no loop construct: repetition comes only from backtracking, controlled by fail and cut, or from recursion, and recursion is what lets a predicate walk a structure whose length is not known in advance, such as a list.",
            "keyPoints": [
              "Recursive: a goal in the definition invokes the predicate itself, directly or through intermediate predicates, with modified arguments.",
              "Self-reference, problem reduction, termination guarantee, result composition.",
              "No loops in Prolog; repetition is backtracking or recursion.",
              "Recursion breaks a problem into smaller sub-problems.",
              "The argument modification is what makes the base case reachable."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-002",
            "question": "Explain the two essential components of a recursive predicate and what the lecture's copy program shows when one is missing.",
            "modelAnswer": "Every recursive predicate has a base case and a recursive case. The base case, or termination condition, is the simplest case that can be solved directly; it prevents infinite recursion and usually involves the smallest or simplest input. The recursive case, or inductive step, breaks the problem into smaller sub-problems, calls the same predicate with modified arguments, and progresses toward the base case. In the lecture's exercise, the copy program with the base case `copy([],[])` commented out answers No Solution for `copy([1,2,3,4], X)`, because the recursion eventually reaches `copy([],_)` and there is no clause that succeeds there. With the base case restored the same program answers `X=[1,1,2,2,3,3,4,4]`, its destination pattern `[H,H|T2]` placing each element twice.",
            "keyPoints": [
              "Base case: simplest case, solved directly, prevents infinite recursion.",
              "Recursive case: smaller sub-problem, same predicate, modified arguments, toward the base case.",
              "Missing base case: every branch fails, so No Solution.",
              "Restored base case: `X=[1,1,2,2,3,3,4,4]` with the doubling destination pattern.",
              "The two clauses together define the predicate; neither works alone."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-003",
            "question": "Trace `factorial(3, Result)` with the ordinary recursive program, and explain the stack overflow problem it shows.",
            "modelAnswer": "The base case is `factorial(0, 1).` and the recursive case is `factorial(N, Result) :- N > 0, N1 is N - 1, factorial(N1, PartialResult), Result is N * PartialResult.` For the goal `factorial(3, Result)`, the frame `factorial(3, F)` leaves `F is 3 * F1` pending and calls `factorial(2, F1)`, which leaves `F1 is 2 * F2` pending and calls `factorial(1, F2)`, which leaves `F2 is 1 * F3` pending and calls `factorial(0, F3)`. That matches the base case `factorial(0, 1)`, so `F3 = 1`. The pending operations then run in reverse: `F2 = 1 * 1 = 1`, `F1 = 2 * 1 = 2`, `F = 3 * 2 = 6`. Each level has to be remembered while it waits for the level below it, so the stack grows with the depth of the recursion. The lecture's conclusion is that recursion's big drawback is that it eats memory, and the solution is tail recursion optimization.",
            "keyPoints": [
              "Four frames deep before the base case is reached.",
              "Each frame holds an unfinished multiplication.",
              "Unwinding computes `1`, `2`, `6` in that order.",
              "Stack depth grows with the recursion, not with the amount of work.",
              "Drawback: eats memory; solution: tail recursion optimization."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-004",
            "question": "Write the tail-recursive factorial with its interface predicate, trace it, and state the benefits of tail recursion optimization.",
            "modelAnswer": "The interface predicate is `factorial(N, Result) :- factorial(N, 1, Result).` and the helper has the base case `factorial(0, Acc, Acc).` and the recursive case `factorial(N, Acc, Result) :- N > 0, NewAcc is N * Acc, N1 is N - 1, factorial(N1, NewAcc, Result).` The goal `factorial(3, Result)` runs `factorial(3,1,Result)` with `Acc = 1`, then `factorial(2,3,Result)` with `Acc = 3`, then `factorial(1,6,Result)` with `Acc = 6`, then `factorial(0,6,Result)`, which matches `factorial(0,6,6)` and binds `Result = 6`. All three returns print `Result = 6` because nothing is left to compute on the way back. Tail recursion occurs when the recursive call is the last operation, so Prolog can optimize it to constant stack space. The benefits the lecture lists are memory efficiency through constant stack space, performance because Prolog can optimize tail calls, and prevention of stack overflow, which is essential for large inputs. The key points are to identify tail position, use accumulators to build results incrementally, provide interface predicates, and test with large inputs.",
            "keyPoints": [
              "Interface supplies the initial accumulator 1.",
              "Accumulator goes 1, 3, 6 down the recursion; the base case returns it.",
              "Recursive call is the last operation, so nothing is pending.",
              "Benefits: memory efficiency, performance, no stack overflow.",
              "Key points: tail position, accumulators, interfaces, test with large inputs."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-005",
            "question": "Explain how a list is represented and processed in Prolog, using the membership predicate and its execution tree.",
            "modelAnswer": "A list is an object that contains an arbitrary number of other objects; unlike an array it needs no size declared before use, and it is declared in the domains section as `list_name = data_type *`, for example `list = integer*`. A list has a head, the first element, and a tail, all the subsequent elements, and the tail is always a list. The two are separated with the vertical bar, so `[1,2,3]` against `[X|Y]` binds `X=1` and `Y=[2,3]`. To process a list, you iterate through its elements until you reach the empty list, which has no head and no tail and is therefore the base case. Membership is the smallest example: the base case `member(Element, [Element|_]).` succeeds when the head matches, and the recursive case `member(Element, [_|Tail]) :- member(Element, Tail).` moves on to the tail. For `member(banana, [apple, banana, cherry])` the execution tree shows clause 1 failing because banana is not apple, clause 2 recursing on `[banana, cherry]`, and clause 1 succeeding there, with no need to try clause 2.",
            "keyPoints": [
              "List: arbitrary number of objects, no size declared, declared as `data_type *`.",
              "Head is the first element; tail is all the rest and is always a list.",
              "`[Head|Tail]` unifies with any non-empty list; `[]` has neither and is the base case.",
              "Membership terminates on a head match, not on the empty list.",
              "The execution tree shows clause order as search order and failure as the move to the next clause."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          },
          {
            "id": "ORAL-006",
            "question": "What is findall, and how do you combine AND and OR sub-goals? Illustrate with the diagnosis program.",
            "modelAnswer": "`findall` is a built-in predicate that takes a goal as one of its arguments and collects all of the solutions to that goal into a single list. It takes three arguments: the variable to be collected, the predicate from which values are collected, and the list of values collected through backtracking. With `Person(\"ali\",20).`, `Person(\"omar\",28).` and `Person(\"ali\",25).`, the goal `findall(Age, person(_, Age), L)` gives `L=[20,28,25]`. For AND and OR, the comma is AND and the semicolon is OR, and the lecture's advice is to create a separate rule for the ORing sub-goal and include that rule within the ANDing rule, as in `or_goal :- subgoal(1); subgoal(2).` and `parent_goal :- subgoal(3), subgoal(4), or_goal.` The medical diagnosis program uses the same structure: `diagnose(Patient, flu)` needs `has_fever` and `has_cough` and then either `has_headache` or `has_body_aches`, written inline in parentheses, and the cold rule needs `has_cough` and `has_runny_nose` and `\\\\+ has_fever`, which is the AND NOT combination.",
            "keyPoints": [
              "`findall(Var, Goal, List)` collects all solutions into one list, in search order, keeping duplicates.",
              "Comma is AND, semicolon is OR.",
              "Name the ORing sub-goal as its own rule, then include it in the ANDing rule.",
              "Parenthesised disjunctions appear inline in the diagnosis rules.",
              "`\\\\+` supplies the AND NOT in the cold rule."
            ],
            "difficulty": "",
            "topic": "",
            "source": ""
          }
        ]
      },
      "lecture-11": {
        "lectureId": "lecture-11",
        "index": 10,
        "title": "Prolog Databases, String Handling and File I/O",
        "demo": false,
        "source": "questions/logic-programming/lecture-11.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What does a Prolog database use to represent data and relationships, instead of tables with rows and columns?",
            "options": [
              {
                "label": "A",
                "text": "Facts and rules"
              },
              {
                "label": "B",
                "text": "Views and indexes"
              },
              {
                "label": "C",
                "text": "Records and fields"
              },
              {
                "label": "D",
                "text": "Classes and objects"
              }
            ],
            "answer": "A",
            "explanation": "The lecture states that Prolog databases differ significantly from traditional relational databases such as SQL: instead of tables with rows and columns, Prolog uses facts and rules to represent data and relationships.",
            "difficulty": "Easy",
            "topic": "Prolog database approach",
            "source": "\"Prolog database\" slide"
          },
          {
            "id": "MCQ-002",
            "question": "Which three things does the lecture say the Prolog database approach is particularly powerful for?",
            "options": [
              {
                "label": "A",
                "text": "Indexing, joining and sorting"
              },
              {
                "label": "B",
                "text": "Knowledge representation, logical inference and pattern matching"
              },
              {
                "label": "C",
                "text": "Compilation, optimization and execution"
              },
              {
                "label": "D",
                "text": "Transactions, rollback and recovery"
              }
            ],
            "answer": "B",
            "explanation": "The slide names knowledge representation (expressing complex relationships), logical inference (deriving new information from existing facts) and pattern matching (finding connections through unification).",
            "difficulty": "Easy",
            "topic": "Prolog database approach",
            "source": "\"Prolog database\" slide"
          },
          {
            "id": "MCQ-003",
            "question": "Given `person(john, 25, programmer).` and `person(sara, 30, doctor).`, what does the query `?- person(Name, Age, doctor).` return?",
            "options": [
              {
                "label": "A",
                "text": "Name = john, Age = 25"
              },
              {
                "label": "B",
                "text": "Name = sara, Age = 30"
              },
              {
                "label": "C",
                "text": "All four arguments, one per line"
              },
              {
                "label": "D",
                "text": "No solution, because the third argument is bound"
              }
            ],
            "answer": "B",
            "explanation": "The third argument is fixed to doctor, so only the sara fact matches and the two free variables come back bound: Name = sara, Age = 30.",
            "difficulty": "Medium",
            "topic": "Queries",
            "source": "\"Queries\" slide"
          },
          {
            "id": "MCQ-004",
            "question": "What is the difference between `asserta` and `assertz`?",
            "options": [
              {
                "label": "A",
                "text": "asserta adds a rule, assertz adds a fact"
              },
              {
                "label": "B",
                "text": "asserta adds the fact before the existing facts, assertz adds it after them"
              },
              {
                "label": "C",
                "text": "asserta works only in the default database, assertz only in a named one"
              },
              {
                "label": "D",
                "text": "asserta removes a fact, assertz adds one"
              }
            ],
            "answer": "B",
            "explanation": "Both assert a new fact at runtime; asserta places it before the existing facts for that predicate and assertz places it after them. Both also accept a database name.",
            "difficulty": "Easy",
            "topic": "Dynamic nature of the database",
            "source": "\"Key features of Prolog database approach\" slide"
          },
          {
            "id": "MCQ-005",
            "question": "Which pair of calls removes every `person/3` fact from the teachers database, versus a single matching fact?",
            "options": [
              {
                "label": "A",
                "text": "retractall(person(_,_,_), teachers) removes all; retract(person(X,Y,Z), teachers) removes one"
              },
              {
                "label": "B",
                "text": "retract(person(_,_,_), teachers) removes all; retractall(person(X,Y,Z), teachers) removes one"
              },
              {
                "label": "C",
                "text": "assertz(person(_,_,_), teachers) removes all; retract removes one"
              },
              {
                "label": "D",
                "text": "Both remove exactly one fact per call"
              }
            ],
            "answer": "A",
            "explanation": "retractall removes several facts at runtime, which is why its examples use the anonymous variable; retract removes a fact at runtime, matching one solution at a time.",
            "difficulty": "Medium",
            "topic": "Dynamic nature of the database",
            "source": "\"Key features of Prolog database approach\" slide"
          },
          {
            "id": "MCQ-006",
            "question": "According to the lecture, what does each of `save` and `consult` do?",
            "options": [
              {
                "label": "A",
                "text": "save loads from files, consult writes to files"
              },
              {
                "label": "B",
                "text": "save writes to files, consult loads from files"
              },
              {
                "label": "C",
                "text": "Both load from files"
              },
              {
                "label": "D",
                "text": "save compiles the program, consult runs it"
              }
            ],
            "answer": "B",
            "explanation": "The slide's persistent storage bullets are \"Use consult to load from files\" and \"Use save to write to files\", with save(file_name, database_name) and consult(file_name, database_name) as the two-argument forms.",
            "difficulty": "Easy",
            "topic": "Persistent storage",
            "source": "\"Key features of Prolog database approach\" slide"
          },
          {
            "id": "MCQ-007",
            "question": "`frontstr(2, \"Logic\", X, Y)` has flow (i,i,o,o). What are X and Y?",
            "options": [
              {
                "label": "A",
                "text": "X = \"Lo\", Y = \"gic\""
              },
              {
                "label": "B",
                "text": "X = \"lo\", Y = \"gic\""
              },
              {
                "label": "C",
                "text": "X = \"Logic\", Y = \"\""
              },
              {
                "label": "D",
                "text": "X = \"gic\", Y = \"lo\""
              }
            ],
            "answer": "B",
            "explanation": "The lecture's example prints X = \"lo\" and Y = \"gic\": the separator location 2 splits off the first two characters as the first substring and the remainder as the second.",
            "difficulty": "Medium",
            "topic": "String handling predicates",
            "source": "\"String handling predicates\" slide"
          },
          {
            "id": "MCQ-008",
            "question": "How many possible flows does `frontoken(string, string, string)` have?",
            "options": [
              {
                "label": "A",
                "text": "Two"
              },
              {
                "label": "B",
                "text": "Three"
              },
              {
                "label": "C",
                "text": "Four"
              },
              {
                "label": "D",
                "text": "Five"
              }
            ],
            "answer": "D",
            "explanation": "The slide lists five flows: (i,o,o), (i,i,o), (i,o,i), (i,i,i) and (o,i,i). concat has four and Upper_lower three.",
            "difficulty": "Medium",
            "topic": "String handling predicates",
            "source": "\"Some string handling predicates\" slide"
          },
          {
            "id": "MCQ-009",
            "question": "In the program `convert(\"\", []).` and `convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T).`, what does `frontchar` contribute to each recursive step?",
            "options": [
              {
                "label": "A",
                "text": "It binds H to the first character of S and S1 to the rest of the string"
              },
              {
                "label": "B",
                "text": "It binds H to the last character of S and S1 to the string reversed"
              },
              {
                "label": "C",
                "text": "It converts S to uppercase before the recursive call"
              },
              {
                "label": "D",
                "text": "It tests that S is non-empty and leaves S unchanged"
              }
            ],
            "answer": "A",
            "explanation": "frontchar splits one character off the front, so each call consumes exactly one character and conses it onto the list, while the base clause matches the empty string with the empty list.",
            "difficulty": "Medium",
            "topic": "String to list conversion",
            "source": "\"Some string handling predicates\" slide"
          },
          {
            "id": "MCQ-010",
            "question": "In the worked goal `write(\"hi.....\"), openwrite(myfile, \"example.txt\"), writedevice(myfile), write(\"there!\"), closfile(myfile).`, why does `hi.....` appear on the screen rather than in the file?",
            "options": [
              {
                "label": "A",
                "text": "Because openwrite always prints its argument to the screen first"
              },
              {
                "label": "B",
                "text": "Because the first write runs before the output device is switched to the file"
              },
              {
                "label": "C",
                "text": "Because example.txt was opened for reading, not writing"
              },
              {
                "label": "D",
                "text": "Because closfile flushes the first write back to the screen"
              }
            ],
            "answer": "B",
            "explanation": "Opening a file does not redirect output by itself. The first write happens before openwrite and writedevice, so it goes to the current output device, the screen; only the write after writedevice(myfile) goes into example.txt.",
            "difficulty": "Hard",
            "topic": "File I/O",
            "source": "\"Reading / writing files predicates\" slide"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In the Prolog database approach, a rule such as `grandparent(X, Z) :- parent(X,Y), parent(Y, Z).` derives a relationship that does not have to be stored as a fact.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Rules define logical relationships over stored facts, so the grandparent relation is derived by chaining two parent facts rather than being stored.",
            "difficulty": "Easy",
            "topic": "Rules",
            "source": "\"Rules\" slide"
          },
          {
            "id": "TF-002",
            "statement": "`assertz(person(mohamed, logic, 55), teachers)` inserts the new fact at the front of the teachers database.",
            "answer": false,
            "correction": "assertz inserts the fact after the existing facts; asserta is the one that inserts before them.",
            "explanation": "The slide distinguishes the two: asserta(\u003cthe fact>) asserts before the existing facts and assertz(\u003cthe fact>) asserts after them, both optionally taking a database name.",
            "difficulty": "Easy",
            "topic": "Dynamic nature of the database",
            "source": "\"Key features of Prolog database approach\" slide"
          },
          {
            "id": "TF-003",
            "statement": "`findall`, `bagof` and `setof` are listed among the built-in operations for finding all solutions.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide's built-in operations are findall, bagof and setof for all solutions, pattern matching through unification, and backtracking for alternative solutions.",
            "difficulty": "Easy",
            "topic": "Built-in operations",
            "source": "\"Key features of Prolog database approach\" slide"
          },
          {
            "id": "TF-004",
            "statement": "`Upper_lower(string, string)` has four possible flows: (i,o), (o,i), (i,i) and (o,o).",
            "answer": false,
            "correction": "It has three possible flows: (i,o), (o,i) and (i,i). Four flows is concat's count, and there is no (o,o) flow for Upper_lower.",
            "explanation": "The first argument is the upper-case string and the second the lower-case one; with neither bound there is nothing to convert, so only three flows are listed.",
            "difficulty": "Medium",
            "topic": "String handling predicates",
            "source": "\"Some string handling predicates\" slide"
          },
          {
            "id": "TF-005",
            "statement": "`convert(\"Good morning\", X)` gives `X = [\"Good\", \"Morning\"]` when the recursive clause uses `frontoken` and the domain is `l = string*`.",
            "answer": true,
            "correction": "N/A",
            "explanation": "frontoken splits off the first word (the separator being a space) and the recursion collects the words into a list of strings, as the slide's goal and result show.",
            "difficulty": "Easy",
            "topic": "String to list conversion",
            "source": "\"Some string handling predicates\" slide"
          },
          {
            "id": "TF-006",
            "statement": "In `openwrite(X, Y)`, X is the OS file name and Y is the symbolic file name.",
            "answer": false,
            "correction": "X is the symbolic file name and Y is the OS file name, as the lecture's legend states above the file predicate table.",
            "explanation": "The symbolic name is what the program uses from then on, and the OS name is the real file; writedevice and readdevice then refer to the symbolic name.",
            "difficulty": "Medium",
            "topic": "File I/O",
            "source": "\"Reading / writing files predicates\" slide"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain how a Prolog database differs from a relational database, and what it is particularly powerful for.",
            "modelAnswer": "Prolog databases differ significantly from traditional relational databases such as SQL. Instead of tables with rows and columns, Prolog uses facts and rules to represent data and relationships. That makes it particularly powerful for knowledge representation, expressing complex relationships; logical inference, deriving new information from existing facts; and pattern matching, finding connections through unification. In practice a query is a pattern with some arguments bound and some free, and rules supply derived relations that were never stored.",
            "keyPoints": [
              "Facts and rules instead of tables, rows and columns",
              "Knowledge representation",
              "Logical inference from existing facts",
              "Pattern matching through unification"
            ],
            "difficulty": "Easy",
            "topic": "Prolog database approach",
            "source": "\"Prolog database\" slide"
          },
          {
            "id": "ORAL-002",
            "question": "Describe the three core components of a Prolog database, with the lecture's examples.",
            "modelAnswer": "The three components are facts, rules and queries. Facts are the basic data units: person(john, 25, programmer), person(sara, 30, doctor), city(new_york, usa), city(london, uk), and relationship facts such as parent(john, mary) and parent(john, tom). Rules define logical relationships: grandparent(X, Z) :- parent(X,Y), parent(Y, Z) for a derived relationship, and adult(Person) :- person(Person, Age, _), Age >= 18 for a conditional fact. Queries extract information, from the simple ?- person(john, Age, Job) and ?- parent(john, Child) to complex ones with variables such as ?- person(Name, Age, doctor) and ?- parent(Parent, mary), person(Parent, Age, Job).",
            "keyPoints": [
              "Facts as basic data units, including relationship facts",
              "Rules for derived relationships and conditional facts",
              "Queries, simple and with variables",
              "A query can join two predicates in one conjunction"
            ],
            "difficulty": "Medium",
            "topic": "Core components",
            "source": "\"Facts\", \"Rules\" and \"Queries\" slides"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the dynamic nature of the Prolog database approach, covering adding and removing facts.",
            "modelAnswer": "Facts can be added and removed at runtime. asserta(\u003cthe fact>) asserts a new fact before the existing facts for that predicate and assertz(\u003cthe fact>) asserts it after them; both also take a database name, as in asserta(person(mohamed, logic, 55), teachers). Removal is the mirror image: retract(person(X,Y,Z), teachers) removes a matching fact, while retractall(person(_,_,_), teachers) and retractall(_, teachers) remove several at once. Naming the database keeps the change inside the store it belongs to, here teachers or subjects.",
            "keyPoints": [
              "asserta before, assertz after the existing facts",
              "Database name as the second argument",
              "retract removes one matching fact, retractall removes them all",
              "Anonymous variables in retractall to match broadly"
            ],
            "difficulty": "Medium",
            "topic": "Dynamic nature of the database",
            "source": "\"Key features of Prolog database approach\" slides"
          },
          {
            "id": "ORAL-004",
            "question": "How is a Prolog database made persistent, and what are the lecture's worked goals?",
            "modelAnswer": "Persistence uses two predicates: consult loads a database from a file and save writes a database to a file, each in a one-argument form and a two-argument form that names the database. The saving example declares Database-teachers with person(string, string, integer) and Database-subjects with courses(string, integer, integer), gives the clauses person(ali, \"Al\", 40), person(omr, \"NLP\", 45), courses(\"Al\", 180, 100) and courses(\"NLP\", 160, 80), and runs save(DB1, teachers), save(DB2, subjects). The loading example runs consult(DB1, teachers). Because the changes made with asserta, assertz and retract live in memory, save and consult are what carry them from one session to the next.",
            "keyPoints": [
              "consult loads from files, save writes to files",
              "One-argument and two-argument forms",
              "Two named databases saved to separate files",
              "Persistence is what preserves runtime changes"
            ],
            "difficulty": "Medium",
            "topic": "Persistent storage",
            "source": "\"Key features of Prolog database approach\" slides"
          },
          {
            "id": "ORAL-005",
            "question": "Write and explain the program that converts a string into a list of characters, and say how it changes for words.",
            "modelAnswer": "The domain is l = char* and the predicate is convert(string, l). The clauses are convert(\"\", []). and convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T). frontchar binds H to the first character of S and S1 to the rest of the string, so each recursive call consumes one character and conses it onto the list; the base clause matches the empty string with the empty list and stops the recursion. For convert(\"ali\", X) the call chain is \"ali\", then \"li\" with X = ['a'], then \"i\" with X = ['a','l'], then \"\" with X = ['a','l','i'], which is the base case. Changing the domain to l = string* and frontchar to frontoken, whose separator is a space, converts a sentence into a list of words instead: convert(\"Good morning\", X) gives X = [\"Good\", \"Morning\"].",
            "keyPoints": [
              "Domain l = char*, predicate convert(string, l)",
              "Base clause convert(\"\", []) and the recursive clause with frontchar",
              "The trace through \"ali\" to the base case",
              "frontoken with l = string* for words"
            ],
            "difficulty": "Hard",
            "topic": "String to list conversion",
            "source": "\"Some string handling predicates\" slide"
          },
          {
            "id": "ORAL-006",
            "question": "Explain the file predicates and walk through the lecture's worked goal, including why the output is split between screen and file.",
            "modelAnswer": "openread(X,Y) opens a file for read, openwrite(X,Y) opens one for write, openappend(X,Y) opens one for writing at the end, and closefile(X) closes the indicated file; X is the symbolic file name and Y the OS file name. readdevice(X) and writedevice(X) report the current device with flow (o) or change it with flow (i). The worked example declares file = myfile and runs write(\"hi.....\"), openwrite(myfile, \"example.txt\"), writedevice(myfile), write(\"there!\"), closfile(myfile). The first write happens before any device change, so it prints hi..... to the screen; openwrite links myfile to example.txt, writedevice makes that the current output device, and the second write therefore goes into the file, which ends up containing there!. The output is therefore split: hi..... on the screen and there! inside example.txt, which closfile then closes.",
            "keyPoints": [
              "The three open predicates and closefile",
              "Symbolic name versus OS name",
              "readdevice and writedevice are (o) or (i)",
              "The order of goals decides which device each write reaches"
            ],
            "difficulty": "Hard",
            "topic": "File I/O",
            "source": "\"Reading / writing files predicates\" slide"
          }
        ]
      }
    }
  },
  "software-engineering": {
    "slug": "software-engineering",
    "code": "SE",
    "name": "Software Engineering",
    "demo": false,
    "lectures": {
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 0,
        "title": "Introduction to Software Engineering",
        "demo": false,
        "source": "questions/software-engineering/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "The lecture defines software engineering as being concerned with all aspects of software production. Besides the technical process of development, what does it say this includes?",
            "options": [
              {
                "label": "A",
                "text": "Project management and the development of tools, methods and so on to support software production"
              },
              {
                "label": "B",
                "text": "Only the maintenance of the system after it has gone into use"
              },
              {
                "label": "C",
                "text": "The marketing and sale of the finished software product"
              },
              {
                "label": "D",
                "text": "The design of the hardware that the software runs on"
              }
            ],
            "answer": "A",
            "explanation": "Slide 6 splits the definition in two parts. Engineering discipline means using appropriate theories and methods to solve problems while bearing in mind organizational and financial constraints. All aspects of software production means not just the technical process of development, but also project management and the development of tools, methods and so on to support software production.",
            "difficulty": "Easy",
            "topic": "What software engineering is",
            "source": "Slide 6"
          },
          {
            "id": "MCQ-002",
            "question": "For a customized (bespoke) software product, who owns the specification and makes the decisions on the software changes that are required?",
            "options": [
              {
                "label": "A",
                "text": "The software developer who wrote the code"
              },
              {
                "label": "B",
                "text": "The customer for the software"
              },
              {
                "label": "C",
                "text": "The development team's project manager"
              },
              {
                "label": "D",
                "text": "The end users of the system"
              }
            ],
            "answer": "B",
            "explanation": "The lecture contrasts the two product kinds. For generic products the specification is owned by the software developer, and decisions on software change are made by the developer. For customized products the specification is owned by the customer, and the customer makes the decisions on the changes that are required.",
            "difficulty": "Easy",
            "topic": "Who owns the product specification",
            "source": "The lecture's section on ownership of the product specification"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following is NOT one of the four essential attributes of good software named in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Maintainability"
              },
              {
                "label": "B",
                "text": "Portability"
              },
              {
                "label": "C",
                "text": "Dependability and security"
              },
              {
                "label": "D",
                "text": "Acceptability"
              }
            ],
            "answer": "B",
            "explanation": "The slides name four attributes: maintainability, dependability and security, efficiency, and acceptability. Portability is not among them.",
            "difficulty": "Easy",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "MCQ-004",
            "question": "Which essential attribute includes reliability, security and safety, and requires that malicious users should not be able to access or damage the system?",
            "options": [
              {
                "label": "A",
                "text": "Efficiency"
              },
              {
                "label": "B",
                "text": "Acceptability"
              },
              {
                "label": "C",
                "text": "Dependability and security"
              },
              {
                "label": "D",
                "text": "Maintainability"
              }
            ],
            "answer": "C",
            "explanation": "The slide says software dependability includes a range of characteristics including reliability, security and safety, and that malicious users should not be able to access or damage the system. Efficiency is about not wasting system resources, acceptability about being understandable, usable and compatible with other systems, and maintainability about being able to evolve.",
            "difficulty": "Easy",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "MCQ-005",
            "question": "Which type of application does the lecture say there are probably more of, numerically, than any other type of system?",
            "options": [
              {
                "label": "A",
                "text": "Interactive transaction-based applications"
              },
              {
                "label": "B",
                "text": "Entertainment systems"
              },
              {
                "label": "C",
                "text": "Embedded control systems"
              },
              {
                "label": "D",
                "text": "Data collection systems"
              }
            ],
            "answer": "C",
            "explanation": "In the list of six application types, the slide on embedded control systems says that numerically there are probably more embedded systems than any other type of system. Embedded control systems are software control systems that control and manage hardware devices.",
            "difficulty": "Medium",
            "topic": "Software engineering diversity and application types",
            "source": "Slides 13 and 14"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is NOT one of the software engineering fundamentals that apply to all types of system?",
            "options": [
              {
                "label": "A",
                "text": "Develop the system with a managed and understood development process"
              },
              {
                "label": "B",
                "text": "Use the same process for every type of software system"
              },
              {
                "label": "C",
                "text": "Understand and manage the software specification and requirements"
              },
              {
                "label": "D",
                "text": "Reuse software that has already been developed, where appropriate"
              }
            ],
            "answer": "B",
            "explanation": "The fundamentals say systems should be developed using a managed and understood development process, and that different processes are used for different types of software. One process for every type of system contradicts that sentence, so it is not one of the four fundamentals.",
            "difficulty": "Medium",
            "topic": "Software engineering fundamentals",
            "source": "Slide 15"
          },
          {
            "id": "MCQ-007",
            "question": "An engineer is offered work in an area they do not know and accepts it anyway. Which issue of professional responsibility does this break?",
            "options": [
              {
                "label": "A",
                "text": "Confidentiality"
              },
              {
                "label": "B",
                "text": "Intellectual property rights"
              },
              {
                "label": "C",
                "text": "Competence"
              },
              {
                "label": "D",
                "text": "Computer misuse"
              }
            ],
            "answer": "C",
            "explanation": "The competence rule says engineers should not misrepresent their level of competence and should not knowingly accept work which is outwith their competence. Confidentiality concerns employers' and clients' information, intellectual property rights concern patents and copyright, and computer misuse concerns using technical skills to misuse other people's computers.",
            "difficulty": "Easy",
            "topic": "Software engineering ethics and professional responsibility",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-008",
            "question": "Which list gives the four generic activities that are part of all software processes?",
            "options": [
              {
                "label": "A",
                "text": "Specification, development, validation, evolution"
              },
              {
                "label": "B",
                "text": "Elicitation, analysis, design, maintenance"
              },
              {
                "label": "C",
                "text": "Specification, prototyping, testing, deployment"
              },
              {
                "label": "D",
                "text": "Requirements, architecture, implementation, documentation"
              }
            ],
            "answer": "A",
            "explanation": "Slide 20 names the generic activities in all software processes as software specification, software development, software validation and software evolution. Elicitation and analysis, specification and validation are the three activities of the requirements engineering process, which is a part of specification only.",
            "difficulty": "Easy",
            "topic": "The four software process activities",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-009",
            "question": "Which of these is one of the four design activities listed under software design and implementation?",
            "options": [
              {
                "label": "A",
                "text": "Requirements validation"
              },
              {
                "label": "B",
                "text": "Database design"
              },
              {
                "label": "C",
                "text": "Component testing"
              },
              {
                "label": "D",
                "text": "Project planning"
              }
            ],
            "answer": "B",
            "explanation": "Slide 27 lists four design activities: architectural design, database design, interface design, and component selection and design. Database design designs the system data structures and how these are to be represented in a database.",
            "difficulty": "Medium",
            "topic": "Software design and implementation",
            "source": "Slide 27"
          },
          {
            "id": "MCQ-010",
            "question": "According to the lecture's frequently asked questions, roughly what share of software costs is testing?",
            "options": [
              {
                "label": "A",
                "text": "10%"
              },
              {
                "label": "B",
                "text": "40%"
              },
              {
                "label": "C",
                "text": "60%"
              },
              {
                "label": "D",
                "text": "80%"
              }
            ],
            "answer": "B",
            "explanation": "The answer on costs says that roughly 60% of software costs are development costs and 40% are testing costs, and that for custom software, evolution costs often exceed development costs.",
            "difficulty": "Medium",
            "topic": "Frequently asked questions about software engineering",
            "source": "Slides 34 and 35"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Computer science focuses on theory and fundamentals, while software engineering is concerned with the practicalities of developing and delivering useful software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's own answer to the question of how software engineering differs from computer science.",
            "difficulty": "Easy",
            "topic": "Software engineering and computer science",
            "source": "Slides 34 and 35"
          },
          {
            "id": "TF-002",
            "statement": "System engineering is a part of software engineering.",
            "answer": false,
            "correction": "Software engineering is part of system engineering: system engineering is concerned with all aspects of computer-based systems development including hardware, software and process engineering, and software engineering is part of this more general process.",
            "explanation": "The lecture puts the two the other way round. The wider discipline is system engineering, which covers hardware, software and process engineering.",
            "difficulty": "Medium",
            "topic": "Software engineering and system engineering",
            "source": "Slides 34 and 35"
          },
          {
            "id": "TF-003",
            "statement": "The insulin pump control system is a safety-critical system because low blood sugar can lead to brain malfunctioning, coma and death.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives exactly this reason for calling the pump safety-critical, and adds that high blood sugar levels have long-term consequences such as eye and kidney damage.",
            "difficulty": "Easy",
            "topic": "Case study: the insulin pump control system",
            "source": "Slide 38"
          },
          {
            "id": "TF-004",
            "statement": "Software design and implementation are separate activities that are never interleaved.",
            "answer": false,
            "correction": "The two activities are closely related and may be interleaved.",
            "explanation": "Slide 25 states that design and implementation are closely related and may be interleaved, so treating them as strictly separate and never interleaved is wrong.",
            "difficulty": "Medium",
            "topic": "Software design and implementation",
            "source": "Slide 25"
          },
          {
            "id": "TF-005",
            "statement": "The Mentcare clinics are held only in hospitals.",
            "answer": false,
            "correction": "To make it easier for patients to attend, the clinics are not just run in hospitals: they may also be held in local medical practices or community centres.",
            "explanation": "The slide makes the point the other way round. Most mental health patients do not require dedicated hospital treatment but need to attend specialist clinics regularly, and those clinics are not confined to hospitals.",
            "difficulty": "Easy",
            "topic": "Case study: Mentcare",
            "source": "Slide 40"
          },
          {
            "id": "TF-006",
            "statement": "The key challenges facing software engineering are coping with increasing diversity, demands for reduced delivery times, and developing trustworthy software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's answer to the question of the key challenges facing software engineering.",
            "difficulty": "Medium",
            "topic": "Frequently asked questions about software engineering",
            "source": "Slides 34 and 35"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is software engineering, and what does the phrase all aspects of software production cover?",
            "modelAnswer": "Software engineering is an engineering discipline that is concerned with all aspects of software production, from the early stages of system specification through to maintaining the system after it has gone into use. Engineering discipline means using appropriate theories and methods to solve problems while bearing in mind organizational and financial constraints. All aspects of software production means that the work is not only the technical process of development: it also includes project management and the development of tools, methods and so on to support software production.",
            "keyPoints": [
              "An engineering discipline, not just programming.",
              "Covers the whole life of the system, from specification to maintenance after it is in use.",
              "Theories and methods are used within organizational and financial constraints.",
              "All aspects includes project management and the development of tools and methods."
            ],
            "difficulty": "Easy",
            "topic": "What software engineering is",
            "source": "Slide 6"
          },
          {
            "id": "ORAL-002",
            "question": "What are the four essential attributes of good software, and what does each mean?",
            "modelAnswer": "They are maintainability, dependability and security, efficiency, and acceptability. Maintainability means the software should be written so that it can evolve to meet the changing needs of customers, which is critical because software change is an inevitable requirement of a changing business environment. Dependability and security include reliability, security and safety, and malicious users should not be able to access or damage the system. Efficiency means the software should not make wasteful use of system resources such as memory and processor cycles, so it includes responsiveness, processing time and memory utilisation. Acceptability means the software must be acceptable to the type of users it is designed for, so it must be understandable, usable and compatible with the other systems they use.",
            "keyPoints": [
              "Maintainability: the software can evolve as customer needs change, and change is inevitable.",
              "Dependability and security: reliability, security and safety, against malicious users too.",
              "Efficiency: no wasteful use of memory and processor cycles.",
              "Acceptability: understandable, usable and compatible with the users' other systems."
            ],
            "difficulty": "Medium",
            "topic": "Essential attributes of good software",
            "source": "Slides 10 and 11"
          },
          {
            "id": "ORAL-003",
            "question": "What are the six application types the lecture lists, and why does software engineering diversity matter?",
            "modelAnswer": "The six types are stand-alone applications, which run on a local computer and include all the functionality they need without a network; interactive transaction-based applications, which execute on a remote computer and are accessed from users' own PCs or terminals, such as e-commerce applications; embedded control systems, which control and manage hardware devices and are probably more numerous than any other type; entertainment systems, which are primarily for personal use and are intended to entertain the user; data collection systems, which collect data from their environment using sensors and send it to other systems for processing; and systems of systems, which are composed of a number of other software systems, some of them generic products such as an ERP system. Diversity matters because there is no universal set of software techniques that applies to all of them: the methods and tools used depend on the type of application, the requirements of the customer and the background of the development team. What does hold for every type is the four fundamentals: a managed and understood process, attention to dependability and performance, understanding and managing the specification and requirements, and reuse where appropriate.",
            "keyPoints": [
              "Six types: stand-alone, interactive transaction-based, embedded control, entertainment, data collection, systems of systems.",
              "Embedded control systems are probably the most numerous type.",
              "No universal set of techniques applies to all types.",
              "The methods and tools depend on the application type, the customer's requirements and the team's background.",
              "The four fundamentals apply to all types."
            ],
            "difficulty": "Medium",
            "topic": "Software engineering diversity and application types",
            "source": "Slides 13, 14 and 15"
          },
          {
            "id": "ORAL-004",
            "question": "What are the four generic activities that are part of every software process, and what does each one do?",
            "modelAnswer": "They are software specification, software development, software validation and software evolution. Software specification is where customers and engineers define the software that is to be produced and the constraints on its operation. Software development is where the software is designed and programmed. Software validation is where the software is checked to ensure that it is what the customer requires. Software evolution is where the software is modified to reflect changing customer and market requirements. They are called generic because they are the activities found in all software processes, even though the process models differ in how they arrange them.",
            "keyPoints": [
              "Specification: define the software and the constraints on its operation.",
              "Development: design and program it.",
              "Validation: check that it is what the customer requires.",
              "Evolution: modify it for changing customer and market requirements.",
              "They are generic because they appear in all software processes."
            ],
            "difficulty": "Easy",
            "topic": "The four software process activities",
            "source": "Slide 20"
          },
          {
            "id": "ORAL-005",
            "question": "What are the issues of professional responsibility in software engineering ethics, and why is ethical behaviour more than obeying the law?",
            "modelAnswer": "The lecture gives four issues. Confidentiality: engineers should normally respect the confidentiality of their employers or clients, irrespective of whether or not a formal confidentiality agreement has been signed. Competence: they should not misrepresent their level of competence and should not knowingly accept work which is outwith their competence. Intellectual property rights: they should be aware of the local laws governing the use of intellectual property such as patents and copyright, and should ensure that the intellectual property of employers and clients is protected. Computer misuse: they should not use their technical skills to misuse other people's computers, which ranges from something trivial such as playing games on an employer's machine to something extremely serious such as the dissemination of viruses. Ethical behaviour is more than obeying the law because software engineers must behave in an honest and ethically responsible way if they are to be respected as professionals, and that means following a set of principles that are morally correct, not only staying inside the law.",
            "keyPoints": [
              "Four issues: confidentiality, competence, intellectual property rights, computer misuse.",
              "Confidentiality holds even without a signed agreement.",
              "Competence: no misrepresentation, no work outside it.",
              "Intellectual property: know the laws and protect the employer's and client's property.",
              "Computer misuse ranges from trivial game playing to spreading viruses.",
              "Ethics is more than the law: it is a set of morally correct principles that earns professional respect."
            ],
            "difficulty": "Medium",
            "topic": "Software engineering ethics and professional responsibility",
            "source": "Slides 17, 18 and 19"
          },
          {
            "id": "ORAL-006",
            "question": "Name the three case studies of the lecture, say what kind of system each one is, and why the course uses them.",
            "modelAnswer": "The three are a personal insulin pump, a mental health care patient management system called Mentcare, and a wilderness weather station. The insulin pump is an embedded system used by diabetics to maintain blood glucose control: it collects data from a blood sugar sensor, calculates the insulin required from the rate of change of the blood sugar level, and signals a micro-pump to deliver the dose, which makes it a safety-critical system because low blood sugar can lead to brain malfunctioning, coma and death. Mentcare is a medical information system that maintains information about patients suffering from mental health problems and the treatments they have received, with clinics held in local practices and community centres as well as hospitals. The wilderness weather station is a data collection system: stations in remote areas take readings of wind speed and direction, ground and air temperature, barometric pressure and rainfall over a 24-hour period. They are used because they are three different application types from the lecture's list, so later chapters can return to them for processes, requirements, modelling and architecture.",
            "keyPoints": [
              "Insulin pump: embedded control system, safety-critical, dose computed from the rate of change of blood sugar.",
              "Mentcare: medical information system for mental health records.",
              "Wilderness weather station: data collection system in remote areas.",
              "Each is a different application type, which is why they carry the diversity point into later chapters."
            ],
            "difficulty": "Medium",
            "topic": "The three case studies",
            "source": "Slides 37 to 41"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 1,
        "title": "Software Processes",
        "demo": false,
        "source": "questions/software-engineering/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is a software process model, sometimes called a Software Development Life Cycle or SDLC model?",
            "options": [
              {
                "label": "A",
                "text": "An abstract representation of a process, presenting a description of it from some particular perspective"
              },
              {
                "label": "B",
                "text": "A complete list of the code files that make up a software system"
              },
              {
                "label": "C",
                "text": "The final schedule agreed with the customer before development starts"
              },
              {
                "label": "D",
                "text": "A set of test cases derived from the system specification"
              }
            ],
            "answer": "A",
            "explanation": "Slide 6 defines a process model as an abstract representation of a process, and says a model presents a description of a process from some particular perspective. The slide then draws the models the lecture covers: the classical phase model, the iterative phase model, the V model, the incremental model, prototyping and the spiral model.",
            "difficulty": "Easy",
            "topic": "Software process models",
            "source": "Slides 6 and 7"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT one of the five phases the lecture lists for the waterfall model?",
            "options": [
              {
                "label": "A",
                "text": "Requirements analysis and definition"
              },
              {
                "label": "B",
                "text": "Implementation and unit testing"
              },
              {
                "label": "C",
                "text": "Risk analysis and risk resolution"
              },
              {
                "label": "D",
                "text": "Operation and maintenance"
              }
            ],
            "answer": "C",
            "explanation": "The five phases on the slide are requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. Risk analysis belongs to the spiral model, not to the waterfall model as this lecture lists it.",
            "difficulty": "Easy",
            "topic": "The waterfall model",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-003",
            "question": "What does the lecture give as the main problem of the waterfall model?",
            "options": [
              {
                "label": "A",
                "text": "It produces no documentation for the customer"
              },
              {
                "label": "B",
                "text": "It is difficult to accommodate change after the process is underway"
              },
              {
                "label": "C",
                "text": "It cannot be used for critical systems"
              },
              {
                "label": "D",
                "text": "It delivers the system in increments that are hard to integrate"
              }
            ],
            "answer": "B",
            "explanation": "Slide 11 says the difficulty of accommodating change after the process is underway is the main problem, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. For that reason the model is only appropriate when the requirements are well understood and changes will be fairly limited during the design process.",
            "difficulty": "Easy",
            "topic": "Waterfall model problems and applicability",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-004",
            "question": "What does the V-model show?",
            "options": [
              {
                "label": "A",
                "text": "The cost of each phase of the waterfall model"
              },
              {
                "label": "B",
                "text": "The software validation activities that correspond to each stage of the waterfall process model"
              },
              {
                "label": "C",
                "text": "The order in which increments are delivered to the customer"
              },
              {
                "label": "D",
                "text": "The four phases of the Rational Unified Process"
              }
            ],
            "answer": "B",
            "explanation": "Slide 14 says the V-model shows the software validation activities that correspond to each stage of the waterfall process. When a waterfall process is used, for example for critical systems development, testing is driven by a set of test plans, and an independent team of testers works from those plans, which have been developed from the system specification and design.",
            "difficulty": "Medium",
            "topic": "The V-model",
            "source": "Slide 14"
          },
          {
            "id": "MCQ-005",
            "question": "In incremental development, which activities are interleaved as the system is built in a series of versions?",
            "options": [
              {
                "label": "A",
                "text": "Specification, development and validation"
              },
              {
                "label": "B",
                "text": "Specification, testing and maintenance"
              },
              {
                "label": "C",
                "text": "Design, deployment and retirement"
              },
              {
                "label": "D",
                "text": "Requirements, architecture and documentation"
              }
            ],
            "answer": "A",
            "explanation": "Slides 16 and 17 state that incremental development interleaves specification, development and validation, and that the system is developed as a series of versions (increments), with each version adding functionality to the previous version.",
            "difficulty": "Easy",
            "topic": "Incremental development",
            "source": "Slides 16 and 17"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is listed as a problem of incremental development?",
            "options": [
              {
                "label": "A",
                "text": "The cost of accommodating changing customer requirements is higher than with the waterfall model"
              },
              {
                "label": "B",
                "text": "The process is not visible, so managers need regular deliverables to measure progress"
              },
              {
                "label": "C",
                "text": "Customers cannot give feedback until the final version is delivered"
              },
              {
                "label": "D",
                "text": "Useful software reaches the customer later than with a waterfall process"
              }
            ],
            "answer": "B",
            "explanation": "The slides give two problems: the process is not visible, because managers need regular deliverables to measure progress, and the system structure tends to degrade as new increments are added unless time and money is spent on refactoring. The other three options contradict the benefits the slides list: reduced cost of change, easier customer feedback, and more rapid delivery of useful software.",
            "difficulty": "Medium",
            "topic": "Incremental development",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-007",
            "question": "In incremental delivery, which requirements are included in the early increments?",
            "options": [
              {
                "label": "A",
                "text": "The requirements that are easiest to implement"
              },
              {
                "label": "B",
                "text": "The requirements that carry the highest priority"
              },
              {
                "label": "C",
                "text": "The requirements that were written first in the document"
              },
              {
                "label": "D",
                "text": "The requirements the developers are most confident about"
              }
            ],
            "answer": "B",
            "explanation": "Slide 20 says user requirements are prioritised and the highest priority requirements are included in early increments. One of the stated advantages of incremental delivery follows from this: the highest priority system services tend to receive the most testing.",
            "difficulty": "Easy",
            "topic": "Incremental delivery",
            "source": "Slides 20 and 23"
          },
          {
            "id": "MCQ-008",
            "question": "What is the objective of throw-away prototyping, and which requirements does it start with?",
            "options": [
              {
                "label": "A",
                "text": "To deliver a working system to end-users, starting with the requirements which are best understood"
              },
              {
                "label": "B",
                "text": "To validate or derive the system requirements, starting with the requirements which are poorly understood"
              },
              {
                "label": "C",
                "text": "To replace the waterfall model on critical systems, starting with the safety requirements"
              },
              {
                "label": "D",
                "text": "To document the architecture, starting with the non-functional requirements"
              }
            ],
            "answer": "B",
            "explanation": "Slide 26 separates the two kinds of prototype by objective. The objective of throw-away prototyping is to validate or derive the system requirements, starting with the requirements which are poorly understood. Delivering a working system to end-users, starting with the best understood requirements, is the objective of evolutionary prototyping.",
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 26 and 27"
          },
          {
            "id": "MCQ-009",
            "question": "Which of the following is a disadvantage the lecture gives for the reuse-oriented model?",
            "options": [
              {
                "label": "A",
                "text": "The amount of software to be developed increases"
              },
              {
                "label": "B",
                "text": "Requirements compromises are inevitable, so the system may not meet the real needs of users"
              },
              {
                "label": "C",
                "text": "Delivery and deployment of the system are slower"
              },
              {
                "label": "D",
                "text": "The cost and risks of the project are higher"
              }
            ],
            "answer": "B",
            "explanation": "Slide 34 lists two disadvantages: requirements compromises are inevitable, so the system may not meet the real needs of users, and there is a loss of control over the evolution of reused system elements. Reduced software to develop, reduced cost and risk, and faster delivery are the advantages of the model, so the other three options state the opposite.",
            "difficulty": "Medium",
            "topic": "The reuse-oriented model",
            "source": "Slide 34"
          },
          {
            "id": "MCQ-010",
            "question": "Which RUP phase establishes the business case for the system, and may end with the project being cancelled if the system's contribution to the business is minor?",
            "options": [
              {
                "label": "A",
                "text": "Inception"
              },
              {
                "label": "B",
                "text": "Elaboration"
              },
              {
                "label": "C",
                "text": "Construction"
              },
              {
                "label": "D",
                "text": "Transition"
              }
            ],
            "answer": "A",
            "explanation": "Slide 40 gives Inception the goal of establishing the business case for the system. It identifies all external entities that will interact with the system and assesses the contribution the system makes to the business, and if that contribution is minor the project may be cancelled after this phase.",
            "difficulty": "Easy",
            "topic": "RUP phases in detail",
            "source": "Slide 40"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The waterfall model is only appropriate when the requirements are well-understood and changes will be fairly limited during the design process.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 11 reaches exactly this conclusion from the model's main problem: the inflexible partitioning into distinct stages makes it difficult to respond to changing customer requirements.",
            "difficulty": "Easy",
            "topic": "Waterfall model problems and applicability",
            "source": "Slide 11"
          },
          {
            "id": "TF-002",
            "statement": "In the waterfall model, the phases may overlap freely, because a phase does not have to be complete before the next one starts.",
            "answer": false,
            "correction": "In principle, a phase has to be complete before moving onto the next phase.",
            "explanation": "The waterfall model has separate and distinct phases of specification and development, and the slide says that in principle a phase has to be complete before moving onto the next phase.",
            "difficulty": "Easy",
            "topic": "The waterfall model",
            "source": "Slides 9 and 10"
          },
          {
            "id": "TF-003",
            "statement": "Evolutionary prototyping starts with the requirements which are best understood.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The objective of evolutionary prototyping is to deliver a working system to end-users, starting with the requirements which are best understood. Throw-away prototyping is the one that starts with the poorly understood requirements.",
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slide 27"
          },
          {
            "id": "TF-004",
            "statement": "A throw-away prototype is normally kept and used as the basis of the production system.",
            "answer": false,
            "correction": "A throw-away prototype is discarded, and the system is then developed using some other development process, because the prototype is not a good basis for a production system.",
            "explanation": "Slide 29 gives four reasons why a throw-away prototype is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.",
            "difficulty": "Easy",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 26 and 29"
          },
          {
            "id": "TF-005",
            "statement": "One of the advantages of incremental delivery is a lower risk of overall project failure.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 23 lists three advantages of incremental delivery: early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.",
            "difficulty": "Medium",
            "topic": "Incremental delivery",
            "source": "Slide 23"
          },
          {
            "id": "TF-006",
            "statement": "The Rational Unified Process is normally described from three perspectives: a dynamic perspective, a static perspective and a practice perspective.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 36 gives the three perspectives: the dynamic perspective shows phases over time, the static perspective shows process activities, and the practice perspective suggests good practice.",
            "difficulty": "Easy",
            "topic": "The Rational Unified Process: overview and perspectives",
            "source": "Slide 36"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a software process, what activities does it contain, and what is a software process model?",
            "modelAnswer": "A software process is a structured set of activities required to develop a software system, and the generic activities in it are specification, design and implementation, validation and evolution. Specification defines what the system should do, design and implementation define the organization of the system and implement it, validation checks that it does what the customer wants, and evolution changes the system in response to changing customer needs. A software process model, sometimes called a Software Development Life Cycle or SDLC model, is an abstract representation of a process: it presents a description of a process from some particular perspective, which is why the same activities can be drawn as a waterfall, as a V, as increments or as a spiral.",
            "keyPoints": [
              "A process is a structured set of activities required to develop a software system.",
              "Four activities: specification, design and implementation, validation, evolution.",
              "A process model is an abstract representation of a process from a particular perspective.",
              "Models differ in perspective, not in which activities exist."
            ],
            "difficulty": "Easy",
            "topic": "Topics covered and the software process",
            "source": "Slides 3 to 7"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the waterfall model: its phases, its main problem, and the systems it is used for.",
            "modelAnswer": "The waterfall model has separate and distinct phases of specification and development: requirements analysis and definition, system and software design, implementation and unit testing, integration and system testing, and operation and maintenance. In principle a phase has to be complete before moving onto the next phase. The main problem is the difficulty of accommodating change after the process is underway, because the inflexible partitioning of the project into distinct stages makes it difficult to respond to changing customer requirements. It is therefore only appropriate when the requirements are well-understood and changes will be fairly limited during the design process. In practice it is mostly used for embedded systems where the software has to interface with hardware systems, for critical systems where there is a need for extensive safety and security analysis of the software specification and design, and for large systems engineering projects where a system is developed at several sites.",
            "keyPoints": [
              "Five phases, from requirements analysis and definition to operation and maintenance.",
              "A phase is complete before the next begins.",
              "Main problem: change is hard once the process is underway.",
              "Appropriate when requirements are well-understood and change is limited.",
              "Used for embedded systems, critical systems and large systems engineering projects."
            ],
            "difficulty": "Medium",
            "topic": "The waterfall model",
            "source": "Slides 9 to 12"
          },
          {
            "id": "ORAL-003",
            "question": "What is incremental development, and what are its benefits and its problems?",
            "modelAnswer": "Incremental development interleaves specification, development and validation, and the system is developed as a series of versions, called increments, with each version adding functionality to the previous one. The benefits are three: the cost of accommodating changing customer requirements is reduced, because much less analysis and documentation has to be redone than with the waterfall model; it is easier to get customer feedback on the work that has been done, since customers can comment on demonstrations of the software; and more rapid delivery and deployment of useful software to the customer is possible, so customers gain value earlier. The problems are two: the process is not visible, because managers need regular deliverables to measure progress, and if systems are developed quickly it is not cost-effective to produce documents that reflect every version; and the system structure tends to degrade as new increments are added, so unless time and money is spent on refactoring, regular change corrupts the structure and further changes become increasingly difficult and costly.",
            "keyPoints": [
              "Specification, development and validation are interleaved.",
              "The system grows as a series of versions, each adding functionality.",
              "Benefits: cheaper change, easier customer feedback, faster delivery of useful software.",
              "Problems: the process is not visible, and the structure degrades without refactoring."
            ],
            "difficulty": "Medium",
            "topic": "Incremental development",
            "source": "Slides 16 to 19"
          },
          {
            "id": "ORAL-004",
            "question": "Distinguish incremental development from incremental delivery, and give the advantages of incremental delivery.",
            "modelAnswer": "Incremental development develops the system in increments and evaluates each increment before proceeding to the next; it is the normal approach used in agile methods, and the evaluation is done by a user or a customer proxy. Incremental delivery goes further and deploys an increment for use by end-users, which gives a more realistic evaluation about the practical use of the software. In incremental delivery, user requirements are prioritised and the highest priority requirements are included in early increments. Its advantages are that early increments act as a prototype to help elicit requirements for later increments, there is a lower risk of overall project failure, and the highest priority system services tend to receive the most testing.",
            "keyPoints": [
              "Incremental development evaluates each increment before the next, as agile methods do.",
              "Incremental delivery deploys each increment for real end-users, so the evaluation is more realistic.",
              "Requirements are prioritised, with the highest priority in early increments.",
              "Advantages: early increments elicit later requirements, lower risk of overall project failure, the highest priority services get the most testing."
            ],
            "difficulty": "Medium",
            "topic": "Incremental delivery",
            "source": "Slides 20 to 23"
          },
          {
            "id": "ORAL-005",
            "question": "Compare evolutionary and throw-away prototyping: what each is for, which requirements each starts with, and why a throw-away prototype is discarded.",
            "modelAnswer": "A prototype is an initial version of a system used to demonstrate concepts and try out design options. Evolutionary prototyping produces an initial prototype and refines it through a number of stages to the final system; its objective is to deliver a working system to end-users, so it starts with the requirements which are best understood. Throw-away prototyping produces a prototype that is usually a practical implementation of the system, used to help discover requirements problems and then discarded, after which the system is developed using some other development process; its objective is to validate or derive the system requirements, so it starts with the requirements which are poorly understood. A throw-away prototype is discarded because it is not a good basis for a production system: it may be impossible to tune the system to meet non-functional requirements, prototypes are normally undocumented, the structure is usually degraded through rapid change, and the prototype will probably not meet normal organizational quality standards.",
            "keyPoints": [
              "A prototype is an initial version used to demonstrate concepts and try out design options.",
              "Evolutionary: refined into the final system, starts with the best understood requirements, aims to deliver a working system.",
              "Throw-away: built to discover requirements problems, starts with the poorly understood requirements, then discarded.",
              "Discarded because it cannot be tuned for non-functional requirements, is undocumented, has a degraded structure and misses quality standards."
            ],
            "difficulty": "Medium",
            "topic": "Evolutionary and throw-away prototyping",
            "source": "Slides 25 to 29"
          },
          {
            "id": "ORAL-006",
            "question": "Describe the Rational Unified Process: its three perspectives, its four phases with the goal of each, and its good practices.",
            "modelAnswer": "The Rational Unified Process is a modern generic process that brings together aspects of the three generic process models discussed in the lecture. It is normally described from three perspectives: a dynamic perspective that shows phases over time, a static perspective that shows process activities, and a practice perspective that suggests good practice. It has four phases. Inception establishes the business case for the system, identifying all the external entities that will interact with it and assessing its contribution to the business, and if that contribution is minor the project may be cancelled after this phase. Elaboration develops an understanding of the problem domain and the system architecture, and on completion it should have a requirements model, an architectural description and a development plan. Construction is system design, programming and testing, and on completion it should have a working software system and documentation ready for delivery. Transition moves the system from the development community to the user community and makes it work in a real environment. Each phase may be enacted iteratively, which is in-phase iteration, and the whole set of phases may be enacted incrementally, which is cross-phase iteration. The practice perspective lists six good practices: develop software iteratively, manage requirements, use component-based architectures, visually model software, verify software quality, and control changes to software.",
            "keyPoints": [
              "RUP brings together aspects of the three generic process models.",
              "Three perspectives: dynamic (phases over time), static (process activities), practice (good practice).",
              "Four phases: Inception (business case), Elaboration (problem domain and architecture), Construction (design, programming, testing), Transition (move to the user community).",
              "In-phase iteration inside a phase and cross-phase iteration over the whole set.",
              "Six good practices, from developing iteratively to controlling changes to software."
            ],
            "difficulty": "Hard",
            "topic": "The Rational Unified Process",
            "source": "Slides 36 to 47"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 2,
        "title": "Agile Software Development",
        "demo": false,
        "source": "questions/software-engineering/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which statement describes where iteration happens in agile development, as the lecture contrasts it with plan-driven development?",
            "options": [
              {
                "label": "A",
                "text": "Iteration occurs within activities, because each stage is completed before the next"
              },
              {
                "label": "B",
                "text": "Iteration occurs across activities, because specification, design, implementation and testing are interleaved"
              },
              {
                "label": "C",
                "text": "There is no iteration at all until the final delivery"
              },
              {
                "label": "D",
                "text": "Iteration happens only in the testing activity"
              }
            ],
            "answer": "B",
            "explanation": "The lecture's comparison table gives the contrast in two lines: plan-driven development is based around separate development stages with the outputs of each stage planned in advance, and iteration occurs within activities; in agile development specification, design, implementation and testing are interleaved, and iteration occurs across activities.",
            "difficulty": "Easy",
            "topic": "Plan-driven and agile development",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "Which of these is one of the four statements of the agile manifesto?",
            "options": [
              {
                "label": "A",
                "text": "Processes and tools over individuals and interactions"
              },
              {
                "label": "B",
                "text": "Comprehensive documentation over working software"
              },
              {
                "label": "C",
                "text": "Customer collaboration over contract negotiation"
              },
              {
                "label": "D",
                "text": "Following a plan over responding to change"
              }
            ],
            "answer": "C",
            "explanation": "The manifesto puts four values in the form X over Y: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The other three options reverse the manifesto's own wording.",
            "difficulty": "Easy",
            "topic": "Agile methods and the agile manifesto",
            "source": "Slide 10"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following is NOT one of the five principles of agile methods given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Customer involvement"
              },
              {
                "label": "B",
                "text": "Incremental delivery"
              },
              {
                "label": "C",
                "text": "Comprehensive documentation"
              },
              {
                "label": "D",
                "text": "Maintain simplicity"
              }
            ],
            "answer": "C",
            "explanation": "The five principles are customer involvement, incremental delivery, people not process, embrace change and maintain simplicity. Comprehensive documentation is the opposite of the manifesto's preference for working software over comprehensive documentation.",
            "difficulty": "Easy",
            "topic": "The principles of agile methods",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-004",
            "question": "According to the lecture, agile methods are applicable to which kind of work?",
            "options": [
              {
                "label": "A",
                "text": "Any system, whatever its size and however it is procured"
              },
              {
                "label": "B",
                "text": "A small or medium-sized product for sale, or custom system development within an organization with a clear commitment from the customer to be involved"
              },
              {
                "label": "C",
                "text": "Only safety-critical systems where a complete specification is required"
              },
              {
                "label": "D",
                "text": "Only large systems engineering projects developed at several sites"
              }
            ],
            "answer": "B",
            "explanation": "The applicability slide gives two cases: a small or medium-sized product for sale, and custom system development within an organization where there is a clear commitment from the customer to become involved in the development process.",
            "difficulty": "Medium",
            "topic": "Where agile methods apply",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-005",
            "question": "How often does Extreme Programming deliver increments to customers, according to the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Every day"
              },
              {
                "label": "B",
                "text": "Every 2 weeks"
              },
              {
                "label": "C",
                "text": "Every 3 months"
              },
              {
                "label": "D",
                "text": "Once, at the end of the project"
              }
            ],
            "answer": "B",
            "explanation": "Slide 15 says increments are delivered to customers every 2 weeks, and that all tests must be run for every build and the build is only accepted if tests run successfully.",
            "difficulty": "Easy",
            "topic": "Extreme Programming (XP)",
            "source": "Slide 15"
          },
          {
            "id": "MCQ-006",
            "question": "Which template does the lecture give for writing a user story?",
            "options": [
              {
                "label": "A",
                "text": "As a user role, I want a goal, so that a desired benefit"
              },
              {
                "label": "B",
                "text": "The system shall do something, when something happens, within some time"
              },
              {
                "label": "C",
                "text": "Given a state, when an event, then an outcome"
              },
              {
                "label": "D",
                "text": "If a condition, then a requirement, otherwise a constraint"
              }
            ],
            "answer": "A",
            "explanation": "The story card on the slide carries the template: as a user role, I want a goal, so that a desired benefit. A user story is a brief, simple requirement statement from a user's perspective.",
            "difficulty": "Easy",
            "topic": "What a user story is",
            "source": "Slides 18 and 20"
          },
          {
            "id": "MCQ-007",
            "question": "What are acceptance criteria, as the lecture defines them?",
            "options": [
              {
                "label": "A",
                "text": "The list of tasks the development team breaks a story into"
              },
              {
                "label": "B",
                "text": "Conditions a software product must satisfy to be accepted by a user, customer or other stakeholder, each with a clear pass or fail result"
              },
              {
                "label": "C",
                "text": "The estimates the team gives each story during release planning"
              },
              {
                "label": "D",
                "text": "The non-functional requirements only, kept apart from the functional ones"
              }
            ],
            "answer": "B",
            "explanation": "The slide defines acceptance criteria as conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder. They are a set of statements, each with a clear pass or fail result, that specify both functional requirements, such as minimal marketable functionality, and non-functional requirements, such as minimal quality.",
            "difficulty": "Medium",
            "topic": "Acceptance criteria",
            "source": "Slides 18 and 19"
          },
          {
            "id": "MCQ-008",
            "question": "In INVEST, which quality says that a story is not a contract and not a detailed specification, but a reminder of features for the team to discuss and clarify near the time of development?",
            "options": [
              {
                "label": "A",
                "text": "Independent"
              },
              {
                "label": "B",
                "text": "Negotiable"
              },
              {
                "label": "C",
                "text": "Estimable"
              },
              {
                "label": "D",
                "text": "Testable"
              }
            ],
            "answer": "B",
            "explanation": "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small and Testable. Negotiable is the quality that says a story is not a contract and not a detailed specification but a reminder of features for the team to discuss and clarify near the time of development.",
            "difficulty": "Medium",
            "topic": "INVEST in good user stories",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-009",
            "question": "What does the lecture give as the purpose of refactoring?",
            "options": [
              {
                "label": "A",
                "text": "To add new functionality to the system in each increment"
              },
              {
                "label": "B",
                "text": "To improve the code so that changes are easier to make when they have to be implemented"
              },
              {
                "label": "C",
                "text": "To replace manual testing with automated test scripts"
              },
              {
                "label": "D",
                "text": "To document the design before implementation starts"
              }
            ],
            "answer": "B",
            "explanation": "Refactoring is defined as code improvement to make changes easier when they have to be implemented. It improves the understandability of the software and so reduces the need for documentation, and changes are easier to make because the code is well-structured and clear. The examples are reorganizing a class hierarchy to remove duplicate code and tidying up and renaming attributes and methods.",
            "difficulty": "Easy",
            "topic": "Refactoring",
            "source": "Slides 26 and 27"
          },
          {
            "id": "MCQ-010",
            "question": "Which Scrum role identifies product requirements, prioritizes them for development and continuously reviews the product backlog?",
            "options": [
              {
                "label": "A",
                "text": "The Scrum master"
              },
              {
                "label": "B",
                "text": "The product owner"
              },
              {
                "label": "C",
                "text": "The development team"
              },
              {
                "label": "D",
                "text": "The sprint retrospective"
              }
            ],
            "answer": "B",
            "explanation": "The product owner is an individual, or possibly a small group, whose job is to identify product requirements, prioritize these for development, and continuously review the product backlog to ensure the project continues to meet critical business needs. The Scrum master arranges daily meetings, tracks the backlog, records decisions, measures progress against the backlog and communicates outside the team.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 40"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In Extreme Programming, a build is only accepted if all tests run successfully.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Slide 15 states that all tests must be run for every build and that the build is only accepted if tests run successfully.",
            "difficulty": "Easy",
            "topic": "Extreme Programming (XP)",
            "source": "Slide 15"
          },
          {
            "id": "TF-002",
            "statement": "In agile development, iteration occurs within activities rather than across them.",
            "answer": false,
            "correction": "In agile development iteration occurs across activities, because specification, design, implementation and testing are interleaved. Iteration within activities is the plan-driven pattern.",
            "explanation": "The comparison table on the slide sets the two approaches against each other on exactly this point.",
            "difficulty": "Easy",
            "topic": "Plan-driven and agile development",
            "source": "Slide 7"
          },
          {
            "id": "TF-003",
            "statement": "The Scrum team is a self-organizing group of software developers, no more than 7 people, responsible for developing the software.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition of the team in Scrum.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 39"
          },
          {
            "id": "TF-004",
            "statement": "In pair programming, the pairs are fixed for the whole project so that each pair becomes expert in one part of the code.",
            "answer": false,
            "correction": "Pairs are created dynamically so that all team members work with each other during the development process.",
            "explanation": "The slide says pairs are created dynamically so that all team members work with each other. The sharing of knowledge that happens in pair programming reduces the overall risks to a project when team members leave.",
            "difficulty": "Medium",
            "topic": "Pair programming",
            "source": "Slide 32"
          },
          {
            "id": "TF-005",
            "statement": "Refactoring improves the understandability of the software and so reduces the need for documentation.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says refactoring improves the understandability of the software and so reduces the need for documentation, and that changes are easier to make because the code is well-structured and clear.",
            "difficulty": "Easy",
            "topic": "Refactoring",
            "source": "Slide 26"
          },
          {
            "id": "TF-006",
            "statement": "The product backlog is a list of to do items which the Scrum team must develop, holding definitions for the software requirements.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition of the product backlog. The product owner prioritizes it and reviews it continuously.",
            "difficulty": "Easy",
            "topic": "Scrum roles",
            "source": "Slides 37 to 39"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the difference between plan-driven and agile development, and say what agile methods aim to do.",
            "modelAnswer": "Plan-driven development is an approach based around separate development stages, with the outputs to be produced at each stage planned in advance, and in it iteration occurs within activities. In agile development specification, design, implementation and testing are interleaved, and iteration occurs across activities. Agile methods focus on the code rather than the design, are based on an iterative approach, and are intended to deliver working software quickly. Their aim is to reduce overheads in the software process, for example by limiting documentation. Agile development also keeps stakeholders involved in version specification and evaluation, which is how the working software that comes out of each increment gets judged.",
            "keyPoints": [
              "Plan-driven: separate stages with outputs planned in advance, iteration within activities.",
              "Agile: specification, design, implementation and testing interleaved, iteration across activities.",
              "Agile methods focus on the code, deliver working software quickly and limit documentation.",
              "Stakeholders take part in specifying and evaluating each version."
            ],
            "difficulty": "Medium",
            "topic": "Plan-driven and agile development",
            "source": "Slides 5 to 8"
          },
          {
            "id": "ORAL-002",
            "question": "State the agile manifesto's four values and the five principles of agile methods, and say where agile methods are applicable.",
            "modelAnswer": "The manifesto states four values in the form X over Y: individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan. The five principles of agile methods are customer involvement, incremental delivery, people not process, embrace change and maintain simplicity. Agile methods are applicable to a small or medium-sized product for sale, and to custom system development within an organization where there is a clear commitment from the customer to become involved in the development process.",
            "keyPoints": [
              "Four manifesto values: individuals and interactions, working software, customer collaboration, responding to change.",
              "Five principles: customer involvement, incremental delivery, people not process, embrace change, maintain simplicity.",
              "Applicable to a small or medium-sized product for sale.",
              "Applicable to custom system development where the customer commits to being involved."
            ],
            "difficulty": "Medium",
            "topic": "Agile methods, manifesto and principles",
            "source": "Slides 10 to 12"
          },
          {
            "id": "ORAL-003",
            "question": "What is a user story, how is it written in Extreme Programming, and what are acceptance criteria?",
            "modelAnswer": "A user story is a brief, simple requirement statement from a user's perspective. In Extreme Programming user requirements are expressed as user stories or scenarios, written on cards, and the development team break them down into implementation tasks. The customer or user is part of the XP team and brings the requirements to the team, and the customer chooses the stories for inclusion in the next release based on their priorities. The template is: as a user role, I want a goal, so that a desired benefit. Acceptance criteria are conditions that a software product must satisfy to be accepted by a user, customer or other stakeholder: a set of statements, each with a clear pass or fail result, specifying both functional requirements such as minimal marketable functionality and non-functional requirements such as minimal quality.",
            "keyPoints": [
              "A brief, simple requirement statement from the user's perspective.",
              "Written on cards in XP, broken into tasks by the team, selected by the customer for the next release.",
              "Template: as a user role, I want a goal, so that a desired benefit.",
              "Acceptance criteria: conditions for acceptance, each with a clear pass or fail result, covering functional and non-functional requirements."
            ],
            "difficulty": "Medium",
            "topic": "User stories and acceptance criteria",
            "source": "Slides 16 to 20"
          },
          {
            "id": "ORAL-004",
            "question": "What does INVEST stand for, and what does each quality require of a user story?",
            "modelAnswer": "INVEST stands for Independent, Negotiable, Valuable, Estimable, Small and Testable. Independent means stories should be as independent as possible. Negotiable means a story is not a contract and not a detailed specification, but a reminder of features for the team to discuss and clarify near the time of development. Valuable means it is valuable to the user or owner, written in user language, and describes features and not tasks. Estimable means it has enough detail for the development team to understand and estimate it. Small means not too small and not too big. Testable means it is worded in a way that can be tested, which the Confirmation on the back of the card supports.",
            "keyPoints": [
              "Independent, Negotiable, Valuable, Estimable, Small, Testable.",
              "Negotiable: a reminder to discuss, not a contract or a detailed specification.",
              "Valuable: user language, features not tasks.",
              "Estimable: enough detail to estimate.",
              "Testable: supported by the Confirmation."
            ],
            "difficulty": "Medium",
            "topic": "INVEST in good user stories",
            "source": "Slide 23"
          },
          {
            "id": "ORAL-005",
            "question": "Explain refactoring, test-first development and pair programming as Extreme Programming practices.",
            "modelAnswer": "Refactoring is code improvement to make changes easier when they have to be implemented. The team look for possible improvements and make them, which improves the understandability of the software and reduces the need for documentation, and changes become easier because the code is well-structured and clear. Two examples are reorganizing a class hierarchy to remove duplicate code and tidying up and renaming attributes and methods to make them easier to understand. Test-first development means writing the tests before the code: testing is central to XP and the program is tested after every change has been made, with the three XP testing features being test-first development, incremental test development from scenarios, and user involvement in test development and validation. In pair programming, programmers sit together at the same computer to develop the software, pairs are created dynamically so that all team members work with each other, the sharing of knowledge reduces the overall risks to a project when team members leave, and it encourages refactoring because the whole team can benefit from improving the system code.",
            "keyPoints": [
              "Refactoring: improving the code so changes are easier; improves understandability and reduces the need for documentation.",
              "Examples: removing duplicate code from a class hierarchy, renaming attributes and methods.",
              "Test-first: tests are written before the code, and the program is tested after every change.",
              "Pair programming: two at one computer, dynamic pairs, knowledge sharing reduces risk, encourages refactoring."
            ],
            "difficulty": "Medium",
            "topic": "XP key practices",
            "source": "Slides 25 to 32"
          },
          {
            "id": "ORAL-006",
            "question": "How does Scrum organise a project, and what do its roles and artefacts do?",
            "modelAnswer": "Scrum is an agile method that focuses on managing iterative development, and it has three phases. The initial phase is an outline planning phase where the general objectives for the project are established. This is followed by a series of sprint cycles, where each cycle develops an increment of the system. The project closure phase wraps up the project and completes required documentation such as system help frames and user manuals. The product owner identifies product requirements, prioritizes them for development and continuously reviews the product backlog to make sure the project continues to meet critical business needs; the owner can be a customer but might also be a product manager. The product backlog is a list of to do items which the Scrum team must develop, with definitions for the software requirements. The team is a self-organizing group of software developers, no more than 7 people, responsible for developing the software, and it holds a daily meeting that reviews progress and prioritizes the work to be done that day. The Scrum master arranges daily meetings, tracks the backlog of work to be done, records decisions, measures progress against the backlog, and communicates with customers and management outside of the team.",
            "keyPoints": [
              "Three phases: outline planning, sprint cycles, project closure.",
              "Each sprint cycle develops an increment of the system.",
              "Product owner identifies and prioritizes requirements and reviews the backlog continuously.",
              "Product backlog: to do items the team must develop, with requirement definitions.",
              "Team: self-organizing, no more than 7 people, with a short daily meeting.",
              "Scrum master: daily meetings, backlog tracking, recording decisions, measuring progress, outside communication."
            ],
            "difficulty": "Hard",
            "topic": "Scrum",
            "source": "Slides 34 to 40"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 3,
        "title": "Requirements Engineering: Types, Elicitation and Specification",
        "demo": false,
        "source": "questions/software-engineering/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of the following is a non-functional requirement?",
            "options": [
              {
                "label": "A",
                "text": "The system shall generate each day, for each clinic, a list of patients who are expected to attend appointments that day"
              },
              {
                "label": "B",
                "text": "A user shall be able to search the appointments lists for all clinics"
              },
              {
                "label": "C",
                "text": "The system shall be available to all clinics during normal working hours (Monday to Friday, 08.30 to 17.30)"
              },
              {
                "label": "D",
                "text": "Each staff member using the system shall be uniquely identified by his or her 8-digit employee number"
              }
            ],
            "answer": "C",
            "explanation": "Functional requirements are the specific services or functions the system must provide: searching the appointments lists, generating the daily list, and identifying each staff member are all services or rules the software must implement. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, and availability during normal working hours is one of those product requirements.",
            "difficulty": "Easy",
            "topic": "Functional and non-functional requirements",
            "source": "Slides 8, 10 and 12"
          },
          {
            "id": "MCQ-002",
            "question": "The MHC-PMS requirement that users shall authenticate themselves using their health authority identity card belongs to which group of non-functional requirement?",
            "options": [
              {
                "label": "A",
                "text": "Product requirement"
              },
              {
                "label": "B",
                "text": "Organizational requirement"
              },
              {
                "label": "C",
                "text": "External requirement"
              },
              {
                "label": "D",
                "text": "Functional requirement"
              }
            ],
            "answer": "B",
            "explanation": "Non-functional requirements are classified as product, organizational and external requirements. The identity-card requirement is the lecture's example of an organizational requirement. Availability during working hours is its product requirement example, and implementing the patient privacy provisions of HStan-03-2006-priv is its external requirement example.",
            "difficulty": "Medium",
            "topic": "Types of non-functional requirements",
            "source": "Slides 11 and 12"
          },
          {
            "id": "MCQ-003",
            "question": "Which pair of measures does the lecture give for the reliability of a system?",
            "options": [
              {
                "label": "A",
                "text": "Training time and number of help frames"
              },
              {
                "label": "B",
                "text": "Processed transactions per second and user or event response time"
              },
              {
                "label": "C",
                "text": "Mean time to failure and rate of failure occurrence"
              },
              {
                "label": "D",
                "text": "Time to restart after failure and probability of data corruption on failure"
              }
            ],
            "answer": "C",
            "explanation": "The metrics table gives reliability as mean time to failure and rate of failure occurrence. Training time and number of help frames measure ease of use, transactions per second and response time measure speed, and time to restart and probability of data corruption measure robustness.",
            "difficulty": "Medium",
            "topic": "Metrics for specifying non-functional requirements",
            "source": "Slide 13"
          },
          {
            "id": "MCQ-004",
            "question": "Which list gives the four stakeholder types named in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "End users, system managers, system owners and external stakeholders"
              },
              {
                "label": "B",
                "text": "Customers, developers, testers and maintainers"
              },
              {
                "label": "C",
                "text": "Patients, doctors, nurses and receptionists"
              },
              {
                "label": "D",
                "text": "Product owners, Scrum masters, developers and users"
              }
            ],
            "answer": "A",
            "explanation": "A stakeholder is any person or organization who is affected by the system in some way and so has a legitimate interest, and the lecture names four types: end users, system managers, system owners and external stakeholders. Patients, doctors, nurses and receptionists are the specific Mentcare stakeholders listed later, not the four types.",
            "difficulty": "Medium",
            "topic": "System stakeholders",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-005",
            "question": "Which of the following is NOT one of the problems of requirements elicitation given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "Stakeholders don't know what they really want"
              },
              {
                "label": "B",
                "text": "Stakeholders express requirements in their own terms"
              },
              {
                "label": "C",
                "text": "Different stakeholders may have conflicting requirements"
              },
              {
                "label": "D",
                "text": "Stakeholders refuse to read the requirements document"
              }
            ],
            "answer": "D",
            "explanation": "The four problems are that stakeholders don't know what they really want, that they express requirements in their own terms, that different stakeholders may have conflicting requirements, and that the requirements change during the analysis process. Refusing to read the document is not one of them.",
            "difficulty": "Medium",
            "topic": "Problems of requirements elicitation",
            "source": "Slide 32"
          },
          {
            "id": "MCQ-006",
            "question": "Ethnography is particularly effective for which two types of requirement?",
            "options": [
              {
                "label": "A",
                "text": "Requirements for the user interface, and requirements for data storage"
              },
              {
                "label": "B",
                "text": "Requirements derived from the way that people actually work, and requirements derived from cooperation and awareness of other people's activities"
              },
              {
                "label": "C",
                "text": "Requirements stated in a contract, and requirements imposed by legislation"
              },
              {
                "label": "D",
                "text": "Requirements that are easy to interview for, and requirements that are already documented"
              }
            ],
            "answer": "B",
            "explanation": "Ethnography is an observational technique in which a social scientist spends considerable time observing and analysing how people actually work. The lecture says it is particularly effective for requirements derived from the way that people actually work, and for requirements derived from cooperation and awareness of other people's activities.",
            "difficulty": "Medium",
            "topic": "Ethnography",
            "source": "Slides 35 and 36"
          },
          {
            "id": "MCQ-007",
            "question": "Which of these is one of the rules the lecture gives for the Storm phase of a brainstorming session?",
            "options": [
              {
                "label": "A",
                "text": "Only the most experienced participants may speak"
              },
              {
                "label": "B",
                "text": "Quantity and not quality is the goal, and criticism is absolutely forbidden"
              },
              {
                "label": "C",
                "text": "Ideas are ranked by priority as they are suggested"
              },
              {
                "label": "D",
                "text": "Every idea must be written in the organisation's standard template"
              }
            ],
            "answer": "B",
            "explanation": "The Storm is the idea-generating phase, and its rules are that quantity and not quality is the goal, that criticism is absolutely forbidden, that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see. Ranking the list by priority belongs to the Calm, the consolidation phase.",
            "difficulty": "Medium",
            "topic": "Brainstorming",
            "source": "Slides 50 and 51"
          },
          {
            "id": "MCQ-008",
            "question": "For which situation does the lecture recommend questionnaires as the elicitation technique?",
            "options": [
              {
                "label": "A",
                "text": "When the team needs to observe how people actually carry out their work"
              },
              {
                "label": "B",
                "text": "When requirements must be gathered from stakeholders in remote locations, or from dozens, hundreds or thousands of people"
              },
              {
                "label": "C",
                "text": "When a small group needs to invent completely new ways of doing things"
              },
              {
                "label": "D",
                "text": "When a single stakeholder must be questioned in depth"
              }
            ],
            "answer": "B",
            "explanation": "Questionnaires are much more informal than other techniques and are good tools to gather requirements from stakeholders in remote locations. They can also be used when you have to gather input from dozens, hundreds or thousands of people. Observing how people work is ethnography, inventing new ways in a small group is brainstorming, and questioning one stakeholder in depth is an interview.",
            "difficulty": "Easy",
            "topic": "Questionnaires",
            "source": "Slides 55 and 56"
          },
          {
            "id": "MCQ-009",
            "question": "Which notation for a system requirements specification uses UML use case and sequence diagrams, supplemented by text annotations?",
            "options": [
              {
                "label": "A",
                "text": "Natural language"
              },
              {
                "label": "B",
                "text": "Structured natural language"
              },
              {
                "label": "C",
                "text": "Graphical notations"
              },
              {
                "label": "D",
                "text": "Mathematical specifications"
              }
            ],
            "answer": "C",
            "explanation": "Graphical models, supplemented by text annotations, define the functional requirements, and UML use case and sequence diagrams are commonly used. Natural language writes numbered sentences, structured natural language writes on a standard form, and mathematical specifications are based on concepts such as finite-state machines or sets.",
            "difficulty": "Easy",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 59 and 60"
          },
          {
            "id": "MCQ-010",
            "question": "Why does the lecture say individual requirements must be tracked and links kept between dependent requirements?",
            "options": [
              {
                "label": "A",
                "text": "So that the requirements document can be printed in a fixed order"
              },
              {
                "label": "B",
                "text": "So that the impact of requirements changes can be assessed"
              },
              {
                "label": "C",
                "text": "So that each requirement can be assigned to one developer"
              },
              {
                "label": "D",
                "text": "So that the number of requirements can be counted at the end of the project"
              }
            ],
            "answer": "B",
            "explanation": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge while the system is being developed and after it has gone into use, and you need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes, with a formal process for making change proposals and linking these to system requirements.",
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 81"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Non-functional requirements may be more critical than functional requirements, because if they are not met the system may be useless.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide on non-functional requirements says exactly this. A system with every function but an unusable response time is the example of a system that fails a non-functional requirement and so fails as a whole.",
            "difficulty": "Easy",
            "topic": "Non-functional requirements",
            "source": "Slide 10"
          },
          {
            "id": "TF-002",
            "statement": "Non-functional requirements are classified into three groups: product requirements, organizational requirements and external requirements.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The tree on the slide branches non-functional requirements into product, organizational and external. Product requirements lead to usability, efficiency, reliability and portability, organizational requirements to delivery, implementation and standards, and external requirements to interoperability, ethical and legislative requirements.",
            "difficulty": "Easy",
            "topic": "Types of non-functional requirements",
            "source": "Slide 11"
          },
          {
            "id": "TF-003",
            "statement": "A scenario needs to describe only the normal flow of events.",
            "answer": false,
            "correction": "A scenario should include a description of the starting situation, a description of the normal flow of events, a description of what can go wrong, information about other concurrent activities, and a description of the state when the scenario finishes.",
            "explanation": "A scenario is a structured form of user story, and the lecture lists five things it should include, of which the normal flow is only one.",
            "difficulty": "Medium",
            "topic": "Stories and scenarios",
            "source": "Slide 38"
          },
          {
            "id": "TF-004",
            "statement": "A use case is a kind of scenario included in the UML, which identifies the actors in an interaction and describes the interaction itself.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the lecture's definition. It adds that a set of use cases should describe all possible interactions with the system, that the model is high-level and graphical and supplemented by a more detailed tabular description, and that UML sequence diagrams may be used to add detail by showing the sequence of event processing.",
            "difficulty": "Easy",
            "topic": "Use cases",
            "source": "Slide 65"
          },
          {
            "id": "TF-005",
            "statement": "In the Storm phase of brainstorming, quantity and not quality is the goal and criticism is absolutely forbidden.",
            "answer": true,
            "correction": "N/A",
            "explanation": "These are two of the rules of the Storm. The others are that participants must feel totally free to express any idea and are encouraged to combine or embellish the ideas of others, that unconventional ideas are encouraged, and that a scribe writes down all ideas where everyone can see.",
            "difficulty": "Easy",
            "topic": "Brainstorming",
            "source": "Slide 51"
          },
          {
            "id": "TF-006",
            "statement": "Questionnaires are effective and efficient when stakeholders are not located in one place, but questions can be misinterpreted.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Both statements are on the advantages and disadvantages slide: questionnaires are effective and efficient when stakeholders are not located at one place, and questions can be misinterpreted, which is why other techniques such as interviews can be used as follow-ups.",
            "difficulty": "Easy",
            "topic": "Questionnaires",
            "source": "Slide 56"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the two ways this lecture classifies requirements: functional against non-functional, and user against system.",
            "modelAnswer": "Requirements are the descriptions of the system services and constraints that are generated during the requirements engineering process. The first classification splits them into functional and non-functional. Functional requirements are the specific services or functions the system must provide, the software functionality the developers must build in so that users can accomplish their tasks. Non-functional requirements define system properties and constraints such as performance, reliability, security and usability, they may also cover process requirements such as the platform, the programming language or the development method, and they may be more critical than functional requirements because if they are not met the system may be useless. They are grouped as product, organizational and external requirements. The second classification splits requirements specification into user requirements, which are abstract statements of the services and constraints that are readable by everybody, and system requirements, which are a more detailed description, precise and covering all cases, useful for design and development.",
            "keyPoints": [
              "Functional: the specific services or functions the system must provide.",
              "Non-functional: properties and constraints such as performance, reliability, security and usability, plus process requirements.",
              "Non-functional requirements may be more critical than functional ones.",
              "They are grouped as product, organizational and external.",
              "User requirements are abstract and readable by everybody; system requirements are detailed, precise and cover all cases."
            ],
            "difficulty": "Medium",
            "topic": "Types of requirements",
            "source": "Slides 5 to 12 and 20 to 22"
          },
          {
            "id": "ORAL-002",
            "question": "What is requirements elicitation, what problems does it face, and which techniques does the lecture give for it?",
            "modelAnswer": "Requirements elicitation and analysis, sometimes called requirements elicitation or requirements discovery, involves technical staff working with customers to find out about the application domain, the services that the system should provide and the system's operational constraints. It may involve end-users, managers, engineers involved in maintenance and domain experts, who are the stakeholders. The process runs as a cycle of requirements discovery, requirements classification and organization, requirements prioritization and negotiation, and requirements specification. It faces four problems: stakeholders don't know what they really want, stakeholders express requirements in their own terms, different stakeholders may have conflicting requirements, and the requirements change during the analysis process. The eight techniques the lecture gives are brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, and questionnaire.",
            "keyPoints": [
              "Elicitation is technical staff working with customers to learn the application domain, the services and the operational constraints.",
              "The process cycles through discovery, classification and organization, prioritization and negotiation, and specification.",
              "Four problems: stakeholders don't know what they want, they use their own terms, they conflict, and requirements change during analysis.",
              "Eight techniques: brainstorming, interview, document analysis, interface analysis, ethnography, use cases and scenarios, prototyping, questionnaire."
            ],
            "difficulty": "Medium",
            "topic": "Requirements elicitation",
            "source": "Slides 29 to 32"
          },
          {
            "id": "ORAL-003",
            "question": "How does the lecture turn a goal into a verifiable non-functional requirement?",
            "modelAnswer": "A goal is a general intention of the user, such as ease of use, and it cannot be marked pass or fail. A verifiable non-functional requirement is a statement using some measure that can be objectively tested. The lecture gives the same requirement in both forms: the manager's goal is that the system should be easy to use by medical staff and organized in such a way that user errors are minimized, and the verifiable form is that medical staff shall be able to use all the system functions after four hours of training, and that after this training the average number of errors made by experienced users shall not exceed two per hour of system use. The measures come from the metrics the lecture gives: speed is processed transactions per second and user or event response time, ease of use is training time and number of help frames, reliability is mean time to failure and rate of failure occurrence, and robustness is time to restart after failure, percentage of events causing failure, and probability of data corruption on failure.",
            "keyPoints": [
              "A goal is a general intention such as ease of use and cannot be tested.",
              "A verifiable requirement uses a measure that can be objectively tested.",
              "Example: four hours of training, and no more than two errors per hour.",
              "Metrics: speed, ease of use, reliability and robustness, each with its measures."
            ],
            "difficulty": "Medium",
            "topic": "Goals and verifiable non-functional requirements",
            "source": "Slides 13 and 14"
          },
          {
            "id": "ORAL-004",
            "question": "What are the ways of writing a system requirements specification, and what is the strength and weakness of each?",
            "modelAnswer": "There are four. Natural language is written using numbered sentences in natural language, each sentence expressing one requirement; it is used because it is expressive and universal, which means the requirements can be understood by users and customers. Structured natural language is written in natural language on a standard form or template, where each field provides information about an aspect of the requirement; the freedom of the writer is limited, which works well for some types of requirements such as an embedded control system, but it is sometimes too rigid for writing business system requirements. Graphical notations are graphical models supplemented by text annotations that define the functional requirements, and UML use case and sequence diagrams are commonly used. Mathematical specifications are based on mathematical concepts such as finite-state machines or sets; they are unambiguous, but most customers do not understand a formal specification. The requirements may be part of a contract for the system development, which is why they have to be as complete as possible.",
            "keyPoints": [
              "Four ways: natural language, structured natural language, graphical notations, mathematical specifications.",
              "Natural language: expressive and universal, understood by users and customers.",
              "Structured: limits the writer's freedom, good for embedded control systems, sometimes too rigid for business systems.",
              "Graphical: UML use case and sequence diagrams, supplemented by text.",
              "Mathematical: unambiguous, but most customers do not understand a formal specification.",
              "Requirements may be part of a contract, so completeness matters."
            ],
            "difficulty": "Hard",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 58 to 60"
          },
          {
            "id": "ORAL-005",
            "question": "What is requirements validation, what does it check, and which techniques does it use?",
            "modelAnswer": "Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants, and it is very important because requirements error costs are high. It runs five checks. Validity asks whether the system provides the functions that best support the customer's needs. Consistency asks whether there are any requirements conflicts. Completeness asks whether all functions required by the customer are included. Realism asks whether the requirements can be implemented given the available budget and technology. Verifiability asks whether the requirements can be checked. It uses three techniques: requirements reviews, which are a systematic manual analysis of the requirements; prototyping, which uses an executable model of the system to check the requirements; and test-case generation, which develops tests for the requirements in order to check testability.",
            "keyPoints": [
              "Validation demonstrates that the requirements define the system the customer really wants.",
              "Five checks: validity, consistency, completeness, realism, verifiability.",
              "Three techniques: requirements reviews, prototyping, test-case generation.",
              "Requirements error costs are high, which is why validation matters."
            ],
            "difficulty": "Medium",
            "topic": "Requirements validation",
            "source": "Slides 76 to 78"
          },
          {
            "id": "ORAL-006",
            "question": "What is requirements management, and why does the lecture insist on links between requirements?",
            "modelAnswer": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. New requirements emerge as a system is being developed and after it has gone into use, so the work does not stop when the document is written. You need to keep track of individual requirements and maintain links between dependent requirements so that you can assess the impact of requirements changes: when one requirement changes, the links show which other requirements depend on it and what else has to be revisited. You also need to establish a formal process for making change proposals and linking these to system requirements.",
            "keyPoints": [
              "Requirements management manages changing requirements during requirements engineering and development.",
              "New requirements emerge during development and after the system is in use.",
              "Track individual requirements and the links between dependent ones.",
              "The links let you assess the impact of a change.",
              "A formal process handles change proposals and links them to system requirements."
            ],
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 81"
          }
        ]
      },
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 4,
        "title": "Requirements Engineering",
        "demo": false,
        "source": "questions/software-engineering/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of the following is NOT one of the four generic activities common to all requirements engineering processes?",
            "options": [
              {
                "label": "A",
                "text": "Requirements elicitation and analysis"
              },
              {
                "label": "B",
                "text": "Requirements specification"
              },
              {
                "label": "C",
                "text": "Requirements compilation"
              },
              {
                "label": "D",
                "text": "Requirements management"
              }
            ],
            "answer": "C",
            "explanation": "The slides give four generic activities: requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. Compilation is not one of them.",
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "MCQ-002",
            "question": "User requirements have to be understandable by which readers?",
            "options": [
              {
                "label": "A",
                "text": "End-users and customers who do not have a technical background"
              },
              {
                "label": "B",
                "text": "System test engineers only"
              },
              {
                "label": "C",
                "text": "The development team only"
              },
              {
                "label": "D",
                "text": "The maintenance engineers only"
              }
            ],
            "answer": "A",
            "explanation": "The slides state that user requirements have to be understandable by end-users and customers who do not have a technical background, while system requirements are more detailed and may include more technical information.",
            "difficulty": "Easy",
            "topic": "Requirements specification",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-003",
            "question": "Which notation can reduce the ambiguity in a requirements document but is not understood by most customers?",
            "options": [
              {
                "label": "A",
                "text": "Natural language"
              },
              {
                "label": "B",
                "text": "Structured natural language"
              },
              {
                "label": "C",
                "text": "Mathematical specifications"
              },
              {
                "label": "D",
                "text": "Graphical notations"
              }
            ],
            "answer": "C",
            "explanation": "Mathematical specifications are based on concepts such as finite-state machines or sets. The slides say that although these unambiguous specifications can reduce ambiguity, most customers do not understand a formal specification.",
            "difficulty": "Medium",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slide 5"
          },
          {
            "id": "MCQ-004",
            "question": "A structured specification, where the freedom of the requirements writer is limited, works well for which type of requirements?",
            "options": [
              {
                "label": "A",
                "text": "Business system requirements"
              },
              {
                "label": "B",
                "text": "Requirements for embedded control systems"
              },
              {
                "label": "C",
                "text": "Marketing requirements"
              },
              {
                "label": "D",
                "text": "User interface requirements"
              }
            ],
            "answer": "B",
            "explanation": "The slides say structured specifications work well for some types of requirements, for example requirements for embedded control systems, but are sometimes too rigid for writing business system requirements.",
            "difficulty": "Medium",
            "topic": "Structured specifications",
            "source": "Slide 7"
          },
          {
            "id": "MCQ-005",
            "question": "In a structured specification, what does a pre-condition set out?",
            "options": [
              {
                "label": "A",
                "text": "What must be true before the function is called"
              },
              {
                "label": "B",
                "text": "What is true after the function is called"
              },
              {
                "label": "C",
                "text": "The dose of insulin to be delivered"
              },
              {
                "label": "D",
                "text": "The destination of the output"
              }
            ],
            "answer": "A",
            "explanation": "The slide states that a pre-condition sets out what must be true before the function is called, and a post-condition specifies what is true after the function is called.",
            "difficulty": "Easy",
            "topic": "Structured specification of the insulin pump requirement",
            "source": "Slide 9"
          },
          {
            "id": "MCQ-006",
            "question": "Which statement about the software requirements document is correct?",
            "options": [
              {
                "label": "A",
                "text": "It is a design document that says how the system should do what it does"
              },
              {
                "label": "B",
                "text": "It contains only the user requirements, not the system requirements"
              },
              {
                "label": "C",
                "text": "It is not a design document and should set out what the system should do rather than how"
              },
              {
                "label": "D",
                "text": "It is written only for the customers"
              }
            ],
            "answer": "C",
            "explanation": "The slides say the document is the official statement of what is required of the system developers, it should include both a definition of user requirements and a specification of the system requirements, and it is NOT a design document: as far as possible it should set out WHAT the system should do rather than HOW.",
            "difficulty": "Medium",
            "topic": "The software requirements document",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-007",
            "question": "Which of the following is NOT listed as a user of the requirements document?",
            "options": [
              {
                "label": "A",
                "text": "Customers"
              },
              {
                "label": "B",
                "text": "Managers"
              },
              {
                "label": "C",
                "text": "System test engineers"
              },
              {
                "label": "D",
                "text": "Software vendors"
              }
            ],
            "answer": "D",
            "explanation": "The slides list customers, managers, system engineers, system test engineers and system maintenance engineers. Software vendors are not among them.",
            "difficulty": "Easy",
            "topic": "Users of a requirements document",
            "source": "Slides 13 and 14"
          },
          {
            "id": "MCQ-008",
            "question": "Which requirements check asks whether the requirements can be implemented given the available budget and technology?",
            "options": [
              {
                "label": "A",
                "text": "Validity"
              },
              {
                "label": "B",
                "text": "Consistency"
              },
              {
                "label": "C",
                "text": "Realism"
              },
              {
                "label": "D",
                "text": "Verifiability"
              }
            ],
            "answer": "C",
            "explanation": "The realism check asks: can the requirements be implemented given available budget and technology? Validity asks whether the functions best support the customer's needs, consistency whether requirements conflict, and verifiability whether the requirements can be checked.",
            "difficulty": "Medium",
            "topic": "Requirements checking",
            "source": "Slide 22"
          },
          {
            "id": "MCQ-009",
            "question": "Which requirements validation technique develops tests for requirements in order to check testability?",
            "options": [
              {
                "label": "A",
                "text": "Requirements reviews"
              },
              {
                "label": "B",
                "text": "Prototyping"
              },
              {
                "label": "C",
                "text": "Test-case generation"
              },
              {
                "label": "D",
                "text": "Requirements management"
              }
            ],
            "answer": "C",
            "explanation": "Test-case generation is described as developing tests for requirements to check testability. Requirements reviews are a systematic manual analysis, and prototyping uses an executable model of the system to check requirements.",
            "difficulty": "Easy",
            "topic": "Requirements validation techniques",
            "source": "Slide 23"
          },
          {
            "id": "MCQ-010",
            "question": "What is requirements management concerned with?",
            "options": [
              {
                "label": "A",
                "text": "Writing the requirements document for the first time"
              },
              {
                "label": "B",
                "text": "Managing changing requirements during the requirements engineering process and system development"
              },
              {
                "label": "C",
                "text": "Testing the system against the requirements"
              },
              {
                "label": "D",
                "text": "Designing the system architecture from the requirements"
              }
            ],
            "answer": "B",
            "explanation": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development, keeping track of individual requirements and maintaining links between dependent requirements so that the impact of changes can be assessed.",
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 26"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In practice, requirements engineering is an iterative activity in which the four processes are interleaved.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says exactly this: there are generic activities common to all processes, and in practice requirements engineering is an iterative activity in which these processes are interleaved.",
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "TF-002",
            "statement": "System requirements are less detailed than user requirements.",
            "answer": false,
            "correction": "System requirements are more detailed requirements than user requirements, and may include more technical information.",
            "explanation": "The slides contrast the two: user requirements must be understandable by non-technical readers, while system requirements are more detailed and may include more technical information.",
            "difficulty": "Easy",
            "topic": "Requirements specification",
            "source": "Slide 3"
          },
          {
            "id": "TF-003",
            "statement": "Natural language specification is used because it is expressive and universal.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives exactly this reason, adding that this means the requirements can be understood by users and customers.",
            "difficulty": "Easy",
            "topic": "Natural language specification",
            "source": "Slide 6"
          },
          {
            "id": "TF-004",
            "statement": "The software requirements document should describe how the system will do what it does.",
            "answer": false,
            "correction": "The software requirements document is not a design document: as far as possible it should set out what the system should do rather than how it should do it.",
            "explanation": "The slide is explicit that the document is NOT a design document and that it should state WHAT rather than HOW.",
            "difficulty": "Easy",
            "topic": "The software requirements document",
            "source": "Slide 12"
          },
          {
            "id": "TF-005",
            "statement": "Requirements error costs are low, so requirements validation is optional.",
            "answer": false,
            "correction": "Requirements error costs are high, so validation is very important.",
            "explanation": "The slide gives the cost of requirements errors as the reason that validation matters, not as a reason to skip it.",
            "difficulty": "Easy",
            "topic": "Requirements validation",
            "source": "Slide 21"
          },
          {
            "id": "TF-006",
            "statement": "A requirement that cannot be checked or tested fails the verifiability check.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The verifiability check asks whether the requirements can be checked, and the characteristics of excellent requirements define verifiable as written in a way so that the completed system could be tested against them.",
            "difficulty": "Medium",
            "topic": "Requirements checking",
            "source": "Slides 22 and 24"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What are the four generic activities of requirements engineering, and how do they run in practice?",
            "modelAnswer": "They are requirements elicitation and analysis, requirements specification, requirements validation, and requirements management. They are called generic because they are common to all requirements processes. In practice requirements engineering is an iterative activity in which these processes are interleaved, so the work does not pass through them once in a straight line: what validation finds can send the team back to elicitation, and a change can send it back to specification.",
            "keyPoints": [
              "Four activities: elicitation and analysis, specification, validation, management.",
              "They are common to all processes, which is why they are called generic.",
              "In practice they are interleaved and the activity is iterative."
            ],
            "difficulty": "Easy",
            "topic": "The requirements engineering process",
            "source": "Slide 2"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the difference between user requirements and system requirements, and say why the difference matters.",
            "modelAnswer": "User requirements have to be understandable by end-users and customers who do not have a technical background. System requirements are more detailed requirements and may include more technical information. Both are written into the requirements document, the user requirements as a definition and the system requirements as a specification. The difference matters because the requirements may be part of a contract for the system development, so they have to be as complete as possible while still being readable by the people who are paying for the system.",
            "keyPoints": [
              "User requirements: understandable by non-technical end-users and customers.",
              "System requirements: more detailed, may include technical information.",
              "Both belong in the requirements document.",
              "The document may be part of a contract, so completeness matters."
            ],
            "difficulty": "Medium",
            "topic": "Requirements specification",
            "source": "Slides 3 and 12"
          },
          {
            "id": "ORAL-003",
            "question": "Name the four ways of writing a system requirements specification and give the strength and weakness of each.",
            "modelAnswer": "The four notations are natural language, structured natural language, graphical notations, and mathematical specifications. Natural language uses numbered sentences, each expressing one requirement; it is expressive and universal so users and customers understand it. Structured natural language writes the requirements on a standard form where each field provides information about an aspect of the requirement; the writer's freedom is limited, which suits embedded control systems but is sometimes too rigid for business systems. Graphical notations use models supplemented by text annotations, with UML use case and sequence diagrams commonly used. Mathematical specifications are based on concepts such as finite-state machines or sets; they are unambiguous but most customers do not understand a formal specification.",
            "keyPoints": [
              "Natural language: numbered sentences, expressive and universal.",
              "Structured natural language: standard form, limited freedom, good for embedded control.",
              "Graphical notations: UML use case and sequence diagrams.",
              "Mathematical specifications: unambiguous, but most customers cannot read them."
            ],
            "difficulty": "Medium",
            "topic": "Ways of writing a system requirements specification",
            "source": "Slides 4, 5, 6 and 7"
          },
          {
            "id": "ORAL-004",
            "question": "What is requirements validation, and what are the five checks it involves?",
            "modelAnswer": "Requirements validation is concerned with demonstrating that the requirements define the system that the customer really wants. It matters because requirements error costs are high. The five checks are: validity, does the system provide the functions which best support the customer's needs; consistency, are there any requirements conflicts; completeness, are all functions required by the customer included; realism, can the requirements be implemented given available budget and technology; and verifiability, can the requirements be checked.",
            "keyPoints": [
              "Validation shows the requirements define the system the customer really wants.",
              "Error costs are high, so validation is very important.",
              "Validity, consistency, completeness, realism, verifiability."
            ],
            "difficulty": "Medium",
            "topic": "Requirements validation and checking",
            "source": "Slides 21 and 22"
          },
          {
            "id": "ORAL-005",
            "question": "What is requirements management and why is it needed?",
            "modelAnswer": "Requirements management is the process of managing changing requirements during the requirements engineering process and system development. It is needed because new requirements emerge as a system is being developed and after it has gone into use. It keeps track of individual requirements and maintains links between dependent requirements so that the impact of requirements changes can be assessed, and it establishes a formal process for making change proposals and linking these to system requirements.",
            "keyPoints": [
              "It manages changing requirements during RE and during development.",
              "New requirements emerge during development and after the system is in use.",
              "It tracks individual requirements and the links between dependent ones, to assess impact.",
              "It needs a formal process for change proposals linked to system requirements."
            ],
            "difficulty": "Medium",
            "topic": "Requirements management",
            "source": "Slide 26"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 5,
        "title": "Business models and requirements in context",
        "demo": false,
        "source": "questions/software-engineering/lecture-02.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A business model describes the rationale of how an organization does what?",
            "options": [
              {
                "label": "A",
                "text": "Creates, delivers and captures value"
              },
              {
                "label": "B",
                "text": "Hires, trains and pays its staff"
              },
              {
                "label": "C",
                "text": "Designs, codes and tests its software"
              },
              {
                "label": "D",
                "text": "Buys, stores and ships its inventory"
              }
            ],
            "answer": "A",
            "explanation": "The slide defines a business model as describing the rationale of how an organization creates, delivers and captures value.",
            "difficulty": "Easy",
            "topic": "What a business model is",
            "source": "Slide 3"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT one of the nine building blocks of the Business Model Canvas?",
            "options": [
              {
                "label": "A",
                "text": "Customer segments"
              },
              {
                "label": "B",
                "text": "Value propositions"
              },
              {
                "label": "C",
                "text": "Marketing strategy"
              },
              {
                "label": "D",
                "text": "Cost structure"
              }
            ],
            "answer": "C",
            "explanation": "The nine blocks are customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships and cost structure. Marketing strategy is not one of them.",
            "difficulty": "Easy",
            "topic": "The Business Model Canvas",
            "source": "Slides 4 to 28"
          },
          {
            "id": "MCQ-003",
            "question": "Which statement describes mass marketing on the slides?",
            "options": [
              {
                "label": "A",
                "text": "It designs a separate marketing program for each individual buyer"
              },
              {
                "label": "B",
                "text": "It does not discriminate between different customer segments"
              },
              {
                "label": "C",
                "text": "It targets a segment with extremely defined characteristics and very particular needs"
              },
              {
                "label": "D",
                "text": "It serves different types of user that each need the other"
              }
            ],
            "answer": "B",
            "explanation": "Products and services that target the mass market segment are appealing to a wide cross section of the population and do not discriminate between different customer segments. The separate program for each buyer is the other end of the segmentation scale, and the niche definition belongs to niche marketing.",
            "difficulty": "Medium",
            "topic": "Market segmentation levels",
            "source": "Slides 8 and 9"
          },
          {
            "id": "MCQ-004",
            "question": "Which revenue stream sells continuous or repeated access to a service?",
            "options": [
              {
                "label": "A",
                "text": "Asset sale"
              },
              {
                "label": "B",
                "text": "Usage fee"
              },
              {
                "label": "C",
                "text": "Subscription fees"
              },
              {
                "label": "D",
                "text": "Brokerage fees"
              }
            ],
            "answer": "C",
            "explanation": "Subscription fees are described as continuous or repeated access to a service being sold. An asset sale sells ownership rights of a physical product, a usage fee depends on the amount of use, and a brokerage fee comes from intermediation between two or more parties.",
            "difficulty": "Easy",
            "topic": "Revenue streams",
            "source": "Slides 17 and 18"
          },
          {
            "id": "MCQ-005",
            "question": "Which pricing strategy bases the price on what the product and service is worth to the buyer?",
            "options": [
              {
                "label": "A",
                "text": "Cost-based pricing"
              },
              {
                "label": "B",
                "text": "Value-based pricing"
              },
              {
                "label": "C",
                "text": "Market-based pricing"
              },
              {
                "label": "D",
                "text": "Fixed pricing"
              }
            ],
            "answer": "B",
            "explanation": "Value-based pricing bases your price on what your product and service is worth to the buyer. Cost-based pricing sets the price as a multiple of cost, or cost plus a determined amount, and market-based pricing lets the market determine the price.",
            "difficulty": "Easy",
            "topic": "Pricing strategy",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-006",
            "question": "Which of the following is one of the three key activities named on the slides?",
            "options": [
              {
                "label": "A",
                "text": "Advertising"
              },
              {
                "label": "B",
                "text": "Problem solving"
              },
              {
                "label": "C",
                "text": "Recruitment"
              },
              {
                "label": "D",
                "text": "Auditing"
              }
            ],
            "answer": "B",
            "explanation": "The key activities named are production, problem solving and maintenance.",
            "difficulty": "Easy",
            "topic": "Key activities",
            "source": "Slide 24"
          },
          {
            "id": "MCQ-007",
            "question": "What do context models show?",
            "options": [
              {
                "label": "A",
                "text": "What lies outside the system boundaries"
              },
              {
                "label": "B",
                "text": "The classes that hold the system data"
              },
              {
                "label": "C",
                "text": "The order of messages between objects"
              },
              {
                "label": "D",
                "text": "The cost drivers of the business"
              }
            ],
            "answer": "A",
            "explanation": "Context models are used to illustrate the operational context of a system and show what lies outside the system boundaries. Architectural models show the system and its relationship with other systems.",
            "difficulty": "Easy",
            "topic": "Context models",
            "source": "Slide 43"
          },
          {
            "id": "MCQ-008",
            "question": "Which perspective models the dynamic behaviour of the system and how it responds to events?",
            "options": [
              {
                "label": "A",
                "text": "External perspective"
              },
              {
                "label": "B",
                "text": "Interaction perspective"
              },
              {
                "label": "C",
                "text": "Structural perspective"
              },
              {
                "label": "D",
                "text": "Behavioral perspective"
              }
            ],
            "answer": "D",
            "explanation": "The behavioral perspective models the dynamic behaviour of the system and how it responds to events, using activity diagrams and state machine diagrams. The external perspective models the context, the interaction perspective models interactions, and the structural perspective models the organisation of the system or its data.",
            "difficulty": "Medium",
            "topic": "System perspectives",
            "source": "Slides 37 to 42"
          },
          {
            "id": "MCQ-009",
            "question": "What does an include relationship represent in a use case model?",
            "options": [
              {
                "label": "A",
                "text": "Optional functionality added to a use case when a condition holds"
              },
              {
                "label": "B",
                "text": "A piece of behaviour that is similar across many use cases, broken out as a separate use case that the others include"
              },
              {
                "label": "C",
                "text": "An actor that is another system"
              },
              {
                "label": "D",
                "text": "The order of event processing inside a use case"
              }
            ],
            "answer": "B",
            "explanation": "An include relationship is used when you have a piece of behaviour that is similar across many use cases: you break it out as a separate use case and let the other ones include it. Optional functionality is the extend relationship.",
            "difficulty": "Medium",
            "topic": "Include and extend",
            "source": "Slide 53"
          },
          {
            "id": "MCQ-010",
            "question": "In a sequence diagram, what indicates when an object is performing an action?",
            "options": [
              {
                "label": "A",
                "text": "The lifeline"
              },
              {
                "label": "B",
                "text": "The activation"
              },
              {
                "label": "C",
                "text": "The message arrow"
              },
              {
                "label": "D",
                "text": "The vertical position"
              }
            ],
            "answer": "B",
            "explanation": "Activations indicate when an object is performing an action. Lifelines identify the existence of the object over time, messages indicate the communications between objects, and vertical position signifies sequence.",
            "difficulty": "Medium",
            "topic": "Sequence diagram notation",
            "source": "Slides 58 and 59"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A niche market is a customer segment with extremely defined characteristics and very particular needs.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide defines a niche market in exactly these words, and adds that the value propositions, distribution channels and customer relationships are closely defined according to the preferences of that particular segment.",
            "difficulty": "Easy",
            "topic": "Market segmentation levels",
            "source": "Slide 9"
          },
          {
            "id": "TF-002",
            "statement": "Recurring revenues result from one-time customer payments.",
            "answer": false,
            "correction": "Transaction revenues result from one-time customer payments; recurring revenues result from ongoing payments to deliver a value proposition or provide post-purchase customer support.",
            "explanation": "The slide separates the two types: transaction revenues come from one-time payments, and recurring revenues come from ongoing payments.",
            "difficulty": "Easy",
            "topic": "Revenue streams",
            "source": "Slide 19"
          },
          {
            "id": "TF-003",
            "statement": "Key partnerships are third parties who also perform key activities in order to provide the value proposition.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the slide's definition. The question the block asks is what the company cannot do, so that it can focus on its key activities, and the two reasons given are optimization and economy of scale, and reduction of risk and uncertainty.",
            "difficulty": "Easy",
            "topic": "Key partnerships",
            "source": "Slides 25 and 26"
          },
          {
            "id": "TF-004",
            "statement": "In a use case, the actors may be people or other systems.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that actors in a use case may be people or other systems.",
            "difficulty": "Easy",
            "topic": "Use case modelling",
            "source": "Slide 47"
          },
          {
            "id": "TF-005",
            "statement": "An extend relationship represents functionality that is always performed as part of the extended use case.",
            "answer": false,
            "correction": "An extend relationship represents the extension of the use case to include optional functionality.",
            "explanation": "The slides define extend as the optional part, in contrast with include, which breaks out behaviour that is similar across many use cases.",
            "difficulty": "Medium",
            "topic": "Include and extend",
            "source": "Slide 53"
          },
          {
            "id": "TF-006",
            "statement": "In a sequence diagram, earlier messages appear nearer the top of the diagram.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Vertical position signifies sequence, and the slides state that earlier messages appear nearer the top.",
            "difficulty": "Easy",
            "topic": "Sequence diagram notation",
            "source": "Slide 61"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a business model, and what is the Business Model Canvas used for?",
            "modelAnswer": "A business model describes the rationale of how an organization creates, delivers and captures value. The canvas gives us a common language to describe, challenge, design and invent new business models more systematically. It does that by dividing the model into nine building blocks: customer segments, value propositions, channels, customer relationships, revenue streams, key resources, key activities, key partnerships, and cost structure.",
            "keyPoints": [
              "A business model is the rationale of creating, delivering and capturing value.",
              "The canvas is a common language for describing and inventing business models.",
              "Nine building blocks."
            ],
            "difficulty": "Easy",
            "topic": "What a business model is",
            "source": "Slides 3 and 4"
          },
          {
            "id": "ORAL-002",
            "question": "Explain customer segments and the levels at which market segmentation can be carried out.",
            "modelAnswer": "Customer segments answer who you serve, and the slides name mass market, niche market, segmented, and multi-sided platforms. Segmentation exists because consumers have different needs, and good sellers satisfy them by designing a separate marketing program for each buyer, which is why market segmentation can be carried out at different levels: segments, niches, local areas, individuals and mass marketing. Mass marketing targets products and services that appeal to a wide cross section of the population and do not discriminate between different customer segments, while a niche market is a segment with extremely defined characteristics and very particular needs.",
            "keyPoints": [
              "Customer segments: mass market, niche market, segmented, multi-sided platforms.",
              "Segmentation levels: segments, niches, local areas, individuals, mass marketing.",
              "Mass marketing does not discriminate between segments.",
              "A niche market has extremely defined characteristics and particular needs."
            ],
            "difficulty": "Medium",
            "topic": "Customer segments and market segmentation",
            "source": "Slides 7, 8 and 9"
          },
          {
            "id": "ORAL-003",
            "question": "Name the revenue streams on the slides and the two types of revenue.",
            "modelAnswer": "The revenue streams are asset sale, usage fee, subscription fees, lending, renting or leasing, licensing, brokerage fees, and advertising. An asset sale sells ownership rights of a physical product; a usage fee sells use of a service, with the amount depending on usage; subscription fees sell continuous or repeated access to a service; lending, renting or leasing grants the exclusive right to an asset for a fixed period for a fee; licensing keeps copyright with the content owner while selling licences to third parties; brokerage fees come from an intermediation service performed on behalf of two or more parties; and advertising is based on fees for advertising a product, service or brand. The two types of revenue are transaction revenues, from one-time customer payments, and recurring revenues, from ongoing payments to deliver a value proposition or provide post-purchase support.",
            "keyPoints": [
              "Seven streams: asset sale, usage fee, subscription, lending/renting/leasing, licensing, brokerage fees, advertising.",
              "Transaction revenues: one-time payments.",
              "Recurring revenues: ongoing payments."
            ],
            "difficulty": "Medium",
            "topic": "Revenue streams",
            "source": "Slides 17, 18 and 19"
          },
          {
            "id": "ORAL-004",
            "question": "What is system modelling, and what are the four perspectives?",
            "modelAnswer": "System modelling is the process of developing abstract models of a system, each model presenting a different view or perspective of that system. It has come to mean representing a system using a graphical notation, almost always based on the UML, and it helps the analyst to understand the functionality of the system and is used to communicate with customers. The four perspectives are external, which models the context or environment of the system, using context and architecture models; interaction, which models the interactions between the system and its environment or between components, using use case and sequence models; structural, which models the organisation of the system or the structure of the data it processes, using class diagrams; and behavioral, which models the dynamic behaviour of the system and how it responds to events, using activity and state machine diagrams.",
            "keyPoints": [
              "System modelling develops abstract models, each giving a different view.",
              "It is graphical and UML-based, helps the analyst, and communicates with customers.",
              "External, interaction, structural, behavioral, with the notation for each."
            ],
            "difficulty": "Medium",
            "topic": "System modelling and its perspectives",
            "source": "Slides 36 to 42"
          },
          {
            "id": "ORAL-005",
            "question": "Describe the notation of a sequence diagram.",
            "modelAnswer": "A sequence diagram models the interactions between the actors and the objects within a system, and shows the sequence of interactions that take place during a particular use case. The objects and actors involved are listed along the top of the diagram, with a dotted line drawn vertically from each; that dotted line is the lifeline and it identifies the existence of the object over time. Activations indicate when an object is performing an action, and messages, shown as annotated arrows, indicate the communications between objects. The vertical position signifies sequence, because earlier messages appear nearer the top.",
            "keyPoints": [
              "Actors and objects along the top, each with a lifeline.",
              "Lifelines show existence over time.",
              "Activations show when an object is performing an action.",
              "Messages are annotated arrows; vertical position gives the order."
            ],
            "difficulty": "Medium",
            "topic": "Sequence diagrams",
            "source": "Slides 55 to 61"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 6,
        "title": "Architectural Design",
        "demo": false,
        "source": "questions/software-engineering/lecture-03.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Architectural design is the critical link between design and which other activity?",
            "options": [
              {
                "label": "A",
                "text": "Testing"
              },
              {
                "label": "B",
                "text": "Requirements engineering"
              },
              {
                "label": "C",
                "text": "Maintenance"
              },
              {
                "label": "D",
                "text": "Project management"
              }
            ],
            "answer": "B",
            "explanation": "The slide says architectural design is the critical link between design and requirements engineering, as it identifies the main structural components in a system and the relationships between them.",
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slide 4"
          },
          {
            "id": "MCQ-002",
            "question": "Which of the following is NOT listed as an advantage of an explicit architecture?",
            "options": [
              {
                "label": "A",
                "text": "Stakeholder communication"
              },
              {
                "label": "B",
                "text": "System analysis"
              },
              {
                "label": "C",
                "text": "Large-scale reuse"
              },
              {
                "label": "D",
                "text": "Automatic code generation"
              }
            ],
            "answer": "D",
            "explanation": "The three advantages on the slide are stakeholder communication, system analysis, and large-scale reuse. Automatic code generation is not one of them.",
            "difficulty": "Easy",
            "topic": "Advantages of explicit architecture",
            "source": "Slide 6"
          },
          {
            "id": "MCQ-003",
            "question": "To support performance, what does the slide recommend for the architecture?",
            "options": [
              {
                "label": "A",
                "text": "Localise critical operations and minimise communications, using large rather than fine-grain components"
              },
              {
                "label": "B",
                "text": "Use fine-grain, replaceable components"
              },
              {
                "label": "C",
                "text": "Use a layered architecture with critical assets in the inner layers"
              },
              {
                "label": "D",
                "text": "Include redundant components and mechanisms for fault tolerance"
              }
            ],
            "answer": "A",
            "explanation": "Performance is supported by localising critical operations and minimising communications, and by using large rather than fine-grain components. Fine-grain components support maintainability, inner layers support security, and redundancy supports availability.",
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "MCQ-004",
            "question": "What is the stated disadvantage of the MVC pattern?",
            "options": [
              {
                "label": "A",
                "text": "The data cannot change independently of its representation"
              },
              {
                "label": "B",
                "text": "It can involve additional code and code complexity when the data model and interactions are simple"
              },
              {
                "label": "C",
                "text": "It cannot be used in web-based systems"
              },
              {
                "label": "D",
                "text": "It always requires a separate database server"
              }
            ],
            "answer": "B",
            "explanation": "The disadvantage on the slide is that MVC can involve additional code and code complexity when the data model and interactions are simple. Its advantage is the opposite of option A: it allows the data to change independently of its representation and vice versa.",
            "difficulty": "Medium",
            "topic": "The MVC pattern",
            "source": "Slide 12"
          },
          {
            "id": "MCQ-005",
            "question": "In which pattern do components not interact directly, but only through a central store of data?",
            "options": [
              {
                "label": "A",
                "text": "MVC"
              },
              {
                "label": "B",
                "text": "Layered architecture"
              },
              {
                "label": "C",
                "text": "Repository"
              },
              {
                "label": "D",
                "text": "Pipe and filter"
              }
            ],
            "answer": "C",
            "explanation": "In the repository pattern all data in a system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository.",
            "difficulty": "Easy",
            "topic": "Repository architecture",
            "source": "Slide 22"
          },
          {
            "id": "MCQ-006",
            "question": "For which kind of system is the pipe and filter architecture described as not really suitable?",
            "options": [
              {
                "label": "A",
                "text": "Batch data processing systems"
              },
              {
                "label": "B",
                "text": "Interactive systems"
              },
              {
                "label": "C",
                "text": "Transaction-based data processing systems"
              },
              {
                "label": "D",
                "text": "Compilers"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that the pipe and filter model is not really suitable for interactive systems. It is commonly used in data processing applications, both batch- and transaction-based.",
            "difficulty": "Medium",
            "topic": "Pipe and filter architecture",
            "source": "Slides 29 and 30"
          },
          {
            "id": "MCQ-007",
            "question": "How may transaction processing systems be organized, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "As a pipe and filter architecture, with components for input, processing and output"
              },
              {
                "label": "B",
                "text": "As an MVC architecture only"
              },
              {
                "label": "C",
                "text": "As a repository with no transaction manager"
              },
              {
                "label": "D",
                "text": "As a client-server architecture with no database"
              }
            ],
            "answer": "A",
            "explanation": "The slide says transaction processing systems may be organized as a pipe and filter architecture, with system components responsible for input, processing, and output.",
            "difficulty": "Medium",
            "topic": "Transaction processing systems",
            "source": "Slide 39"
          },
          {
            "id": "MCQ-008",
            "question": "Which of the following is NOT one of the layers the slides list for information systems?",
            "options": [
              {
                "label": "A",
                "text": "The user interface"
              },
              {
                "label": "B",
                "text": "User communications"
              },
              {
                "label": "C",
                "text": "Information retrieval"
              },
              {
                "label": "D",
                "text": "Advertising"
              }
            ],
            "answer": "D",
            "explanation": "The layers listed are the user interface, user communications, information retrieval, and the system database. Advertising is a revenue stream in the business model lecture, not a layer here.",
            "difficulty": "Easy",
            "topic": "Information systems architecture",
            "source": "Slide 42"
          },
          {
            "id": "MCQ-009",
            "question": "In a compiler, which component walks the syntax tree and generates abstract machine code?",
            "options": [
              {
                "label": "A",
                "text": "The lexical analyzer"
              },
              {
                "label": "B",
                "text": "The semantic analyzer"
              },
              {
                "label": "C",
                "text": "The code generator"
              },
              {
                "label": "D",
                "text": "The symbol table"
              }
            ],
            "answer": "C",
            "explanation": "The code generator walks the syntax tree and generates abstract machine code. The lexical analyzer converts tokens to an internal form, the semantic analyzer checks semantic correctness, and the symbol table holds information about names.",
            "difficulty": "Easy",
            "topic": "Compiler components",
            "source": "Slide 50"
          },
          {
            "id": "MCQ-010",
            "question": "What is the stated disadvantage of the client-server pattern?",
            "options": [
              {
                "label": "A",
                "text": "Servers cannot be distributed across a network"
              },
              {
                "label": "B",
                "text": "Each service is a single point of failure, and performance may be unpredictable because it depends on the network"
              },
              {
                "label": "C",
                "text": "General functionality has to be implemented by every client"
              },
              {
                "label": "D",
                "text": "It cannot be used when the load on a system is variable"
              }
            ],
            "answer": "B",
            "explanation": "The disadvantages on the slide are that each service is a single point of failure, so it is susceptible to denial of service attacks or server failure, that performance may be unpredictable because it depends on the network as well as the system, and that there may be management problems if servers are owned by different organizations.",
            "difficulty": "Medium",
            "topic": "Client-server architecture",
            "source": "Slide 27"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The output of the architectural design process is an architectural model that describes how the system is organized as a set of communicating components.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the slide's own statement of what architectural design produces.",
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slide 4"
          },
          {
            "id": "TF-002",
            "statement": "In a layered architecture, a layer provides services to the layer below it.",
            "answer": false,
            "correction": "A layer provides services to the layer above it, so the lowest-level layers represent core services that are likely to be used throughout the system.",
            "explanation": "The direction matters: services go upwards, and the lowest layers hold the core services.",
            "difficulty": "Easy",
            "topic": "Layered architecture",
            "source": "Slide 17"
          },
          {
            "id": "TF-003",
            "statement": "In the repository pattern, the repository is a single point of failure, so problems in the repository affect the whole system.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the first disadvantage listed on the slide, together with the difficulty of distributing the repository across several computers.",
            "difficulty": "Easy",
            "topic": "Repository architecture",
            "source": "Slide 23"
          },
          {
            "id": "TF-004",
            "statement": "An architectural pattern should include information about when it is and when it is not useful.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that patterns should include information about when they are and when they are not useful, and that they may be represented using tabular and graphical descriptions.",
            "difficulty": "Easy",
            "topic": "Architectural patterns",
            "source": "Slide 10"
          },
          {
            "id": "TF-005",
            "statement": "Fine-grain components are recommended when maintainability is the characteristic the architecture must support.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives fine-grain, replaceable components for maintainability, while large rather than fine-grain components are given for performance.",
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "TF-006",
            "statement": "Compilers can be implemented using a composite of a repository and a pipe and filter model.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says alternative architectural patterns may be used in a language processing system, and that compilers can be implemented using a composite of a repository and a pipe and filter model, with the symbol table as a repository for shared data.",
            "difficulty": "Medium",
            "topic": "Compiler architectures",
            "source": "Slide 52"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is architectural design, and what are the advantages of an explicit architecture?",
            "modelAnswer": "Architectural design is concerned with understanding how a software system should be organized and designing the overall structure of that system. It is the critical link between design and requirements engineering, because it identifies the main structural components in a system and the relationships between them, and its output is an architectural model describing the system as a set of communicating components. An explicit architecture gives three advantages: stakeholder communication, because it may be used as a focus of discussion by system stakeholders; system analysis, because it makes it possible to analyse whether the system can meet its non-functional requirements; and large-scale reuse, because the architecture may be reusable across a range of systems and product-line architectures may be developed.",
            "keyPoints": [
              "Architectural design designs the overall structure of the system.",
              "It is the critical link between design and requirements engineering.",
              "Output: an architectural model of communicating components.",
              "Advantages: stakeholder communication, system analysis, large-scale reuse."
            ],
            "difficulty": "Easy",
            "topic": "Architectural design",
            "source": "Slides 4 and 6"
          },
          {
            "id": "ORAL-002",
            "question": "How does the architecture support the non-functional characteristics of a system?",
            "modelAnswer": "The architecture is where the non-functional characteristics are decided. For performance you localise critical operations, minimise communications, and use large rather than fine-grain components. For security you use a layered architecture with critical assets in the inner layers. For safety you localise safety-critical features in a small number of sub-systems. For availability you include redundant components and mechanisms for fault tolerance. For maintainability you use fine-grain, replaceable components. Notice that performance and maintainability pull in opposite directions, which is why the choice has to be made at the architecture rather than everywhere at once.",
            "keyPoints": [
              "Performance: localise critical operations, minimise communications, large components.",
              "Security: layered, critical assets in inner layers.",
              "Safety: localise safety-critical features in a few sub-systems.",
              "Availability: redundancy and fault tolerance.",
              "Maintainability: fine-grain, replaceable components."
            ],
            "difficulty": "Medium",
            "topic": "Architecture and system characteristics",
            "source": "Slide 8"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the MVC pattern: what it separates, when it is used, and its advantages and disadvantages.",
            "modelAnswer": "MVC separates presentation and interaction from the system data. The system is structured into three logical components that interact with each other: the Model manages the system data and the associated operations on that data, the View defines and manages how the data is presented to the user, and the Controller manages user interaction such as key presses and mouse clicks and passes these interactions to the View and the Model. It is used when there are multiple ways to view and interact with data, and also when the future requirements for interaction and presentation of data are unknown. Its advantage is that it allows the data to change independently of its representation and vice versa, and its disadvantage is that it can involve additional code and code complexity when the data model and interactions are simple.",
            "keyPoints": [
              "Separates presentation and interaction from the system data.",
              "Model manages data, View presents it, Controller handles interaction.",
              "Used with multiple views, or when future presentation requirements are unknown.",
              "Advantage: data and representation change independently. Disadvantage: extra code for simple cases."
            ],
            "difficulty": "Medium",
            "topic": "The MVC pattern",
            "source": "Slides 11 and 12"
          },
          {
            "id": "ORAL-004",
            "question": "Compare the repository pattern with the client-server pattern.",
            "modelAnswer": "In a repository architecture all data in the system is managed in a central repository that is accessible to all system components, and components do not interact directly, only through the repository. It is used when large volumes of information are generated that have to be stored for a long time. Its advantages are that components can be independent, changes made by one component can be propagated to all components, and all data can be managed consistently because it is in one place. Its disadvantages are that the repository is a single point of failure, and that distributing the repository across several computers may be difficult. In a client-server architecture the functionality of the system is organized into services, with each service delivered from a separate server, and clients access those servers over a network. It is used when data in a shared database has to be accessed from a range of locations, and because servers can be replicated it may also be used when the load is variable. Its advantage is that servers can be distributed across a network and general functionality can be available to all clients, and its disadvantages are that each service is a single point of failure, performance depends on the network as well as the system, and there may be management problems if servers are owned by different organizations.",
            "keyPoints": [
              "Repository: one central store, components do not talk to each other.",
              "Repository advantages: independence, propagation of changes, consistent data.",
              "Repository disadvantages: single point of failure, hard to distribute.",
              "Client-server: services on servers, clients over a network.",
              "Client-server disadvantages: single point of failure per service, unpredictable performance, ownership problems."
            ],
            "difficulty": "Hard",
            "topic": "Repository and client-server patterns",
            "source": "Slides 22, 23, 26 and 27"
          },
          {
            "id": "ORAL-005",
            "question": "What is the pipe and filter architecture, and what are its advantages and disadvantages?",
            "modelAnswer": "In a pipe and filter architecture, functional transformations process their inputs to produce outputs. Each processing component, a filter, is discrete and carries out one type of data transformation, and the data flows through pipes from one component to another for processing. It is commonly used in data processing applications, both batch- and transaction-based, where inputs are processed in separate stages to generate related outputs, and when the transformations are sequential it is called a batch sequential model. It is not really suitable for interactive systems. Its advantages are that it is easy to understand and supports transformation reuse, its workflow style matches the structure of many business processes, evolution by adding transformations is straightforward, and it can be implemented as either a sequential or a concurrent system. Its disadvantage is that the format for data transfer has to be agreed upon between communicating transformations.",
            "keyPoints": [
              "Filters transform data, pipes carry it between them.",
              "Used in data processing, batch and transaction based.",
              "Not suitable for interactive systems.",
              "Advantages: easy to understand, reuse, matches business workflows, easy to evolve, sequential or concurrent.",
              "Disadvantage: the data format must be agreed between transformations."
            ],
            "difficulty": "Medium",
            "topic": "Pipe and filter architecture",
            "source": "Slides 29, 30 and 31"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 7,
        "title": "Software Testing",
        "demo": false,
        "source": "questions/software-engineering/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Are we building the product right is the question asked by which activity?",
            "options": [
              {
                "label": "A",
                "text": "Verification"
              },
              {
                "label": "B",
                "text": "Validation"
              },
              {
                "label": "C",
                "text": "Debugging"
              },
              {
                "label": "D",
                "text": "Regression testing"
              }
            ],
            "answer": "A",
            "explanation": "Verification asks are we building the product right, and the software should conform to its specification. Validation asks are we building the right product, and the software should do what the user really requires.",
            "difficulty": "Easy",
            "topic": "Verification versus validation",
            "source": "Slide 5"
          },
          {
            "id": "MCQ-002",
            "question": "Which statement about software inspections is correct?",
            "options": [
              {
                "label": "A",
                "text": "They require the system to be executed with test data"
              },
              {
                "label": "B",
                "text": "They are static verification and do not require execution of a system"
              },
              {
                "label": "C",
                "text": "They can only be applied to the source code"
              },
              {
                "label": "D",
                "text": "They cannot discover errors in requirements"
              }
            ],
            "answer": "B",
            "explanation": "Software inspections are concerned with analysis of the static system representation to discover problems, they do not require execution of a system, and they may be applied to any representation of the system, including requirements, design and test data.",
            "difficulty": "Easy",
            "topic": "Software inspections",
            "source": "Slides 6 and 7"
          },
          {
            "id": "MCQ-003",
            "question": "Which of the following can inspections NOT check?",
            "options": [
              {
                "label": "A",
                "text": "Conformance with a specification"
              },
              {
                "label": "B",
                "text": "Non-functional characteristics such as performance and usability"
              },
              {
                "label": "C",
                "text": "Anomalies in the design"
              },
              {
                "label": "D",
                "text": "Defects in the test data"
              }
            ],
            "answer": "B",
            "explanation": "The slide says inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability.",
            "difficulty": "Medium",
            "topic": "Inspections and testing",
            "source": "Slide 9"
          },
          {
            "id": "MCQ-004",
            "question": "According to the definition on the slides, testing is the process of doing what?",
            "options": [
              {
                "label": "A",
                "text": "Executing a program with the intention of finding errors"
              },
              {
                "label": "B",
                "text": "Proving that a program has no errors"
              },
              {
                "label": "C",
                "text": "Reading the program to find anomalies"
              },
              {
                "label": "D",
                "text": "Running the program once to see that it starts"
              }
            ],
            "answer": "A",
            "explanation": "The slide quotes G. Myers: testing is the process of executing a program with the intention of finding errors. Reading the program to find anomalies is inspection, and proving absence of errors is impossible, as Dijkstra's line on the same slide says.",
            "difficulty": "Easy",
            "topic": "Program testing",
            "source": "Slide 11"
          },
          {
            "id": "MCQ-005",
            "question": "What is a test suite?",
            "options": [
              {
                "label": "A",
                "text": "The inputs devised to test a system"
              },
              {
                "label": "B",
                "text": "A set of test cases for a system"
              },
              {
                "label": "C",
                "text": "A story to be tested"
              },
              {
                "label": "D",
                "text": "The expected output of one test"
              }
            ],
            "answer": "B",
            "explanation": "A test suite is a set of test cases for a system. Test data are the inputs devised to test a system, a test scenario is a story to be tested, and a test case is a specification of the inputs and the expected output.",
            "difficulty": "Easy",
            "topic": "Terminology",
            "source": "Slide 13"
          },
          {
            "id": "MCQ-006",
            "question": "Unit testing should focus on testing what?",
            "options": [
              {
                "label": "A",
                "text": "The functionality of objects or methods"
              },
              {
                "label": "B",
                "text": "Component interfaces"
              },
              {
                "label": "C",
                "text": "Component interactions"
              },
              {
                "label": "D",
                "text": "The customer's real requirements"
              }
            ],
            "answer": "A",
            "explanation": "Unit testing should focus on testing the functionality of objects or methods. Component testing focuses on component interfaces, and system testing focuses on component interactions.",
            "difficulty": "Easy",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "MCQ-007",
            "question": "In automated unit testing, when is the test result reported as PASSED?",
            "options": [
              {
                "label": "A",
                "text": "When the test finishes without crashing"
              },
              {
                "label": "B",
                "text": "When the expected output is the same as the actual output"
              },
              {
                "label": "C",
                "text": "When the assertion evaluates to false"
              },
              {
                "label": "D",
                "text": "When the test was written before the code"
              }
            ],
            "answer": "B",
            "explanation": "The slides give two results: PASSED, when the expected output is the same as the actual output, and FAILED, when the expected output is different from the actual output.",
            "difficulty": "Easy",
            "topic": "Automated testing",
            "source": "Slide 20"
          },
          {
            "id": "MCQ-008",
            "question": "Calling a binary search method with a parameter that is an unordered array is given as an example of which interface error?",
            "options": [
              {
                "label": "A",
                "text": "Interface misuse"
              },
              {
                "label": "B",
                "text": "Interface misunderstanding"
              },
              {
                "label": "C",
                "text": "Timing error"
              },
              {
                "label": "D",
                "text": "Parameter interface error"
              }
            ],
            "answer": "B",
            "explanation": "Interface misunderstanding is when a calling component embeds assumptions about the behaviour of the called component which are incorrect, and the slide's example is a binary search method called with an unordered array, where the search would then fail.",
            "difficulty": "Medium",
            "topic": "Interface errors",
            "source": "Slide 28"
          },
          {
            "id": "MCQ-009",
            "question": "In test-driven development, when do you move on to the next increment?",
            "options": [
              {
                "label": "A",
                "text": "When the design for the increment is complete"
              },
              {
                "label": "B",
                "text": "When the code that you have developed passes its test"
              },
              {
                "label": "C",
                "text": "When the whole system has been integrated"
              },
              {
                "label": "D",
                "text": "When the release testing team approves it"
              }
            ],
            "answer": "B",
            "explanation": "You develop code incrementally, along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test.",
            "difficulty": "Easy",
            "topic": "Test-driven development",
            "source": "Slide 32"
          },
          {
            "id": "MCQ-010",
            "question": "What is regression testing?",
            "options": [
              {
                "label": "A",
                "text": "Testing a system for the first time before release"
              },
              {
                "label": "B",
                "text": "Running all your tests after every change, to check that changes have not broken previously working code"
              },
              {
                "label": "C",
                "text": "Testing only the code that was changed"
              },
              {
                "label": "D",
                "text": "Testing the system in the user's own environment"
              }
            ],
            "answer": "B",
            "explanation": "Regression testing is running all your tests after every change, and it checks that changes have not broken previously working code. All tests are rerun every time a change is made, and they must run successfully before the change is committed.",
            "difficulty": "Easy",
            "topic": "Regression testing",
            "source": "Slide 35"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Software inspections do not require execution of a system.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that inspections do not require execution of a system, and that they may be applied to any representation of the system.",
            "difficulty": "Easy",
            "topic": "Software inspections",
            "source": "Slide 7"
          },
          {
            "id": "TF-002",
            "statement": "Inspections and testing are opposing verification techniques, so a project should choose one of them.",
            "answer": false,
            "correction": "Inspections and testing are complementary and not opposing verification techniques, and both should be used during the V&V process.",
            "explanation": "The slide is explicit that the two are complementary, because each covers something the other cannot: inspections reach the documents and the static representation, and testing exercises the running system.",
            "difficulty": "Easy",
            "topic": "Inspections and testing",
            "source": "Slide 9"
          },
          {
            "id": "TF-003",
            "statement": "Testing can show the presence of bugs but never their absence.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is Dijkstra's statement as quoted on the slide, and it is the reason testing is defined by its intention of finding errors rather than by proving correctness.",
            "difficulty": "Easy",
            "topic": "Program testing",
            "source": "Slide 11"
          },
          {
            "id": "TF-004",
            "statement": "Exhaustive testing tries to find all errors by using every possible input.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide defines exhaustive testing as a way of testing which tries to find all errors by using every possible input.",
            "difficulty": "Easy",
            "topic": "Exhaustive testing",
            "source": "Slide 31"
          },
          {
            "id": "TF-005",
            "statement": "Component testing should focus on testing component interactions.",
            "answer": false,
            "correction": "Component testing should focus on testing component interfaces. System testing should focus on testing component interactions.",
            "explanation": "The three levels each have their own focus: unit testing on functionality, component testing on interfaces, and system testing on interactions.",
            "difficulty": "Medium",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "TF-006",
            "statement": "In a manual testing process regression testing is expensive, but with automated testing it is simple and straightforward.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says exactly this, and adds that all tests are rerun every time a change is made and must run successfully before the change is committed.",
            "difficulty": "Easy",
            "topic": "Regression testing",
            "source": "Slide 35"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the difference between verification and validation, and say which is the more general process.",
            "modelAnswer": "Verification asks are we building the product right, and it means the software should conform to its specification. Validation asks are we building the right product, and it means the software should do what the user really requires. Validation is a more general process than verification. Together, verification and validation are intended to show that a system conforms to its specification and meets the requirements of the system customer, and they involve checking and review processes and system testing.",
            "keyPoints": [
              "Verification: are we building the product right, conformance to specification.",
              "Validation: are we building the right product, doing what the user requires.",
              "Validation is the more general process.",
              "V&V shows conformance to specification and meeting the customer's requirements."
            ],
            "difficulty": "Easy",
            "topic": "Verification and validation",
            "source": "Slides 4 and 5"
          },
          {
            "id": "ORAL-002",
            "question": "What are software inspections, and why are inspections and testing both needed?",
            "modelAnswer": "Software inspections involve people examining the source representation with the aim of discovering anomalies and defects. They do not require execution of a system, they may be applied to any representation of the system such as requirements, design or test data, and they are a very effective technique for discovering errors. Both are needed because inspections and testing are complementary and not opposing verification techniques: inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability. So both should be used during the V&V process.",
            "keyPoints": [
              "Inspections: people examine the representation, no execution needed.",
              "They apply to any representation and are very effective for finding errors.",
              "Inspections cannot check the customer's real requirements or non-functional characteristics.",
              "Inspections and testing are complementary; use both."
            ],
            "difficulty": "Medium",
            "topic": "Inspections and testing",
            "source": "Slides 6, 7 and 9"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the three levels of development testing and what each one focuses on.",
            "modelAnswer": "Development testing includes all testing activities carried out by the team developing the system, and it has three levels. Unit testing tests individual components in isolation, and it should focus on testing the functionality of objects or methods. Component testing is where several individual units are integrated to create composite components, and it should focus on testing component interfaces, because software components are often composite components accessed through a defined interface. System testing is where some or all of the components in a system are integrated and the system is tested as a whole, and it should focus on testing component interactions. System testing also differs from component testing because reusable and off-the-shelf components may be integrated at that stage, and because it is a collective rather than an individual process.",
            "keyPoints": [
              "Unit testing: individual components in isolation, functionality of objects or methods.",
              "Component testing: units integrated into components, focus on interfaces.",
              "System testing: the integrated system, focus on component interactions.",
              "System testing can involve bought-in components and is collective."
            ],
            "difficulty": "Medium",
            "topic": "Development testing",
            "source": "Slide 18"
          },
          {
            "id": "ORAL-004",
            "question": "What is test-driven development, and what are its benefits?",
            "modelAnswer": "Test-driven development is an approach to program development in which you inter-leave testing and code development. You develop code incrementally along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test. It was introduced as part of agile methods such as Extreme Programming, but it can also be used in plan-driven development processes. It has four benefits. Code coverage: every code segment written has at least one associated test, and code is tested as it is written so defects are discovered early. Regression testing: a regression test suite is developed incrementally as the program is developed. Simplified debugging: when a test fails it should be obvious where the problem lies, because the newly written code needs to be checked and modified. System documentation: the tests themselves are a form of documentation that describes what the code should be doing.",
            "keyPoints": [
              "Testing and code development are inter-leaved.",
              "Do not move on until the code passes its test.",
              "Benefits: code coverage, regression testing, simplified debugging, system documentation."
            ],
            "difficulty": "Medium",
            "topic": "Test-driven development",
            "source": "Slides 32 and 34"
          },
          {
            "id": "ORAL-005",
            "question": "What is regression testing, and how is debugging different from testing?",
            "modelAnswer": "Regression testing is running all your tests after every change, and it is testing the system to check that changes have not broken previously working code. In a manual testing process it is expensive, but with automated testing it is simple and straightforward: all tests are rerun every time a change is made to the program, and the tests must run successfully before the change is committed. Debugging is a different process from testing. Verification and validation is concerned with establishing the existence of defects in a program, while debugging is concerned with locating and repairing these errors, and it involves formulating a hypothesis about program behaviour and then testing these hypotheses to find the system error.",
            "keyPoints": [
              "Regression testing reruns all tests after every change.",
              "It checks that previously working code has not been broken.",
              "Cheap with automation; tests must pass before a change is committed.",
              "Testing establishes that defects exist; debugging locates and repairs them by testing hypotheses."
            ],
            "difficulty": "Medium",
            "topic": "Regression testing and debugging",
            "source": "Slides 35 and 36"
          }
        ]
      }
    }
  }
});
