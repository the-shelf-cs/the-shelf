/* ==========================================================================
   questions/logic-programming.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/logic-programming/<lecture-id>.md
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
  }
});
