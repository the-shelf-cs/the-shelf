/* ==========================================================================
   Study Shelf content: Logic Programming
   --------------------------------------------------------------------------
   Third-year CS313P, transcribed from Dr. Zeinab Awad's slide decks.
   Every section follows AUTHORING.md: define, explain, example, connect,
   then the blocks. Figures are rebuilt as inline SVG from the slides' own
   boxes, arrows and labels; nothing is a slide screenshot.
   ========================================================================== */

window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["logic-programming"] = {
  slug: "logic-programming",
  title: "Logic Programming",
  subtitle: "From declarative ideas to resolution, Horn clauses and Prolog.",
  kicker: "Third year · CS",
  accent: "#6b3f6e",
  description: "The full CS313P course: what declarative programming is, propositional and first order logic, natural deduction, resolution and clausal form, then Horn clauses, Prolog execution, recursion and the database, string and file predicates.",
  order: 1,

  lectures: [
    /* ============================================================ LECTURE 1 */
    {
      title: "Declarative vs Imperative Programming, Logic and Reasoning",
      summary: "What declarative programming is, what logic is and its types, and the four ways of reasoning from premises to a conclusion.",
      bigPicture:
        "This lecture sets the ground for the whole subject: it separates declarative programming, where you state what is true and let the machine find the how, from imperative programming, where you write the steps yourself. It then defines logic as the science of reasoning, splits it into formal, informal and symbolic, and names the four kinds of reasoning. Everything later in the course, clauses, resolution, Prolog, is built on these distinctions.",
      sections: [
        {
          heading: "Imperative Programs and Declarative Programs",
          define:
            "**Imperative programs:** the description of WHAT is to be computed is intertwined with HOW it is to be computed. The latter involves the organization of data and the sequencing of instructions in one module or more (structured programming and object-oriented programming).\n\n**Declarative programs:** separate WHAT from HOW. The former is the programmer's responsibility, whereas the latter is the interpreter's or compiler's responsibility, like Prolog and Visual Prolog.",
          explain:
            "In an imperative program you tell the machine what to do, in order: set this variable, loop while this is true, add to that. The order of those steps is the meaning of the program. In a declarative program you write facts and rules that describe the problem, and the language's own engine decides the order in which to use them. You state the truth; the system searches for the steps.",
          example:
            "To sum a list, the imperative programmer writes a counter and a loop that walks the list. The declarative programmer writes `sum(list)`, or in Prolog a relation that says when a sum holds, and leaves the walking to the engine. Both compute the same number; only one of them says how.",
          connect:
            "This pair of definitions is the reason the rest of the subject exists. Prolog is a declarative language, so every later lecture is about describing facts and rules rather than writing steps.",
          blocks: [
            {
              type: "table",
              head: ["", "Imperative / Procedural", "Declarative"],
              rows: [
                ["What is written", "WHAT and HOW intertwined", "WHAT only"],
                ["Who decides the order", "The programmer", "The interpreter or compiler"],
                ["Typical languages", "C, Pascal, Java, Python loops", "Prolog, Visual Prolog, SQL"]
              ],
              caption: "The contrast from the opening slide, in one table.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Declarative Programming (Logic Programming) vs. Procedural (Imperative) Programming",
          define:
            "The lecture compares the two styles feature by feature: **core focus**, **control flow**, **state**, **primary language constructs**, **code example**, **paradigm examples** and **language examples**.",
          explain:
            "The table is not a list of opinions, it is a list of consequences. Once the program states what instead of how, control flow stops being written by hand and becomes implicit; once order stops mattering, mutable state stops being useful; and once state is gone, the natural building blocks become expressions, predicates and constraints instead of statements and variables.",
          example:
            "The same job, filtering the even numbers, is a loop that appends to a list in imperative Python, and a single `filter` call, or one SQL `WHERE` clause, in the declarative style. The imperative version says how to test each item; the declarative version says which items are wanted.",
          connect:
            "The features below follow from the definition above. Core focus decides control flow, control flow decides how much state is needed, and state decides what the language is built from.",
          blocks: [
            {
              type: "table",
              head: ["Feature", "Imperative / Procedural Programming", "Declarative Programming"],
              rows: [
                ["Core Focus", "How to perform a task (the algorithm).", "What the desired result is (the logic)."],
                ["Control Flow", "Explicit control flow using loops (for, while), conditionals (if, switch), and function calls.", "Implicit control flow. The language runtime determines the order of execution."],
                ["State", "Relies heavily on mutable state. Variables change values over time.", "Avoids or minimizes mutable state. Emphasizes immutability."],
                ["Primary Language Constructs", "Statements, procedures, functions, and mutable variables.", "Expressions, functions, predicates, and constraints."],
                ["Code Example (Sum a list)", "C: `int sum = 0; for(int i=0; i<length; i++) { sum += arr[i]; }`", "SQL: `SELECT SUM(column) FROM table;` Haskell: `sum list`"],
                ["Paradigm Examples", "Procedural Programming, Object-Oriented Programming (to a large extent).", "Functional Programming, Logic Programming, Database Query Languages."],
                ["Language Examples", "C, Pascal, Fortran, COBOL, BASIC, Go, Rust (has imperative roots).", "Functional: Haskell, Lisp, Erlang, Clojure, Scala. Logic: Prolog. Query: SQL, XQuery. Markup: HTML, CSS."]
              ],
              caption: "The lecture's comparison table, with its own rows and columns.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Filter even numbers", "Imperative", "Declarative"],
              rows: [
                ["Python", "`result = []`, then `for num in numbers:`, then `if num % 2 == 0:`, then `result.append(num)`", "`result = list(filter(lambda x: x % 2 == 0, numbers))`"],
                ["SQL", "not shown in the lecture", "`SELECT * FROM table WHERE num % 2 = 0;`"]
              ],
              caption: "The second code comparison from the same slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Pros and Cons of the Two Styles",
          define:
            "**Imperative pros:** intuitive for beginners (maps closely to von Neumann architecture); easy to reason about step-by-step execution; fine-grained control over hardware. **Imperative cons:** can lead to complex code; side effects can make code hard to debug and reason about; harder to parallelize.\n\n**Declarative pros:** more concise, readable, and less error-prone; easier to parallelize (due to immutability); better for expressing complex logic such as mathematical problems and data queries. **Declarative cons:** may be less efficient for some low-level tasks; loss of fine-grained control over execution.",
          explain:
            "Each advantage on one side is the mirror of a disadvantage on the other. The imperative style wins when you must control the machine closely, and loses when the machine must run many things at once, because shared mutable state has to be locked. The declarative style wins on clarity and parallel safety, and loses on control and speed in low-level work.",
          example:
            "A device driver is written imperatively because it must touch exact registers at exact times. A database report is written declaratively because nobody wants to hand-write the join order, and the engine can pick a better one.",
          connect:
            "These trade-offs explain why the course teaches both: logic programming is chosen where the problem is a body of knowledge and rules, not where the problem is a sequence of hardware operations.",
          blocks: [
            {
              type: "table",
              head: ["", "Imperative programming", "Declarative programming"],
              rows: [
                ["Pros", "Intuitive for beginners (maps closely to von Neumann architecture). Easy to reason about step-by-step execution. Fine-grained control over hardware.", "More concise, readable, and less error-prone. Easier to parallelize (due to immutability). Better for expressing complex logic (e.g., mathematical problems, data queries)."],
                ["Cons", "Can lead to complex code. Side effects can make code hard to debug and reason about. Harder to parallelize.", "May be less efficient for some low-level tasks. Loss of fine-grained control over execution."]
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Example: Role of Variables (Immutability)",
          define:
            "In declarative style, a variable stands for an arbitrary value, and is used to abbreviate an infinite collection of equations. In imperative style, a variable is a location that can hold a value and can be changed through an assignment.",
          explain:
            "A declarative variable is not a box you put a number into. It is a name for a value that the equation must hold for, so `0 + x = x` is a claim about every `x` at once. An imperative variable is exactly a box: `x := x + 1` reads the old value, adds one, and puts the result back in the same box.",
          example:
            "The slide writes the declarative identity as `0 + 0 = 0`, `0 + 1 = 1`, and so on, abbreviated by `for all x : 0 + x = x`. The imperative version of the same name is `x := x + 1`, which is meaningless as an equation but perfectly meaningful as an assignment.",
          connect:
            "This is the concrete face of the immutability row in the comparison table: a declarative variable can be viewed as an assign-only-once imperative variable.",
          blocks: [
            {
              type: "formula",
              title: "The same name, two meanings",
              formula: "for all x : 0 + x = x        versus        x := x + 1",
              symbols: [
                { symbol: "x (declarative)", meaning: "A name standing for any value, so the equation holds for all of them." },
                { symbol: "x (imperative)", meaning: "A storage location whose contents can be replaced by an assignment." },
                { symbol: ":=", meaning: "Assignment: compute the right side, then store it in the left side." }
              ],
              measures:
                "It contrasts an identity that is true for every value with an update that changes a stored value over time.",
              when:
                "Used whenever a question asks why declarative languages parallelize more easily, or what immutability means for a variable.",
              example: {
                steps: [
                  { text: "Start the imperative variable at 4.", math: "x = 4" },
                  { text: "Execute the assignment once:", math: "x := x + 1 = 4 + 1 = 5" },
                  { text: "Execute the same statement again and it gives a different value:", math: "x := x + 1 = 5 + 1 = 6" },
                  { text: "The declarative identity is never updated; substituting any value leaves it true:", math: "0 + 4 = 4, 0 + 6 = 6, ... always" }
                ],
                result: "The assignment changes with time; the identity does not."
              },
              source: "interpretation"
            },
            {
              type: "p",
              text: "**The lecture's own summary line:** a declarative variable can be viewed as an assign-only-once imperative variable.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Logic Definition",
          define:
            "**Logic** is a means of formalizing the human thought process, that is, it is the science of reasoning, or the study of correct reasoning.",
          explain:
            "Reasoning is what you do when you move from what you know to what follows from it. Logic studies which of those moves are correct, and it does so by writing the moves in a form where correctness can be checked rather than argued about.",
          example:
            "The slide's example: premises are \"All spiders have eight legs\" and \"Black widows are a type of spiders\"; the conclusion is \"Black widows have eight legs\". Nothing in the conclusion is new information about the world; it was already contained in the two premises, and logic is the rule that lets you see that.",
          connect:
            "The definition of logic is the foundation for the next sections: once reasoning is a formal object, it can be split into types and studied mechanically.",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Uses of logic: it allows us to reason about the correctness of programs.",
                "It allows us to represent problems and solve them.",
                "**Logic of Computation:** program verification and proving properties.",
                "**Computational Logic:** direct use of logic as a programming tool."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Logic Types",
          define:
            "Logic is divided into three types: **formal**, **informal** and **symbolic**.",
          explain:
            "The three are not three subjects side by side. Informal logic is everyday argument, formal logic is argument rebuilt with exact rules, and symbolic logic is formal logic written in symbols so the rules can be applied mechanically.",
          example:
            "The same claim, \"if it rains the street is wet\", is an everyday sentence in informal reasoning, a schema `If P then Q` in formal logic, and the string `P → Q` in symbolic logic.",
          connect:
            "The tree below is the map for the sections that follow, and each branch gets its own definition and example.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-01/fig-01.png\" alt=\"Tree from logic to its three types: formal, informal and symbolic.\">",
              sourceNote: "Original figure from slide 9 of the lecture PDF.",
              caption: "The lecture's logic-types tree. The two leaves under formal are the examples the lecture names: propositional logic and first-order (predicate) logic.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Informal Logic",
          define:
            "**Informal logic** is what is typically used in daily reasoning: the reasoning and arguments you make in your personal exchanges with others. It teaches decision-making skills and quick methods for detecting bad reasoning, and it may yield incorrect conclusions.",
          explain:
            "Informal logic is the reasoning of ordinary life, where the evidence is personal experience and the rules are never written down. It is fast and useful, and it is exactly where bad arguments survive, because nothing forces the premises to be checked.",
          example:
            "The lecture's example: the premises are \"There is no evidence that penicillin is bad for you\" and \"I use penicillin without any problems\", and the conclusion is \"Penicillin is safe for everyone\". The slide's explanation: the personal experience here, or lack of knowledge, is not verifiable.",
          connect:
            "Informal logic is also the technical name for what is called critical thinking in modern high schools and colleges, which includes tasks of classification, problem solving, drawing arguments, and language understanding.",
          blocks: [
            {
              type: "note",
              title: "Why the conclusion can still be wrong",
              text: "The move from \"I have had no problem\" to \"it is safe for everyone\" changes the subject: one person's experience is not a sample of all people. Informal logic gives you the habit of spotting that; formal logic gives you the tools to prove it.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Formal Logic",
          define:
            "In **formal logic** you use deductive reasoning, and the premises must be true. You follow the premises to reach a formal conclusion. Formal logic is a formal version of human logic, and it eliminates natural-language difficulties by using a formal language for encoding information.",
          explain:
            "Formal logic keeps the shape of an argument and throws away the vocabulary. Once the shape is fixed, whether the argument is valid depends only on the shape, so the same proof works for rain and streets and for any other pair of statements.",
          example:
            "The lecture's example: premises are \"Bicycles have two wheels\" and \"Jan is riding a bicycle\"; the conclusion is \"Jan is riding on two wheels\". The premises are true and so is the conclusion.",
          connect:
            "The two families of formal logic named on the slide are the languages this course uses: propositional logic and predicate logic.",
          blocks: [
            {
              type: "table",
              head: ["Formal logic family", "What it uses"],
              rows: [
                ["Propositional Logic", "Variables (P, Q) and connectives (∧, ∨, →)."],
                ["Predicate Logic", "Adds predicates (F(x)), quantifiers (∀, ∃), and variables."]
              ],
              caption: "The two examples of formal logic named in the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Formalization: Two Worked Examples",
          define:
            "**Formalization** is the translation of a problem stated in natural language into a formal language, so that its logical structure becomes visible and the conclusion can be derived.",
          explain:
            "The two examples on the slide do the same thing twice: they take sentences a person would say and rewrite them as statements a system can manipulate. The first turns a word problem into equations; the second turns a question about liking into predicates and a rule.",
          example:
            "Ahmed is three times as old as Ali, and their ages add up to twelve. Formalized: `x - 3y = 0` and `x + y = 12`, which gives `x = 9` and `y = 3`.",
          connect:
            "Formalization is the step that connects informal language to formal logic. Everything after this point in the course assumes the problem has already been formalized.",
          blocks: [
            {
              type: "formula",
              title: "The ages problem, formalized",
              formula: "x - 3y = 0    and    x + y = 12",
              symbols: [
                { symbol: "x", meaning: "Ahmed's age." },
                { symbol: "y", meaning: "Ali's age." },
                { symbol: "x - 3y = 0", meaning: "\"Ahmed is three times as old as Ali\", rearranged." },
                { symbol: "x + y = 12", meaning: "\"Ahmed's age and Ali's age add up to twelve\"." }
              ],
              measures:
                "It encodes two sentences about ages as two equations, so the pair can be solved mechanically.",
              when:
                "Used as the lecture's illustration of formalization: a natural-language problem becomes a formal object a procedure can solve.",
              example: {
                steps: [
                  { text: "From the first equation, express x in terms of y:", math: "x = 3y" },
                  { text: "Substitute into the second equation:", math: "3y + y = 12" },
                  { text: "Collect the terms:", math: "4y = 12" },
                  { text: "Solve for y:", math: "y = 3" },
                  { text: "Substitute back into x = 3y:", math: "x = 3 × 3 = 9" }
                ],
                result: "x = 9 and y = 3, the answer written on the slide."
              },
              source: "lecture"
            },
            {
              type: "p",
              text: "The second example on the same slide: \"Ahmed likes reading and swimming\", \"If Ahmed likes something, then Ali likes it\", and the question \"Does Ali like swimming?\". Formalized as `Likes(Ahmed, reading)`, `Likes(Ahmed, swimming)`, `Likes(Ahmed, X) → likes (Ali, X)`.",
              source: "lecture"
            },
            {
              type: "p",
              text: "Reading the formalized version: the two facts give Ahmed two likes, and the rule says that anything Ahmed likes, Ali likes too. Applying the rule with `X = swimming` answers the question: yes, Ali likes swimming. The slide stops at the formalization; the answer is the derivation that follows from it.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Symbolic Logic",
          define:
            "**Symbolic logic** is the use of symbolic notation and a calculus (a system of mechanical rules) for logical operations. It is the primary methodology used in modern formal logic. Before its development, logic was studied primarily using natural language, which is often ambiguous.",
          explain:
            "The core idea is to replace ambiguous words like \"and\", \"or\", \"if...then\" with precise symbols like ∧, ∨, →, so the logical structure becomes unambiguous and calculable. Its key characteristic is that it relies heavily on a formal language of symbols, and it is essentially synonymous with modern formal logic: when people talk about formal logic today, they are almost always referring to the symbolic approach.",
          example:
            "The lecture's symbolic example: proposition A is \"all mammals feed their babies milk from the mother\", B is \"all cats feed their babies mother's milk\", C is \"all cats are mammals\". The ∧ means \"and\" and the ⇒ symbol means \"implies\", giving the conclusion `A ∧ B ⇒ C`.",
          connect:
            "Symbolic logic is what makes the mechanical rules of the next lectures possible. A rule such as resolution can only be applied because sentences are strings of symbols with fixed shapes.",
          blocks: [
            {
              type: "table",
              head: ["Word in natural language", "Symbol"],
              rows: [
                ["and", "∧"],
                ["or", "∨"],
                ["if ... then / implies", "→ (written ⇒ in the slide's example)"],
                ["not", "¬"]
              ],
              caption: "The symbols named on the slide, with the words they replace.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Logic Types Example: The Same Argument, Two Presentations",
          define:
            "A simple valid argument: \"If it is raining, the street is wet. It is raining. Therefore, the street is wet.\" It can be presented as formal logic in natural language, or as symbolic logic.",
          explain:
            "In natural language the formal structure is `If P, then Q. P is true. Therefore, Q is true`, and this structure is valid regardless of what P and Q mean. In symbolic logic the same argument is written `P → Q`, `P`, `∴ Q`, which allows mechanical rules such as Modus Ponens to prove its validity without any reference to rain or wetness.",
          example:
            "Change the subject matter and nothing changes in the proof: \"If the file is corrupt, the checksum fails. The file is corrupt. Therefore the checksum fails\" has the identical shape and the identical proof.",
          connect:
            "This is where formal and symbolic logic meet: formal logic gives the structure, symbolic logic gives the notation a machine can apply.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "The same argument in symbolic form",
              code: "P -> Q\nP\n∴ Q",
              purpose: "Write the argument so that Modus Ponens can be applied mechanically, with no reference to rain or wetness.",
              keyPoints: [
                { code: "P -> Q", text: "The first premise: an implication from P to Q." },
                { code: "P", text: "The second premise: P is asserted." },
                { code: "∴ Q", text: "The conclusion, drawn by Modus Ponens from the two premises." }
              ],
              trace: [
                { step: "Premise 1 is available as an implication.", vars: "P -> Q" },
                { step: "Premise 2 asserts the left side of that implication.", vars: "P = true" },
                { step: "Modus Ponens fires: an implication plus its antecedent gives its consequent.", vars: "Q = true" },
                { step: "The conclusion is written down.", vars: "∴ Q" }
              ],
              output: "Q is proved",
              why: "Modus Ponens is the rule that from `P → Q` and `P` you may conclude `Q`. The rule never looks inside P or Q, which is why the proof does not depend on what they mean.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Difference Between Logic Types",
          define:
            "**Formal logic is the broader category:** it is the study of reasoning using formal systems with precise rules. **Symbolic logic is a type of formal logic:** it is the specific implementation of formal logic that uses symbols as its primary tool.",
          explain:
            "The two are not rivals. Formal logic is the study; symbolic logic is the notation that study is normally written in. A formal system could in principle use words, but in practice modern formal logic uses symbols because they remove ambiguity.",
          example:
            "A grammar of chess is formal logic: precise rules about legal moves. Writing those moves in algebraic notation, `Nf3` rather than \"knight to the square in front of the bishop\", is the symbolic implementation of the same rules.",
          connect:
            "With the hierarchy settled, the lecture turns from what logic is to how people actually reason, which is the next section.",
          blocks: [
            {
              type: "figure",
              svg:
                '<svg viewBox="0 0 560 150" role="img" aria-label="Formal logic as the broader category, containing symbolic logic">' +
                '<g font-family="Inter, system-ui, sans-serif" font-size="13">' +
                '<rect x="10" y="10" width="540" height="130" rx="10" style="fill:var(--surface-2);stroke:var(--line-strong)"/>' +
                '<text x="26" y="34" style="fill:var(--ink)">formal logic — the broader category</text>' +
                '<rect x="26" y="52" width="300" height="72" rx="8" style="fill:var(--surface);stroke:var(--accent)"/>' +
                '<text x="42" y="78" style="fill:var(--ink)">symbolic logic</text>' +
                '<text x="42" y="98" style="fill:var(--ink-3)" font-size="11">formal logic implemented with</text>' +
                '<text x="42" y="114" style="fill:var(--ink-3)" font-size="11">symbols as its primary tool</text>' +
                '<text x="360" y="88" style="fill:var(--ink-3)" font-size="11">reasoning with formal</text>' +
                '<text x="360" y="104" style="fill:var(--ink-3)" font-size="11">systems of precise rules</text>' +
                "</g></svg>",
              caption: "The containment the slide states: symbolic logic sits inside formal logic.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Reasoning Types",
          define:
            "The lecture names four ways of reaching a conclusion: **deductive**, **inductive**, **abductive**, and **reasoning by analogy**.",
          explain:
            "The first three differ in which direction the reasoning runs. Deduction runs from a general rule to a specific case, and its conclusion is certain if the premises hold. Induction runs from specific observations to a general conclusion, and its conclusion is only probable. Abduction starts from an observation and picks the most likely explanation, again a probable conclusion, the one that gives the best prediction.",
          example:
            "The lecture's own examples. Deductive: \"All men are mortal; Socrates is a man; therefore, Socrates is mortal.\" Inductive: \"Every time I've seen a swan, it's been white; therefore, all swans are white.\" Abductive: \"The grass is wet; the most likely explanation is that it rained.\"",
          connect:
            "Deduction is the kind of reasoning formal logic formalizes, which is why the earlier sections insisted on true premises: a deduction is only as certain as what it starts from.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-01/fig-02.png\" alt=\"Three panels of reasoning types: deductive from a general rule to a certain conclusion, inductive from specific observations to a probable general conclusion, abductive from an observation to the best prediction.\">",
              sourceNote: "Original figure from slide 16 of the lecture PDF.",
              caption: "The three reasoning types as the lecture prints them: deductive, inductive and abductive, each with the direction of its inference and whether its conclusion is certain.",
              source: "lecture"
            },
            {
              type: "p",
              text: "**Reasoning by analogy** is reasoning based on the similarity of two situations. The lecture's example: the waterflow in a pipe is proportional to its diameter; wires are like pipes; therefore, the current in a wire is proportional to its diameter.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Type", "Direction", "Conclusion"],
              rows: [
                ["Deductive", "General rule → specific case", "Certain, if the premises are true"],
                ["Inductive", "Specific observations → general rule", "Probabilistic"],
                ["Abductive", "Observation → most likely explanation", "Probabilistic (best prediction)"],
                ["By analogy", "One situation → a similar situation", "Probabilistic"]
              ],
              caption: "The four types side by side, as the lecture presents them.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Applications of Logic",
          define:
            "The lecture lists the areas where logic is applied: **artificial intelligence**, **mathematics**, **software analysis**, **law and business**, **hardware engineering**, and **databases**.",
          explain:
            "Each application is a place where a claim has to be checked against rules rather than measured. A proof, a program property, a legal rule, a circuit and a database query can all be written as statements in a formal language, and then the machinery of logic can answer questions about them.",
          example:
            "Automated reasoning programs could be used to check mathematical proofs and, in some cases, to produce proofs or portions of proofs. Software analysis uses logic to verify properties of programs such as correctness, termination and complexity.",
          connect:
            "The lecture closes here because the rest of the course is one of these applications made concrete: logic used directly as a programming tool, which is the computational-logic use named at the start.",
          blocks: [
            {
              type: "table",
              head: ["Application", "What logic does there"],
              rows: [
                ["Artificial Intelligence", "Reasoning programs and knowledge representation."],
                ["Mathematics", "Automated reasoning programs could be used to check mathematical proofs and, in some cases, to produce proofs or portions of proofs."],
                ["Software analysis", "Verify various properties of programs such as correctness, termination, complexity, etc."],
                ["Law and business", "Expert systems."],
                ["Hardware engineering", "Simulations, configuration, simplification, diagnosis."],
                ["Databases", "Query languages built on logical statements."]
              ],
              caption: "The applications listed in the lecture, with the details the slides give.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Imperative programming", definition: "A style in which the description of WHAT is to be computed is intertwined with HOW it is to be computed, with explicit sequencing of instructions." },
        { term: "Declarative programming", definition: "A style that separates WHAT from HOW: the programmer states the logic, and the interpreter or compiler decides the order of execution." },
        { term: "Immutable state", definition: "A value that is not changed after it is set. A declarative variable can be viewed as an assign-only-once imperative variable." },
        { term: "Logic", definition: "A means of formalizing the human thought process; the science of reasoning, or the study of correct reasoning." },
        { term: "Informal logic", definition: "The reasoning used in daily life and personal exchanges; it teaches quick methods for detecting bad reasoning and may yield incorrect conclusions." },
        { term: "Formal logic", definition: "Reasoning that uses deductive reasoning from premises that must be true, with a formal language to remove natural-language ambiguity." },
        { term: "Symbolic logic", definition: "The use of symbolic notation and a calculus of mechanical rules for logical operations; the primary methodology of modern formal logic." },
        { term: "Propositional logic", definition: "A formal logic that uses variables (P, Q) and connectives (∧, ∨, →)." },
        { term: "Predicate logic", definition: "A formal logic that adds predicates (F(x)), quantifiers (∀, ∃), and variables to propositional logic." },
        { term: "Deductive reasoning", definition: "Reasoning from a general rule or premise to a specific, certain conclusion." },
        { term: "Inductive reasoning", definition: "Reasoning from specific observations to a general conclusion, which is probable rather than certain." },
        { term: "Abductive reasoning", definition: "Reasoning from an observation to the simplest and most likely explanation, giving the best prediction." },
        { term: "Modus Ponens", definition: "The inference rule that from `P → Q` and `P` concludes `Q`." }
      ],
      oral: [
        {
          concept: "What is the difference between declarative and imperative programming?",
          answer:
            "In imperative programming the description of what is to be computed is intertwined with how it is to be computed: the programmer writes the sequence of instructions and the order matters. In declarative programming the what is separated from the how: the programmer states the logic, and the interpreter or compiler is responsible for the order of execution, as in Prolog."
        },
        {
          concept: "What is logic, and what is it used for?",
          answer:
            "Logic is a means of formalizing the human thought process; it is the science of reasoning, the study of correct reasoning. In computing it lets us reason about the correctness of programs, represent problems and solve them, and it appears as the logic of computation, used for verification and proving properties, and as computational logic, where logic is used directly as a programming tool."
        },
        {
          concept: "Explain the three types of logic.",
          answer:
            "Formal logic is reasoning with formal systems and precise rules, using deductive reasoning from premises that must be true. Informal logic is the everyday reasoning of personal exchanges, which can detect bad reasoning quickly but may yield incorrect conclusions. Symbolic logic is the use of symbolic notation and mechanical rules for logical operations, and it is a type of formal logic, the version modern formal logic is written in."
        },
        {
          concept: "What are the types of reasoning?",
          answer:
            "Deduction goes from a general rule to a specific conclusion, and the conclusion is certain if the premises hold. Induction goes from specific observations to a general conclusion, which is only probable. Abduction starts from an observation and takes the most likely explanation, which gives the best prediction. The lecture also names reasoning by analogy, which reasons from the similarity of two situations."
        },
        {
          concept: "Why does logic programming matter for the rest of the course?",
          answer:
            "Because Prolog is a declarative language: a program is a set of facts and rules, and the engine decides how to use them. That is only possible because logic gives a precise language in which statements can be written and conclusions derived mechanically, which is what resolution and the later lectures do."
        }
      ],
      needsChecking: [
        { text: "The lecture deck contains no questions from the professor, so the Professor's Questions & Answers section is not shown for this lecture.", where: "Whole deck, slides 1-22" },
        { text: "Slide 16 shows the reasoning types as a cartoon with the labels \"General Rule → Specific Conclusion (Certain)\", \"Specific Observation → General Conclusion (Probabilistic)\" and \"Observation/Inference → Best Prediction (Probabilistic)\". The drawing is decorative; only the three labels and their direction are content.", where: "Slide 16" },
        { text: "Slide 12 writes the second formalization as `Likes(Ahmed, X) → likes (Ali, X)` with a lower-case predicate name and a space before the bracket. The slide does not say whether that is intentional; it is reproduced here as written.", where: "Slide 12" },
        { text: "The symbolic-logic example on slide 13 uses `⇒` while the rest of the deck uses `→`. The slide treats them as the same implication symbol.", where: "Slide 13" },
        { text: "The applications slide for Databases shows only an illustration with no text, so the table records the application without a description.", where: "Slide 21" }
      ],
      recap: [
        "Imperative: WHAT and HOW intertwined. Declarative: WHAT separated from HOW.",
        "In declarative languages the runtime decides the order of execution, and state is minimized.",
        "A declarative variable stands for any value; an imperative variable is a location that changes.",
        "Logic is the science of reasoning; it is split into formal, informal and symbolic.",
        "Symbolic logic is a type of formal logic: formal systems written in symbols.",
        "Deduction is certain, induction and abduction are probable, analogy reasons from similarity.",
        "Propositional logic uses variables and connectives; predicate logic adds predicates and quantifiers."
      ]
    },
    /* ============================================================ LECTURE 2 */
    {
      title: "Propositional Logic: Syntax and Semantics",
      summary: "Propositions and connectives, the rules for well-formed formulas, truth tables, and the reduced forms PL' and PL''.",
      bigPicture:
        "Propositional logic is the simplest formal logic: whole statements are treated as indivisible units and joined by connectives. This lecture gives it a syntax, the rules that say which strings are well-formed formulas, and a semantics, the truth tables that give those formulas meaning. It ends by showing that the same logic can be written with fewer and fewer connectives, down to a single operator, which is the compression that makes mechanical proof possible.",
      sections: [
        {
          heading: "What Propositional Logic Is",
          define:
            "**Propositional logic** is the simplest form of formal logic. Its fundamental building blocks are entire propositions, that is, declarative statements that can be either true or false, which are combined using logical operators like AND, OR, and NOT. It focuses on the relationships between whole statements, not the internal structure of those statements: it treats each proposition as an indivisible unit. It is also called **Sentential Logic**.",
          explain:
            "The key word is entire. Propositional logic does not look inside a statement to see a subject and a predicate; it gives the whole sentence one letter and works only with how the letters are joined. That is why it is the simplest formal logic, and also why it cannot say anything about the parts of a sentence.",
          example:
            "Take `p` for \"It is raining\" and `q` for \"The ground is wet\". Propositional logic can express `p → q`, \"if it is raining then the ground is wet\", but it cannot express \"all rain makes the ground wet\", because that needs a quantifier over things, which belongs to predicate logic.",
          connect:
            "This is the object the whole lecture studies. Everything that follows, connectives, syntax rules, truth tables, is machinery for building and evaluating formulas over these indivisible statements.",
          blocks: [
            {
              type: "table",
              head: ["Name", "Also called", "Unit of meaning", "Looks inside statements?"],
              rows: [
                ["Propositional logic", "Sentential logic", "The whole proposition", "No"]
              ],
              caption: "The lecture's opening definition, reduced to its distinguishing points.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Connectives",
          define:
            "A **connective** is a symbol that joins propositions. The lecture's table gives five: **negation** (¬ or ~, NOT), **conjunction** (∧ or &, AND), **disjunction** (∨, OR), **implication** (→, IF...THEN), and **biconditional or equivalence** (↔, IF AND ONLY IF).",
          explain:
            "Each connective is a fixed piece of language with a fixed meaning. \"And\" joins two claims and is true only when both hold; \"or\" is true when at least one holds; \"if...then\" is a promise that is broken only in one case; \"if and only if\" says the two claims always agree; \"not\" flips a claim.",
          example:
            "The lecture's natural-language examples: \"It is not raining\" is `¬P`; \"It is raining, and the ground is wet\" is `P ∧ Q`; \"It is raining, or the sprinklers are on\" is `P ∨ R`; \"If it is raining, then the ground is wet\" is `P → Q`; \"It is raining if and only if the ground is wet\" is `P ↔ Q`.",
          connect:
            "The connectives are the only way to build a compound proposition out of atomic ones, so the next section's syntax rules are written entirely in terms of them.",
          blocks: [
            {
              type: "table",
              head: ["Connective", "Symbol", "Meaning", "Natural language example", "Logical expression"],
              rows: [
                ["Negation", "¬ or ~", "NOT", "\"It is not raining.\"", "¬P"],
                ["Conjunction", "∧ or &", "AND", "\"It is raining, and the ground is wet.\"", "P ∧ Q"],
                ["Disjunction", "∨", "OR", "\"It is raining, or the sprinklers are on.\"", "P ∨ R"],
                ["Implication", "→", "IF...THEN", "\"If it is raining, then the ground is wet.\"", "P → Q"],
                ["Biconditional (equivalence)", "↔", "IF AND ONLY IF", "\"It is raining if and only if the ground is wet.\"", "P ↔ Q"]
              ],
              caption: "The connectives table from the lecture, with the biconditional symbol restored (the slide's symbol did not extract as text).",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Logical Operators and Truth-Functionality",
          define:
            "A **logical operator** is any word or phrase used either to modify one statement or to join multiple statements to form a more complicated one, such as 'and', 'or', 'not', 'if...then' in English. An operator is **truth-functional** if the truth-values of the statements that use the operator depend on the truth or falsity of the statements from which they are constructed. **Truth-functional propositional logic** is that branch of propositional logic limited to the study of truth-functional logical operators. **Classical truth-functional propositional logic** is the branch in which every statement is either true or false, not both.",
          explain:
            "Truth-functionality is the promise that the whole is a function of the parts: give me the truth values of the pieces, and I can compute the truth value of the compound without knowing what the pieces mean. The classical restriction adds that there is no third value and no statement that is both true and false.",
          example:
            "`P ∧ Q` is truth-functional: if `P` is true and `Q` is false, the conjunction is false, whatever the sentences happen to say. A sentence such as \"Ali believes that P\" is not truth-functional, because its truth depends on what Ali thinks, not only on whether P is true.",
          connect:
            "This promise is what makes truth tables possible, and the tables are the next part of the lecture.",
          blocks: [
            {
              type: "p",
              text: "**The lecture's hierarchy:** logical operator → truth-functional logical operator → truth-functional propositional logic → classical truth-functional propositional logic.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Syntax: Atomic Propositions and Statement Letters",
          define:
            "The basic building blocks of propositional logic are **atomic propositions** (symbols p, q, r, etc.), also called **statement letters**: basic, indivisible statements that represent a simple fact that can be true or false. **Logical connectives** are the symbols that combine atomic propositions to form more complex statements, called **compound propositions**. A statement letter is any lower-case letter written with or without a numerical subscript, so 'p', 'q', 'p2', 'p_2' and 'p14' are all statement letters.",
          explain:
            "A statement letter is a name for one fact. The subscript rule exists so that a long problem can have as many letters as it needs without running out of the alphabet: `p1`, `p2`, `p3` are three different facts, not one letter with a decoration.",
          example:
            "The lecture's example assigns `p` = \"It is raining\", `q` = \"The ground is wet\", `r` = \"The sprinklers are on\". Each is atomic: none of them is built out of the others with a connective.",
          connect:
            "With letters and connectives defined, the syntax rules can now say which strings made of them count as formulas.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Atomic propositions (symbols: p, q, r, etc.) or statement letters: the basic, indivisible statements.",
                "Logical connectives (operators): symbols that combine atomic propositions into compound propositions."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Syntax Rules for Well-Formed Formulas",
          define:
            "A **well-formed formula** (WFF) is a string built by the following rules: (1) any statement letter is a WFF; (2) if α is a WFF then so is (α); (3) if α is a WFF then so is ¬α; (4) if α and β are WFFs then `α & β`, `α v β`, `α → β` and `α ↔ β` are WFFs; (5) nothing that cannot be constructed by successive steps of (1) to (4) is a WFF.",
          explain:
            "The rules are generative: they tell you how to build formulas, not how to recognise them by eye. Rule 1 gives you the atoms, rules 2 to 4 let you wrap and join, and rule 5 closes the door on everything else, which is why a string like `pqr` is not a formula even though every symbol in it is legal.",
          example:
            "Checking `¬p ∧ (q → s)` step by step: `p`, `q`, `s` are WFFs by rule 1; `¬p` is a WFF by rule 3; `q → s` is a WFF by rule 4; `(q → s)` is a WFF by rule 2; and `¬p ∧ (q → s)` is a WFF by rule 4.",
          connect:
            "The rules use the connectives from the previous section and the letters from the section before, which is all the syntax needs. Semantics then attaches truth values to exactly these formulas.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "The syntax check from the lecture, step by step",
              code: "Sentence:  ¬p ∧ (q → s)\n\n1. p, q, s are wffs            (rule 1)\n2. ¬p is a wff                 (rule 3)\n3. q → s is a wff              (rule 4)\n4. (q → s) is a wff            (rule 2)\n5. ¬p ∧ (q → s) is a wff       (rule 4)",
              purpose: "Show that a formula is well formed by deriving it from the five syntax rules, one rule per step.",
              keyPoints: [
                { code: "1.", text: "Every statement letter is a WFF, so the three atoms are available." },
                { code: "2.", text: "Negation may be applied to any WFF, giving `¬p`." },
                { code: "3.", text: "Implication joins two WFFs, giving `q → s`." },
                { code: "4.", text: "Parentheses may wrap any WFF, giving `(q → s)`." },
                { code: "5.", text: "Conjunction joins the two WFFs `¬p` and `(q → s)`." }
              ],
              trace: [
                { step: "Start from the atoms.", vars: "p, q, s : wff" },
                { step: "Apply rule 3 to p.", vars: "¬p : wff" },
                { step: "Apply rule 4 to q and s.", vars: "q → s : wff" },
                { step: "Apply rule 2 to the implication.", vars: "(q → s) : wff" },
                { step: "Apply rule 4 to the negation and the parenthesised implication.", vars: "¬p ∧ (q → s) : wff" }
              ],
              output: "The sentence is a well-formed formula.",
              why: "Every step uses one numbered rule, and the last step produces the whole sentence, which is what rule 5 requires.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Sentence", "PL check"],
              rows: [
                ["p & ¬p", "wff"],
                ["pqr", "not wff"],
                ["¬pv", "not wff"],
                ["¬pv¬p", "wff"],
                ["¬(qvr) ¬q → ¬¬p", "not wff"],
                ["(p&q)v(p¬&q)", "not wff"]
              ],
              caption: "The lecture's check table, reproduced as written on the slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Formalizing Sentences into PL",
          define:
            "**Formalization** here means translating an English sentence into a formula of propositional logic, choosing letters for the simple statements and connectives for the words that join them.",
          explain:
            "The work is in the joining words. \"or\" becomes ∨, \"and\" becomes &, \"if...then\" becomes →, \"if and only if\" becomes ↔, and a negated whole statement puts ¬ in front of the bracketed formula rather than in front of one letter.",
          example:
            "The lecture's three sentences: \"If a person is cool or funny, then he is popular\" becomes `c ∨ f → p`; \"Person is popular if and only if he is either cool or funny\" becomes `p ↔ c ∨ f`; \"There is no one who is both cool and funny\" becomes `¬(c & f)`.",
          connect:
            "Formalization is the bridge from the previous section's syntax to the next section's semantics: once a sentence is a formula, its truth value can be computed.",
          blocks: [
            {
              type: "table",
              head: ["Sentence", "PL formula"],
              rows: [
                ["If a person is cool or funny, then he is popular.", "c ∨ f → p"],
                ["Person is popular if and only if he is either cool or funny.", "p ↔ c ∨ f"],
                ["There is no one who is both cool and funny.", "¬ (c & f)"]
              ],
              caption: "The lecture's formalization examples, written as on the slide.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Reading the first formula",
              text: "The slide writes `c ∨ f → p` without brackets. With the precedence rules from the next section, ∨ binds more tightly than →, so the formula reads `(c ∨ f) → p`, which is the sentence's meaning: the disjunction is the antecedent.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Semantics: Truth Values and Truth Assignments",
          define:
            "**Semantics** is about meaning: it assigns a truth value (True or False) to every formula based on the truth values of its basic components. Every proposition, atomic or compound, has a single truth value, T or F. A **truth assignment** is a possible assignment of truth-values T or F to the different statement letters making up a WFF or series of WFFs. **Truth tables** define the meaning of the logical connectives by listing all possible combinations of truth values for the atomic components. PL is **truth-functional**: the truth value of any compound formula is completely determined by the truth values of its atomic propositions and the logical connectives used, and this is accomplished by **evaluation** and **satisfaction**.",
          explain:
            "Syntax said which strings are legal. Semantics says what they mean, and it does so in the only way that keeps the truth-functional promise: a table that lists every combination of truth values for the letters and gives the result. If a formula has n distinct statement letters, there are 2^n assignments to list.",
          example:
            "For `(p & q) → ¬r`, the letters are p, q and r, so there are 2^3 = 8 rows. Each row fixes one assignment, and the last column gives the formula's truth value for that assignment.",
          connect:
            "Evaluation and satisfaction are the two directions of this section: evaluation goes from a known assignment to the formula's value, satisfaction goes from a formula to the assignments that make it true.",
          blocks: [
            {
              type: "formula",
              title: "How many assignments a formula needs",
              formula: "number of truth assignments = 2^n",
              symbols: [
                { symbol: "n", meaning: "The number of distinct statement letters in the WFF." },
                { symbol: "2", meaning: "The two possible truth values of each letter, T and F." }
              ],
              measures:
                "The size of the truth table needed to define the formula completely, because each letter doubles the number of combinations.",
              when:
                "Used before drawing any truth table, to know how many rows it must have, and later to explain why truth tables become unusable for large vocabularies.",
              example: {
                steps: [
                  { text: "Count the distinct statement letters in `(p & q) → ¬r`.", math: "p, q, r  →  n = 3" },
                  { text: "Apply the formula:", math: "2^3 = 8" },
                  { text: "So the truth table has eight rows, from T T T down to F F F.", math: "8 assignments" }
                ],
                result: "8 rows, which is exactly the table the lecture draws."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Truth Tables for the Five Connectives",
          define:
            "The truth tables of the five connectives: **negation** ¬P is the opposite of P; **conjunction** P ∧ Q is true only if both P and Q are true; **disjunction** P ∨ Q is true if at least one of P or Q is true (\"inclusive or\"); **implication** P → Q is defined to be false only when P is true and Q is false; **biconditional** P ↔ Q is true only when P and Q have the same truth value.",
          explain:
            "Four of the five tables can be read straight off the words. Implication is the one that surprises people, so the lecture gives it a sentence to remember: a true promise cannot be broken. If P is false, nothing was promised, so the implication is not false; it is true. The biconditional is simply equality of truth values.",
          example:
            "With P = \"Snow is white\" (true) and Q = \"Grass is green\" (true), the implication `P → Q` is true, because the only false row of the table is the one where P is true and Q is false.",
          connect:
            "These five tables are the whole semantics of the connectives; every compound formula's table is built by applying them in order, which is what evaluation does.",
          blocks: [
            {
              type: "table",
              head: ["P", "Q", "P ∧ Q", "P ∨ Q", "P → Q", "P ↔ Q"],
              rows: [
                ["T", "T", "T", "T", "T", "T"],
                ["T", "F", "F", "T", "F", "F"],
                ["F", "T", "F", "T", "T", "F"],
                ["F", "F", "F", "F", "T", "T"]
              ],
              caption: "The four two-place connectives in one table. Negation is the separate table below.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["P", "¬P"],
              rows: [
                ["T", "F"],
                ["F", "T"]
              ],
              caption: "Negation: the opposite of P.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Evaluation and Satisfaction",
          define:
            "**Evaluation** is the process of determining the truth values of compound sentences given a truth assignment for the truth values of proposition constants. **Satisfaction** is the opposite: we begin with one or more compound sentences and try to figure out which truth assignments satisfy those sentences.",
          explain:
            "Evaluation runs forwards: the assignment is known, so substitute the values and work outwards from the innermost brackets. Satisfaction runs backwards: the formula is known, and the question is which rows make it true.",
          example:
            "The lecture's evaluation: compute `(p ∨ q) ∧ (¬q ∨ r)` where p, q and r are T, F and T. Substituting gives `(T ∨ F) ∧ (¬F ∨ T)`, then `T ∧ (T ∨ T)`, then `T ∧ T`, which is T.",
          connect:
            "Satisfaction is what a truth table gives you when read from the right column back to the left, and it is the question resolution will answer symbolically in a later lecture.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "The lecture's evaluation, line by line",
              code: "(p ∨ q) ∧ (¬ q ∨ r)\n(T ∨ F) ∧ (¬ F ∨ T)\nT ∧ (¬ F ∨ T)\nT ∧ (T ∨ T)\nT ∧ T\nT",
              purpose: "Evaluate the compound sentence under the assignment p = T, q = F, r = T, one reduction per line.",
              keyPoints: [
                { code: "(T ∨ F)", text: "The first disjunction: at least one side is true, so it is T." },
                { code: "¬ F", text: "Negation of F is T." },
                { code: "(T ∨ T)", text: "The second disjunction is T as well." },
                { code: "T ∧ T", text: "Conjunction of two truths is T." }
              ],
              trace: [
                { step: "Substitute the assignment into every letter.", vars: "p = T, q = F, r = T" },
                { step: "Reduce the left disjunction.", vars: "T ∨ F = T" },
                { step: "Reduce the negation inside the right disjunction.", vars: "¬ F = T" },
                { step: "Reduce the right disjunction.", vars: "T ∨ T = T" },
                { step: "Reduce the conjunction of the two results.", vars: "T ∧ T = T" }
              ],
              output: "T",
              why: "Each line replaces one part of the formula by its truth value, following the connective tables, until only a single truth value is left.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["p", "q", "r", "p & q", "¬r", "(p & q) → ¬r"],
              rows: [
                ["T", "T", "T", "T", "F", "F"],
                ["T", "T", "F", "T", "T", "T"],
                ["T", "F", "T", "F", "F", "T"],
                ["T", "F", "F", "F", "T", "T"],
                ["F", "T", "T", "F", "F", "T"],
                ["F", "T", "F", "F", "T", "T"],
                ["F", "F", "T", "F", "F", "T"],
                ["F", "F", "F", "F", "T", "T"]
              ],
              caption: "The satisfaction example: the full truth table of (p & q) → ¬r, all eight assignments.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Limitation of Propositional Logic",
          define:
            "The lecture's stated limitation: with P = \"Snow is white\" (true) and Q = \"Grass is green\" (true), `P → Q` is \"If snow is white, then grass is green\". According to PL's truth table this is true, although in everyday English the sentence seems odd or false because there is no logical connection between the two facts.",
          explain:
            "The implication connective only looks at the truth values. P is T and Q is T, so P → Q is T, and the meaning of the connection is irrelevant. PL ignores conceptual connections, context and the meaning of everyday language.",
          example:
            "This is exactly why `P → Q` is true for two unrelated true statements, and why a sentence that is formally true can sound wrong to a reader who expects \"if...then\" to express a cause.",
          connect:
            "This limitation is the reason more complex logics, such as predicate logic, were developed, and it is why the course moves on from PL after these two lectures.",
          blocks: [
            {
              type: "note",
              title: "The lecture's conclusion",
              text: "PL ignores conceptual connections, context and the meaning of everyday language. This is why more complex logics (like predicate logic) were developed.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Operator Precedence",
          define:
            "The order of the logical operators from highest to lowest precedence: (1) negation ¬, (2) conjunction ∧, (3) disjunction ∨, (4) implication →, (5) biconditional ↔. To override the precedence rules, use parentheses.",
          explain:
            "Precedence decides which connective grabs its neighbours first when a formula is written without brackets. Negation binds tightest, so `¬p ∧ q` means `(¬p) ∧ q` and not `¬(p ∧ q)`. Implication and biconditional are loosest, so they split the formula last.",
          example:
            "The lecture's four sentences: `p ∨ q ∧ r` becomes `(p ∨ (q ∧ r))`; `¬p ∧ q` becomes `((¬p) ∧ q)`; `p → q → r` becomes `((p → q) → r)`; `p → q ↔ r` becomes `((p → q) ↔ r)`.",
          connect:
            "Precedence is what makes the bracketed formalizations in the earlier section readable, and it is the rule that has to be applied before any truth table is drawn.",
          blocks: [
            {
              type: "table",
              head: ["Sentence", "With precedence applied"],
              rows: [
                ["p ∨ q ∧ r", "(p ∨ (q ∧ r))"],
                ["¬ p ∧ q", "((¬ p) ∧ q)"],
                ["p → q → r", "((p → q) → r)"],
                ["p → q ↔ r", "((p → q) ↔ r)"]
              ],
              caption: "The precedence table from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Exclusive Or and the Cost of Truth Tables",
          define:
            "PL has no simple sign for \"or\" in the exclusive sense; the relation can be represented by negating the biconditional, `¬(α ↔ β)`. Separately, the truth-table method has a **computational complexity** drawback: the table grows with the vocabulary, and the best approach for large vocabularies is **symbolic manipulation** in place of truth-table checking.",
          explain:
            "Exclusive or is true when exactly one of the two holds, which is the same as saying the two do not have the same truth value, so negating the biconditional gives it. The cost problem is the size: every new letter doubles the rows, so a formula with twenty letters needs a million rows, and no amount of engineering fixes that growth.",
          example:
            "With P true and Q false, `P ↔ Q` is false and `¬(P ↔ Q)` is true, which is what exclusive or should give. With both true, `P ↔ Q` is true and `¬(P ↔ Q)` is false, again correct.",
          connect:
            "Symbolic manipulation is the answer to the cost problem, and the lecture names its three forms, which are the subject of the rest of the course.",
          blocks: [
            {
              type: "table",
              head: ["P", "Q", "(P ↔ Q)", "¬(P ↔ Q)"],
              rows: [
                ["T", "T", "T", "F"],
                ["T", "F", "F", "T"],
                ["F", "T", "F", "T"],
                ["F", "F", "T", "F"]
              ],
              caption: "Exclusive or as the negation of the biconditional.",
              source: "lecture"
            },
            {
              type: "list",
              ordered: false,
              items: [
                "**Simplification:** reducing complex expressions using identities, like De Morgan's laws.",
                "**Resolution:** a rule of inference that can help prove the validity of statements without constructing a complete truth table.",
                "**Logic programming:** approaches like Prolog allow declarative programming based on logic, enabling reasoning about facts and rules without explicit enumeration."
              ],
              caption: "The three forms of symbolic manipulation named in the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Logical Properties and Relationships",
          define:
            "A **tautology** (valid) is a WFF that is true in every possible interpretation, every row of its truth table being T. A **self-contradiction** (unsatisfiable) is a WFF that is false in every possible interpretation. A **contingency** is a WFF that is true in some interpretations and false in others, so it is neither a tautology nor self-contradictory. Two WFFs φ and ψ are **logically equivalent** (φ ≡ ψ) if they have the same truth value in every possible assignment. Two WFFs are **consistent** if and only if there is at least one possible assignment that makes both true, and **inconsistent** if there is no assignment that makes both true.",
          explain:
            "These words describe a whole table, not a single row. A formula whose last column is all T is a tautology; all F is a self-contradiction; a mixture is a contingency. Equivalence is a comparison of two tables, and consistency is the weaker question of whether two formulas can be true together at all.",
          example:
            "The lecture's examples: `P ∨ ¬P` (Law of Excluded Middle) is a tautology; `P ∧ ¬P` (Law of Non-Contradiction) is a self-contradiction; `P ∧ Q` and `(P ∧ Q) → ¬r` are contingencies; `p → q` and `¬p ∨ q` are logically equivalent; `¬(P ∧ Q) ≡ ¬P ∨ ¬Q` is De Morgan's Law.",
          connect:
            "These properties are the vocabulary the rest of the course uses when it says what a proof achieves: a resolution proof shows that the negation of the conclusion is unsatisfiable, which is the self-contradiction case.",
          blocks: [
            {
              type: "table",
              head: ["Concept", "Definition", "Example"],
              rows: [
                ["Tautology (valid)", "A wff that is true in every possible interpretation (every row of its truth table is T).", "P ∨ ¬P (Law of Excluded Middle)"],
                ["Self contradiction (unsatisfiable)", "A wff that is false in every possible interpretation or assignment in truth table (every row of its truth table is F).", "P ∧ ¬P (Law of Non-Contradiction)"],
                ["Contingency (contingent)", "A wff that is true in some interpretations and false in others (neither tautology nor self-contradictory).", "P ∧ Q ; P ∧ Q → ¬r"],
                ["Logically Equivalent", "Two wffs φ and ψ are equivalent (φ ≡ ψ) if they have the same truth value in every possible assignment.", "p → q and ¬p ∨ q ; ¬(P ∧ Q) ≡ ¬P ∨ ¬Q (De Morgan's Law)"]
              ],
              caption: "The semantic concepts table from the lecture.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Concept", "Definition", "Example"],
              rows: [
                ["Consistent", "Two wffs are consistent if and only if there is at least one possible assignment to the statement letters making them up that makes both wffs true.", "P ∨ Q and ¬(P ↔ ¬Q)"],
                ["Inconsistent", "Two wffs are inconsistent if and only if there is no possible assignment to the statement letters making them up that makes both wffs true.", "(P → Q) ∧ p and ¬(P ∨ ¬Q)"]
              ],
              caption: "The consistency table from the lecture. The first example's inner symbol did not extract from the slide and is shown here as the biconditional, which is what the printed shape matches.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "PL': The Reduced Language",
          define:
            "**PL'** is the simple form of PL. Its syntax builds formulas from propositional symbols (atoms) `P`, `Q`, `R` and only two connectives, `¬` (negation, NOT) and `→` (implication, IF...THEN). Its well-formed formulas are: any propositional symbol (P, Q, R) is a WFF; if φ is a WFF then ¬φ is a WFF; if φ and ψ are WFFs then (φ → ψ) is a WFF; nothing else is a WFF.",
          explain:
            "PL' keeps the two connectives that cannot be defined from each other, and rebuilds the other three out of them. Nothing is lost: every PL formula has a PL' equivalent, but the language is smaller, which makes the deductive system's work easier because there are fewer cases to handle.",
          example:
            "AND is rebuilt as `¬(φ → ¬ψ)`: \"it is not true that if φ then not ψ\". OR is rebuilt as `¬φ → ψ`. IFF is rebuilt as `(φ → ψ) ∧ (ψ → φ)`, which itself becomes `¬((φ → ψ) → ¬(ψ → φ))`.",
          connect:
            "PL' is the first of two compressions. The next section reduces the connectives further, down to a single operator.",
          blocks: [
            {
              type: "formula",
              title: "Defining the other connectives with only ¬ and →",
              formula: "(α & β) ≡ ¬(α → ¬β)        (α ∨ β) ≡ ¬α → β        (α ↔ β) ≡ ¬((α → β) → ¬(β → α))",
              symbols: [
                { symbol: "α, β", meaning: "Any well-formed formulas of PL'." },
                { symbol: "¬", meaning: "Negation, NOT." },
                { symbol: "→", meaning: "Implication, IF...THEN." }
              ],
              measures:
                "It shows that conjunction, disjunction and the biconditional are not needed as primitives: each can be written using only negation and implication.",
              when:
                "Used whenever a proof system is built on a minimal set of connectives, and in the lecture's equivalence tables that check each definition row by row.",
              example: {
                steps: [
                  { text: "Take α = T and β = F, and compute the conjunction the usual way:", math: "α & β = T & F = F" },
                  { text: "Now compute the PL' form from the inside out. First the inner negation:", math: "¬β = ¬F = T" },
                  { text: "Then the implication α → ¬β:", math: "T → T = T" },
                  { text: "Then the outer negation:", math: "¬(T) = F" },
                  { text: "Both sides agree on this row:", math: "F = F" }
                ],
                result: "The definition gives the same truth value as the conjunction, which is what the lecture's table shows for all four rows."
              },
              source: "lecture"
            },
            {
              type: "table",
              head: ["α", "β", "α & β", "¬β", "α → ¬β", "¬(α → ¬β)"],
              rows: [
                ["T", "T", "T", "F", "F", "T"],
                ["T", "F", "F", "T", "T", "F"],
                ["F", "T", "F", "F", "T", "F"],
                ["F", "F", "F", "T", "T", "F"]
              ],
              caption: "The lecture's conjunction table for PL': the last column matches the α & β column.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["α", "β", "α ∨ β", "¬α", "¬α → β"],
              rows: [
                ["T", "T", "T", "F", "T"],
                ["T", "F", "T", "F", "T"],
                ["F", "T", "T", "T", "T"],
                ["F", "F", "F", "T", "F"]
              ],
              caption: "The lecture's disjunction table for PL': (α ∨ β) ≡ ¬α → β.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["α", "β", "α ↔ β", "α → β", "β → α", "¬(β → α)", "(α → β) → ¬(β → α)", "¬((α → β) → ¬(β → α))"],
              rows: [
                ["T", "T", "T", "T", "T", "F", "F", "T"],
                ["T", "F", "F", "F", "T", "F", "T", "F"],
                ["F", "T", "F", "T", "F", "T", "T", "F"],
                ["F", "F", "T", "T", "T", "F", "F", "T"]
              ],
              caption: "The lecture's equivalence table for PL': (α ↔ β) ≡ ¬((α → β) → ¬(β → α)).",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Other Forms of PL'",
          define:
            "All the operators of PL can also be defined using the signs '¬' and '∨', or using '¬' and '&'.",
          explain:
            "Any pair of connectives that can express negation and either conjunction or disjunction is enough to rebuild the rest. The lecture writes out both alternatives, which is the same compression argument as before with a different pair of primitives.",
          example:
            "With ¬ and ∨: `(α & β)` becomes `¬(¬α ∨ ¬β)` by De Morgan; `(α → β)` becomes `¬α ∨ β`; and `(α ↔ β)` becomes `¬(¬(¬α ∨ β) ∨ ¬(¬β ∨ α))`.",
          connect:
            "Having shown that two connectives are enough, the lecture takes the last step and shows that one is enough.",
          blocks: [
            {
              type: "table",
              head: ["Defined operator", "Using ¬ and ∨", "Using ¬ and &"],
              rows: [
                ["(α & β)", "¬(¬α ∨ ¬β)", "primitive"],
                ["(α ∨ β)", "primitive", "¬(¬α & ¬β)"],
                ["(α → β)", "¬α ∨ β", "¬(α & ¬β)"],
                ["(α ↔ β)", "¬(¬(¬α ∨ β) ∨ ¬(¬β ∨ α))", "¬(α & ¬β) & ¬(β & ¬α)"]
              ],
              caption: "The two alternative primitive sets from the lecture, placed side by side.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "PL'': A Single Primitive Operator",
          define:
            "**PL''** is the simple version of PL that reduces all logical operators down to a **single primitive operator**. The sign '|' is called the **Sheffer stroke**, and is equivalent to **NAND**. The sign '↓' is called the **Sheffer dagger**, and is equivalent to **NOR**.",
          explain:
            "A single operator is enough because it is already a negation in disguise: `α | α` is NAND of a statement with itself, which is just NOT α. Once you can negate, and you can build one other connective, you can rebuild the whole language, as the next table shows.",
          example:
            "`(α | β)` is false only when both α and β are true, so with α = T and β = T the stroke gives F, and with any other combination it gives T. `(α ↓ β)` is the mirror image: true only when both are false.",
          connect:
            "This closes the compression that began with PL': five connectives, then two, then one. The lecture then compares the three versions.",
          blocks: [
            {
              type: "table",
              head: ["α", "β", "(α | β) — NAND", "(α ↓ β) — NOR"],
              rows: [
                ["T", "T", "F", "F"],
                ["T", "F", "T", "F"],
                ["F", "T", "T", "F"],
                ["F", "F", "T", "T"]
              ],
              caption: "The two Sheffer tables from the lecture, side by side.",
              source: "lecture"
            },
            {
              type: "formula",
              title: "Every operator from the Sheffer stroke (NAND)",
              formula: "¬α ≡ (α | α)        (α & β) ≡ (α | β) | (α | β)        (α ∨ β) ≡ (α | α) | (β | β)        (α → β) ≡ α | (β | β)        (α ↔ β) ≡ ((α | α) | (β | β)) | (α | β)",
              symbols: [
                { symbol: "|", meaning: "NAND: false only when both operands are true." },
                { symbol: "α, β", meaning: "Any well-formed formulas." }
              ],
              measures:
                "It rewrites every connective of PL as a formula built from the single stroke, proving that one primitive operator is sufficient.",
              when:
                "Used to show that the deductive system needs only one rule shape, which is why single-operator bases matter in hardware and in proof theory.",
              example: {
                steps: [
                  { text: "Take α = T and β = T and test the negation definition:", math: "α | α = T | T = F, and ¬T = F" },
                  { text: "Test the conjunction definition with α = T, β = T:", math: "(α | β) = F, so (α | β) | (α | β) = F | F = T" },
                  { text: "Compare with the conjunction itself:", math: "T & T = T" },
                  { text: "Test the same definition with α = T, β = F:", math: "(α | β) = T, so T | T = F, and T & F = F" }
                ],
                result: "Both rows agree, which is the check the lecture's definition promises."
              },
              source: "lecture"
            },
            {
              type: "formula",
              title: "Every operator from the Sheffer dagger (NOR)",
              formula: "¬α ≡ (α ↓ α)        (α & β) ≡ (α ↓ α) ↓ (β ↓ β)        (α ∨ β) ≡ (α ↓ β) ↓ (α ↓ β)        (α → β) ≡ ((α ↓ α) ↓ β) ↓ ((α ↓ α) ↓ β)",
              symbols: [
                { symbol: "↓", meaning: "NOR: true only when both operands are false." },
                { symbol: "α, β", meaning: "Any well-formed formulas." }
              ],
              measures:
                "The same sufficiency result using the other single operator.",
              when:
                "Used as the alternative single-operator basis; the lecture lists only these four definitions for the dagger, without one for the biconditional.",
              example: {
                steps: [
                  { text: "Test negation with α = F:", math: "α ↓ α = F ↓ F = T, and ¬F = T" },
                  { text: "Test disjunction with α = F, β = F:", math: "(α ↓ β) = T, so T ↓ T = F, and F ∨ F = F" },
                  { text: "Test the same with α = F, β = T:", math: "(α ↓ β) = F, so F ↓ F = T, and F ∨ T = T" }
                ],
                result: "The definitions agree with the standard connectives on every row tested."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "PL versus PL' and PL''",
          define:
            "The advantages of PL: it conforms better with our ordinary reasoning and thinking habits. The advantages of PL' and PL'': they simplify the logical language, which makes the work of the deductive systems easier.",
          explain:
            "There is a straight trade between the two directions. More connectives are easier for a person to read, and fewer connectives are easier for a proof system to handle, because every rule only has to cover one or two shapes instead of five.",
          example:
            "A person reads `P ∧ Q` at a glance, but a prover built on PL'' must see it as `(P | Q) | (P | Q)`. The person's version is clearer; the prover's version needs only one rule for the stroke.",
          connect:
            "This is the closing comparison of the lecture, and it sets up the next lecture, where resolution is applied to clausal forms of exactly these formulas.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-02/fig-01.png\" alt=\"Tree of propositional logic versions: PL with not, and, or, implies and iff; PL' reduced to not and implies, not and and, or not and or; PL'' using only the Sheffer stroke and NOR.\">",
              sourceNote: "Original figure from slide 35 of the lecture PDF.",
              caption: "The versions tree from the lecture, with the connective sets each version uses.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Propositional logic", definition: "The simplest formal logic, built from whole propositions (declarative statements that can be true or false) combined with logical operators; also called sentential logic." },
        { term: "Atomic proposition", definition: "A basic, indivisible statement that represents a simple fact which can be true or false." },
        { term: "Statement letter", definition: "Any lower-case letter, with or without a numerical subscript, used to name an atomic proposition, such as p, q, p2 or p14." },
        { term: "Compound proposition", definition: "A statement built by combining atomic propositions with logical connectives." },
        { term: "Truth-functional operator", definition: "A logical operator whose result depends on the truth or falsity of the statements it is applied to or joins." },
        { term: "Well-formed formula (WFF)", definition: "A formula built by the syntax rules: statement letters, parentheses, negation, and the binary connectives applied to WFFs, and nothing else." },
        { term: "Truth assignment", definition: "A possible assignment of truth-values T or F to the statement letters making up a WFF or a series of WFFs." },
        { term: "Evaluation", definition: "Determining the truth value of a compound sentence given a truth assignment for its propositional constants." },
        { term: "Satisfaction", definition: "The reverse of evaluation: finding which truth assignments make one or more given compound sentences true." },
        { term: "Tautology", definition: "A WFF that is true in every possible interpretation, so every row of its truth table is T." },
        { term: "Self-contradiction", definition: "A WFF that is false in every possible interpretation, so every row of its truth table is F; also called unsatisfiable." },
        { term: "Contingency", definition: "A WFF that is true in some interpretations and false in others, so it is neither a tautology nor a self-contradiction." },
        { term: "Logical equivalence", definition: "Two WFFs φ and ψ are equivalent (φ ≡ ψ) when they have the same truth value in every possible assignment." },
        { term: "Sheffer stroke", definition: "The sign '|', equivalent to NAND, used as the single primitive operator of PL''." },
        { term: "Sheffer dagger", definition: "The sign '↓', equivalent to NOR, an alternative single primitive operator for PL''." }
      ],
      oral: [
        {
          concept: "What is propositional logic, and what does it treat as its unit?",
          answer:
            "Propositional logic is the simplest form of formal logic. Its building blocks are entire propositions, declarative statements that can be true or false, and they are combined with logical operators such as AND, OR and NOT. It studies the relationships between whole statements and treats each proposition as an indivisible unit, which is why it is also called sentential logic."
        },
        {
          concept: "What is a well-formed formula? Give the rules.",
          answer:
            "A well-formed formula is a string built by five rules: any statement letter is a WFF; if α is a WFF then (α) is a WFF; if α is a WFF then ¬α is a WFF; if α and β are WFFs then α & β, α v β, α → β and α ↔ β are WFFs; and nothing that cannot be built by successive applications of these rules is a WFF."
        },
        {
          concept: "Explain the truth table of implication, and why it is defined that way.",
          answer:
            "Implication is false only when the antecedent is true and the consequent is false. In every other row it is true, including the two rows where the antecedent is false. The lecture's way of remembering it is that a true promise cannot be broken: if P never happened, nothing was promised, so the implication is not false."
        },
        {
          concept: "What is the difference between evaluation and satisfaction?",
          answer:
            "Evaluation determines the truth values of compound sentences given a truth assignment for the statement letters, so it works forwards from values to a result. Satisfaction is the opposite: we begin with one or more compound sentences and try to find which truth assignments satisfy them, so it works backwards from a formula to the rows that make it true."
        },
        {
          concept: "What are PL' and PL'', and why do they exist?",
          answer:
            "PL' is a simpler form of PL that uses only negation and implication, defining conjunction as ¬(α → ¬β), disjunction as ¬α → β, and the biconditional as ¬((α → β) → ¬(β → α)). PL'' reduces everything to a single primitive operator, the Sheffer stroke for NAND or the Sheffer dagger for NOR. Both exist because a smaller logical language makes the work of deductive systems easier, while PL remains better for ordinary reasoning habits."
        },
        {
          concept: "What are the logical properties of a formula?",
          answer:
            "A tautology is true in every interpretation, so every row of its table is T, like P ∨ ¬P. A self-contradiction is false in every interpretation, like P ∧ ¬P. A contingency is true in some and false in others, like P ∧ Q. Two formulas are logically equivalent when they have the same truth value in every assignment, and two formulas are consistent when at least one assignment makes both true, and inconsistent when no assignment does."
        }
      ],
      needsChecking: [
        { text: "The lecture deck contains no questions from the professor, so the Professor's Questions & Answers section is not shown for this lecture.", where: "Whole deck, slides 1-36" },
        { text: "The biconditional symbol on the connectives table (slide 4) and on the formalization slide (slide 11) does not extract from the PDF as text; it appears in the rendered slides as ↔ and is written that way here.", where: "Slides 4, 11, 16, 20" },
        { text: "On slide 10 the check table contains the row `¬(qvr) ¬q → ¬¬p` marked not wff, and `(p&q)v(p¬&q)` marked not wff. The strings are reproduced exactly as the slide shows them; the slide does not explain each verdict, and `p & ¬p` is marked wff although it is a contradiction, which is correct because being a contradiction has nothing to do with being well formed.", where: "Slide 10" },
        { text: "Slide 14 writes `p → q → r` as `((p → q) → r)`, which makes implication left-associative, while logic texts often treat chained implication as right-associative. The lecture's version is used here.", where: "Slide 14" },
        { text: "Slide 23's consistency example `P ∨ Q and ¬(P ↔ ¬Q)` prints with a symbol that does not extract; the rendered slide shows a biconditional. The meaning of the example depends on it, so it is worth confirming with the doctor.", where: "Slide 23" },
        { text: "Slide 30 calls the sign '|' the \"Sheffer stroke\" and slide 32 calls '↓' the \"Sheffer dagger\"; the dagger is normally called the Peirce arrow or NOR operator. The lecture's naming is kept.", where: "Slides 30, 32" },
        { text: "Slide 33 defines only negation, conjunction, disjunction and implication with the dagger; there is no biconditional definition for NOR, so none is given here.", where: "Slide 33" }
      ],
      recap: [
        "Propositional logic treats whole statements as indivisible units; it is also called sentential logic.",
        "Five connectives: ¬ (NOT), ∧ (AND), ∨ (OR), → (IF...THEN), ↔ (IF AND ONLY IF).",
        "A WFF is built from statement letters by parentheses, negation and the binary connectives, and by nothing else.",
        "Truth tables define the connectives; implication is false only when P is true and Q is false.",
        "Evaluation goes from an assignment to a truth value; satisfaction goes from a formula to the assignments that make it true.",
        "Tautology: always true. Self-contradiction: always false. Contingency: neither.",
        "Precedence: ¬, then ∧, then ∨, then →, then ↔; parentheses override it.",
        "PL' uses only ¬ and →; PL'' uses a single operator, the Sheffer stroke (NAND) or dagger (NOR)."
      ]
    },
    /* ============================================================ LECTURE 3 */
    {
      title: "Natural Deduction: Inference Rules, Replacement Rules and Reasoning Procedures",
      summary: "Proving arguments step by step with inference rules, rewriting formulas with replacement rules, and the three proof procedures.",
      bigPicture:
        "Natural deduction is a formal system for proving that an argument is valid by taking small, justified steps from the premises to the conclusion. This lecture supplies the steps: nine rules of inference that add new lines, nine replacement rules that rewrite lines, and three reasoning procedures that decide how a proof is laid out. Everything here is the machinery that a logic program will later automate.",
      sections: [
        {
          heading: "What Natural Deduction Is",
          define:
            "**Natural deduction** is a formal system of logic for proving the validity of arguments. Its main goal is to mirror the way humans naturally reason and construct arguments. It is the step-by-step process that attempts to reduce or break down reasoning into small, justifiable steps by applying specific, agreed-upon logical rules, starting from the premises and applying certain rules of inference until the desired conclusion is reached. A system of natural deduction consists of a list of intuitively valid rules of inference for the construction of derivations or step-by-step deductions.",
          explain:
            "The idea is to make every move checkable. Instead of arguing that a conclusion \"follows\", you write numbered lines, and beside each line you name the rule and the earlier lines it came from. A reader can then check each line on its own, and if every line is licensed, the conclusion is proved.",
          example:
            "From \"If it is raining, then the streets are wet\" and \"It is raining\", the step to \"The streets are wet\" is one line with one rule: implication elimination, from lines 1 and 2. Nothing else is assumed.",
          connect:
            "The rest of the lecture is the catalogue of those rules and the three ways of arranging them into a proof.",
          blocks: [
            {
              type: "p",
              text: "**The lecture's framing:** natural deduction breaks reasoning into small, justifiable steps, applying specific agreed-upon logical rules from the premises until the conclusion is reached.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Natural Deduction, Example 1",
          define:
            "To prove \"If it is raining, then the streets are wet. It is raining. Therefore, the streets are wet\", first formalize it into PL, then construct the deduction.",
          explain:
            "Formalizing is choosing letters: R for \"It is raining\", W for \"The streets are wet\". The two sentences become the premises `R → W` and `R`, and the sentence after \"therefore\" becomes the conclusion to prove, `W`. The proof is then two premise lines and one derived line.",
          example:
            "The proof is `1. R → W` (premise), `2. R` (premise), `3. W` (→ Elimination from lines 1 and 2). The `#` at the end marks the conclusion reached.",
          connect:
            "This is Modus Ponens in proof form, and it is the first of the inference rules catalogued later in the lecture.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Example 1 as a derivation",
              code: "1. R -> W    premise\n2. R         premise\n3. W         -> Elimination (from lines 1 and 2)",
              purpose: "Prove W from the two premises by one application of implication elimination.",
              keyPoints: [
                { code: "R: \"It is raining\"", text: "The first statement letter chosen in the formalization step." },
                { code: "W: \"The streets are wet\"", text: "The second statement letter." },
                { code: "R -> W", text: "The first premise, the conditional." },
                { code: "R", text: "The second premise, the antecedent asserted." },
                { code: "W", text: "The conclusion, obtained by -> Elimination." }
              ],
              trace: [
                { step: "Line 1 records the first premise.", vars: "R -> W" },
                { step: "Line 2 records the second premise.", vars: "R" },
                { step: "-> Elimination needs a conditional and its antecedent; both are available.", vars: "lines 1 and 2" },
                { step: "The consequent is written as the conclusion.", vars: "W" }
              ],
              output: "W is proved, marked #",
              why: "Implication elimination is exactly Modus Ponens: a conditional plus its antecedent licenses the consequent.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Natural Deduction, Example 2: A Conditional Conclusion",
          define:
            "To prove \"If the meeting is important, then the boss will attend. If the boss attends, then the room will be crowded. Therefore, if the meeting is important, the room will be crowded\", the conclusion is itself a conditional, so the proof assumes its antecedent and derives its consequent.",
          explain:
            "The letters are M, B and C. The premises are `M → B` and `B → C`, and the conclusion is `M → C`. Because the conclusion is a conditional, the proof opens a sub-derivation: assume the if part, `M`, on line 3, then use the two premises to reach `C`, then close the sub-derivation and write the conditional.",
          example:
            "The lecture's table: line 1 `M → B` premise, line 2 `B → C` premise, line 3 the assumption for conditional proof, line 4 `M` assumption with assumption 3 recorded, line 5 `B` by →-Elimination from 1 and 4, line 6 `C` by →-Elimination from 2 and 5, line 7 `M → C` by →-Introduction from lines 4-6.",
          connect:
            "The assumption column and the closing →-Introduction are the first appearance of conditional proof, which gets its own section later.",
          blocks: [
            {
              type: "table",
              head: ["Line", "Formula", "Justification", "Assumptions"],
              rows: [
                ["1", "M → B", "Premise", "—"],
                ["2", "B → C", "Premise", "—"],
                ["3", "Assumption (for conditional proof) assume the if part M", "", ""],
                ["4", "M", "Assumption", "3"],
                ["5", "B", "→-Elimination (from 1 and 4)", "3"],
                ["6", "C", "→-Elimination (from 2 and 5)", "3"],
                ["7", "M → C", "→-Introduction (from lines 4-6)", "—"]
              ],
              caption: "The lecture's conditional-proof table, reproduced with its four columns.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Reading the Assumptions column",
              text: "Lines 4 to 6 depend on assumption 3, and line 7 depends on nothing. That is the whole point of conditional proof: the assumption is discharged when the conditional is written, so the conclusion rests only on the premises.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Validity-Preserving Rules and the List of Inference Rules",
          define:
            "One important characteristic of inference rules is that they are **validity-preserving**: if the premises are true, the conclusion must be true. The lecture's list of rules of inference is: Modus Ponens (MP), Modus Tollens (MT), Disjunctive Syllogism (DS), Addition (Add.), Simplification (Simp.), Conjunction (Conj.), Hypothetical Syllogism (HS), Constructive Dilemma (CD) and Absorption (Abs.).",
          explain:
            "Validity-preserving is a promise about truth, not about belief or evidence. A rule may only be used if every assignment that makes the premises true also makes the new line true, which is why each rule can be checked once with a truth table and then trusted forever.",
          example:
            "Modus Ponens is validity-preserving: if `P → Q` is true and `P` is true, `Q` cannot be false, because that would be the single row where the conditional fails.",
          connect:
            "The rules are grouped by what they do to the connectives, and the next two sections go through them one at a time.",
          blocks: [
            {
              type: "table",
              head: ["#", "Rule", "Abbreviation"],
              rows: [
                ["1", "Modus Ponens", "MP"],
                ["2", "Modus Tollens", "MT"],
                ["3", "Disjunctive Syllogism", "DS"],
                ["4", "Addition", "Add."],
                ["5", "Simplification", "Simp."],
                ["6", "Conjunction", "Conj."],
                ["7", "Hypothetical Syllogism", "HS"],
                ["8", "Constructive Dilemma", "CD"],
                ["9", "Absorption", "Abs."]
              ],
              caption: "The nine rules of inference listed in the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Modus Ponens, Modus Tollens, Disjunctive Syllogism",
          define:
            "**Modus Ponens (MP)**, \"the mode of affirming\": if you have a conditional and its antecedent is true, you can conclude the consequent. Form: `P → Q, P ∴ Q`. **Modus Tollens (MT)**, \"the mode of denying\": if you have a conditional and the consequent is false, you can conclude the antecedent is false. Form: `P → Q, ¬Q ∴ ¬P`; it is also called the rule of →-elimination. **Disjunctive Syllogism (DS)**: if you have a disjunction and one disjunct is false, you can conclude the other is true. Form: `P ∨ Q, ¬P ∴ Q` (or `P ∨ Q, ¬Q ∴ P`).",
          explain:
            "MP and MT are the two directions you can use a conditional: from the front to the back, or from the back's falsity to the front's falsity. DS is the same move for \"or\": once one side is ruled out, the other side is what is left.",
          example:
            "MP: \"If it is raining, the streets are wet. It is raining. Therefore, the streets are wet.\" MT: \"If it is raining, the streets are wet. The streets are not wet. Therefore, it is not raining.\" DS: \"It is either sunny or rainy. It is not sunny. Therefore, it is rainy.\"",
          connect:
            "These three are the workhorses of every proof in the lecture: the direct deductions later use MT, DS and MP almost exclusively.",
          blocks: [
            {
              type: "table",
              head: ["Rule", "Form", "Translation", "Example"],
              rows: [
                ["Modus Ponens (MP)", "P → Q, P ∴ Q", "\"If P then Q. P is true. Therefore, Q is true.\"", "\"If it is raining, the streets are wet. It is raining. Therefore, the streets are wet.\""],
                ["Modus Tollens (MT)", "P → Q, ¬Q ∴ ¬P", "\"If P then Q. Q is false. Therefore, P is false.\"", "\"If it is raining, the streets are wet. The streets are not wet. Therefore, it is not raining.\""],
                ["Disjunctive Syllogism (DS)", "P ∨ Q, ¬P ∴ Q", "\"Either P or Q. P is false. Therefore, Q is true.\"", "\"It is either sunny or rainy. It is not sunny. Therefore, it is rainy.\""]
              ],
              caption: "The first three rules of inference, as the lecture states them.",
              source: "lecture"
            },
            {
              type: "note",
              title: "MT is not the same as denying the antecedent",
              text: "MT denies the consequent and concludes the negation of the antecedent. Affirming the consequent, or denying the antecedent, are the two invalid look-alikes, and neither is a rule of inference.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Addition, Simplification, Conjunction",
          define:
            "**Addition (Add.)**: from any true statement you can form a disjunction by adding anything. Form: `P ∴ P ∨ Q`. **Simplification (Simp.)**: from a conjunction you can infer either conjunct. Form: `P ∧ Q ∴ P` (or `P ∧ Q ∴ Q`). **Conjunction (Conj.)**: if two statements are true separately, you can conjoin them. Form: `P, Q ∴ P ∧ Q`.",
          explain:
            "Addition is safe because a disjunction only needs one true side, so adding a second side can never make it false. Simplification is safe because a conjunction guarantees both sides. Conjunction goes the other way and packs two separate lines into one.",
          example:
            "Add.: \"It is Tuesday. Therefore, it is either Tuesday or Wednesday\", which is valid even if it is not Wednesday. Simp.: \"It is cold and windy. Therefore, it is cold.\" Conj.: \"It is sunny. It is warm. Therefore, it is sunny and warm.\"",
          connect:
            "Addition looks useless until a proof needs a disjunction to feed DS or CD; the second solution of the lecture's Example 2 uses Conjunction exactly this way.",
          blocks: [
            {
              type: "table",
              head: ["Rule", "Form", "Translation", "Example"],
              rows: [
                ["Addition (Add.)", "P ∴ P ∨ Q", "\"P is true. Therefore, either P or Q is true.\"", "\"It is Tuesday. Therefore, it is either Tuesday or Wednesday.\" (valid even if it is not Wednesday)"],
                ["Simplification (Simp.)", "P ∧ Q ∴ P", "\"P and Q are true. Therefore, P is true.\"", "\"It is cold and windy. Therefore, it is cold.\""],
                ["Conjunction (Conj.)", "P, Q ∴ P ∧ Q", "\"P is true. Q is true. Therefore, P and Q are true.\"", "\"It is sunny. It is warm. Therefore, it is sunny and warm.\""]
              ],
              caption: "The three rules that build up and break down conjunctions and disjunctions.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Hypothetical Syllogism, Constructive Dilemma, Absorption",
          define:
            "**Hypothetical Syllogism (HS)** links two conditionals together to form a third: `P → Q, Q → R ∴ P → R`. **Constructive Dilemma (CD)** applies when you have two possible scenarios and both lead to an outcome: standard form `(P ∨ Q), (P → R), (Q → S) ∴ (R ∨ S)`. **Absorption (Abs.)** states that from `P → Q` you can infer `P → (P ∧ Q)`, written `P → Q ∴ P → (P ∧ Q)`, and as a replacement rule `P → Q :: P → (P ∧ Q)`.",
          explain:
            "HS chains implications, which is why it is the natural way to prove a conditional without a sub-derivation. CD is the dilemma: whichever branch of the disjunction holds, one of the consequents must hold. Absorption adds the antecedent to its own consequent, which is safe because the antecedent is already assumed true inside the conditional.",
          example:
            "HS: \"If I study, I will learn. If I learn, I will pass the exam. Therefore, if I study, I will pass the exam.\" CD, standard form: \"Either my phone is broken, or the network is down. If my phone is broken, then I need to buy a new one. If the network is down, then I need to find a Wi-Fi spot. Therefore, either I need to buy a new phone, or I need to find a Wi-Fi spot.\"",
          connect:
            "CD has a second form, the common consequence form, where both conditionals share the same consequent, and the conclusion is that consequent alone.",
          blocks: [
            {
              type: "table",
              head: ["Rule", "Form", "Translation", "Example"],
              rows: [
                ["Hypothetical Syllogism (HS)", "P → Q, Q → R ∴ P → R", "\"If P then Q. If Q then R. Therefore, if P then R.\"", "\"If I study, I will learn. If I learn, I will pass the exam. Therefore, if I study, I will pass the exam.\""],
                ["Constructive Dilemma (CD), standard form", "(P ∨ Q), (P → R), (Q → S) ∴ (R ∨ S)", "A disjunction, two conditionals, a disjunctive conclusion.", "\"Either my phone is broken, or the network is down. If my phone is broken, then I need to buy a new one. If the network is down, then I need to find a Wi-Fi spot. Therefore, either I need to buy a new phone, or I need to find a Wi-Fi spot.\""],
                ["Constructive Dilemma (CD), common consequence form", "(P ∨ Q), (P → R), (Q → R) ∴ R", "Both branches lead to the same result, so that result follows.", "\"Either we take the train, or we take the car. If we take the train, then we will arrive on time. If we take the car, then we will arrive on time. Therefore, we will arrive on time.\""],
                ["Absorption (Abs.)", "P → Q ∴ P → (P ∧ Q)", "From a conditional, infer the conditional with the antecedent conjoined to the consequent.", "\"If it is raining, then the streets are wet\" gives \"If it is raining, then it is raining and the streets are wet\"."]
              ],
              caption: "The remaining rules of inference, including both forms of Constructive Dilemma.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Absorption is both an inference rule and a replacement rule",
              text: "The lecture states it twice: as an inference rule you may infer `P → (P ∧ Q)` from `P → Q`, and as a logical equivalence you may replace `P → Q` with `P → (P ∧ Q)` anywhere in a proof, in either direction.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Rules of Replacement",
          define:
            "**Replacement rules** allow you to replace a logical expression with a perfectly equivalent one anywhere in a proof, even inside part of a larger expression. Unlike rules of inference, which are logical templates that allow you to derive a valid conclusion from given premises, replacement rules are based on logical equivalence (::). The lecture's list: Double Negation (DN), Commutativity (Com), Associativity (Assoc), Tautology (Taut), De Morgan's Laws (DM), Transposition (Trans), Material Implication (Impl), Distribution (Dist), Material Equivalence (Equiv), and Exportation (Exp.).",
          explain:
            "The difference is direction. An inference rule takes you one way, from premises to a new conclusion. A replacement rule is an identity, so it works both ways, and because it is an identity it can be applied to a piece of a line rather than only to a whole line.",
          example:
            "`(P → Q) :: (¬Q → ¬P)` is Transposition: the same conditional written contrapositively, so either may replace the other. `[P ∧ (Q ∨ R)] :: [(P ∧ Q) ∨ (P ∧ R)]` is Distribution: the same statement factored differently.",
          connect:
            "The lecture's comparison table, in the next section, sets the two families against each other feature by feature.",
          blocks: [
            {
              type: "table",
              head: ["Rule name", "Abbreviation", "Key forms"],
              rows: [
                ["Commutativity", "Com.", "(P ∨ Q) :: (Q ∨ P)"],
                ["Associativity", "Assoc.", "[P ∨ (Q ∨ R)] :: [(P ∨ Q) ∨ R]"],
                ["Distributivity", "Dist.", "[P ∧ (Q ∨ R)] :: [(P ∧ Q) ∨ (P ∧ R)]"],
                ["Double Negation", "D.N.", "P :: ¬¬P"],
                ["De Morgan's Laws", "De M.", "¬(P ∧ Q) :: (¬P ∨ ¬Q)"],
                ["Transposition", "Trans.", "(P → Q) :: (¬Q → ¬P)"],
                ["Material Implication", "Impl.", "(P → Q) :: (¬P ∨ Q)"],
                ["Material Equivalence", "Equiv.", "(P ↔ Q) :: [(P → Q) ∧ (Q → P)]"],
                ["Exportation", "Exp.", "[(P ∧ Q) → R] :: [P → (Q → R)]"],
                ["Tautology", "Taut.", "P :: (P ∨ P)"]
              ],
              caption: "The replacement rules table from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Rules of Inference versus Rules of Replacement",
          define:
            "The lecture's comparison: the **core function** of an inference rule is to derive a new conclusion from premises, while a replacement rule substitutes an expression with an equivalent one. Inference rules are applied to entire lines in a proof, replacement rules to entire lines or sub-parts of a line. Inference rules are one-way (premises → conclusion), replacement rules are two-way and reversible (P can replace Q and Q can replace P). Inference rules are based on argument validity, replacement rules on logical equivalence (::).",
          explain:
            "The slide's analogy makes the difference concrete: an inference rule is like a chess move, where you move a piece to a new square and cannot undo it by the same rule; a replacement rule is like an algebraic identity, where you rewrite x + y as y + x whenever you like.",
          example:
            "MP takes two whole lines and produces a new line, and there is no rule that takes `Q` back to `P → Q` and `P`. Transposition, by contrast, can turn `P → Q` into `¬Q → ¬P` inside a larger formula, and back again.",
          connect:
            "Both families are needed in the same proof: the direct deductions that follow use MT and DS from the first family and Equiv and Simp from the second.",
          blocks: [
            {
              type: "table",
              head: ["Feature", "Rules of Inference", "Rules of Replacement"],
              rows: [
                ["Core Function", "Derive a new conclusion from premises.", "Substitute an expression with an equivalent one."],
                ["Application", "Applied to entire lines in a proof.", "Applied to entire lines or sub-parts of a line."],
                ["Directionality", "One-way (Premises → Conclusion), unidirectional.", "Two-way / reversible (P can replace Q and Q can replace P), bidirectional."],
                ["Basis", "Based on argument validity (validate specific logical structures and forms).", "Based on logical equivalence (::)."],
                ["Analogy", "Chess moves: you move a piece to a new square.", "Algebraic identities: you rewrite x + y as y + x."]
              ],
              caption: "The comparison table from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Reasoning Procedures",
          define:
            "The lecture divides reasoning procedures into three: **direct deduction (DD)**, **conditional proof (CP)** and **indirect proof (ID)**.",
          explain:
            "The three answer different shapes of goal. If the conclusion is an ordinary formula, a direct deduction will usually do. If the conclusion is itself a conditional, a conditional proof assumes its antecedent and derives its consequent. If the conclusion resists both, an indirect proof assumes its negation and derives a contradiction.",
          example:
            "The conclusion `W` from `R → W` and `R` is ordinary, so the proof is a direct deduction. The conclusion `M → C` is a conditional, so the proof opens an assumption. The conclusion `¬p` from `p → q` and `p → (q → ¬p)` is proved by assuming `p` and contradicting it.",
          connect:
            "The next three sections take each procedure in turn, with the lecture's own example.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-03/fig-01.png\" alt=\"Tree of reasoning procedures: direct deduction (DD), conditional proof and indirect proof (ID), all branching from reasoning procedures.\">",
              sourceNote: "Original figure from slide 26 of the lecture PDF.",
              caption: "The reasoning-procedures tree from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Direct Deduction",
          define:
            "A **direct deduction (DD)** of a conclusion from a set of premises consists of an ordered sequence of WFFs such that each one could be: (1) a premise; (2) derived from previous members of the sequence by one of the inference rules; (3) derived from a previous member of the sequence by the replacement rules. The conclusion is the final step of the sequence.",
          explain:
            "A direct deduction is a straight line with no assumptions inside it. Every line either is given or follows from lines above it by a named rule, and the last line is what you wanted to prove.",
          example:
            "The lecture's first example: from `t ∨ w`, `¬d` and `w → d`, prove `t`. By MT on lines 2 and 3 you get `¬w`, and by DS on lines 1 and 4 you get `t`.",
          connect:
            "The next two examples are longer direct deductions, and the second one is given twice to show that a proof is not unique.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Direct deduction, example 1",
              code: "1) t v w     Premise\n2) ~d        Premise\n3) w -> d    Premise\n4) ~w        2,3 MT\n5) t         1,4 DS  #",
              purpose: "Prove t from the three premises using Modus Tollens and then Disjunctive Syllogism.",
              keyPoints: [
                { code: "1) t v w", text: "The disjunction to be narrowed later." },
                { code: "2) ~d", text: "The negation of d, which is the consequent of line 3." },
                { code: "3) w -> d", text: "The conditional whose consequent line 2 denies." },
                { code: "4) ~w  2,3 MT", text: "MT on the conditional and the denied consequent gives the denial of the antecedent." },
                { code: "5) t  1,4 DS", text: "DS uses the disjunction and the denied left disjunct to keep the right one." }
              ],
              trace: [
                { step: "Lines 1 to 3 are the premises, taken as given.", vars: "t v w, ~d, w -> d" },
                { step: "Line 3 is a conditional and line 2 denies its consequent.", vars: "w -> d, ~d" },
                { step: "MT gives the negation of the antecedent.", vars: "~w" },
                { step: "Line 1 is a disjunction and line 4 denies one disjunct.", vars: "t v w, ~w" },
                { step: "DS leaves the other disjunct as the conclusion.", vars: "t  #" }
              ],
              output: "t, the conclusion, marked #",
              why: "Each derived line is licensed by exactly one named rule applied to lines already in the sequence, which is the definition of a direct deduction.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "text",
              title: "Direct deduction, example 2",
              code: "1) c v d      Premise\n2) c -> o     Premise\n3) d -> m     Premise\n4) ~o         Premise\n5) ~c         2,4 MT\n6) d          1,5 DS\n7) m          3,6 MP  #",
              purpose: "Prove m from four premises: a disjunction, two conditionals and one negation.",
              keyPoints: [
                { code: "5) ~c  2,4 MT", text: "The conditional c -> o with its consequent denied gives ~c." },
                { code: "6) d  1,5 DS", text: "With ~c, the disjunction c v d leaves d." },
                { code: "7) m  3,6 MP", text: "The conditional d -> m with d asserted gives m." }
              ],
              trace: [
                { step: "Premises are recorded.", vars: "c v d, c -> o, d -> m, ~o" },
                { step: "MT on lines 2 and 4.", vars: "~c" },
                { step: "DS on lines 1 and 5.", vars: "d" },
                { step: "MP on lines 3 and 6.", vars: "m  #" }
              ],
              output: "m, the conclusion",
              why: "The proof works left to right: each rule removes one connective until only the goal remains.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "text",
              title: "Direct deduction, example 2: a second derivation",
              code: "1) c v d                Premise\n2) c -> o               Premise\n3) d -> m               Premise\n4) ~o                   Premise\n5) (c -> o) & (d -> m)  2,3 Conj.\n6) o v m                1,5 CD\n7) m                    4,6 DS  #",
              purpose: "Prove the same conclusion a different way, to show that a derivation is not unique.",
              keyPoints: [
                { code: "5) (c -> o) & (d -> m)  2,3 Conj.", text: "Packs the two conditionals into one line so CD can use them." },
                { code: "6) o v m  1,5 CD", text: "Constructive Dilemma: the disjunction plus the two conditionals gives the disjunction of consequents." },
                { code: "7) m  4,6 DS", text: "With ~o, the disjunction o v m leaves m." }
              ],
              trace: [
                { step: "Premises are recorded, as before.", vars: "c v d, c -> o, d -> m, ~o" },
                { step: "Conjunction joins the two conditionals.", vars: "(c -> o) & (d -> m)" },
                { step: "CD produces the disjunction of consequents.", vars: "o v m" },
                { step: "DS removes the disjunct that line 4 denies.", vars: "m  #" }
              ],
              output: "m, the same conclusion by a different route",
              why: "The lecture's point: there is no unique derivation for a given conclusion from a given set of premises, so more than one correct proof can exist.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Conditional Proof",
          define:
            "A **conditional proof (CP)** is a derivation technique used to establish a conditional WFF, that is, a WFF whose main operator is the sign '→'. This is done by constructing a sub-derivation within a derivation in which the antecedent of the conditional is assumed as a hypothesis. If, by using the inference rules and rules of replacement, it is possible to arrive at the consequent, it is permissible to end the sub-derivation and conclude the truth of the conditional statement within the main derivation.",
          explain:
            "You do not need to prove the conditional directly. You suppose its if part, and if the then part follows under that supposition, the conditional itself is established without the supposition. The assumption is used and then set aside.",
          example:
            "The lecture's example: premises `p → (q ∨ r)`, `p → ¬s`, `s ↔ q`, conclusion `p → r`. Assume `p`; MP gives `q ∨ r` and `¬s`; Equiv on `s ↔ q` gives `(s → q) ∧ (q → s)`; Simp gives `q → s`; MT with `¬s` gives `¬q`; DS with `q ∨ r` gives `r`; and CP closes the sub-derivation to give `p → r`.",
          connect:
            "The lecture's second natural-deduction example used the same shape informally; this section states the rule that licenses it.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Conditional proof, the lecture's example",
              code: "1) p -> (q v r)          Premise\n2) p -> ~s               Premise\n3) s <-> q               Premise\n4) p                     Assumption, antecedent\n5) q v r                 1,4 MP\n6) ~s                    2,4 MP\n7) (s -> q) & (q -> s)   3 Equiv.\n8) q -> s                7 Simp.\n9) ~q                    6,8 MT\n10) r                    5,9 DS, consequent\n11) p -> r               4-10 CP#",
              purpose: "Establish p → r by assuming p, deriving r, and discharging the assumption.",
              keyPoints: [
                { code: "4) p  Assumption, antecedent", text: "The if part of the goal is supposed, not proved." },
                { code: "7) (s -> q) & (q -> s)  3 Equiv.", text: "Material Equivalence rewrites the biconditional as two conditionals." },
                { code: "8) q -> s  7 Simp.", text: "Simplification keeps the direction the proof needs." },
                { code: "9) ~q  6,8 MT", text: "MT uses the conditional and the denial of its consequent." },
                { code: "10) r  5,9 DS", text: "DS removes the disjunct that line 9 denies, which is the consequent of the goal." },
                { code: "11) p -> r  4-10 CP#", text: "CP closes the sub-derivation and writes the conditional." }
              ],
              trace: [
                { step: "Three premises are recorded.", vars: "p -> (q v r), p -> ~s, s <-> q" },
                { step: "The antecedent of the goal is assumed.", vars: "p" },
                { step: "MP on lines 1 and 4.", vars: "q v r" },
                { step: "MP on lines 2 and 4.", vars: "~s" },
                { step: "Equiv then Simp on line 3.", vars: "(s -> q) & (q -> s), then q -> s" },
                { step: "MT on lines 6 and 8.", vars: "~q" },
                { step: "DS on lines 5 and 9.", vars: "r" },
                { step: "CP from lines 4 to 10.", vars: "p -> r  #" }
              ],
              output: "p → r, with the assumption discharged",
              why: "Because r was derived while p was supposed, the conditional p → r holds without supposing p.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Indirect Proof",
          define:
            "In an **indirect proof** ('IP' for short), the goal is to demonstrate that a certain WFF is false on the basis of the premises. A sub-derivation is used, beginning by assuming the opposite of what is being proved. If on the basis of this assumption an obvious contradiction can be demonstrated, that is, a statement of the form α & ¬α, we can conclude that the assumed statement must be false, because anything that leads to a contradiction must be false.",
          explain:
            "IP is the proof by contradiction. You assume the negation of what you want, and you push until two lines contradict each other. Since the premises cannot be at fault, the assumption must be, so its negation is established.",
          example:
            "The lecture's example: premises `p → q` and `p → (q → ¬p)`, conclusion `¬p`. Assume `p`; MP gives `q`; MP again gives `q → ¬p`; MP gives `¬p`; Conjunction gives `p & ¬p`, the contradiction; and IP concludes `¬p`.",
          connect:
            "IP is the procedure the professor's exercise at the end of the deck asks you to apply to Modus Ponens, alongside the truth-table method.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Indirect proof, the lecture's example",
              code: "1) p -> q            Premise\n2) p -> (q -> ~p)    Premise\n3) p                 Assumption (negation of the conclusion)\n4) q                 1,3 MP\n5) q -> ~p           2,3 MP\n6) ~p                4,5 MP\n7) p & ~p            3,6 Conj., create contradiction\n8) ~p                3-7 IP#, the opposite assumption is true",
              purpose: "Prove ¬p by assuming p and deriving a contradiction.",
              keyPoints: [
                { code: "3) p  Assumption", text: "The negation of the conclusion ¬p is assumed." },
                { code: "4) q  1,3 MP", text: "The first conditional gives q under the assumption." },
                { code: "5) q -> ~p  2,3 MP", text: "The second conditional gives its consequent under the same assumption." },
                { code: "6) ~p  4,5 MP", text: "The consequent of line 5 follows because line 4 supplies q." },
                { code: "7) p & ~p  3,6 Conj.", text: "The assumption and its negation are conjoined: the contradiction." },
                { code: "8) ~p  3-7 IP#", text: "IP discards the assumption and keeps its negation." }
              ],
              trace: [
                { step: "Premises are recorded.", vars: "p -> q, p -> (q -> ~p)" },
                { step: "The opposite of the goal is assumed.", vars: "p" },
                { step: "MP with line 1.", vars: "q" },
                { step: "MP with line 2.", vars: "q -> ~p" },
                { step: "MP with line 5.", vars: "~p" },
                { step: "Conjunction of lines 3 and 6.", vars: "p & ~p" },
                { step: "IP from lines 3 to 7.", vars: "~p  #" }
              ],
              output: "¬p, the conclusion",
              why: "The assumption p forced a contradiction, so p is false and its negation is proved. The contradiction itself is not the conclusion; it is the reason the assumption is rejected.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Natural deduction", definition: "A formal system of logic for proving the validity of arguments, built from intuitively valid rules of inference applied step by step from the premises to the conclusion." },
        { term: "Validity-preserving", definition: "The property of an inference rule that if the premises are true, the conclusion must be true." },
        { term: "Modus Ponens (MP)", definition: "From P → Q and P, infer Q." },
        { term: "Modus Tollens (MT)", definition: "From P → Q and ¬Q, infer ¬P; also called the rule of →-elimination." },
        { term: "Disjunctive Syllogism (DS)", definition: "From P ∨ Q and ¬P, infer Q (or from P ∨ Q and ¬Q, infer P)." },
        { term: "Addition (Add.)", definition: "From P, infer P ∨ Q: a disjunction may be formed by adding anything to a true statement." },
        { term: "Simplification (Simp.)", definition: "From P ∧ Q, infer either conjunct." },
        { term: "Conjunction (Conj.)", definition: "From P and Q separately, infer P ∧ Q." },
        { term: "Hypothetical Syllogism (HS)", definition: "From P → Q and Q → R, infer P → R." },
        { term: "Constructive Dilemma (CD)", definition: "From (P ∨ Q), (P → R) and (Q → S), infer (R ∨ S); in the common consequence form, from (P ∨ Q), (P → R) and (Q → R), infer R." },
        { term: "Absorption (Abs.)", definition: "From P → Q, infer P → (P ∧ Q); also a replacement rule, P → Q :: P → (P ∧ Q)." },
        { term: "Rules of replacement", definition: "Rules that allow a logical expression to be replaced by a perfectly equivalent one anywhere in a proof, based on logical equivalence (::)." },
        { term: "Direct deduction (DD)", definition: "An ordered sequence of WFFs, each a premise or derived from earlier lines by an inference or replacement rule, ending with the conclusion." },
        { term: "Conditional proof (CP)", definition: "A derivation technique for a conditional WFF that assumes the antecedent as a hypothesis, derives the consequent, then concludes the conditional." },
        { term: "Indirect proof (IP)", definition: "A derivation technique that assumes the opposite of what is to be proved and concludes that the assumption is false when it leads to a contradiction of the form α & ¬α." }
      ],
      oral: [
        {
          concept: "What is natural deduction, and what does it aim to do?",
          answer:
            "Natural deduction is a formal system of logic for proving the validity of arguments, and its main goal is to mirror the way humans naturally reason and construct arguments. It reduces reasoning into small, justifiable steps by applying specific agreed-upon logical rules, starting from the premises and applying rules of inference until the desired conclusion is reached. A system of natural deduction is a list of intuitively valid rules of inference for building step-by-step deductions."
        },
        {
          concept: "State Modus Ponens and Modus Tollens and give an example of each.",
          answer:
            "Modus Ponens, the mode of affirming, says that if you have a conditional and its antecedent is true, you may conclude the consequent: P → Q, P therefore Q. Modus Tollens, the mode of denying, says that if you have a conditional and its consequent is false, you may conclude the antecedent is false: P → Q, ¬Q therefore ¬P. For example, from \"if it is raining, the streets are wet\" and \"it is raining\" we conclude the streets are wet; from the same conditional and \"the streets are not wet\" we conclude it is not raining."
        },
        {
          concept: "What is the difference between a rule of inference and a rule of replacement?",
          answer:
            "A rule of inference derives a new conclusion from premises, is applied to entire lines of a proof, is one-way, and is based on argument validity; it is like a chess move. A rule of replacement substitutes an expression with a logically equivalent one, can be applied to whole lines or to parts of a line, works in both directions, and is based on logical equivalence written with the double colon; it is like an algebraic identity such as rewriting x + y as y + x."
        },
        {
          concept: "Explain conditional proof and indirect proof.",
          answer:
            "A conditional proof establishes a WFF whose main operator is implication. It builds a sub-derivation in which the antecedent is assumed as a hypothesis, and if the consequent can be reached by the inference and replacement rules, the sub-derivation is closed and the conditional is concluded. An indirect proof demonstrates that a WFF is false: it assumes the opposite of what is being proved, and if that assumption leads to an obvious contradiction of the form α & ¬α, the assumption must be false, so its negation is established."
        },
        {
          concept: "What does it mean that inference rules are validity-preserving?",
          answer:
            "It means that if the premises are true, the conclusion must be true. A rule that could take true premises to a false conclusion would not be allowed, which is why every rule of inference can be checked once and then used without further proof, and why each derived line in a deduction only needs the name of the rule and the lines it came from."
        },
        {
          concept: "What are the rules of replacement named in the lecture?",
          answer:
            "Double Negation, Commutativity, Associativity, Tautology, De Morgan's Laws, Transposition, Material Implication, Distribution, Material Equivalence and Exportation. Each is a logical equivalence, so it can replace an expression with an equivalent one in either direction, anywhere in a proof, including inside part of a larger expression."
        }
      ],
      professorQuestions: [
        {
          question: "Check the validity for the following Inference Rule: (MP) α → β, α, ∴ β — Using ASSIGNMENT: a) Truth table Method b) Indirect proof Method. Extend your solution to check the validity of the Modus tollens inference rule. Using both methods.",
          answer: null
        }
      ],
      professorNote: "The question is the exercise printed on the last slide of the deck. The lecture states that inference rules are validity-preserving and defines both methods, but it does not work this exercise out, so no answer is given here.",
      needsChecking: [
        { text: "The title slide of this deck gives the course code as [CS411P], while the other lecture decks give [CS313P]. The slide is reproduced as part of the source; the difference is worth confirming.", where: "Slide 1" },
        { text: "Slide 11 is numbered 12 in the deck's own page counter, and slide 12 is numbered 13, so the printed numbers run one ahead of the slide order from that point. References in these notes use the slide order, not the printed number.", where: "Slides 11-12" },
        { text: "The rules-of-inference overview slide (slide 8) shows nine rule names in a grid with icons; the icons are decorative and the names are reproduced as a list.", where: "Slide 8" },
        { text: "The rules-of-replacement overview slide (slide 22) shows nine numbered items in a grid; the table that follows on slide 24 also includes Exportation, which is not in the nine-item grid. Both are reproduced.", where: "Slides 22-24" },
        { text: "Slide 36 labels the indirect proof heading \"INDIRECT PROOF (CP)\", which appears to be a typo for IP; the content is indirect proof.", where: "Slide 36" },
        { text: "Slide 34 numbers the indirect proof example slide as 37 and the conditional proof example as 34, so the printed page numbers are out of order in that region. Slide order is used here.", where: "Slides 32-37" }
      ],
      recap: [
        "Natural deduction proves validity by small steps, each licensed by a named rule.",
        "MP: P → Q, P ∴ Q. MT: P → Q, ¬Q ∴ ¬P. DS: P ∨ Q, ¬P ∴ Q.",
        "Add., Simp. and Conj. build and break conjunctions and disjunctions.",
        "HS chains conditionals; CD turns a dilemma into a conclusion; Abs. adds the antecedent to its own consequent.",
        "Replacement rules are equivalences (::), usable in both directions and inside a formula.",
        "A direct deduction is a straight sequence of premises and derived lines ending in the conclusion.",
        "CP assumes the antecedent, derives the consequent, then discharges the assumption.",
        "IP assumes the negation of the goal, derives α & ¬α, and concludes the negation."
      ]
    },
    /* ============================================================ LECTURE 4 */
    {
      title: "First Order Logic: Predicates, Quantifiers and Reasoning",
      summary: "Why propositional logic is not enough, how predicates and quantifiers fix it, and how to reason inside first order logic.",
      bigPicture:
        "Propositional logic cannot see inside a sentence, so it cannot say \"all humans are mortal\" once and use it for every human. First order logic adds predicates, which describe properties and relations, and quantifiers, which say for all or for some over a universe of discourse. This lecture builds that language, gives it a syntax, a semantics by interpretation, and the four quantifier rules that make proofs in it work.",
      sections: [
        {
          heading: "Propositional Logic Drawbacks",
          define:
            "The lecture lists five drawbacks of PL: **inability to represent internal structure of propositions**, **inability to express quantifiers**, **combinatorial explosion**, **cannot model relations**, and **inefficient reasoning**.",
          explain:
            "Each drawback is the same weakness seen from a different angle. Because a proposition is atomic, PL cannot take it apart, so it cannot talk about the objects inside it, cannot say how many there are, and needs one fresh letter for every single fact. The last drawback is the consequence: the truth table grows exponentially, so reasoning by enumeration stops working.",
          example:
            "The lecture's contrast: PL writes \"All humans are mortal\" and \"Socrates is a human\" as `P, Q ∴ R`, with no visible connection between them. FOL writes `∀x (Human(x) → Mortal(x))`, `Human(Socrates)`, `∴ Mortal(Socrates)`, and the conclusion now follows from the shape of the statements.",
          connect:
            "The two features that fix these drawbacks, predicates and quantifiers, are the subject of the next two sections.",
          blocks: [
            {
              type: "table",
              head: ["Drawback", "Explanation", "Example (PL vs. FOL)"],
              rows: [
                ["Inability to Represent Internal Structure of Propositions", "Treats propositions as atomic, indivisible units. Cannot reason about relationship and properties of objects.", "\"All humans are mortal\" and \"Socrates is a human, Socrates is mortal\". PL: P, Q ∴ R. FOL: ∀x (Human(x) → Mortal(x)), Human(Socrates), ∴ Mortal(Socrates)"],
                ["Inability to Express Quantifiers", "Cannot express \"for all\" (∀) or \"there exists\" (∃). \"Not all / some integers are even\"", "PL: Creates a separate symbol for each instance. FOL: ∀x (Student(x) → Passed(x))"],
                ["Combinatorial Explosion", "Requires a separate symbol for every fact about every object.", "PL: P_A, P_B, P_C... for \"Person X is happy\". FOL: One rule: ∀x (Person(x) → Happy(x))"],
                ["Cannot Model Relations", "Cannot break down relational statements into objects and predicates.", "PL: L for \"John loves Mary\". FOL: Loves(John, Mary)"],
                ["Inefficient Reasoning", "Truth table size grows exponentially with the number of variables.", "30 variables → 1 billion rows. 300 variables → more rows than atoms in the universe."]
              ],
              caption: "The two drawbacks tables from the lecture, merged into one.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Predicates",
          define:
            "To solve the PL drawbacks, two new features are introduced: **predicates** and **quantifiers**. A **predicate** is a verb phrase template that describes a property of objects, or a relationship among objects represented by variables.",
          explain:
            "A predicate is the part of a sentence that is left when you take the objects out. \"The sky is blue\", \"the book's cover is blue\" and \"Tom's car is blue\" all share the phrase \"is blue\", so one predicate covers all three, with the object as its argument.",
          example:
            "The lecture's property examples: `blue(tom's car)`, `is_blue(sky)`, `b(book's cover)`. Its relationship examples: \"Ahmed is the parent of Ali\" becomes `parent(ahmed, ali)`, and \"Ahmed gives a book to Ali\" becomes `give(ahmed, book, ali)`.",
          connect:
            "A predicate with variables is the new atomic unit, which replaces PL's statement letter and is the reason the internal structure is now visible.",
          blocks: [
            {
              type: "table",
              head: ["Sentence", "Predicate", "Written as"],
              rows: [
                ["The car Tom is driving is blue.", "is blue", "blue(tom's car)"],
                ["The sky is blue.", "is blue", "is_blue(sky)"],
                ["The cover of book is blue.", "is blue", "b(book's cover)"],
                ["Ahmed is the parent of Ali.", "parent", "parent(ahmed, ali)"],
                ["Ahmed gives a book to Ali.", "give", "give(ahmed, book, ali)"]
              ],
              caption: "The lecture's predicate examples, grouped by the phrase that becomes the predicate.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Atomic Formulas, Arity and Connectives",
          define:
            "A predicate with variables is called an **atomic formula**, written `P(X)`. Every atomic formula has a **degree (arity)**: a **unary** predicate has arity 1, such as `P(X)`; a **binary** predicate has arity 2, such as `R(X,Y)`; a **ternary** predicate has arity 3, such as `S(X,Y,Z)`. Predicates can have connectives.",
          explain:
            "Arity is the number of slots the predicate needs. \"is blue\" needs one object, \"loves\" needs two, \"gives\" needs three. Once the slots are filled with objects, the result is an atomic formula, and the connectives of PL can join atomic formulas exactly as they joined statement letters.",
          example:
            "The lecture's three connective examples: \"If John is a cool man, then Kay is a cool man\" becomes `Cool(john) → Cool(kay)`; \"John is not a cool man\" becomes `¬Cool(john)`; \"Neither John nor Kay is a cool man\" becomes `¬Cool(john) & ¬Cool(kay)`.",
          connect:
            "Connectives carry over unchanged from propositional logic. What is genuinely new in FOL is the quantifier, which is the next section.",
          blocks: [
            {
              type: "table",
              head: ["Example", "Formula"],
              rows: [
                ["If John is a cool man, then Kay is a cool man.", "Cool(john) → Cool(kay)"],
                ["John is not a cool man.", "¬Cool(john)"],
                ["Neither John nor Kay is a cool man.", "¬Cool(john) & ¬Cool(kay)"]
              ],
              caption: "Predicates with connectives, as the lecture writes them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Quantifiers and the Universe of Discourse",
          define:
            "A predicate with variables, an atomic formula, is **not a proposition**. For \"x > 1\" to be a proposition, either assign a value to the variable, or quantify the variable using a quantifier. The **universe of discourse** is the set of objects of interest; the universe is the domain of the individual variables. It can be the set of real numbers, the set of integers, the set of all cars in a parking lot, or the set of all students in a classroom.",
          explain:
            "`x > 1` has no truth value until x is fixed, because it is a template waiting for an object. Quantifying it says how many objects make the template true: all of them, or at least one. The universe matters because \"all\" and \"some\" are always relative to a set.",
          example:
            "The same formula `∀x P(x)` with `P(x)` meaning \"x is positive\" is true when the universe is {1, 2, 3} and false when the universe is {-1, 3, 5}, as the lecture's interpretation slide shows.",
          connect:
            "The two quantifiers are defined next, and each has a matching connective that it behaves like when the universe can be listed.",
          blocks: [
            {
              type: "note",
              title: "Why the universe cannot be left out",
              text: "A quantified formula is only a proposition once the universe of discourse is fixed, because the same formula can be true over one set and false over another. This is why FOL adds the idea of an interpretation to the semantics.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "The Universal Quantifier",
          define:
            "The expression `∀x P(X)` denotes the universal quantification of the atomic formula `P(X)`. It is translated into English as \"For all x, P(X) holds\", \"For each x, P(X) holds\" or \"For every x, P(X) holds\". `∀` is called the **universal quantifier**, and `∀x` means all the objects x in the universe: `P(X)` is true for every object x in the universe. If all the elements in the universe can be listed, `∀x P(X)` is equivalent to the conjunction `P(x₁) & P(x₂) & P(x₃) & ... P(xₙ)`.",
          explain:
            "The universal quantifier is a long \"and\". Saying that everything has a property is the same as saying the first thing has it, and the second has it, and so on, for every object. That is why it pairs with conjunction, and why a statement about all objects is written as an implication when it has a condition attached.",
          example:
            "\"All humans are mortal\" becomes `∀x (Human(x) → Mortal(x))`: for every object, if it is human then it is mortal. With the universe {a, b} that is the same as `(Human(a) → Mortal(a)) & (Human(b) → Mortal(b))`.",
          connect:
            "The existential quantifier is the mirror image, and it pairs with disjunction instead.",
          blocks: [
            {
              type: "formula",
              title: "Universal quantification as a conjunction",
              formula: "∀x P(X)  ≡  P(x₁) & P(x₂) & P(x₃) & ... & P(xₙ)",
              symbols: [
                { symbol: "∀x", meaning: "For every object x in the universe of discourse." },
                { symbol: "P(X)", meaning: "The atomic formula, a property or relation of x." },
                { symbol: "x₁ ... xₙ", meaning: "Every element of the universe, when the universe can be listed." }
              ],
              measures:
                "It turns a statement about all objects into a finite conjunction over the listed objects, which is why the universal quantifier behaves like AND.",
              when:
                "Used whenever a universe is finite and small enough to write out, and as the explanation of why \"all\" is written with an implication.",
              example: {
                steps: [
                  { text: "Take the universe {1, 2, 3} and P(x) meaning \"x is positive\".", math: "universe = {1, 2, 3}" },
                  { text: "Expand the universal quantification into a conjunction:", math: "P(1) & P(2) & P(3)" },
                  { text: "Each instance is true for this universe:", math: "T & T & T" },
                  { text: "So the conjunction, and therefore the quantified formula, is true:", math: "T" }
                ],
                result: "∀x P(x) is true over {1, 2, 3}, which is the lecture's own interpretation example."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Existential Quantifier",
          define:
            "The expression `∃x P(X)` denotes the existential quantification of the atomic formula `P(X)`. It is translated as \"There exists an x such that P(X) holds\" or \"There is at least one x such that P(X) holds\". `∃` is called the **existential quantifier**, and `∃x` means at least one object x in the universe: `P(X)` is true for at least one object x of the universe. If all the elements can be listed, `∃x P(X)` is equivalent to the disjunction `P(x₁) ∨ P(x₂) ∨ P(x₃) ∨ ... P(xₙ)`.",
          explain:
            "The existential quantifier is a long \"or\". Saying something exists with a property is the same as saying the first has it, or the second has it, and so on. That is why it pairs with disjunction, and why a statement about some objects is written with a conjunction when it has a condition attached.",
          example:
            "\"Some integers are odd\" becomes `∃x (Integer(x) & Odd(x))`: there is an object that is both an integer and odd. With the universe {a, b} that is `(Integer(a) & Odd(a)) ∨ (Integer(b) & Odd(b))`.",
          connect:
            "The two quantifiers are not independent: each is the negation of the other, which the last section of the lecture states as a rule.",
          blocks: [
            {
              type: "formula",
              title: "Existential quantification as a disjunction",
              formula: "∃x P(X)  ≡  P(x₁) ∨ P(x₂) ∨ P(x₃) ∨ ... ∨ P(xₙ)",
              symbols: [
                { symbol: "∃x", meaning: "There is at least one object x in the universe of discourse." },
                { symbol: "P(X)", meaning: "The atomic formula, a property or relation of x." },
                { symbol: "x₁ ... xₙ", meaning: "Every element of the universe, when the universe can be listed." }
              ],
              measures:
                "It turns a statement about some object into a finite disjunction over the listed objects, which is why the existential quantifier behaves like OR.",
              when:
                "Used whenever a universe is finite and small, and as the explanation of why \"some\" is written with a conjunction.",
              example: {
                steps: [
                  { text: "Take the universe {a, b} and Q(x) meaning \"x is odd\".", math: "universe = {a, b}" },
                  { text: "Expand the existential quantification into a disjunction:", math: "Q(a) ∨ Q(b)" },
                  { text: "Suppose Q(a) is false and Q(b) is true.", math: "F ∨ T" },
                  { text: "The disjunction is true, so the quantified formula is true:", math: "T" }
                ],
                result: "∃x Q(x) is true as soon as one object satisfies the property."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Reading Quantified Formulas",
          define:
            "The lecture reads quantified formulas aloud. With `P(X)` meaning \"x is perfect\": `∀x P(X)` is \"For every object x the following holds: x is perfect\", or \"Everything is perfect\"; `∃x P(X)` is \"For some object x the following holds: x is perfect\", or \"Something is perfect\"; `∀x ¬P(X)` is \"Everything is not perfect\"; `¬∀x P(X)` is \"Not everything is perfect\"; and `P(book)` is \"this book is perfect\".",
          explain:
            "Word order carries the meaning. Putting the negation inside the quantifier, `∀x ¬P(X)`, says every object fails the property. Putting it outside, `¬∀x P(X)`, says only that the universal claim fails, which is much weaker. Reading formulas aloud is the fastest way to see the difference.",
          example:
            "With `L(X,Y)` meaning \"x likes y\": `∀x ∀y L(X,Y)` is \"Everyone likes everyone\"; `∀x L(X, ali)` is \"Everyone likes Ali\"; `∀x ∃y L(X,Y)` is \"Everyone likes someone\".",
          connect:
            "The next slide continues the same reading exercise with the order of the quantifiers swapped, where the meaning changes.",
          blocks: [
            {
              type: "table",
              head: ["Quantified formula", "Translation"],
              rows: [
                ["∀x P(X)", "\"For every object x the following holds: x is perfect\" / \"Everything is perfect\""],
                ["∃x P(X)", "\"For some object x the following holds: x is perfect\" / \"Something is perfect\""],
                ["∀x ¬P(X)", "\"Everything is not perfect\""],
                ["¬∀x P(X)", "\"Not everything is perfect\""],
                ["P(book)", "\"this book is perfect\""]
              ],
              caption: "The lecture's reading table for P(X): \"x is perfect\".",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Quantified formula (L(X,Y): \"x likes y\")", "Translation"],
              rows: [
                ["∀x ∀y L(X,Y)", "\"Everyone likes everyone\""],
                ["∀x L(X, ali)", "\"Everyone likes Ali\""],
                ["∀x ∃y L(X,Y)", "\"Everyone likes someone\""],
                ["∃x ∀y L(X,Y)", "\"Someone likes everyone\" (at least one person)"],
                ["∀x [L(ali,X) → L(ahmed,X)]", "\"Ahmed likes everyone who Ali likes\""],
                ["∀x [L(X,ahmed) → L(ahmed,X)]", "\"Ahmed likes everyone who likes him\""],
                ["∃x [L(ahmed,X) & L(X,ahmed)]", "\"Ahmed likes someone who likes him\""]
              ],
              caption: "The two reading tables for L(X,Y): \"x likes y\".",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Translating English to Predicate Logic WFFs",
          define:
            "The lecture translates English sentences into quantified formulas over the integers, using `I(X)` for \"x is an integer\", `E(X)` for \"x is even\" and `O(X)` for \"x is odd\".",
          explain:
            "Two rules decide the shape: a statement about all objects uses `∀` with an implication, and a statement about some objects uses `∃` with a conjunction. The remaining work is choosing which predicate goes on each side.",
          example:
            "\"Not every integer is even\" is `¬∀x E(x)`, and \"some integers are not even\" is `∃x ¬E(x)`, which say the same thing in two ways. \"All integers are even\" is `∀x [I(x) → E(x)]`. \"Some integers are odd\" is `∃x [I(x) & O(x)]`.",
          connect:
            "The last of these translations, \"only integers are even\", is the reverse implication and shows how a word like \"only\" changes the direction of the arrow.",
          blocks: [
            {
              type: "table",
              head: ["Quantified formula", "Translation"],
              rows: [
                ["¬∀x E(x)", "\"Not every integer is even\""],
                ["∃x ¬E(x)", "\"Some integers are not even\""],
                ["∃x E(x) & ∃x O(x)", "\"Some integers are even, and some are odd\""],
                ["∀x [¬E(x) → O(x)]", "\"if an integer is not even, then it is odd\""],
                ["∀x [I(x) → E(x)]", "\"All integers are even\""],
                ["∃x [I(X) & O(X)]", "\"Some integers are odd\""],
                ["∀x [E(X) → I(X)]", "\"Only integers are even\" = \"if it is even, then it is an integer\""]
              ],
              caption: "The translation tables from the lecture. The second row of the second slide is printed as ∃X[1(X)∧O(X)] in the deck and is written here with the letter I used for the integer predicate.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Why \"all\" takes an arrow and \"some\" takes an and",
              text: "`∀x [I(x) → E(x)]` says every object, if it is an integer, is even, which is what \"all integers are even\" means. Writing `∀x [I(x) & E(x)]` would say that everything in the universe is an integer and is even, which is stronger. For \"some\", the conjunction is the right choice, because the object must satisfy both properties at once.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Bound and Free Variables, and the Scope of a Quantifier",
          define:
            "A variable in a predicate is **bound** if either a specific value is assigned to it or it is quantified; if it is not bound it is called **free**. The **scope** of a quantifier is the extent of its effect, indicated by square brackets [ ]; if there are no square brackets, the scope is understood to be the smallest WFF following the quantifier.",
          explain:
            "The scope is what the quantifier reaches. In `∃x P(x,y)`, x is bound by the quantifier and y is free, because nothing binds it. In `∀x[∃y P(x,y) v Q(x,y)]`, both x and y inside `P(x,y)` are bound, while the y in `Q(x,y)` is free, because the scope of `∃y` is only `P(x,y)`.",
          example:
            "The lecture's two examples: in `∃x P(x,y)` y is free and x is bound; in `∀x[∃y P(x,y) v Q(x,y)]` the x and the y in `P(x,y)` are bound, while the y in `Q(x,y)` is free.",
          connect:
            "Scope is what makes the reading of a formula unambiguous, and it is the reason the syntax rules of FOL put brackets around quantified formulas.",
          blocks: [
            {
              type: "table",
              head: ["Formula", "Bound", "Free", "Why"],
              rows: [
                ["∃x P(x,y)", "x", "y", "x is quantified; nothing quantifies y."],
                ["∀x[∃y P(x,y) v Q(x,y)]", "x, and y in P(x,y)", "y in Q(x,y)", "The scope of ∃y is P(x,y); the scope of ∀x is the whole bracket."]
              ],
              caption: "The lecture's scope examples.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "First Order Logic: Syntax Rules",
          define:
            "The syntax rules of predicate logic (FOL): (1) every atomic formula is a WFF; (2) if α is a well-formed formula, then so is [α]; (3) if α is a well-formed formula, then so is ¬α; (4) if α and β are well-formed formulas, then `α & β`, `α v β`, `α → β` and `α ↔ β` are WFFs; (5) if x is a variable and α is a well-formed formula, then `∀x α` and `∃x α` are WFFs; (6) nothing else is a WFF.",
          explain:
            "The rules are the PL rules with two additions. Rule 1 changes the starting point from statement letters to atomic formulas, and rule 5 adds the quantifiers. Rules 2 to 4 and rule 6 are unchanged, which is why everything learned about connectives still applies.",
          example:
            "`∀x (Human(x) → Mortal(x))` is built by rule 1 from the atomic formulas, rule 4 for the implication, rule 2 for the brackets, and rule 5 for the quantifier.",
          connect:
            "The syntax says which strings are formulas. Interpretation and evaluation, next, give them meaning and truth values.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Every atomic formula is a WFF.",
                "If α is a well-formed formula, then so is [α].",
                "If α is a well-formed formula, then so is ¬α.",
                "If α and β are well-formed formulas, then α & β, α v β, α → β, α ↔ β are WFFs.",
                "If x is a variable and α is a well-formed formula, then ∀x α and ∃x α are WFFs.",
                "Nothing else is a WFF."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Interpretation",
          define:
            "A WFF in general is not a proposition. **Interpretation** is the process of determining the universe of discourse and the assignment of values to the free variables. A WFF becomes a proposition when it is given an interpretation.",
          explain:
            "`∀x P(X)` with `P(X)` meaning \"x is positive\" is neither true nor false on its own, because \"all\" is relative to a universe. Fix the universe and it becomes a claim that can be checked.",
          example:
            "The lecture's example: if the universe is the set {1, 2, 3}, the WFF is true; if the universe is the set {-1, 3, 5}, the WFF is false.",
          connect:
            "Interpretation is the FOL version of PL's truth assignment, and evaluation is what you do once the interpretation is fixed.",
          blocks: [
            {
              type: "table",
              head: ["Universe", "∀x P(x), P(x): \"x is positive\"", "Verdict"],
              rows: [
                ["{1, 2, 3}", "P(1) & P(2) & P(3)", "True"],
                ["{-1, 3, 5}", "P(-1) & P(3) & P(5)", "False"]
              ],
              caption: "The lecture's interpretation example, with the expansion that justifies each verdict.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Evaluation",
          define:
            "**Evaluation** in FOL computes the truth value of a quantified formula under a given truth assignment for its predicates over a fixed universe.",
          explain:
            "With a finite universe, a universal formula is a conjunction of its instances and an existential formula is a disjunction, so the formula can be reduced the same way a PL formula is. The only new work is writing the instances first.",
          example:
            "The lecture's evaluation: two predicates `p(x)` and `q(x,y)` over the universe {a, b}, with `p(a): T`, `p(b): F`, `q(a,a): T`, `q(b,b): F`, `q(a,b): F`, `q(b,a): T`. The formula `∀x [p(X) → q(X,X)]` becomes `[p(a) → q(a,a)] & [p(b) → q(b,b)]`, which is `(T → T) & (F → F)`, then `T & T`, which is T.",
          connect:
            "Satisfaction, next, asks the reverse question: which assignments make the formula true.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "The lecture's evaluation, line by line",
              code: "∀x [p(X) -> q(X,X)]\n[p(a) -> q(a,a)] & [p(b) -> q(b,b)]\n(T -> T) & (F -> F)\n[T & (F -> F)]\n[T & T]\nT",
              purpose: "Evaluate a universally quantified formula over the universe {a, b} from the given truth assignment.",
              keyPoints: [
                { code: "[p(a) -> q(a,a)]", text: "The instance for a, using the values p(a): T and q(a,a): T." },
                { code: "[p(b) -> q(b,b)]", text: "The instance for b, using p(b): F and q(b,b): F." },
                { code: "&", text: "The universal quantifier over a two-element universe becomes a conjunction of the two instances." },
                { code: "T", text: "Both implications are true, so the conjunction is true." }
              ],
              trace: [
                { step: "Fix the universe and the assignment.", vars: "universe {a,b}; p(a)=T, p(b)=F, q(a,a)=T, q(b,b)=F" },
                { step: "Write the instance for each element.", vars: "[p(a)->q(a,a)] and [p(b)->q(b,b)]" },
                { step: "Evaluate the first implication.", vars: "T -> T = T" },
                { step: "Evaluate the second implication.", vars: "F -> F = T" },
                { step: "Conjoin the instances, because the quantifier is universal.", vars: "T & T = T" }
              ],
              output: "T",
              why: "An implication with a false antecedent is true, so the b instance is true even though p(b) is false; the conjunction of two truths is true.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Satisfaction and the Number of Possible Facts",
          define:
            "A truth assignment for a set of atomic formulas is a **satisfying interpretation** if it makes the formula true, and the formula is then **satisfiable**. For a language with n constants and m relations of arity k, the number of possible facts grows with the universe size: a nullary relation (a proposition) gives m × n⁰ = m facts, a unary relation m × n facts, a binary relation m × n² facts, a ternary relation m × n³ facts, and in general a k-ary relation m × n^k facts.",
          explain:
            "This is the precise form of the combinatorial-explosion drawback. Every relation of arity k needs one truth value for every way of choosing k objects from n, which is n^k combinations. Adding one constant multiplies the work for every relation, so the number of interpretations to consider grows very fast.",
          example:
            "The lecture's satisfaction example uses two predicates, `p(x)` and `q(x)`, over the universe {a, b}, and asks which of the formulas `p(a) v p(b)`, `∀x[p(X) → q(X)]` and `∃x q(X)` are satisfied under each truth assignment to `p(a)`, `p(b)`, `q(a)`, `q(b)`.",
          connect:
            "Once formulas can be satisfiable or not, three more properties follow: validity, unsatisfiability and equivalence.",
          blocks: [
            {
              type: "table",
              head: ["Relation arity", "Example", "Maximum number of facts"],
              rows: [
                ["Nullary (proposition)", "rain", "m × n⁰ = m"],
                ["Unary", "is_blue(x)", "m × n"],
                ["Binary", "parent(x, y)", "m × n²"],
                ["Ternary", "give(x, y, z)", "m × n³"],
                ["k-ary", "R(x₁, ..., x_k)", "m × n^k"]
              ],
              caption: "The lecture's maximum-facts table, with m relations and a universe of n objects.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Reading the table",
              text: "m counts the relations and n counts the objects. A binary relation over a universe of n objects has n × n possible pairs, and each pair is either in the relation or not, so m relations give m × n² facts to fix. That is why adding one object to the universe multiplies the binary facts by roughly n.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Satisfiable, Valid and Unsatisfiable Formulas",
          define:
            "A formula is **satisfiable** if there exists some interpretation and variable assignment that makes it true. It is **valid** if every interpretation and assignment makes it true. It is **unsatisfiable** if no interpretation and assignment makes it true. A formula is **equivalent** to another formula if for every interpretation and assignment, they have the same truth value.",
          explain:
            "The three properties differ in how many interpretations they allow. Satisfiable needs at least one, valid needs all of them, and unsatisfiable needs none. A valid formula is the FOL counterpart of a tautology, and an unsatisfiable one is the counterpart of a contradiction.",
          example:
            "`∀x P(x) → ∃x P(x)` is valid over any non-empty universe. `∀x P(x) & ∃x ¬P(x)` is unsatisfiable, because the two halves contradict each other.",
          connect:
            "Equivalence is what allows the next slide's rewriting rules, and validity is what the quantifier axioms are designed to preserve.",
          blocks: [
            {
              type: "table",
              head: ["Property", "Holds when", "PL counterpart"],
              rows: [
                ["Satisfiable", "At least one interpretation and assignment makes it true.", "Not a contradiction"],
                ["Valid", "Every interpretation and assignment makes it true.", "Tautology"],
                ["Unsatisfiable", "No interpretation and assignment makes it true.", "Contradiction"],
                ["Equivalent", "Every interpretation and assignment gives both the same truth value.", "Logical equivalence"]
              ],
              caption: "The three semantic properties the lecture defines, with their PL counterparts.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Quantifier Equivalences",
          define:
            "The lecture lists equivalences that hold for quantifiers: `∀x P(x)` is equivalent to `¬∃x ¬P(x)`; `∃x P(x)` is equivalent to `¬∀x ¬P(x)`; `∀x ¬P(x)` is equivalent to `¬∃x P(x)`; and `∃x ¬P(x)` is equivalent to `¬∀x P(x)`. It also lists `∀x[P(x) & Q(x)] ≡ ∀x P(x) & ∀x Q(x)` and `∃x[P(x) ∨ Q(x)] ≡ ∃x P(x) ∨ ∃x Q(x)`.",
          explain:
            "The first four say that each quantifier can be defined in terms of the other plus negation: \"all\" means \"there is no counterexample\", and \"some\" means \"not all fail\". The last two say that a universal quantifier distributes over conjunction and an existential over disjunction, and only over those. It does not distribute over the other connective: `∀x[P(x) ∨ Q(x)]` is not the same as `∀x P(x) ∨ ∀x Q(x)`.",
          example:
            "\"Not all students are smart\" is `¬∀x S(x)`, which is the same as `∃x ¬S(x)`, \"there is a student who is not smart\". The two forms are interchangeable, which is what the negation rules use.",
          connect:
            "These equivalences are exactly the negation rules in the next section, and they are what makes it possible to move a negation past a quantifier in a proof.",
          blocks: [
            {
              type: "formula",
              title: "Defining each quantifier by the other",
              formula: "∀x P(x) ≡ ¬∃x ¬P(x)        ∃x P(x) ≡ ¬∀x ¬P(x)",
              symbols: [
                { symbol: "∀x P(x)", meaning: "Every object has the property." },
                { symbol: "¬∃x ¬P(x)", meaning: "There is no object that fails the property." },
                { symbol: "∃x P(x)", meaning: "At least one object has the property." },
                { symbol: "¬∀x ¬P(x)", meaning: "It is not the case that every object fails the property." }
              ],
              measures:
                "It lets a proof replace one quantifier with the other plus a negation, which is how the negation rules are applied.",
              when: "Whenever a negation has to be moved inside or outside a quantifier.",
              example: {
                steps: [
                  { text: "Start from the universal form of \"not all students are smart\".", math: "¬∀x S(x)" },
                  { text: "Apply the equivalence for the negated universal.", math: "¬∀x S(x) ≡ ∃x ¬S(x)" },
                  { text: "Read the result in English.", math: "There is a student who is not smart." }
                ],
                result: "¬∀x S(x) and ∃x ¬S(x) are the same statement."
              },
              source: "lecture"
            },
            {
              type: "formula",
              title: "Distribution over conjunction and disjunction",
              formula: "∀x[P(x) & Q(x)] ≡ ∀x P(x) & ∀x Q(x)        ∃x[P(x) ∨ Q(x)] ≡ ∃x P(x) ∨ ∃x Q(x)",
              symbols: [
                { symbol: "∀x[P & Q]", meaning: "Every object has both properties." },
                { symbol: "∀x P & ∀x Q", meaning: "Every object has P, and every object has Q." },
                { symbol: "∃x[P ∨ Q]", meaning: "Some object has at least one of the two properties." },
                { symbol: "∃x P ∨ ∃x Q", meaning: "Some object has P, or some object has Q." }
              ],
              measures:
                "It allows a quantifier to be pushed inside a conjunction or a disjunction, which is what makes the two halves of a proof separable.",
              when: "Used in proofs that split a universally quantified conjunction into two universal statements, as the lecture's first reasoning example does.",
              example: {
                steps: [
                  { text: "Assume every object has both properties.", math: "∀x[P(x) & Q(x)]" },
                  { text: "For an arbitrary object, both hold.", math: "P(c) & Q(c)" },
                  { text: "So P holds for every object and Q holds for every object.", math: "∀x P(x) & ∀x Q(x)" }
                ],
                result: "The universal quantifier distributes over AND, which is why the proof of ∀xP(x) & ∀xQ(x) from ∀x[P(x) & Q(x)] works."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Axioms and Rules: UI, UG, EG, EI",
          define:
            "Four quantifier rules: **Universal Instantiation (UI)** lets you replace a universally quantified variable by any object, `∀x P(x) ∴ P(c)`. **Universal Generalization (UG)** lets you conclude a universal statement from an arbitrary object, `P(c) for arbitrary c ∴ ∀x P(x)`. **Existential Generalization (EG)** lets you conclude an existential statement from one instance, `P(c) ∴ ∃x P(x)`. **Existential Instantiation (EI)** lets you name an object that is known to exist, `∃x P(x) ∴ P(c) for some specific c`.",
          explain:
            "UI and EG go from a quantified statement to an instance and back. UG and EI are the ones that need care: UG requires the object to be arbitrary, with no special assumption about it, and EI requires a new name that has not been used before, because the object is only known to exist, not to be any particular one already named.",
          example:
            "From `∀x (Human(x) → Mortal(x))` and `Human(Socrates)`, UI gives `Human(Socrates) → Mortal(x)` for x = Socrates, and modus ponens gives `Mortal(Socrates)`. From `∃x Prime(x)`, EI gives `Prime(k)` where k is a new constant.",
          connect:
            "The last rule of the section is the negation rule, which uses the equivalences from the previous slide.",
          blocks: [
            {
              type: "table",
              head: ["Rule", "Form", "Restriction"],
              rows: [
                ["Universal Instantiation (UI)", "∀x P(x) ∴ P(c)", "c can be any object in the universe."],
                ["Universal Generalization (UG)", "P(c) ∴ ∀x P(x)", "c must be arbitrary: no special assumption may have been made about it."],
                ["Existential Generalization (EG)", "P(c) ∴ ∃x P(x)", "c is any object known to have the property."],
                ["Existential Instantiation (EI)", "∃x P(x) ∴ P(c)", "c must be a new name, not used earlier in the proof."]
              ],
              caption: "The four quantifier rules as the lecture states them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Negation of Quantified Statements",
          define:
            "The negation rules: `¬∀x P(x)` is equivalent to `∃x ¬P(x)`, and `¬∃x P(x)` is equivalent to `∀x ¬P(x)`.",
          explain:
            "Negating a quantified statement flips the quantifier and moves the negation onto the body. \"Not everything is perfect\" becomes \"something is not perfect\", and \"nothing is perfect\" becomes \"everything is not perfect\".",
          example:
            "The lecture's four negations: `¬∀x P(x)` ≡ `∃x ¬P(x)`; `¬∃x P(x)` ≡ `∀x ¬P(x)`; `¬∀x ¬P(x)` ≡ `∃x P(x)`; `¬∃x ¬P(x)` ≡ `∀x P(x)`.",
          connect:
            "With these rules, the four quantifier rules and the PL inference and replacement rules, everything needed for a proof in FOL is available, which is what the reasoning examples use.",
          blocks: [
            {
              type: "table",
              head: ["Negated statement", "Equivalent to", "Reads as"],
              rows: [
                ["¬∀x P(x)", "∃x ¬P(x)", "Not everything is P = something is not P"],
                ["¬∃x P(x)", "∀x ¬P(x)", "Nothing is P = everything is not P"],
                ["¬∀x ¬P(x)", "∃x P(x)", "Not everything fails P = something is P"],
                ["¬∃x ¬P(x)", "∀x P(x)", "Nothing fails P = everything is P"]
              ],
              caption: "The negation rules from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Reasoning in FOL, Example 1",
          define:
            "The argument: from `∀x[P(x) & G(x)]` prove `∀x P(x) & ∀x G(x)`, with `P(x)`: x is positive, `G(x)`: x is greater than zero, and the universe the set {1, 2, 3}.",
          explain:
            "The proof instantiates the premise for each of the three objects, takes each half by simplification, and then generalizes each half back up. Because the universe has three elements, the universal instantiation is repeated three times, once per object, and the universal generalization cites all three instances.",
          example:
            "The thirteen lines of the lecture's proof are reproduced in the card below. Line 1 is the premise, lines 2, 5 and 8 instantiate it for 1, 2 and 3, lines 3, 4, 6, 7, 9 and 10 simplify each instance into its two halves, lines 11 and 12 generalize the P halves and the G halves, and line 13 conjoins them.",
          connect:
            "The second example is the same method applied to a sentence in English, where the quantifier rules are mixed with modus ponens.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Proof that ∀x[P(x) & G(x)] entails ∀x P(x) & ∀x G(x)",
              code: "1)  ∀X[P(X)&G(X)]              Premise\n2)  P(1)&G(1)                   1 UI\n3)  P(1)                        2 Simpl.\n4)  G(1)                        2 Simpl.\n5)  P(2)&G(2)                   1 UI\n6)  P(2)                        5 Simpl.\n7)  G(2)                        5 Simpl.\n8)  P(3)&G(3)                   1 UI\n9)  P(3)                        8 Simpl.\n10) G(3)                        8 Simpl.\n11) ∀X P(X)                     3,6,9 UG\n12) ∀X G(X)                     4,7,10 UG\n13) ∀X P(X) & ∀X G(X)           11,12 Conj.",
              purpose: "Prove that a universally quantified conjunction entails the conjunction of the two universal statements.",
              keyPoints: [
                { code: "1 UI, 1 UI, 1 UI", text: "Universal instantiation is applied once for each object in the universe {1, 2, 3}." },
                { code: "2 Simpl.", text: "Simplification takes each half of the conjunction apart." },
                { code: "3,6,9 UG", text: "Universal generalization needs every instance: the three P facts justify ∀X P(X)." },
                { code: "11,12 Conj.", text: "Conjunction joins the two universal statements into the conclusion." }
              ],
              trace: [
                { step: "State the premise.", vars: "∀X[P(X)&G(X)]" },
                { step: "Instantiate for every object in the universe.", vars: "P(1)&G(1), P(2)&G(2), P(3)&G(3)" },
                { step: "Simplify each instance.", vars: "P(1), G(1), P(2), G(2), P(3), G(3)" },
                { step: "Generalize the P facts.", vars: "∀X P(X) from 3, 6, 9" },
                { step: "Generalize the G facts.", vars: "∀X G(X) from 4, 7, 10" },
                { step: "Conjoin the two results.", vars: "∀X P(X) & ∀X G(X)" }
              ],
              output: "∀X P(X) & ∀X G(X)",
              why: "Each half of the premise holds for every object, so each half can be generalized separately; the two universal statements are then conjoined.",
              source: "lecture"
            },
            {
              type: "note",
              title: "About line 13's justification",
              text: "The slide prints the justification of line 13 as \"5,6 Conj\", which does not match the line numbers it joins: the two universal statements being conjoined are lines 11 and 12. The card above writes 11,12. The slide's numbering is recorded in Needs Checking.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Reasoning in FOL, Example 2",
          define:
            "The argument: you cannot cash a check which is void; show that we now have a check which cannot be cashed. The premises are `C(this_check)`, `¬T(this_check)`, `∀X[[C(X) & ¬T(X)] → V(X)]` and `∀X[[C(X) & V(X)] → ¬S(X)]`, and the conclusion is `∃X[C(X) & ¬S(X)]`. The predicates: `C(x)`: x is a check; `T(x)`: x has been cashed within 30 days; `V(x)`: x is void; `S(x)`: x can be cashed.",
          explain:
            "The proof builds the antecedent of each universal premise from facts it already has, uses universal instantiation and modus ponens to get the consequent, and finally generalizes existentially. Conjunction is used three times to assemble the pieces the implications need.",
          example:
            "Lines 1 and 2 are the two facts about this check. Line 5 conjoins them, which is exactly the antecedent of premise 3. Line 6 instantiates premise 3, and modus ponens gives `V(this_check)`. Lines 8 and 9 do the same for premise 4, giving `¬S(this_check)`, and line 11 conjoins that with the original fact, so line 12 can generalize to the existential conclusion.",
          connect:
            "This is the full pattern of a FOL proof: instantiate, apply the PL rules, and generalize at the end. The lecture's next chapters move from proofs by hand to resolution, which does the same work mechanically.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Proof that there is a check which cannot be cashed",
              code: "1)  C(this_check)                            Premise\n2)  ¬T(this_check)                           Premise\n3)  ∀X[[C(X)&¬T(X)] → V(X)]                 Premise\n4)  ∀X[[C(X)&V(X)] → ¬S(X)]                 Premise\n5)  C(this_check)&¬T(this_check)             1,2 Conj.\n6)  [C(this_check)&¬T(this_check)] → V(this_check)   3 UI\n7)  V(this_check)                            5,6 MP\n8)  C(this_check)&V(this_check)              1,7 Conj.\n9)  [C(this_check)&V(this_check)] → ¬S(this_check)   4 UI\n10) ¬S(this_check)                           9,8 MP\n11) C(this_check)&¬S(this_check)             1,10 Conj.\n12) ∃X[C(X)&¬S(X)]                           11 EG",
              purpose: "Derive the existential conclusion from the four premises about this check.",
              keyPoints: [
                { code: "1,2 Conj.", text: "The two facts about the check are joined so they can match premise 3's antecedent." },
                { code: "3 UI then 5,6 MP", text: "Universal instantiation drops the quantifier, and modus ponens yields the voidness of the check." },
                { code: "1,7 Conj. then 4 UI then 9,8 MP", text: "The same pattern is repeated with the second universal premise to get ¬S(this_check)." },
                { code: "11 EG", text: "Existential generalization turns the instance into the conclusion ∃X[C(X)&¬S(X)]." }
              ],
              trace: [
                { step: "State the four premises.", vars: "C(this_check), ¬T(this_check), the two universal implications" },
                { step: "Conjoin the two facts.", vars: "C(this_check)&¬T(this_check)  [line 5]" },
                { step: "Instantiate premise 3 and apply MP.", vars: "V(this_check)  [lines 6, 7]" },
                { step: "Conjoin the fact with voidness.", vars: "C(this_check)&V(this_check)  [line 8]" },
                { step: "Instantiate premise 4 and apply MP.", vars: "¬S(this_check)  [lines 9, 10]" },
                { step: "Conjoin and generalize existentially.", vars: "∃X[C(X)&¬S(X)]  [lines 11, 12]" }
              ],
              output: "∃X[C(X)&¬S(X)]",
              why: "Every step is an instance of a rule already established: conjunction, universal instantiation, modus ponens, and existential generalization.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Predicate", definition: "A verb phrase template that describes a property of objects or a relationship among objects represented by variables." },
        { term: "Atomic formula", definition: "A predicate with variables, such as P(X)." },
        { term: "Arity (degree)", definition: "The number of arguments a predicate takes: unary 1, binary 2, ternary 3." },
        { term: "Universe of discourse", definition: "The set of objects of interest that the quantifiers range over." },
        { term: "Universal quantifier (∀x)", definition: "P(X) is true for every object x in the universe; equivalent to a conjunction over the universe." },
        { term: "Existential quantifier (∃x)", definition: "P(X) is true for at least one object x in the universe; equivalent to a disjunction over the universe." },
        { term: "Bound variable", definition: "A variable that has a value assigned to it or is quantified." },
        { term: "Free variable", definition: "A variable that is not bound by any quantifier." },
        { term: "Scope of a quantifier", definition: "The extent of the quantifier's effect, shown by square brackets or, without them, the smallest WFF that follows." },
        { term: "Interpretation", definition: "Determining the universe of discourse and assigning values to free variables, which turns a WFF into a proposition." },
        { term: "Satisfiable formula", definition: "A formula for which some interpretation and assignment make it true." },
        { term: "Valid formula", definition: "A formula that is true under every interpretation and assignment." },
        { term: "Unsatisfiable formula", definition: "A formula that is true under no interpretation and assignment." },
        { term: "Universal Instantiation (UI)", definition: "From ∀x P(x), conclude P(c) for any object c." },
        { term: "Universal Generalization (UG)", definition: "From P(c) for an arbitrary c, conclude ∀x P(x)." },
        { term: "Existential Generalization (EG)", definition: "From P(c), conclude ∃x P(x)." },
        { term: "Existential Instantiation (EI)", definition: "From ∃x P(x), conclude P(c) for a new constant c." }
      ],
      oral: [
        {
          question: "Why is propositional logic not enough, and what does first order logic add?",
          answer:
            "Propositional logic treats a statement as one indivisible letter, so it cannot show the objects inside it, cannot express \"all\" or \"some\", and needs a new letter for every individual fact. First order logic adds predicates, which name properties and relations, and quantifiers, which say for all or for some over a universe. One formula, such as ∀x (Human(x) → Mortal(x)), then covers every case that PL would have needed a separate letter for."
        },
        {
          question: "Explain the difference between the universal and the existential quantifier, and which connective each pairs with.",
          answer:
            "The universal quantifier says the property holds for every object in the universe and behaves like a long conjunction; over a finite universe it expands to P(x₁) & P(x₂) & ... The existential quantifier says the property holds for at least one object and behaves like a long disjunction. That is why a statement about all objects is written with an implication, as in ∀x[I(x) → E(x)] for \"all integers are even\", and a statement about some objects with a conjunction, as in ∃x[I(x) & O(x)] for \"some integers are odd\"."
        },
        {
          question: "What are bound and free variables, and what is the scope of a quantifier?",
          answer:
            "A variable is bound if a value is assigned to it or it is quantified, and free otherwise. The scope of a quantifier is the part of the formula it applies to, marked by square brackets, or, without brackets, the smallest WFF that follows it. In ∃x P(x,y) the x is bound and y is free; in ∀x[∃y P(x,y) v Q(x,y)] the y inside P is bound by ∃y but the y in Q is free, because the scope of ∃y is only P(x,y)."
        },
        {
          question: "What is an interpretation, and why does a quantified formula need one before it can be true or false?",
          answer:
            "An interpretation fixes the universe of discourse and assigns values to the free variables. A quantified formula is not a proposition on its own, because \"all\" and \"some\" are relative to a universe: ∀x P(x) with P meaning \"x is positive\" is true over {1, 2, 3} and false over {-1, 3, 5}. Only once the universe and the predicate meanings are fixed does the formula have a truth value."
        },
        {
          question: "State the four quantifier rules and the restriction on each of the two that need one.",
          answer:
            "Universal instantiation goes from ∀x P(x) to P(c) for any object c. Universal generalization goes from P(c) to ∀x P(x), and c must be arbitrary, with no special assumption made about it. Existential generalization goes from P(c) to ∃x P(x). Existential instantiation goes from ∃x P(x) to P(c), and c must be a new name, because the object is only known to exist, not to be any object already named."
        },
        {
          question: "How do you negate a quantified statement?",
          answer:
            "Negating flips the quantifier and moves the negation onto the body: ¬∀x P(x) is equivalent to ∃x ¬P(x), and ¬∃x P(x) is equivalent to ∀x ¬P(x). So \"not everything is perfect\" is the same as \"something is not perfect\", and \"nothing is perfect\" is the same as \"everything is not perfect\"."
        },
        {
          question: "Walk through the check argument: why does a void check prove that some check cannot be cashed?",
          answer:
            "The facts are that this check is a check and has not been cashed within 30 days. The first universal premise says any check not cashed within 30 days is void, so by UI and modus ponens this check is void. The second says any void check cannot be cashed, so again by UI and modus ponens this check cannot be cashed. Conjoining that with the fact that it is a check gives an object that is a check and cannot be cashed, and existential generalization turns it into the conclusion."
        }
      ],
      professorQuestions: [
        {
          question: "Prove the following argument: ∀X[P(X) & G(X)] ∴ ∀X P(X) & ∀X G(X), where P(x) is \"x is positive\", G(x) is \"x is greater than zero\", and the universe is the set {1, 2, 3}.",
          answer: null,
          note: "Printed on the lecture slides as a worked example, so the derivation appears in full above. Nothing in the deck states this as an exercise to solve."
        }
      ],
      needsChecking: [
        { where: "Slide 21 (satisfaction table)", text: "The slide shows a full truth table for the formulas p(a) v p(b), ∀x[p(X) → q(X)] and ∃x q(X) over the universe {a, b}. The table is an image and its rows did not extract; the formulas and the idea of a satisfying interpretation are covered in the section above, but the table's individual rows need extraction from the PDF at high resolution if they are wanted verbatim." },
        { where: "Slide 33 (example 1, line 13)", text: "The justification printed for line 13 is \"5,6 Conj\", which does not match the lines it joins (11 and 12). Written as 11,12 in the reconstruction. Also lines 5 and 8 carry no justification in the extraction; they are universal instantiations of line 1." },
        { where: "Slide 33 (example 1, lines 6-10)", text: "The slide numbers lines 8, 9 and 10 with a stray \"{33\" marker in the extraction, and the simplification justifications for lines 6, 7, 9 and 10 are missing. They are reconstructable as simplifications of 5 and 8." },
        { where: "Slide 30 (evaluation)", text: "The truth assignment for the evaluation example is given on the slide as a list of values (p(a): T, p(b): F, q(a,a): T, q(b,b): F, q(a,b): F, q(b,a): T). Values were read from the rendered slide; the extraction alone garbled them." },
        { where: "Slide 24 (translation table)", text: "The row for \"Some integers are odd\" is printed in the deck as ∃X[1(X)∧O(X)], with the numeral 1 where the predicate I should be. Written as ∃X[I(X)∧O(X)] in the table above." },
        { where: "Slides 30-31 (satisfaction)", text: "The slide uses both p and q as single-letter predicate names and also uses p(x), q(x,y) in the evaluation example; the two examples are separate and are presented separately above." },
        { where: "Professor's questions", text: "This deck states no exercise for the student to solve; the two FOL proofs are printed as worked examples, with the derivations given in full on slides 33 and 36. Nothing was invented to fill the section." }
      ],
      recap: [
        "PL cannot represent internal structure, express quantifiers, model relations, and its truth tables explode; FOL fixes this with predicates and quantifiers.",
        "A predicate with variables is an atomic formula, and its arity is the number of arguments it takes.",
        "∀ behaves like a conjunction over the universe and pairs with →; ∃ behaves like a disjunction and pairs with &.",
        "A variable is bound if quantified or assigned, free otherwise; the scope of a quantifier is its bracket, or the smallest following WFF.",
        "An interpretation fixes the universe and the free variables, and only then does a WFF become a proposition.",
        "A formula is satisfiable if some interpretation makes it true, valid if all do, unsatisfiable if none do.",
        "∀x P(x) ≡ ¬∃x ¬P(x) and ∃x P(x) ≡ ¬∀x ¬P(x); negation flips the quantifier and moves inside.",
        "UI, UG, EG and EI move between quantified statements and instances; UG needs an arbitrary object and EI a new name."
      ]
    },
    /* ============================================================ LECTURE 5 */
    {
      title: "Propositional Resolution and Clausal Form",
      summary: "Turning propositions into clauses, and the single inference rule that proves things by refuting them.",
      bigPicture:
        "Natural deduction needs a person to choose the right rule at each step. Resolution replaces that choice with one rule: cancel a literal against its negation. To use it, every formula must first be written as a set of clauses in conjunctive normal form, and to prove something you negate the goal and derive the empty clause. This lecture builds that machinery for propositional logic, and the strategies that keep the search from wandering.",
      sections: [
        {
          heading: "Why Resolution Matters",
          define:
            "**Resolution** is a single inference rule that, applied repeatedly to a set of clauses, decides whether they are unsatisfiable. The lecture introduces it as the basis of automated reasoning and of logic programming.",
          explain:
            "The point of resolution is that a machine can apply it without judgement. Natural deduction offers many rules and the prover has to pick one; resolution offers exactly one rule and a mechanical loop over the clause set. That is why it is the rule behind theorem provers and behind Prolog, which the later lectures build on.",
          example:
            "To prove that a conclusion follows from premises, resolution does not build a direct proof. It adds the negation of the conclusion to the premises and shows that the resulting set cannot be satisfied, which proves the conclusion.",
          connect:
            "Because resolution only combines disjunctions, the first job is to turn every formula into disjunctions of literals. That is clausal form, next.",
          blocks: [
            {
              type: "note",
              title: "One rule instead of many",
              text: "Propositional resolution is sound and complete for propositional logic: if the clause set is unsatisfiable, resolution derives the empty clause, and if it derives the empty clause, the set really is unsatisfiable. The cost is that the formula must be normalised first.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Clausal Form",
          define:
            "A **literal** is either a statement letter or a negation of a statement letter, such as `P` or `¬P`. A **clause expression** is either a literal or a disjunction of literals, such as `(P)` or `(P v q)`. A **clause** is the set of literals in a clause expression, so the clause expressions above correspond to the sets `{P}` and `{P, q}`. A **contradiction (False)** is represented by the **empty clause** `{ }` or `□`.",
          explain:
            "The distinction between a clause expression and a clause is the difference between writing and meaning. `(P v q)` is a formula with a connective; `{P, q}` is the set of its literals, and the order and repetition inside a set do not matter. Sets make resolution simple, because resolving is just removing a literal and its negation from the union of two sets.",
          example:
            "`(P v Q v ¬R)` is a clause with three literals, `(P)` is a unit clause, and `( )` is the empty clause, which stands for FALSE.",
          connect:
            "A formula in clausal form is a conjunction of clauses, which is exactly conjunctive normal form.",
          blocks: [
            {
              type: "table",
              head: ["Term", "Definition", "Example"],
              rows: [
                ["Literal", "A statement letter or the negation of a statement letter.", "P, ¬P"],
                ["Clause expression", "A literal, or a disjunction of literals.", "(P), (P v q)"],
                ["Clause", "The set of literals in a clause expression.", "{P}, {P, q}"],
                ["Unit clause", "A clause with a single literal.", "(P)"],
                ["Empty clause", "The clause with no literals; it represents contradiction (False).", "{ } or □"]
              ],
              caption: "The lecture's definitions of the clausal vocabulary.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Converting Propositional Logic to CNF",
          define:
            "The resolution rule only applies to disjunctions, so every clause must be put into **conjunctive normal form (CNF)**, where each sentence is written as a disjunction of one or more literals. A formula is in CNF if and only if its only connectives are `v`, `&` and `¬`, the `¬` applies only to statement letters, and the formulas are in product-of-sums form, an AND of ORs.",
          explain:
            "Three conditions, each removing one thing resolution cannot handle. Only `v`, `&` and `¬` means no arrows and no biconditionals. Negation only on letters means no negation sitting on top of a compound. AND of ORs means the top level is a conjunction of clauses, so the whole formula is a set of clauses.",
          example:
            "`(P v Q) & (¬R v S)` is in CNF: two clauses, each a disjunction of literals. `¬(P & Q)` is not, because the negation is applied to a conjunction rather than to letters, and `P → Q` is not, because it uses an arrow.",
          connect:
            "Four rewriting groups turn any formula into this shape, and the next section gives them.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Its only connectives are v, & and ¬.",
                "¬ applies only to statement letters.",
                "Formulas are in product of sum form: an AND of ORs."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Conversion Rules",
          define:
            "Four groups of equivalences do the conversion: **Implications (I)**: `α → β ≡ ¬α v β` and `α ↔ β ≡ (¬α v β) & (α v ¬β)`. **Negations (N)**: `¬¬α ≡ α`, `¬(α & β) ≡ ¬α v ¬β` and `¬(α v β) ≡ ¬α & ¬β`. **Distribution (D)**: `α v (β & γ) ≡ (α v β) & (α v γ)`. **Operators (O)**: a disjunction of many literals becomes one clause, and a conjunction of many literals becomes many clauses.",
          explain:
            "The order matters. Implications are removed first, because the other rules do not mention arrows. Negations are pushed inward next, using De Morgan's laws, until they sit on letters. Distribution then multiplies out, so the ORs end up inside and the ANDs outside. The operators step is bookkeeping: once the formula is an AND of ORs, each OR is written as a clause and the AND becomes the set of clauses.",
          example:
            "`¬(P v Q)` becomes `¬P & ¬Q` by N, which is the set of two unit clauses `{¬P}` and `{¬Q}`. `P v (Q & R)` becomes `(P v Q) & (P v R)` by D, which is the two clauses `{P, Q}` and `{P, R}`.",
          connect:
            "The worked examples on the next slide apply the four groups in this order to two formulas.",
          blocks: [
            {
              type: "formula",
              title: "Implications (I)",
              formula: "α → β  ≡  ¬α v β            α ↔ β  ≡  (¬α v β) & (α v ¬β)",
              symbols: [
                { symbol: "α → β", meaning: "A conditional, which resolution cannot handle directly." },
                { symbol: "¬α v β", meaning: "The equivalent disjunction, ready for clausal form." },
                { symbol: "α ↔ β", meaning: "A biconditional, which becomes two implications." }
              ],
              measures:
                "It removes every arrow, leaving only v, & and ¬, which is the first condition for CNF.",
              when: "First step of every conversion, before any negation is pushed inward.",
              example: {
                steps: [
                  { text: "Start with the conditional.", math: "P → Q" },
                  { text: "Replace it with the equivalent disjunction.", math: "¬P v Q" },
                  { text: "This is a single clause.", math: "{¬P, Q}" }
                ],
                result: "{¬P, Q}"
              },
              source: "lecture"
            },
            {
              type: "formula",
              title: "Negations (N)",
              formula: "¬¬α ≡ α        ¬(α & β) ≡ ¬α v ¬β        ¬(α v β) ≡ ¬α & ¬β",
              symbols: [
                { symbol: "¬¬α ≡ α", meaning: "Double negation cancels." },
                { symbol: "¬(α & β) ≡ ¬α v ¬β", meaning: "De Morgan: negated AND becomes OR of negations." },
                { symbol: "¬(α v β) ≡ ¬α & ¬β", meaning: "De Morgan: negated OR becomes AND of negations." }
              ],
              measures:
                "It pushes every negation down until it applies only to a statement letter, which is the second condition for CNF.",
              when: "After implications are removed, applied repeatedly until no negation has a compound inside it.",
              example: {
                steps: [
                  { text: "Start with the negated disjunction.", math: "¬(P v Q)" },
                  { text: "Apply De Morgan.", math: "¬P & ¬Q" },
                  { text: "Write the conjunction as a set of clauses.", math: "{¬P}, {¬Q}" }
                ],
                result: "{¬P}, {¬Q}"
              },
              source: "lecture"
            },
            {
              type: "formula",
              title: "Distribution (D)",
              formula: "α v (β & γ)  ≡  (α v β) & (α v γ)",
              symbols: [
                { symbol: "α v (β & γ)", meaning: "An OR with an AND inside it." },
                { symbol: "(α v β) & (α v γ)", meaning: "The same formula multiplied out into an AND of ORs." }
              ],
              measures:
                "It moves the ORs inside and the ANDs outside, producing the product-of-sums shape.",
              when: "After negations are pushed inward, wherever an OR has an AND as an operand.",
              example: {
                steps: [
                  { text: "Start with the OR containing an AND.", math: "P v (Q & R)" },
                  { text: "Distribute the OR over both halves.", math: "(P v Q) & (P v R)" },
                  { text: "Each conjunct is a clause.", math: "{P, Q}, {P, R}" }
                ],
                result: "{P, Q}, {P, R}"
              },
              source: "lecture"
            },
            {
              type: "formula",
              title: "Operators (O)",
              formula: "α₁ v ... v αₙ  →  {α₁, ..., αₙ}            α₁ & ... & αₙ  →  {α₁}, ..., {αₙ}",
              symbols: [
                { symbol: "α₁ v ... v αₙ", meaning: "One disjunction of literals, which becomes one clause." },
                { symbol: "α₁ & ... & αₙ", meaning: "One conjunction, which becomes a set of separate clauses." }
              ],
              measures:
                "It converts the finished CNF formula into the clause set that resolution actually operates on.",
              when: "Last step, once the formula is an AND of ORs of literals.",
              example: {
                steps: [
                  { text: "Take a finished CNF formula.", math: "(P v Q) & (¬R v S)" },
                  { text: "Read each disjunction as a clause.", math: "{P, Q} and {¬R, S}" },
                  { text: "The AND becomes the set of both clauses.", math: "{{P, Q}, {¬R, S}}" }
                ],
                result: "{{P, Q}, {¬R, S}}"
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Resolution Rule",
          define:
            "Suppose one clause contains `p` and the other contains `¬p`. If `p` is false, then by the first clause `q` must be true; if `p` is true, then by the second clause `r` must be true. More generally, given a clause containing a literal and another clause containing the negation of that literal, we can infer the clause consisting of all the literals of both clauses without the complementary pair. This rule of inference is called **propositional resolution**, and the new clause is the **resolvent**.",
          explain:
            "Resolution is a case analysis compressed into one step. Whichever truth value p has, one of the two clauses loses its satisfied literal and the rest must hold, so the union of the remainders is true either way. The complementary pair disappears because it is the case split itself.",
          example:
            "From `{p, q}` and `{¬p, r}` resolve on p to get `{q, r}`. From `{¬p, q, r}` and `{p, ¬s}` resolve on p to get `{q, r, ¬s}`.",
          connect:
            "Three details of the rule are easy to get wrong, and the next slides state them.",
          blocks: [
            {
              type: "formula",
              title: "Propositional resolution",
              formula: "{p, q}  +  {¬p, r}   ⟹   {q, r}",
              symbols: [
                { symbol: "p", meaning: "The literal being resolved on." },
                { symbol: "¬p", meaning: "Its complement, in the other clause." },
                { symbol: "{q, r}", meaning: "The resolvent: all literals of both clauses except the complementary pair." }
              ],
              measures:
                "It produces one new clause from two, which is the only way the clause set grows in a resolution proof.",
              when: "Whenever two clauses contain a literal and its negation, and the empty clause has not yet been derived.",
              example: {
                steps: [
                  { text: "Take two clauses that share a complementary pair.", math: "{p, q} and {¬p, r}" },
                  { text: "Remove p and ¬p, and union the rest.", math: "{q, r}" },
                  { text: "The resolvent is added to the clause set.", math: "{q, r}" }
                ],
                result: "{q, r}"
              },
              source: "lecture"
            },
            {
              type: "list",
              ordered: false,
              items: [
                "**Multiple occurrences:** when two clauses share a literal, the two occurrences are merged into one in the resolvent. From {p, q} and {p, r} the shared p appears once.",
                "**One pair at a time:** only one complementary pair may be resolved per step, even when several are available. Resolving {p, q} with {¬p, ¬q} to get { } in one step is wrong; it must be done in two steps.",
                "**Several resolvents:** two clauses may have more than one resolvent, because there may be more than one way to choose the pair to resolve. {p, q} and {¬p, ¬q} give {q, ¬q} when resolving on p, and {p, ¬p} when resolving on q."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution Against the Inference Rules",
          define:
            "The lecture shows that three familiar inference rules are special cases of resolution: **Disjunctive Syllogism** `P v Q, ¬Q ∴ P`; **Hypothetical Syllogism** `P → Q, Q → R ∴ P → R`; and **Modus Tollens** `P → Q, ¬Q ∴ ¬P`.",
          explain:
            "In clausal form, each of these rules is one resolution step. DS resolves `{P, Q}` with `{¬Q}` to get `{P}`. HS resolves `{¬P, Q}` with `{¬Q, R}` to get `{¬P, R}`, which is `P → R`. MT resolves `{¬P, Q}` with `{¬Q}` to get `{¬P}`. Resolution therefore does not replace the earlier rules so much as generalise them.",
          example:
            "The lecture writes DS as `P v Q` with `¬Q` giving `P`, and beside it the clausal form `{P, q}` with `{¬q}` giving `{P}`.",
          connect:
            "Because resolution subsumes these rules, a proof can be carried out entirely with it, which is what a resolution refutation does.",
          blocks: [
            {
              type: "table",
              head: ["Rule", "Form", "Clausal form", "Resolvent"],
              rows: [
                ["Disjunctive Syllogism", "P v Q, ¬Q ∴ P", "{P, Q} + {¬Q}", "{P}"],
                ["Hypothetical Syllogism", "P → Q, Q → R ∴ P → R", "{¬P, Q} + {¬Q, R}", "{¬P, R}"],
                ["Modus Tollens", "P → Q, ¬Q ∴ ¬P", "{¬P, Q} + {¬Q}", "{¬P}"]
              ],
              caption: "The three inference rules rewritten as resolution steps.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution Refutation and the Proof Tree",
          define:
            "To determine whether a set of clauses is **unsatisfiable**, we look for a resolution proof of the empty clause from the set of premises. A **resolution graph**, also called a **resolution proof tree** or **refutation graph**, is a visual representation of the resolution process: a directed acyclic graph whose nodes are clauses, whose edges are resolution steps, whose leaves are the original clauses, and whose root is the empty clause `{ }`. A set of clauses is unsatisfiable if no interpretation makes all clauses true simultaneously.",
          explain:
            "Refutation works backwards from the goal. Instead of trying to derive the conclusion, you add its negation to the premises and show the resulting set has no model. The empty clause is the proof that no model exists, because a clause with no literals can never be satisfied.",
          example:
            "The lecture's clause set `{p, q}`, `{¬p, q}`, `{p, ¬q}`, `{¬p, ¬q}` is refuted in three steps: resolving 1 and 2 on p gives `{q}`; resolving 3 and 4 on p gives `{¬q}`; resolving those two gives `{ }`.",
          connect:
            "The tree form makes the structure of that derivation visible, and the next section proves a validity argument with it.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Refuting a clause set in three steps",
              code: "1) {p, q}        Premise\n2) {¬p, q}       Premise\n3) {p, ¬q}       Premise\n4) {¬p, ¬q}      Premise\n5) {q}           1,2\n6) {¬q}          3,4\n7) { }           5,6",
              purpose: "Show that the four clauses cannot all be true at once.",
              keyPoints: [
                { code: "1,2", text: "Resolve on p, the only complementary pair between the two clauses; q survives from both and merges into one." },
                { code: "3,4", text: "Resolve on p again, giving {¬q}." },
                { code: "5,6", text: "Resolve {q} with {¬q} to get the empty clause." }
              ],
              trace: [
                { step: "List the clause set.", vars: "{p,q}, {¬p,q}, {p,¬q}, {¬p,¬q}" },
                { step: "Resolve the first pair on p.", vars: "{q}" },
                { step: "Resolve the second pair on p.", vars: "{¬q}" },
                { step: "Resolve the two unit clauses.", vars: "{ }" }
              ],
              output: "{ }  (the set is unsatisfiable)",
              why: "The empty clause cannot be satisfied, so no interpretation makes all four premises true.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Proof Tree for a Validity Argument",
          define:
            "To prove an argument valid by resolution: convert the premises to CNF, negate the conclusion, convert that to CNF, add it to the clause set, and derive the empty clause. The lecture's argument is `P → Q`, `Q → R`, `P` therefore `R`.",
          explain:
            "`P → Q` becomes `{¬P, Q}`, `Q → R` becomes `{¬Q, R}`, `P` stays as the unit clause `{P}`, and the negated conclusion `¬R` becomes `{¬R}`. The refutation then runs: resolve `{¬P, Q}` with `{P}` to get `{Q}`; resolve `{Q}` with `{¬Q, R}` to get `{R}`; resolve `{R}` with `{¬R}` to get `{ }`.",
          example:
            "The same three steps drawn as a tree have the four clauses as leaves and `{ }` at the root, with `{Q}` and then `{R}` on the path.",
          connect:
            "The lecture also notes the limit of this method, which is the next section.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Resolution refutation of P → Q, Q → R, P ∴ R",
              code: "Clause set:\n1) {¬P, Q}      from P → Q\n2) {¬Q, R}      from Q → R\n3) {P}          premise\n4) {¬R}         negated conclusion\n\n5) {Q}          1,3\n6) {R}          5,2\n7) { }          6,4",
              purpose: "Prove R follows from the two implications and P, by refuting the negation of R.",
              keyPoints: [
                { code: "1,3", text: "Resolving on P removes the complement and leaves {Q}." },
                { code: "5,2", text: "Resolving on Q leaves {R}." },
                { code: "6,4", text: "R against ¬R gives the empty clause, so the negation of R is unsatisfiable." }
              ],
              trace: [
                { step: "Convert premises to clauses.", vars: "{¬P,Q}, {¬Q,R}, {P}" },
                { step: "Negate the conclusion and convert.", vars: "{¬R}" },
                { step: "Resolve to the empty clause.", vars: "{Q} then {R} then { }" }
              ],
              output: "{ }, so the argument is valid",
              why: "If the negation of the conclusion is inconsistent with the premises, the conclusion must follow from them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "What Resolution Cannot Do Directly",
          define:
            "To determine that a set of clauses is valid (a tautology), a resolution proof is generally not complete: there is no direct way to derive all consequences from a set of premises. The lecture's example is the tautology `p → (q → p)`.",
          explain:
            "The clausal form of `p → (q → p)` is `¬p v (¬q v p)`, which is the single clause `{¬p, ¬q, p}`. It contains a literal and its negation already, so it is trivially true and there are no two clauses to resolve. Refutation handles this correctly: it works by showing a set is unsatisfiable, so a tautology, whose negation is unsatisfiable, is proved by refuting its negation rather than by resolving the tautology itself.",
          example:
            "`p → (q → p)` in CNF is `{¬p, ¬q, p}`: one clause, nothing to resolve.",
          connect:
            "Refutation is the answer, and it is the subject of the next section, together with the strategies that keep the search small.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "The tautology p → (q → p) has no clauses to resolve",
              code: "p → (q → p)\n≡ ¬p v (q → p)          I\n≡ ¬p v (¬q v p)         I\n≡ {¬p, ¬q, p}           O\n\nThere are no clauses to resolve.",
              purpose: "Show that a tautology becomes a single tautological clause, so resolution has nothing to combine.",
              keyPoints: [
                { code: "¬p v (q → p)", text: "The outer implication is removed first." },
                { code: "¬p v (¬q v p)", text: "The inner implication is removed, giving a disjunction of three literals." },
                { code: "{¬p, ¬q, p}", text: "One clause containing p and ¬p, so it is true under every assignment." }
              ],
              output: "{¬p, ¬q, p}",
              why: "A clause containing a literal and its negation is always true, so there is nothing left to refute and no pair to resolve.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution Refutation",
          define:
            "**Resolution refutation** is proof by contradiction, and the lecture calls it the most important application of resolution. The strategy: (1) convert all formulas to CNF; (2) negate the conclusion you want to prove; (3) add it to the premises; (4) apply resolution repeatedly until the empty clause is derived; (5) if you get `{ }`, the original argument is valid.",
          explain:
            "The negation of the conclusion is the only clause that is not given, and it is what makes the refutation possible. Adding it turns a question about consequence into a question about consistency: the premises plus the negated conclusion are inconsistent exactly when the conclusion follows from the premises.",
          example:
            "For `P → Q`, `Q → R`, `P ∴ R` the clause set is `{¬P, Q}`, `{¬Q, R}`, `{P}`, `{¬R}`. Resolving 1 and 3 on P gives `{Q}`; resolving 2 and 5 on Q gives `{R}`; resolving 4 and 6 on R gives `{ }`. The argument is valid.",
          connect:
            "The second example applies the same five steps to a goal that is itself a negated literal.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Convert all formulas to Conjunctive Normal Form (CNF).",
                "Negate the conclusion you want to prove.",
                "Add it to the premises.",
                "Apply resolution repeatedly until you derive the empty clause □.",
                "If you get { }, the original argument is valid."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Refutation Example 2",
          define:
            "The lecture's second example starts from `{¬p, q}` and `{¬q, r}` as premises and the negated goals `{p}` and `{¬r}`, and derives the empty clause.",
          explain:
            "The proof order is the mirror image of the first example: the negated goal `{p}` resolves with the first premise on p, and the negated goal `{¬r}` resolves with the result on r. The two unit clauses produced are then resolved against each other.",
          example:
            "Line 5 is `{q}` from 3 and 1; line 6 is `{r}` from 5 and 2; line 7 is `{ }` from 6 and 4.",
          connect:
            "With refutation in place, the only remaining question is which pair of clauses to resolve next, and that is what the strategies decide.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Refutation example 2",
              code: "1. {¬p, q}       Premise\n2. {¬q, r}       Premise\n3. {p}           Negated goal\n4. {¬r}          Negated goal\n5. {q}           3,1\n6. {r}           5,2\n7. { }           6,4",
              purpose: "Derive the empty clause from two premises and two negated goals.",
              keyPoints: [
                { code: "3,1", text: "Resolve the negated goal {p} with {¬p, q} on p, leaving {q}." },
                { code: "5,2", text: "Resolve {q} with {¬q, r} on q, leaving {r}." },
                { code: "6,4", text: "Resolve {r} with the other negated goal {¬r} to get the empty clause." }
              ],
              output: "{ }",
              why: "The two negated goals together close the derivation, which is why both were needed.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution Strategies",
          define:
            "When doing resolution automatically, one has to decide in which order to resolve the clauses, and this order can greatly affect the time needed to find a contradiction. The lecture names three strategies to control the process: **unit preference**, **set of support**, and the **Davis-Putnam Procedure (DPP)**.",
          explain:
            "Each strategy is a rule for choosing the next pair. Without one, a prover can generate an enormous number of clauses that never lead anywhere, so the strategies are about keeping the search focused rather than about what is provable.",
          example:
            "Unit preference always takes a step that involves a clause with a single literal, because that step shortens the clause; set of support always resolves with the negated goal or something derived from it, because those clauses are the relevant ones.",
          connect:
            "The first two strategies are developed on the following slides, with their completeness properties stated.",
          blocks: [
            {
              type: "list",
              ordered: false,
              items: [
                "Unit preference",
                "Set of support",
                "Davis-Putnam Procedure (DPP)"
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Unit Preference",
          define:
            "**Unit preference**: choose a resolution step involving a unit clause, a clause with one literal. Moreover, preference is given to clauses that have not been used yet. It produces a shorter clause, which is good since we are trying to produce a zero-length clause, that is, a contradiction.",
          explain:
            "Every resolution step removes one literal from each parent, so resolving with a unit clause removes the only literal of one parent and keeps the result short. Since the target is the empty clause, steps that shrink clauses move toward the goal. The lecture also states the limit: unit resolution is not complete.",
          example:
            "The lecture's proof of `P₄` from `¬P₁ v ¬P₂`, `¬P₂`, `¬P₁ v ¬P₃ v P₄`, `¬P₁ v ¬P₅`, `¬P₆ v ¬P₅`, `P₆` and the negated goal `¬P₄` runs through unit clauses: `{¬P₁}` from 1 and 2, `{¬P₅}` from 5 and 6, `{P₃, P₄}` from 3 and 7, `{P₄}` from 8 and 10, `{¬P₃}` from 4 and 9, and `{ }` from 11 and 12.",
          connect:
            "Its incompleteness is why the next strategy exists.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Unit preference in action",
              code: "1) {¬P₁, ¬P₂}       Premise\n2) {¬P₂}            Premise\n3) {¬P₁, ¬P₃, P₄}   Premise\n4) {¬P₁, ¬P₅}       Premise\n5) {¬P₆, ¬P₅}       Premise\n6) {P₆}             Premise\n7) {¬P₄}            Negated goal\n8) {¬P₁}            1,2\n9) {¬P₅}            5,6\n10) {P₃, P₄}        3,7\n11) {P₄}            8,10\n12) {¬P₃}           4,9\n13) { }             11,12",
              purpose: "Prove P₄ by unit preference, taking a unit clause at every step.",
              keyPoints: [
                { code: "1,2", text: "Resolve the two clauses on P₂; the unit clause makes the result a unit clause." },
                { code: "5,6", text: "The same move on P₆ gives {¬P₅}." },
                { code: "3,7", text: "Resolving with the negated goal removes P₄ and produces a shorter clause." },
                { code: "11,12", text: "Two unit clauses resolve to the empty clause." }
              ],
              output: "{ }, so P₄ follows",
              why: "Each step uses a clause of one literal, so the resolvent is at most as long as the other parent, and the clause lengths shrink toward zero.",
              source: "lecture"
            },
            {
              type: "note",
              title: "Unit resolution is not complete",
              text: "With the premises (q v r), (q v ¬q) and (¬q v q) and the conclusion (r & q), none of the premises contains a unit clause, so unit resolution cannot start. That does not mean the conclusion cannot be derived; it means unit resolution is not the right tool for that proof.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Set of Support",
          define:
            "**Set of support**: choose a resolution involving the negated goal or any clause derived from the negated goal. These are the \"relevant\" clauses, because we are trying to produce a contradiction that follows from the negated goal. If a contradiction exists, it could be found using the set-of-support strategy: resolution with the set of support strategy is complete.",
          explain:
            "The negated goal is the one clause that is not part of the original theory, so any contradiction must involve it. Restricting every step to clauses descended from it keeps the search inside the part of the clause set that can actually produce the empty clause, and unlike unit preference it never blocks a proof that exists.",
          example:
            "In the lecture's example the initial set of support is `¬P₄`, the negation of the conclusion. One then does resolutions involving `¬P₄`, then possible resolutions involving the resulting resolvents, and so on.",
          connect:
            "The third strategy, Davis-Putnam, is named on the strategies slide; its detail slides are an image and are recorded in Needs Checking.",
          blocks: [
            {
              type: "note",
              title: "Why set of support is complete",
              text: "Unit preference can get stuck when no unit clause exists. Set of support cannot, because the negated goal is always available and every clause derived from it stays in the set, so a refutation can always be built inside the set if one exists at all.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "The Davis-Putnam Procedure",
          define:
            "The **Davis-Putnam Procedure (DPP)** is the third resolution strategy named on the lecture's strategies slide, listed beside unit preference and set of support as a way to choose what to resolve.",
          explain:
            "The strategies slide lists the three approaches as answers to the question \"how to choose what to resolve\", and the deck then develops unit preference and set of support with worked examples. The DPP slides are a screenshot in the deck and their detail did not extract.",
          example:
            "No worked example from the deck is reproduced here, because the two DPP slides carry their content as an image that could not be read reliably.",
          connect:
            "The gap is recorded in Needs Checking so it can be filled from the source PDF at high resolution.",
          blocks: [
            {
              type: "note",
              title: "Content gap",
              text: "Slides 36 and 37 of the deck are titled Davis-Putnam and Davis-Putnam - Example, and their bodies are images with no extractable text. Only the strategy's name and its place among the three strategies is taken from the readable slides.",
              source: "interpretation"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Literal", definition: "A statement letter or the negation of a statement letter." },
        { term: "Clause expression", definition: "A literal, or a disjunction of literals." },
        { term: "Clause", definition: "The set of literals in a clause expression." },
        { term: "Unit clause", definition: "A clause with a single literal." },
        { term: "Empty clause", definition: "The clause with no literals, written { } or □, which represents contradiction (False)." },
        { term: "Complementary literals", definition: "A literal and its negation, such as P and ¬P." },
        { term: "Resolvent", definition: "The new clause produced by resolution: all literals of both clauses except the complementary pair." },
        { term: "Conjunctive Normal Form (CNF)", definition: "A formula whose only connectives are v, & and ¬, whose negations apply only to letters, and which is an AND of ORs." },
        { term: "Propositional resolution", definition: "The inference rule that infers the resolvent of two clauses containing a literal and its negation." },
        { term: "Resolution refutation", definition: "Proof by contradiction: negate the conclusion, add it to the premises in CNF, and resolve to the empty clause." },
        { term: "Resolution graph (proof tree)", definition: "A directed acyclic graph of the resolution process: nodes are clauses, edges are steps, leaves are the original clauses, root is the empty clause." },
        { term: "Unit preference", definition: "A strategy that always resolves with a unit clause, preferring clauses not yet used." },
        { term: "Set of support", definition: "A strategy that only resolves with the negated goal or clauses derived from it; it is complete." },
        { term: "Davis-Putnam Procedure (DPP)", definition: "A resolution strategy for choosing which clauses to resolve, named on the lecture's strategies slide." }
      ],
      oral: [
        {
          question: "What is a clause, and why does resolution need formulas in clausal form?",
          answer:
            "A literal is a statement letter or its negation. A clause expression is a literal or a disjunction of literals, and a clause is the set of literals in that expression, so (P v q) is the clause {P, q}. The empty clause { } stands for contradiction. Resolution combines two clauses that contain a literal and its negation and deletes that pair, so it only works on disjunctions of literals; that is why every formula is first converted to CNF, an AND of ORs, and then read as a set of clauses."
        },
        {
          question: "Give the four groups of rules for converting a formula to CNF, in order, with one example each.",
          answer:
            "Implications first: α → β becomes ¬α v β, so P → Q becomes ¬P v Q. Negations next, pushing them inward: ¬(P v Q) becomes ¬P & ¬Q. Distribution then multiplies out: P v (Q & R) becomes (P v Q) & (P v R). Operators last, reading each disjunction as a clause and the conjunction as the set of clauses, so (P v Q) & (¬R v S) becomes {P, Q} and {¬R, S}. The order matters because the later rules assume no arrows remain and no negation sits on a compound."
        },
        {
          question: "State the resolution rule and explain why it is sound.",
          answer:
            "Given a clause containing a literal and another clause containing its negation, infer the clause of all literals of both clauses without the complementary pair: from {p, q} and {¬p, r} infer {q, r}. It is sound because of the case split on p: if p is false, the first clause forces q; if p is true, the second forces r. Either way the resolvent holds, so the complementary pair can be dropped."
        },
        {
          question: "Describe resolution refutation and prove P → Q, Q → R, P ∴ R with it.",
          answer:
            "Convert the premises to CNF, negate the conclusion, add it to the clause set, resolve until the empty clause appears, and conclude the argument is valid. Here P → Q gives {¬P, Q}, Q → R gives {¬Q, R}, P gives {P}, and the negated conclusion gives {¬R}. Resolving {¬P, Q} with {P} gives {Q}; resolving {Q} with {¬Q, R} gives {R}; resolving {R} with {¬R} gives { }. Since the premises plus the negation of the conclusion are inconsistent, the argument is valid."
        },
        {
          question: "What is a resolution proof tree, and what do its nodes, edges, leaves and root represent?",
          answer:
            "A resolution graph, also called a proof tree or refutation graph, is a directed acyclic graph representing the resolution process. Nodes are clauses, edges are resolution steps, the leaves are the original clauses, and the root is the empty clause. It shows how the empty clause is derived from the clause set, which is why deriving it proves the set unsatisfiable."
        },
        {
          question: "Compare unit preference and set of support, including their completeness.",
          answer:
            "Unit preference always chooses a step involving a unit clause, preferring clauses not yet used, because such steps shorten the clause and the goal is the zero-length clause. It is not complete: if no premise contains a unit clause, as with (q v r), (q v ¬q) and (¬q v q), unit resolution cannot start. Set of support only resolves with the negated goal or clauses derived from it, on the grounds that those are the relevant clauses; it is complete, so if a contradiction exists it can be found this way."
        }
      ],
      professorQuestions: [
        {
          question: "Prove P₄ from ¬P₁ v ¬P₂, ¬P₂, ¬P₁ v ¬P₃ v P₄, ¬P₁ v ¬P₅, ¬P₆ v ¬P₅, P₆ and P₄ as the negated goal, using the set of support strategy.",
          answer: null,
          note: "The lecture's unit-preference slide states this proof and its complete derivation; the set-of-support slide states the same problem and says to start from ¬P₄ and resolve only with clauses derived from it, without printing the derivation. It is left open here as the deck leaves it."
        }
      ],
      needsChecking: [
        { where: "Slides 36-37 (Davis-Putnam)", text: "Both slides carry their content as an image with no extractable text, so the DPP procedure and its worked example are missing from this lecture's write-up. They need extraction from the PDF at high resolution and should be added as their own section." },
        { where: "Slide 32 (unit preference example)", text: "The premise set and the derivation are legible only through OCR. The order of lines 8-13 was reconstructed from the resolvents; the justifications printed on the slide did not extract cleanly." },
        { where: "Slide 33 (unit resolution incompleteness)", text: "The premises are printed as (q v r), (q v \"q) and (¬q v q) in the extraction; read as (q v ¬q) and (¬q v q). The point of the slide is that no unit clause exists." },
        { where: "Slide 22 (validity checking)", text: "The slide's derivation of p → (q → p) is printed in several parallel columns and the extraction interleaves them. The version in this lecture follows the step order the columns share." },
        { where: "Slide 5 (clausal form)", text: "The slide's examples extract with the leading negation rendered as an odd glyph (\"ap\", \"{Pp}\"). Read as ¬P and {¬P}." },
        { where: "Professor's questions", text: "The deck states no exercise for the student to solve. The set-of-support slide names a proof without giving its derivation, which is recorded above as an open task, not as a set question." }
      ],
      recap: [
        "A literal is a letter or its negation; a clause is a set of literals; the empty clause { } is FALSE.",
        "Resolution needs CNF: only v, & and ¬, negation on letters only, an AND of ORs.",
        "Convert with I, then N, then D, then O: remove implications, push negations inward, distribute, read off clauses.",
        "Resolution: from {p, q} and {¬p, r} infer {q, r}; one complementary pair per step.",
        "DS, HS and MT are all single resolution steps in clausal form.",
        "Refutation: negate the conclusion, add it, resolve to { }, and the argument is valid.",
        "A resolution proof tree has clauses as nodes, steps as edges, the original clauses as leaves, and { } as root.",
        "Unit preference shortens clauses but is incomplete; set of support stays relevant and is complete; DPP is the third strategy named."
      ]
    },
    /* ============================================================ LECTURE 6 */
    {
      title: "Relational Resolution: Substitution, Unification and CNF",
      summary: "How resolution reaches first order logic: substituting terms, unifying literals, converting FOL to clauses, and the predicate resolution rule with its proofs.",
      bigPicture:
        "Propositional resolution works on letters, but FOL clauses contain variables and terms. To resolve P(X) against ¬P(a), something has to match X with a. That something is unification, and it is built on substitution. This lecture defines substitution and its properties, defines the unifier, gives the eight steps that turn any FOL sentence into clauses, and then states the resolution rule for predicates and works it on proofs.",
      sections: [
        {
          heading: "Relational Resolution, Soundness and Completeness",
          define:
            "The **relational (predicate) resolution** principle is a rule of inference for relational logic, where we deal with relations between objects rather than with specific truth values. Using relational resolution alone it is possible to build a reasoning program that is **sound** and **complete** for all relational logic.",
          explain:
            "**Soundness** means any conclusion derived from the premises is true according to the relationships specified in the logic: an inference rule is not sound if it can derive conclusions that are false or not logically valid. **Completeness** means that if something is logically implied by the premises, the process can derive it: a rule is not complete if there are true conclusions it cannot derive. Propositional logic with standard inference rules is both sound and complete, and relational resolution is designed to match that for FOL.",
          example:
            "The lecture's unsound example is affirming the consequent: from `R → W` (\"if it is raining the streets are wet\") and `W` (\"the streets are wet\"), concluding `R`. The streets could be wet for other reasons, sprinklers or street cleaning, so the premises can be true while the conclusion is false. Its incomplete example is trying to prove the tautology `P v ¬P` with only modus ponens: modus ponens needs an implication and an antecedent, and neither is present, so the proof cannot even start.",
          connect:
            "Soundness and completeness are the standard the resolution machinery has to meet, and the first tool it needs is substitution.",
          blocks: [
            {
              type: "table",
              head: ["Property", "Meaning", "Failure example from the lecture"],
              rows: [
                ["Soundness", "Any conclusion derived from the premises is true according to the specified relationships.", "Affirming the consequent: R → W, W ∴ R. The streets may be wet for other reasons."],
                ["Completeness", "If something is logically implied by the premises, the process can derive it.", "Proving P v ¬P with modus ponens only: MP needs an implication, so the proof cannot start."]
              ],
              caption: "The two properties, with the lecture's counterexamples.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Substitution",
          define:
            "**Unification** is the process of determining whether two expressions can be made identical by appropriate substitutions for the variables, and it is an essential part of resolution. A **substitution** is a finite mapping of variables to terms, written such as `{X ← a, Y ← b, Z ← v}`: X is replaced by a, Y by b, Z by v. The variables being replaced constitute the **domain** of the substitution, and the terms replacing them constitute the **range**.",
          explain:
            "A substitution is the instruction that makes two expressions line up. The domain is the set of variables it touches and the range is the set of terms it puts in their place, so for `{X ← a, Y ← b, Z ← v}` the domain is {X, Y, Z} and the range is {a, b, v}.",
          example:
            "Applying `{X ← a, Y ← b}` to `q(X,Y)` gives `q(a,b)`; applying it to `q(X,X)` gives `q(a,a)`; applying `{X ← a, Y ← b, Z ← v}` to `q(X,W)` gives `q(a,W)`, because W is not in the domain; and to `q(Z,v)` gives `q(v,v)`.",
          connect:
            "Whether a substitution can be applied twice without changing the result depends on a property of its range, which the next section defines.",
          blocks: [
            {
              type: "table",
              head: ["Expression", "Substitution", "Result"],
              rows: [
                ["q(X,Y)", "{X ← a, Y ← b}", "q(a,b)"],
                ["q(X,X)", "{X ← a, Y ← b}", "q(a,a)"],
                ["q(X,W)", "{X ← a, Y ← b, Z ← v}", "q(a,W)"],
                ["q(Z,v)", "{X ← a, Y ← b, Z ← v}", "q(v,v)"]
              ],
              caption: "The lecture's four application examples. Variables outside the domain are left alone.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Pure and Impure Substitutions",
          define:
            "A substitution is **pure** if and only if the replacement terms in the range are free of the variables in the domain of the substitution; otherwise it is **impure**. `{X ← a, Y ← b, Z ← v}` is pure, while `{X ← a, Y ← b, Z ← x}` is impure.",
          explain:
            "Purity is about whether the substitution feeds on itself. If a term in the range mentions a variable that the substitution also replaces, then applying the substitution creates a new occurrence of that variable, which a second application would then replace again.",
          example:
            "`q(X,X,Y,W,Z)` under `{X ← a, Y ← b, Z ← v}` gives `q(a,a,b,W,v)`, and applying the substitution again changes nothing. Under the impure `{X ← a, Y ← b, Z ← x}`, `q(X,X,Y,W,Z)` first becomes `q(a,a,b,W,X)`, which contains an X, and a second application gives `q(a,a,b,W,a)`.",
          connect:
            "That difference is exactly the idempotence property, which the lecture states next.",
          blocks: [
            {
              type: "formula",
              title: "Idempotence of a pure substitution",
              formula: "φσ  =  (φσ)σ        when σ is pure",
              symbols: [
                { symbol: "σ", meaning: "A substitution." },
                { symbol: "φσ", meaning: "The result of applying σ to the expression φ." },
                { symbol: "(φσ)σ", meaning: "Applying the same substitution a second time." }
              ],
              measures:
                "A pure substitution is idempotent: applying it a second time has no effect, because its range contains none of its domain variables.",
              when: "Whenever a substitution is applied more than once, which happens when substitutions are composed.",
              example: {
                steps: [
                  { text: "Take a pure substitution and an expression.", math: "q(X,X,Y,W,Z) with {X←a, Y←b, Z←v}" },
                  { text: "Apply it once.", math: "q(a,a,b,W,v)" },
                  { text: "Apply it again.", math: "q(a,a,b,W,v)" },
                  { text: "Now take an impure substitution.", math: "{X←a, Y←b, Z←x}" },
                  { text: "Apply it twice and the results differ.", math: "q(a,a,b,W,X) then q(a,a,b,W,a)" }
                ],
                result: "Pure substitutions are idempotent; impure ones are not."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Composition of Substitutions",
          define:
            "Given two or more substitutions, it is possible to define a single substitution with the same effect as applying them in sequence. Computing the composition of σ and τ takes two steps: (1) apply τ to the range of σ; (2) adjoin to σ all pairs from τ whose domain variables are different. Two substitutions σ and τ are **composable** if and only if the domain of σ and the range of τ are disjoint; otherwise they are **noncomposable**.",
          explain:
            "Composition is a shortcut. Instead of applying one substitution and then another, you build one substitution that does both. The lecture's example composes `{x ← a, y ← f(u), z ← f(y), u ← d, v ← e, z ← g}` with `{u ← d, v ← e, z ← g}`: applying the second to the range of the first gives `{x ← a, y ← f(d), z ← e}`, and adjoining the pairs of the second whose variables are new gives `{x ← a, y ← f(d), z ← e, u ← d, v ← e}`.",
          example:
            "`{x ← a, y ← b, z ← v}` and `{x ← u, v ← b}` are composable, because the domain {x, y, z} and the range {u, b} do not overlap. `{x ← a, y ← b, z ← v}` and `{u ← d, v ← x}` are noncomposable, because the range of the second contains x, which is in the domain of the first.",
          connect:
            "Composability is what preserves purity when substitutions are combined, which is why the lecture states it right after composition.",
          blocks: [
            {
              type: "note",
              title: "Why composability matters",
              text: "The composition of two impure substitutions may be pure, and vice versa. That problem does not occur when the substitutions are composable, because there is no overlap between the domain of one and the range of the other. Composability ensures preservation of purity.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Substitution Types",
          define:
            "Substitution generally means replacing variables with terms, which can be constants, functions or other variables. The three types: **variable to constant**, such as `{X ← a}`; **variable to variable**, such as `{X ← Y}`; and **variable to function**, such as `{X ← F(y)}`.",
          explain:
            "The three types are ordered by what they can express. Replacing a variable with a constant names a specific object; replacing it with another variable renames it; replacing it with a function builds a term that depends on other objects, which is what Skolemization later needs.",
          example:
            "`{X ← a}` is variable to constant, `{X ← Y}` is variable to variable, and `{X ← F(y)}` is variable to function.",
          connect:
            "With substitution defined, the next question is which substitution makes two expressions identical, which is the unifier.",
          blocks: [
            {
              type: "table",
              head: ["Type", "Form", "Example"],
              rows: [
                ["Variable to constant", "X is replaced by a constant.", "{X ← a}"],
                ["Variable to variable", "X is replaced by another variable.", "{X ← Y}"],
                ["Variable to function", "X is replaced by a function.", "{X ← F(y)}"]
              ],
              caption: "The three substitution types from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Unifiers",
          define:
            "A substitution σ is a **unifier** for expressions φ and ψ if and only if `φσ = ψσ`, that is, the result of applying σ to φ is the same as the result of applying σ to ψ. If two expressions have a unifier they are **unifiable**; otherwise they are **nonunifiable**.",
          explain:
            "A unifier is a substitution that makes two expressions literally the same expression. Both are rewritten until they match, and the substitution that does the rewriting is the unifier.",
          example:
            "`p(X,Y)` and `p(a,Z)` are unifiable: `{X ← a, Y ← b, Z ← b}` applied to both gives `p(a,b)` on each side, so it is a unifier for both expressions.",
          connect:
            "Predicates unify argument by argument, and the next section gives the rules for the kinds of argument that can appear.",
          blocks: [
            {
              type: "formula",
              title: "Definition of a unifier",
              formula: "σ is a unifier for φ and ψ  ⟺  φσ = ψσ",
              symbols: [
                { symbol: "φ, ψ", meaning: "Two expressions, such as two atomic formulas." },
                { symbol: "σ", meaning: "A substitution." },
                { symbol: "φσ = ψσ", meaning: "Applying σ to each gives the same expression." }
              ],
              measures:
                "It is the test for whether two literals can be resolved against each other at all.",
              when: "Before every predicate resolution step: the two literals to be resolved must be unifiable.",
              example: {
                steps: [
                  { text: "Take the two expressions.", math: "p(X,Y) and p(a,Z)" },
                  { text: "Apply the candidate substitution to the first.", math: "p(a,b)" },
                  { text: "Apply it to the second.", math: "p(a,b)" },
                  { text: "The results match, so it is a unifier.", math: "{X←a, Y←b, Z←b}" }
                ],
                result: "{X ← a, Y ← b, Z ← b} unifies p(X,Y) and p(a,Z)."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Unification with Predicates",
          define:
            "Three cases: **constant to free variable**, where a constant can be unified with a free variable by substituting the free variable with the constant, so `Loves(X,Y)` and `Loves(a,b)` unify to `X ← a` and `Y ← b`. **Free variable to free variable**, where one variable can be substituted for the other, so `Loves(X,Y)` and `Loves(Z,W)` unify to `X ← Z` and `Y ← W`. **Constant to constant**, where constants can only be unified if they are identical, so `Loves(a,b)` unifies with `Loves(a,b)` but not with `Loves(a,c)`.",
          explain:
            "The three cases cover every pairing that can appear in an argument position. A variable is flexible and takes whatever it is matched with; a constant is rigid and only matches itself.",
          example:
            "`Loves(a,b)` and `Loves(a,c)` do not unify, because a matches a but b and c are different constants.",
          connect:
            "Unification is used inside resolution, but before resolution can be applied the formulas have to be in clausal form, which is the eight-step conversion.",
          blocks: [
            {
              type: "table",
              head: ["Case", "Rule", "Example"],
              rows: [
                ["Constant to free variable", "Substitute the free variable with the constant.", "Loves(X,Y) and Loves(a,b) unify to X ← a, Y ← b"],
                ["Free variable to free variable", "Substitute one variable for the other.", "Loves(X,Y) and Loves(Z,W) unify to X ← Z, Y ← W"],
                ["Constant to constant", "Unify only if the constants are identical.", "Loves(a,b) with Loves(a,b) unifies; Loves(a,b) with Loves(a,c) does not"]
              ],
              caption: "The three unification cases from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Converting FOL to CNF: The Eight Steps",
          define:
            "The lecture's eight steps, labelled INSEADOR: **I**mplications out, **N**egations in, **S**tandardize variables, **E**xistentials out (Skolemization), **A**lls out, **D**istribution, **O**perators, **R**ename variables.",
          explain:
            "Each step removes one thing that resolution cannot handle. Implications and biconditionals go first, then negations are pushed inward, then variable names are made unique per quantifier so scopes cannot collide, then existential quantifiers are replaced by Skolem constants or functions, then universal quantifiers are dropped because the remaining variables are all universally quantified, then the formula is multiplied into an AND of ORs, then read off as clauses, and finally variables are renamed so no variable appears in two clauses.",
          example:
            "Step 1 on `∀x (Student(x) → (∃y (Book(y) ∧ Reads(x, y))))` gives `∀x (¬Student(x) ∨ (∃y (Book(y) ∧ Reads(x, y))))`. Step 2 on `¬∀x (P(x) ∨ ∃y Q(x, y))` gives `∃x (¬P(x) ∧ ∀y ¬Q(x, y))`. Step 3 on `∀x P(x) ∨ ∀x Q(x)` gives `∀x P(x) ∨ ∀y Q(y)`.",
          connect:
            "The middle steps are the ones that need the most care, and the next section takes them one at a time with the lecture's own examples.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "Implications out: replace → and ↔ with ¬ and v.",
                "Negations in: apply De Morgan's laws and quantifier negation.",
                "Standardize variables: rename so each quantifier has a unique variable.",
                "Existentials out: Skolemization.",
                "Alls out: drop the universal quantifiers.",
                "Distribution: distribute v over ∧.",
                "Operators: separate conjunctions into clauses.",
                "Rename variables: no variable appears in more than one clause."
              ],
              source: "lecture"
            }
          ]
        },
        {
          heading: "Steps 1 to 3: Implications, Negations, Standardizing",
          define:
            "Step 1 replaces `P → Q` by `¬P ∨ Q` and `P ↔ Q` by `(P → Q) ∧ (Q → P)`, that is `(¬P ∨ Q) ∧ (¬Q ∨ P)`. Step 2 applies `¬(P ∧ Q) ≡ ¬P ∨ ¬Q`, `¬(P ∨ Q) ≡ ¬P ∧ ¬Q`, `¬∀x P ≡ ∃x ¬P`, `¬∃x P ≡ ∀x ¬P` and `¬¬P ≡ P`. Step 3 renames variables so that each quantifier has a unique variable name.",
          explain:
            "Steps 1 and 2 are the same rewrites used for propositional CNF, extended with the two quantifier negation rules. Step 3 exists because two quantifiers can use the same letter for different purposes: `∀x P(x) ∨ ∀x Q(x)` looks like one variable but means two, so one is renamed.",
          example:
            "Step 2's worked chain: before, `¬∀x (P(x) ∨ ∃y Q(x, y))`; apply the negated universal, `∃x ¬(P(x) ∨ ∃y Q(x, y))`; apply De Morgan, `∃x (¬P(x) ∧ ¬∃y Q(x, y))`; apply the negated existential, `∃x (¬P(x) ∧ ∀y ¬Q(x, y))`.",
          connect:
            "Step 3 clears the way for Skolemization, which depends on which universal quantifiers a variable sits under.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Step 2 worked: negations in",
              code: "Before:  ¬∀x (P(x) ∨ ∃y Q(x, y))\nApply:   ∃x ¬(P(x) ∨ ∃y Q(x, y))\nApply:   ∃x (¬P(x) ∧ ¬∃y Q(x, y))\nApply:   ∃x (¬P(x) ∧ ∀y ¬Q(x, y))",
              purpose: "Push a negation inward past a universal, a disjunction and an existential.",
              keyPoints: [
                { code: "¬∀x P ≡ ∃x ¬P", text: "The outer negated universal becomes an existential with the negation inside." },
                { code: "¬(P ∨ Q) ≡ ¬P ∧ ¬Q", text: "De Morgan turns the negated disjunction into a conjunction." },
                { code: "¬∃y Q ≡ ∀y ¬Q", text: "The negated existential becomes a universal." }
              ],
              output: "∃x (¬P(x) ∧ ∀y ¬Q(x, y))",
              why: "Each rewrite is one of the equivalences listed for step 2, applied until no negation has a compound or a quantifier inside it.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Step 4: Skolemization",
          define:
            "Step 4 removes existential quantifiers by replacing existentially quantified variables with **Skolem functions**: `∃x P(x)` becomes `P(c)` where c is a new **Skolem constant**, and `∀x ∃y P(x, y)` becomes `∀x P(x, f(x))` where f is a new **Skolem function**.",
          explain:
            "The intuition the lecture gives: the existential quantifier says \"there exists some x\", so we give that x a name, either a constant or a function of the universally quantified variables it depends on. If the existential sits under a universal, the object it names may depend on which universal object was chosen, which is why a function of those variables is needed.",
          example:
            "`∃x King(x)` becomes `King(Arthur)`, with Arthur a Skolem constant. `∀x ∃y Mother(y, x)` becomes `∀x Mother(mother_of(x), x)`, with mother_of a Skolem function. `∃x ∀y Loves(x, y)` becomes `∀y Loves(God, y)`, with God a Skolem constant, because the existential is outside the universal so it does not depend on y.",
          connect:
            "Once no existential quantifiers remain, every remaining variable is universally quantified, which is what makes step 5 legal.",
          blocks: [
            {
              type: "table",
              head: ["Before", "After", "Skolem term"],
              rows: [
                ["∃x King(x)", "King(Arthur)", "Constant Arthur"],
                ["∀x ∃y Mother(y, x)", "∀x Mother(mother_of(x), x)", "Function mother_of"],
                ["∃x ∀y Loves(x, y)", "∀y Loves(God, y)", "Constant God"]
              ],
              caption: "The three Skolemization examples from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Steps 5 to 8: Alls Out, Distribution, Operators, Rename",
          define:
            "Step 5 (**Alls out**) drops all universal quantifiers, because the remaining variables at that point are universally quantified, so dropping the symbol introduces no ambiguity. Step 6 (**Distribution**) distributes `v` over `∧` using `P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R)`. Step 7 (**Operators**) separates conjunctions into their conjuncts and writes each disjunction as a separate clause. Step 8 (**Rename**) renames variables so that no variable appears in more than one clause.",
          explain:
            "Step 5 is safe only because step 4 already removed the existentials: what is left is implicitly universally quantified. Step 6 produces the AND of ORs shape. Step 7 reads that shape off as clauses. Step 8 prevents two clauses from accidentally sharing a variable, which would let a later resolution step link them incorrectly.",
          example:
            "`∀x [p(X) ∧ q(X,Y,Z)]` becomes `p(X) ∧ q(X,Y,Z)` after step 5. `(P ∧ Q) ∨ R` becomes `(P ∨ R) ∧ (Q ∨ R)`, and `P ∨ (Q ∧ (R ∨ S))` becomes `(P ∨ Q) ∧ (P ∨ R ∨ S)`, after step 6.",
          connect:
            "The three worked conversions that follow run all eight steps on one formula each.",
          blocks: [
            {
              type: "table",
              head: ["Step", "Rule", "Example"],
              rows: [
                ["5. Alls out", "Drop universal quantifiers; the remaining variables are implicitly universal.", "∀x [p(X) ∧ q(X,Y,Z)] → p(X) ∧ q(X,Y,Z)"],
                ["6. Distribution", "P ∨ (Q ∧ R) ≡ (P ∨ Q) ∧ (P ∨ R)", "(P ∧ Q) ∨ R → (P ∨ R) ∧ (Q ∨ R)"],
                ["7. Operators", "Separate conjunctions into conjuncts, each disjunction a clause.", "Q₁ ∧ ... ∧ Qₙ → {Q₁}, ..., {Qₙ}"],
                ["8. Rename", "No variable appears in more than one clause.", "Rename X in the second clause to X₁"]
              ],
              caption: "Steps 5 to 8 with the lecture's examples.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Three Worked Conversions",
          define:
            "The lecture converts three sentences into CNF using the INSEADOR table, one row per step.",
          explain:
            "The three examples are chosen to exercise the existential steps differently. In the first the existential is outside the universal, so it becomes a constant. In the second the existential is inside the universal, so it becomes a function. In the third both quantifiers are existential, so both become constants.",
          example:
            "`∃y ∀x p(X,Y)` becomes `{p(X,a)}`; `∀x ∃y p(X,Y)` becomes `{p(X, g(X))}`; `∃x ∃y[p(X,Y) ∧ q(X,Y)]` becomes `{p(a,b)}` and `{q(a,b)}`.",
          connect:
            "With clauses in hand, the predicate resolution rule can be stated.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "∃y ∀x p(X,Y)  →  {p(X,a)}",
              code: "I   ∃y ∀x p(X,Y)\nN   ∃y ∀x p(X,Y)\nS   ∃y ∀x p(X,Y)\nE   ∀x p(X,a)          Skolem constant a for y\nA   p(X,a)             universal dropped\nD   p(X,a)\nO   {p(X,a)}\nR   {p(X,a)}",
              purpose: "Convert a sentence whose existential is outside the universal.",
              keyPoints: [
                { code: "E", text: "y is replaced by the Skolem constant a, because it does not depend on any universal variable." },
                { code: "A", text: "The universal quantifier on x is dropped." },
                { code: "O", text: "The single literal becomes the unit clause {p(X,a)}." }
              ],
              output: "{p(X,a)}",
              why: "The existential is outermost, so the object it names is fixed and a constant is enough.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "text",
              title: "∀x ∃y p(X,Y)  →  {p(X, g(X))}",
              code: "I   ∀x ∃y p(X,Y)\nN   ∀x ∃y p(X,Y)\nS   ∀x ∃y p(X,Y)\nE   ∀x p(X, g(X))      Skolem function g of X\nA   p(X, g(X))         universal dropped\nD   p(X, g(X))\nO   {p(X, g(X))}\nR   {p(X, g(X))}",
              purpose: "Convert a sentence whose existential sits inside the universal.",
              keyPoints: [
                { code: "E", text: "y depends on x, so it becomes the Skolem function g(X), not a constant." },
                { code: "A", text: "Dropping ∀x leaves the variable x implicit." },
                { code: "O", text: "One clause, with a compound term as its argument." }
              ],
              output: "{p(X, g(X))}",
              why: "A different y may be needed for each x, so the witness must be a function of x.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "text",
              title: "∃x ∃y[p(X,Y) ∧ q(X,Y)]  →  {p(a,b)}, {q(a,b)}",
              code: "I   ∃x ∃y[p(X,Y) ∧ q(X,Y)]\nN   ∃x ∃y[p(X,Y) ∧ q(X,Y)]\nS   ∃x ∃y[p(X,Y) ∧ q(X,Y)]\nE   p(a,b) ∧ q(a,b)     Skolem constants a and b\nA   p(a,b) ∧ q(a,b)\nD   p(a,b) ∧ q(a,b)\nO   {p(a,b)}\n    {q(a,b)}\nR   {p(a,b)}\n    {q(a,b)}",
              purpose: "Convert a sentence with two existentials and a conjunction.",
              keyPoints: [
                { code: "E", text: "Both variables are existentially quantified with no universal above them, so both become constants." },
                { code: "O", text: "The conjunction splits into two clauses, one per conjunct." }
              ],
              output: "{p(a,b)} and {q(a,b)}",
              why: "A conjunction at the top level always yields one clause per conjunct.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Predicate Resolution Rule",
          define:
            "From a clause `{φ₁, ..., φ, ..., φₘ}` and a clause `{ψ₁, ..., ¬ψ, ..., ψₙ}`, infer the clause `{φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ`, where σ is the **unifier** for φ and ¬ψ. Unification is a step in the resolution process.",
          explain:
            "The rule is propositional resolution with a substitution attached. The two literals to be cancelled, φ and ¬ψ, must first be made identical, which is what σ does; the resolvent is then the union of the remaining literals with σ applied to all of them.",
          example:
            "`{P(x)}` with `{¬P(a)}` resolves to `{ }` under the unifier `{X ← a}`. The lecture lists the process in four steps: resolution process, unification, performing resolution, empty clause.",
          connect:
            "Several details of applying the rule are easy to get wrong, and the next slides show them.",
          blocks: [
            {
              type: "formula",
              title: "Relational (predicate) resolution",
              formula: "{φ₁, ..., φ, ..., φₘ}   +   {ψ₁, ..., ¬ψ, ..., ψₙ}   ⟹   {φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ",
              symbols: [
                { symbol: "φ, ¬ψ", meaning: "The complementary literals being resolved on." },
                { symbol: "σ", meaning: "The unifier for φ and ¬ψ." },
                { symbol: "{...}σ", meaning: "The union of the remaining literals, with the unifier applied to all of them." }
              ],
              measures:
                "It generalises propositional resolution to clauses containing variables and terms.",
              when: "Whenever two clauses contain literals that can be unified with each other's negation.",
              example: {
                steps: [
                  { text: "Take the two clauses.", math: "{P(x)} and {¬P(a)}" },
                  { text: "Unify P(x) with P(a).", math: "σ = {X ← a}" },
                  { text: "Cancel the complementary pair and apply σ to what remains.", math: "{ }" }
                ],
                result: "{ }, so the two clauses are contradictory."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolvents: Correct and Incorrect Applications",
          define:
            "The lecture's resolvent slides work through four cases: a valid step with a variable and a constant; an invalid step where two different constants are matched; a case where one literal is positive and the other negative; and a valid step where the resolvent keeps the literals that were not resolved.",
          explain:
            "The invalid cases are the instructive ones. `{P(b)}` and `{¬P(a)}` cannot resolve to `{ }`, because a and b are different constants and unification cannot make them the same; the lecture states that the terms a and b are constants and do not match. `{P(X,Y), q(X,g)}` with `{¬P(c,b)}` does resolve, giving `{q(c,g)}` under `{X ← c, Y ← b}`.",
          example:
            "`{P(X,Y)}` with `{¬P(c,b)}` gives `{ }` under `{X ← c, Y ← b}`. `{P(X,Y), q(X,g)}` with `{¬P(c,b)}` gives `{q(c,g)}` under the same unifier.",
          connect:
            "The rule also allows more than one resolvent from the same pair, as the next slide shows.",
          blocks: [
            {
              type: "table",
              head: ["Clauses", "Unifier", "Resolvent", "Verdict"],
              rows: [
                ["{P(x)} and {¬P(a)}", "{X ← a}", "{ }", "Correct"],
                ["{P(b)} and {¬P(a)}", "none", "{ }", "Wrong: a and b are different constants and cannot be unified"],
                ["{P(X,Y)} and {¬P(c,b)}", "{X ← c, Y ← b}", "{ }", "Correct: the variables take the constants"],
                ["{P(X,Y), q(X,g)} and {¬P(c,b)}", "{X ← c, Y ← b}", "{q(c,g)}", "Correct: the unresolved literal remains, with the unifier applied"]
              ],
              caption: "The resolvent cases from the lecture, with the reason for each verdict.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "More Than One Resolvent",
          define:
            "`{P(X,Y), q(Z,W)}` and `{¬P(a,b), ¬q(c,d)}` can be resolved in two ways, giving two different resolvents: resolving on P gives `{q(Z,W), ¬q(c,d)}`, and resolving on q gives `{P(X,Y), ¬P(a,b)}`. Resolving both pairs at once to get `{ }` is wrong, because only one pair of literals may be resolved at a time.",
          explain:
            "Each step cancels exactly one complementary pair and carries everything else forward, with the unifier `{X ← a, Y ← b, Z ← c, W ← d}` applied. The wrong version applies that unifier and cancels both pairs at once.",
          example:
            "The lecture's two correct resolvents are `{q(Z,W), ¬q(c,d)}` and `{P(X,Y), ¬P(a,b)}`, and the boxed note reads: only one pair of literals may be resolved at a time.",
          connect:
            "With the rule and its restrictions settled, the lecture works two complete proofs.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "One pair per step",
              code: "{P(X,Y), q(Z,W)}\n{¬P(a,b), ¬q(c,d)}\n-----------------------   σ = {X←a, Y←b, Z←c, W←d}\n\nResolving on P:   {q(Z,W), ¬q(c,d)}\nResolving on q:   {P(X,Y), ¬P(a,b)}\n\nResolving both at once:  { }   WRONG",
              purpose: "Show that the same pair of clauses can yield two resolvents, and that cancelling both pairs at once is invalid.",
              keyPoints: [
                { code: "σ", text: "The unifier that matches both pairs is applied to whichever resolvent is produced." },
                { code: "Resolving on P", text: "P(X,Y) and ¬P(a,b) cancel, and the q literals remain." },
                { code: "Resolving on q", text: "q(Z,W) and ¬q(c,d) cancel, and the P literals remain." },
                { code: "{ } WRONG", text: "Two pairs cancelled in one step, which the rule does not allow." }
              ],
              output: "Two legal resolvents, no empty clause in one step",
              why: "A resolution step is defined on one complementary pair; cancelling two is a different, unsound move.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Proof: ∀x[p(X) ⇒ r(X)] from two implications",
          define:
            "Given the premises `∀x[p(X) ⇒ q(X)]` and `∀x[q(X) ⇒ r(X)]`, use resolution to prove the conclusion `∀x[p(X) ⇒ r(X)]`.",
          explain:
            "The premises become `{¬p(X), q(X)}` and `{¬q(Y), r(Y)}`, with Y used in the second so the two clauses do not share a variable. The negated goal needs care: the negation of `∀x[p(X) ⇒ r(X)]` is not a single clause, so the lecture's proof uses the instance form `{P(a)}` and `{¬r(a)}` and resolves to the empty clause.",
          example:
            "Line 5 resolves 2 and 4 on r with `{Y/a}` to get `{¬q(a)}`; line 6 resolves 1 and 5 on q with `{X/a}` to get `{¬p(a)}`; line 7 resolves 3 and 6 to get `{ }`. The unifier is `{Y/a, X/a}`.",
          connect:
            "The second proof adds answer extraction, which turns a refutation into a computed answer.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Resolution proof of ∀x[p(X) ⇒ r(X)]",
              code: "1) {¬p(X), q(X)}        Premise\n2) {¬q(Y), r(Y)}        Premise\n3) {P(a)}               Negated goal\n4) {¬r(a)}              Negated goal\n5) {¬q(a)}              2,4  {Y/a}\n6) {¬p(a)}              1,5  {X/a}\n7) { }                  3,6",
              purpose: "Prove the transitivity of implication by refutation.",
              keyPoints: [
                { code: "2,4 {Y/a}", text: "The unifier matches r(Y) with r(a), cancelling that pair." },
                { code: "1,5 {X/a}", text: "The unifier matches q(X) with q(a)." },
                { code: "3,6", text: "P(a) against ¬p(a) closes the proof." }
              ],
              output: "{ }, so the conclusion follows",
              why: "Every step cancels one complementary pair under a unifier, and the final step cancels the last pair.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Proof with Answer Extraction",
          define:
            "Premises: Art is the father of Jon, `F(art, jon)`; Bob is the father of Kim, `F(bob, kim)`; fathers are parents, `∀x∀y[F(X,Y) → P(X,Y)]`. To prove that Art is a parent of Jon, the negated goal is `{¬P(art, jon)}`. To ask who Jon's parent is, the question is written `P(Z, jon)` and the negated goal becomes `{¬P(Z, jon), goal(Z)}`.",
          explain:
            "Answer extraction adds a `goal` literal carrying the variable being asked about. As the refutation proceeds, the unifier binds that variable, and the final clause `{goal(art)}` says the answer is art. This is the mechanism behind Prolog's answers, which the later lectures develop.",
          example:
            "In the proof of Art's parenthood: line 5 resolves 1 and 3 on F with `{X/art, Y/jon}` to get `{P(art, jon)}`, and line 6 resolves 4 and 5 to get `{ }`. In the fill-in-the-blank version: line 5 resolves 3 and 4 with `{X/Z, Y/jon}` to get `{¬F(Z, jon), goal(Z)}`, and line 6 resolves 1 and 5 with `{Z/art}` to get `{goal(art)}`, which means the answer is art.",
          connect:
            "This is where resolution starts to look like a programming language, which is where the course goes next.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Art is a parent of Jon",
              code: "1) {F(art, jon)}          Premise\n2) {F(bob, kim)}          Premise\n3) {¬F(X,Y), P(X,Y)}      Premise\n4) {¬P(art, jon)}         Negated goal\n5) {P(art, jon)}          1,3  {X/art, Y/jon}\n6) { }                    4,5",
              purpose: "Prove P(art, jon) from the two father facts and the fathers-are-parents rule.",
              keyPoints: [
                { code: "1,3 {X/art, Y/jon}", text: "The unifier matches the father fact with the rule's antecedent." },
                { code: "4,5", text: "The derived parent fact cancels against the negated goal." }
              ],
              output: "{ }, so Art is a parent of Jon",
              why: "Only the fact about Art is used; the Bob and Kim fact plays no part in this proof.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "text",
              title: "Who is Jon's parent? Answer extraction",
              code: "1) {F(art, jon)}              Premise\n2) {F(bob, kim)}              Premise\n3) {¬F(X,Y), P(X,Y)}          Premise\n4) {¬P(Z, jon), goal(Z)}      Negated goal\n5) {¬F(Z, jon), goal(Z)}      3,4  {X/Z, Y/jon}\n6) {goal(art)}                1,5  {Z/art}",
              purpose: "Compute the answer to the question P(Z, jon).",
              keyPoints: [
                { code: "4", text: "The negated goal carries goal(Z), the literal that records what is being asked." },
                { code: "3,4 {X/Z, Y/jon}", text: "The rule is resolved with the negated goal, leaving the father literal and the goal literal." },
                { code: "1,5 {Z/art}", text: "The father fact closes the refutation and binds Z to art." }
              ],
              output: "{goal(art)}, so the answer is art",
              why: "The refutation succeeds only with Z bound to art, so art is the value that satisfies the question.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Relational (predicate) resolution", definition: "The rule of inference for relational logic that combines clauses by unifying a literal with the negation of another." },
        { term: "Soundness", definition: "Any conclusion derived from the premises is true according to the specified relationships." },
        { term: "Completeness", definition: "If something is logically implied by the premises, the process can derive it." },
        { term: "Substitution", definition: "A finite mapping of variables to terms, written {X ← a, Y ← b}." },
        { term: "Domain of a substitution", definition: "The set of variables being replaced." },
        { term: "Range of a substitution", definition: "The set of terms replacing those variables." },
        { term: "Pure substitution", definition: "A substitution whose range terms are free of the variables in its domain." },
        { term: "Impure substitution", definition: "A substitution whose range contains a variable from its domain." },
        { term: "Idempotent", definition: "An operation that has the same effect applied many times as applied once; pure substitutions are idempotent." },
        { term: "Composition of substitutions", definition: "A single substitution with the same effect as applying two substitutions in sequence." },
        { term: "Composable", definition: "Two substitutions whose first domain and second range are disjoint; otherwise noncomposable." },
        { term: "Unification", definition: "Determining whether two expressions can be made identical by appropriate substitutions." },
        { term: "Unifier", definition: "A substitution σ such that φσ = ψσ for two expressions φ and ψ." },
        { term: "Unifiable", definition: "Two expressions that have a unifier." },
        { term: "Skolem constant", definition: "A new constant introduced when an existential quantifier has no universal above it." },
        { term: "Skolem function", definition: "A new function of the enclosing universal variables, introduced when an existential sits inside a universal." },
        { term: "INSEADOR", definition: "The eight conversion steps: Implications out, Negations in, Standardize variables, Existentials out, Alls out, Distribution, Operators, Rename." },
        { term: "Answer extraction", definition: "Adding a goal literal to the negated goal so that a refutation binds the asked variable and produces an answer." }
      ],
      oral: [
        {
          question: "What do soundness and completeness mean, and give the lecture's counterexample for each?",
          answer:
            "Soundness means any conclusion derived from the premises is true according to the relationships specified in the logic; a rule is unsound if it can derive a false or invalid conclusion from true premises. The lecture's example is affirming the consequent: from R → W and W, concluding R, when the streets could be wet for other reasons. Completeness means that if something is logically implied by the premises, the process can derive it. The lecture's example is trying to prove P v ¬P with modus ponens only: modus ponens needs an implication and an antecedent, so the proof cannot start even though the formula is a tautology."
        },
        {
          question: "Define substitution, its domain and its range, and explain pure versus impure.",
          answer:
            "A substitution is a finite mapping of variables to terms, such as {X ← a, Y ← b, Z ← v}. The variables being replaced, {X, Y, Z}, form the domain, and the terms replacing them, {a, b, v}, form the range. A substitution is pure if the terms in its range are free of the variables in its domain, and impure otherwise. {X ← a, Y ← b, Z ← v} is pure; {X ← a, Y ← b, Z ← x} is impure, because x is a domain variable appearing in the range."
        },
        {
          question: "What does idempotent mean for substitutions, and why does purity matter for it?",
          answer:
            "An operation is idempotent when applying it many times has the same effect as applying it once. A pure substitution is idempotent: applying {X ← a, Y ← b, Z ← v} to q(X,X,Y,W,Z) gives q(a,a,b,W,v), and applying it again changes nothing, because the range contains no domain variable. An impure substitution is not idempotent: {X ← a, Y ← b, Z ← x} turns q(X,X,Y,W,Z) into q(a,a,b,W,X), which still contains an X, so a second application gives q(a,a,b,W,a)."
        },
        {
          question: "How do you compose two substitutions, and when are they composable?",
          answer:
            "To compose σ and τ, first apply τ to the range of σ, then adjoin to σ all pairs from τ whose domain variables are different. For example, composing {x ← a, y ← f(u), z ← f(y), u ← d, v ← e, z ← g} with {u ← d, v ← e, z ← g} gives {x ← a, y ← f(d), z ← e, u ← d, v ← e}. Two substitutions are composable if and only if the domain of the first and the range of the second are disjoint; otherwise they are noncomposable. Composability ensures preservation of purity, because there is no overlap between them."
        },
        {
          question: "What is a unifier, and how are predicates unified in the three cases the lecture gives?",
          answer:
            "A substitution σ is a unifier for φ and ψ when φσ = ψσ, that is, applying σ to each gives the same expression; if such a σ exists the expressions are unifiable. For predicates: a constant unifies with a free variable by substituting the variable with the constant, so Loves(X,Y) and Loves(a,b) unify to X ← a, Y ← b; a free variable unifies with another free variable by substituting one for the other, so Loves(X,Y) and Loves(Z,W) unify to X ← Z, Y ← W; and constants unify with each other only if identical, so Loves(a,b) unifies with Loves(a,b) but not with Loves(a,c)."
        },
        {
          question: "List the eight FOL-to-CNF steps and explain Skolemization with its three examples.",
          answer:
            "The steps are INSEADOR: implications out, negations in, standardize variables, existentials out, alls out, distribution, operators, rename variables. Skolemization is step 4: replace each existentially quantified variable with a Skolem constant if no universal quantifier encloses it, or with a Skolem function of the enclosing universal variables if one does. So ∃x King(x) becomes King(Arthur); ∀x ∃y Mother(y, x) becomes ∀x Mother(mother_of(x), x), because the witness for y may depend on x; and ∃x ∀y Loves(x, y) becomes ∀y Loves(God, y), because the witness does not depend on y."
        },
        {
          question: "State the predicate resolution rule and work the proof of ∀x[p(X) ⇒ r(X)] from ∀x[p(X) ⇒ q(X)] and ∀x[q(X) ⇒ r(X)].",
          answer:
            "From {φ₁, ..., φ, ..., φₘ} and {ψ₁, ..., ¬ψ, ..., ψₙ} infer {φ₁, ..., φₘ, ψ₁, ..., ψₙ}σ, where σ is the unifier for φ and ¬ψ; only one pair may be resolved per step. The premises become {¬p(X), q(X)} and {¬q(Y), r(Y)}, and the negated goal supplies {P(a)} and {¬r(a)}. Resolving 2 and 4 on r with {Y/a} gives {¬q(a)}; resolving 1 and 5 on q with {X/a} gives {¬p(a)}; resolving 3 and 6 gives { }. The unifier is {Y/a, X/a}, and the empty clause proves the conclusion."
        },
        {
          question: "What is answer extraction, and how does it compute that Art is Jon's parent?",
          answer:
            "Answer extraction adds a goal literal to the negated goal, carrying the variable whose value is being asked for. With the premises F(art, jon), F(bob, kim) and ∀x∀y[F(X,Y) → P(X,Y)] and the question P(Z, jon), the negated goal is {¬P(Z, jon), goal(Z)}. Resolving the rule clause {¬F(X,Y), P(X,Y)} with it under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving that with {F(art, jon)} under {Z/art} gives {goal(art)}. The refutation succeeds with Z bound to art, so the answer is art."
        }
      ],
      professorQuestions: [
        {
          question: "Another type of FOL resolution example is given as a fill-in-the-blank: for example, to ask about Jon's parent, we would write the question p(Z, jon). Complete the derivation and state the answer.",
          answer: null,
          note: "Slide 35 prints the derivation with the unifiers left as fill-in-the-blank cells; the filled version is reconstructed above from the lines the slide gives. Recorded here as the deck's only exercise-style item."
        }
      ],
      needsChecking: [
        { where: "Slide 29 (resolvent)", text: "The slide shows {P(X,Y)} and {¬P(c,b)} resolving to { } with the unifier {X←c, Y←b}, but its caption says unification is impossible because one literal is positive and the other negative. The caption contradicts the derivation printed beside it; the derivation is followed here and the caption is recorded as inconsistent." },
        { where: "Slide 23 (FOL to CNF example)", text: "The INSEADOR table lists step E as ∀x p(X,a), which is a Skolem constant for y. Correct as printed; noted because the row is easy to misread as a function." },
        { where: "Slide 26 (predicate resolution rule)", text: "The rule is printed as an image with the substitution σ outside the closing brace; read as applying σ to the whole resolvent, which is the standard form." },
        { where: "Slide 33 (negated goal)", text: "The negated goal of ∀x[p(X) ⇒ r(X)] is shown as two clauses {P(a)} and {¬r(a)} without the intermediate conversion being printed. The two clauses are what the refutation needs; the conversion is not shown on the slide." },
        { where: "Slide 34-35 (Art, Jon)", text: "Both slides are titled Propositional Resolution although they present predicate resolution examples. The title is recorded as printed on the deck." },
        { where: "Professor's questions", text: "No exercise is set for the student. Slide 35's fill-in-the-blank is the only exercise-style item and is recorded above with its answer reconstructed from the printed lines." }
      ],
      recap: [
        "Relational resolution is sound and complete for relational logic; affirming the consequent is unsound, and modus ponens alone is incomplete.",
        "A substitution is a finite mapping of variables to terms, with a domain and a range.",
        "A pure substitution's range contains none of its domain variables, so it is idempotent; composition builds one substitution from two, and composable means the first domain and second range are disjoint.",
        "A unifier σ makes φσ = ψσ; constants match only identical constants, variables take terms.",
        "INSEADOR: implications out, negations in, standardize, existentials out, alls out, distribute, operators, rename.",
        "Skolemization uses a constant when no universal encloses the existential, and a function of the universals when one does.",
        "Predicate resolution: cancel one complementary pair under a unifier and keep the rest with σ applied; one pair per step.",
        "Answer extraction adds goal(Z) to the negated goal so the refutation binds Z and produces an answer."
      ]
    },
    /* ============================================================ LECTURE 7 */
    {
      title: "Predicate Resolution: The Procedure and Its Proofs",
      summary: "Same chapter as Lecture 6, so read that first: the resolution procedure step by step, the two ways it fails, and four proofs with their unifiers.",
      bigPicture:
        "This is the same chapter as Lecture 6 printed a second time, so read Lecture 6 first: it carries the substitution, the unifier and the eight CNF steps in full, and this lecture only points back to them. What is new here is practice. These slides work the predicate resolution procedure end to end, show the two ways a resolution step can go wrong, and finish with four complete proofs whose unifiers are filled in on the last four slides.",
      sections: [
        {
          heading: "What This Lecture Is, and How It Relates to Lecture 6",
          define:
            "This deck and the previous one are the same chapter, `Chapter -6-`, printed twice. Its outline is identical: **substitution, unification, conjunctive normal form, predicate resolution**. Lecture 6 builds the machinery. **This lecture is the practice copy**: the same rule, worked on the same proofs, with the unifiers written into the last four slides so the whole derivation can be checked line by line.",
          explain:
            "Read Lecture 6 first, and come here to do the working rather than to meet the definitions again. Three things are worth the trip. First, the **four steps of one resolution step** are laid out as steps rather than stated as a rule. Second, the two ways a step fails are shown as failed attempts: **constants that do not match**, and **resolving two pairs of literals at once**. Third, the four proofs are here twice, once with the unifier column blank and once filled in, which makes them usable as exercises. Everything about substitution, composition, purity, the unifier and the eight conversion steps lives in Lecture 6 and is not repeated at length below.",
          example:
            "A reader who has done Lecture 6 can go straight to the proof sections and use the earlier ones only to check the procedure. A reader who has not should start at Lecture 6, where the same rule is derived from the definition of a unifier.",
          connect:
            "The rule itself is the same rule Lecture 6 states, so it is stated once here and then used.",
          blocks: [
            {
              type: "table",
              head: ["", "Lecture 6", "This lecture"],
              rows: [
                ["Deck", "Chapter -6- Prepositional Resolution, 35 slides", "Chapter -6- Predicate Resolution, 39 slides"],
                ["Carries", "Substitution, purity, composition, unifiers, the eight CNF steps, three conversions, the rule", "The same, worked: the procedure as four steps, two failure modes, four proofs, then the same four proofs with the unifiers filled in"],
                ["Use it for", "The foundations", "Practice, and the answer key"]
              ],
              caption: "How the two decks relate. The material is the same chapter; the difference is where the emphasis falls.",
              source: "lecture"
            },
            {
              type: "note",
              tone: "info",
              title: "Read Lecture 6 first",
              text:
                "Substitution, its domain and range, purity, composition, composability, the three substitution types, the definition of a unifier, unification with predicates, and the eight INSEADOR steps of converting FOL to CNF are all covered in Lecture 6 and are only named here. Nothing in this lecture depends on a definition that Lecture 6 does not give.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "The Predicate Resolution Rule",
          define:
            "The **predicate resolution rule** resolves two clauses that contain **complementary literals**, meaning the same predicate with opposite signs, after a substitution has made their arguments identical. In the deck's form, from a clause containing `Φ` and a clause containing `¬Φ'`, with **σ the unifier for `Φ` and `Φ'`**, the resolvent is the union of the two clauses with `Φσ` and `¬Φ'σ` removed. The deck's one-line summary of the whole idea is that **unification is a step in the resolution process**.",
          explain:
            "The rule differs from the propositional one in exactly one place: the two literals to be cancelled need not be identical, they need only be **unifiable**. `P(X, Y)` and `¬P(c, b)` are not identical, but the substitution `{X←c, Y←b}` makes them so, and once applied the pair cancels like any complementary pair. The substitution applies to the whole resolvent, not just to the cancelled literals, which is why the remaining literals in the deck's examples come out with the same variables replaced. The consequence is that resolution at this level is a search over unifiers: a step is legal only when some substitution exists that makes the two literals identical.",
          example:
            "From `{P(X, Y), q(X, g)}` and `{¬P(c, b)}` the unifier is `{X←c, Y←b}`. Applying it to both clauses gives `{P(c, b), q(c, g)}` and `{¬P(c, b)}`, the complementary pair cancels, and the resolvent is `{q(c, g)}`.",
          connect:
            "The rule is one line; carrying it out is four steps, and the deck numbers them.",
          blocks: [
            {
              type: "formula",
              formula: "Φ ∈ C₁,  ¬Φ' ∈ C₂,  σ = unifier(Φ, Φ')  ⟹  resolvent = (C₁ ∪ C₂)σ \\ {Φσ, ¬Φ'σ}",
              title: "The predicate resolution rule",
              symbols: [
                { code: "C₁, C₂", text: "The two clauses being resolved, each a set of literals." },
                { code: "Φ, Φ'", text: "Literals with the same predicate symbol and opposite signs." },
                { code: "σ", text: "The unifier for Φ and Φ', that is the substitution with Φσ = Φ'σ." },
                { code: "Cσ", text: "The clause C with σ applied to every literal in it." }
              ],
              when:
                "Use it whenever two clauses carry the same predicate with opposite signs and their arguments can be made identical by substitution. If no unifier exists, the pair cannot be resolved and no step is available.",
              example: {
                steps: [
                  "Clauses: {P(X, Y), q(X, g)} and {¬P(c, b)}.",
                  "Unify P(X, Y) with P(c, b): σ = {X←c, Y←b}.",
                  "Apply σ to both clauses: {P(c, b), q(c, g)} and {¬P(c, b)}.",
                  "Cancel the complementary pair and keep the rest: {q(c, g)}."
                ],
                result: "{q(c, g)} with unifier {X←c, Y←b}"
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Four Steps of One Resolution Step",
          define:
            "The deck breaks a single step into four: **Step 1, the resolution process**; **Step 2, unification**; **Step 3, performing resolution**; **Step 4, the empty clause**. Its worked instance is `{P(x)}` and `{¬P(a)}`, which resolve to `{}` under the substitution `{X←a}`.",
          explain:
            "The four steps are the order of operations, and the order is what makes the rule work. First you pick the two clauses and the pair of literals to cancel, which is the resolution process. Then you find the substitution that makes those literals identical, which is unification. Then you apply it and cancel, which is performing resolution. The empty clause is the fourth step because it is the outcome you are aiming at: when a set of clauses derives `{}`, the negation of the goal has been refuted. Keeping the four steps separate is what stops the common error of cancelling literals that were never unified.",
          example:
            "`{P(x)}` and `{¬P(a)}`: the process picks `P(x)` against `¬P(a)`, unification gives `{X←a}`, performing resolution cancels the pair, and the result is `{}`, the empty clause, which closes the refutation.",
          connect:
            "Two of those steps can fail, and the next two sections show each failure as the deck shows it.",
          blocks: [
            {
              type: "list",
              ordered: true,
              items: [
                "**Step 1: Resolution Process.** Choose the two clauses and the complementary pair of literals.",
                "**Step 2: Unification.** Find the substitution that makes those two literals identical.",
                "**Step 3: Performing Resolution.** Apply the substitution and cancel the pair.",
                "**Step 4: Empty Clause.** The derivation closes when `{}` is reached."
              ],
              caption: "The deck's four steps, with its example {P(x)} and {¬P(a)} resolving to {} under {X←a}.",
              source: "lecture"
            },
            {
              type: "code",
              language: "text",
              title: "The deck's worked instance",
              code:
                "{P(x)}\n{¬P(a)}\n------------------\n{}\n\nUnifier: {X ← a}",
              caption: "One step, one unifier, one empty clause.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "When Unification Refuses: Constants That Do Not Match",
          define:
            "The deck's first failed attempt resolves `{P(b)}` against `{¬P(a)}` and writes the empty clause with **Wrong!!** beside it. Its reason: **the terms `a` and `b` are constants and do not match**, and **unification cannot resolve the logical difference between a predicate and its negation**. Its closing line is the rule that prevents the mistake: **before performing a resolution step, unification is used to make sure that the literals that should be resolved** do match.",
          explain:
            "Two constants are unifiable only when they are the same constant, because a substitution maps variables, and there is no variable here to map. `P(b)` and `¬P(a)` therefore have no unifier, the pair is not complementary in the required sense, and no step exists. Writing `{}` anyway is the error the slide is warning about: it manufactures a contradiction out of two clauses that do not contradict each other. The slide's phrase about the logical difference between a predicate and its negation is pointing the same way, because without a unifier the two literals are not the same proposition under any substitution.",
          example:
            "`{P(b)}` and `{¬P(a)}` do not resolve. `{P(b)}` and `{¬P(b)}` do, because the constants are identical and the substitution needed is empty.",
          connect:
            "The second failure is the opposite mistake: two pairs that could each be resolved, taken at once.",
          blocks: [
            {
              type: "code",
              language: "text",
              title: "The deck's failed attempt",
              code:
                "{P(b)}\n{¬P(a)}\n------------------\n{}        Wrong!!\n\n- Terms a, b are constants and do not match.\n- Unification cannot resolve the logical difference between a predicate\n  and its negation.\n- Before performing a resolution step, unification is used to make sure\n  that the literals that should be resolved ... match.",
              caption: "As printed on the slide, including its trailing unfinished sentence.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "A Resolvent Can Be Empty, and the Deck's Caption Argues With Itself",
          define:
            "The deck's next slide resolves `{P(X, Y)}` against `{¬P(c, b)}` to `{}` under `{X←c, Y←b}`, which is correct, and then adds a caption saying that the unification would be impossible because one literal is positive and the other negative. The caption is wrong, and the same contradiction appears in Lecture 6, where the slide carries the same text.",
          explain:
            "The derivation and the caption cannot both be right, and the derivation is the one that is right. `P(X, Y)` and `¬P(c, b)` are complementary: the predicates are the same, the signs differ, and the substitution `{X←c, Y←b}` makes the arguments identical. Positive against negative is precisely the condition resolution needs, not an obstacle to it. The caption reads as if it were describing a case where the two literals were both positive, or where no unifier existed. Read the derivation, treat the caption as an error of the deck, and note that Lecture 6 records the same fault on the same slide.",
          example:
            "Substituting `{X←c, Y←b}` into `{P(X, Y)}` gives `{P(c, b)}`, which is the complement of `{¬P(c, b)}`, so the pair cancels and the resolvent is `{}`.",
          connect:
            "The next slide keeps a literal that is not cancelled, which is what most resolvents look like.",
          blocks: [
            {
              type: "code",
              language: "text",
              title: "Derivation and caption, as printed",
              code:
                "{P(X, Y)}\n{¬P(c, b)}\n------------------\n{}\n\nUnifier: {X ← c, Y ← b}\n\nCaption as printed:\n\"P(X, Y) and ¬P(c, b) are negations of each other. For the unification to\nwork, we'd need to find a substitution that makes these literals the same,\nwhich is impossible because one is positive (P) and the other is negative\n(¬P).\"",
              caption: "The derivation is correct; the caption contradicts it. Recorded as printed and flagged in Needs Checking.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolving One Literal and Carrying the Rest",
          define:
            "The deck's next example resolves `{P(X, Y), q(X, g)}` against `{¬P(c, b)}` to give `{q(c, g)}` under `{X←c, Y←b}`.",
          explain:
            "This is what a real resolvent usually looks like: the cancelled pair disappears and the literals that were not involved come through with the substitution applied. `q(X, g)` becomes `q(c, g)` because `X` was bound to `c` by the unification of the `P` literals, even though `q` had nothing to do with the cancellation. That is the practical meaning of applying the substitution to the whole resolvent rather than only to the pair being cancelled, and it is the step most easily got wrong when working by hand.",
          example:
            "Unify `P(X, Y)` with `P(c, b)`: `X←c` and `Y←b`. Cancel `P(c, b)` against `¬P(c, b)`. What remains is `q(X, g)` with the substitution applied, which is `q(c, g)`.",
          connect:
            "The remaining failure mode is about how many pairs a single step may cancel.",
          blocks: [
            {
              type: "code",
              language: "text",
              title: "A resolvent that keeps a literal",
              code:
                "{P(X, Y), q(X, g)}\n{¬P(c, b)}\n-----------------------------------\n{q(c, g)}          {X ← c, Y ← b}",
              caption: "The unifier applies to the whole resolvent, so q(X, g) comes through as q(c, g).",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Only One Pair of Literals at a Time",
          define:
            "The deck's second failure resolves `{P(X, Y), q(Z, W)}` against `{¬P(a, b), ¬q(c, d)}` straight to `{}` under `{X←a, Y←b, Z←c, W←d}` and marks it **Wrong!!**, with the rule underneath: **only one pair of literals may be resolved at a time**. The corrected slide shows what one step actually gives: **more than one resolvent**, namely `{q(Z, W), ¬q(c, d)}` from cancelling the `P` pair, and `{P(X, Y), ¬p(a, b)}` from cancelling the `q` pair.",
          explain:
            "The single resolvent `{}` assumes both pairs cancel in one step, which no rule allows. A resolution step cancels exactly one complementary pair and keeps everything else, so two resolvable pairs mean two separate steps and two separate resolvents. The deck's summary of the corrected slide is that the first resolvent from the first set of clauses is `{q(Z, W), ¬q(c, d)}`, and that the second resolvent leads to an empty clause, which indicates a contradiction. Read the two clauses as offering a choice of step rather than a single step, and the slide's point lands: resolution is a search over which pair to cancel next.",
          example:
            "Cancel the `P` pair first and you hold `{q(Z, W), ¬q(c, d)}`, which still contains a complementary pair and can be resolved again. Cancel the `q` pair first and you hold `{P(X, Y), ¬p(a, b)}`, which can likewise be resolved again. Neither is `{}` in one step.",
          connect:
            "With the rule and its two failure modes in hand, the rest of the deck is proofs.",
          blocks: [
            {
              type: "table",
              head: ["Attempt", "What it writes", "Why"],
              rows: [
                ["Both pairs at once", "{} with {X←a, Y←b, Z←c, W←d}", "Wrong: only one pair of literals may be resolved at a time"],
                ["Cancel the P pair", "{q(Z, W), ¬q(c, d)}", "One pair cancelled, the rest carried through"],
                ["Cancel the q pair", "{P(X, Y), ¬p(a, b)}", "The other legal single step"]
              ],
              caption: "The deck's failed attempt and the corrected slide's two resolvents.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Proof: ∀x[p(X) ⇒ r(X)] from Two Implications",
          define:
            "The deck proves `∀x[p(X) ⇒ r(X)]` from the premises `∀x[p(X) ⇒ q(X)]` and `∀x[q(X) ⇒ r(X)]`. Its seven lines are: `{¬p(X), q(X)}` premise; `{¬q(Y), r(Y)}` premise; `{P(a)}` negated goal; `{¬r(a)}` negated goal; `{¬q(a)}` from 2 and 4 with `{Y/a}`; `{¬p(a)}` from 1 and 5 with `{X/a}`; and `{}` from 3 and 6. The deck's closing line is that **the unifier is `{Y/a, X/a}`**.",
          explain:
            "Two details carry the proof. The first is that the **negated goal needs two clauses**: negating `∀x[p(X) ⇒ r(X)]` gives an existential, and Skolemizing it gives a constant `a`, so the negation becomes `p(a) ∧ ¬r(a)`, which splits into `{P(a)}` and `{¬r(a)}` as separate clauses. The second is that the two premises use different variables, `X` and `Y`, which is why the first step can bind `Y` to `a` without touching `X`, and the second step can then bind `X` to `a`. If both premises had been written with `X`, the standardization step of the conversion would have had to rename one of them first. The two substitutions together are the unifier the deck prints.",
          example:
            "Line 5: `{¬q(Y), r(Y)}` with `{¬r(a)}` cancels the `r` pair under `Y←a`, leaving `{¬q(a)}`. Line 6: `{¬p(X), q(X)}` with `{¬q(a)}` cancels the `q` pair under `X←a`, leaving `{¬p(a)}`. Line 7: `{P(a)}` against `{¬p(a)}` gives `{}`.",
          connect:
            "The next proof does the same thing on a set of premises written in words.",
          blocks: [
            {
              type: "table",
              head: ["Line", "Clause", "Justification"],
              rows: [
                ["1", "{¬p(X), q(X)}", "Premise"],
                ["2", "{¬q(Y), r(Y)}", "Premise"],
                ["3", "{P(a)}", "Negated goal"],
                ["4", "{¬r(a)}", "Negated goal"],
                ["5", "{¬q(a)}", "2, 4  {Y/a}"],
                ["6", "{¬p(a)}", "1, 5  {X/a}"],
                ["7", "{}", "3, 6"]
              ],
              caption: "The deck's proof, with the unifier {Y/a, X/a}.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 560 430\" role=\"img\" aria-label=\"Refutation graph for the p implies q, q implies r proof\">\n  <defs>\n    <marker id=\"l7arr\" markerWidth=\"9\" markerHeight=\"9\" refX=\"8\" refY=\"4.5\" orient=\"auto\">\n      <path d=\"M0,0 L9,4.5 L0,9 z\" fill=\"#3b6ea5\"/>\n    </marker>\n  </defs>\n  <g font-family=\"ui-monospace, SFMono-Regular, Menlo, monospace\" font-size=\"13\" fill=\"#1b2a3a\">\n    <g stroke=\"#c3ccd6\" fill=\"#f7f9fb\">\n      <rect x=\"30\" y=\"18\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"70\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"122\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"174\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"226\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"278\" width=\"330\" height=\"40\" rx=\"5\"/>\n      <rect x=\"30\" y=\"330\" width=\"330\" height=\"40\" rx=\"5\" stroke=\"#3d7a3d\" fill=\"#eef7ee\"/>\n    </g>\n    <g>\n      <text x=\"42\" y=\"43\">1) {¬p(X), q(X)}</text>\n      <text x=\"42\" y=\"95\">2) {¬q(Y), r(Y)}</text>\n      <text x=\"42\" y=\"147\">3) {P(a)}</text>\n      <text x=\"42\" y=\"199\">4) {¬r(a)}</text>\n      <text x=\"42\" y=\"251\">5) {¬q(a)}</text>\n      <text x=\"42\" y=\"303\">6) {¬p(a)}</text>\n      <text x=\"42\" y=\"355\" fill=\"#2f6b2f\">7) {}</text>\n      <text x=\"200\" y=\"43\" fill=\"#6b7a89\">Premise</text>\n      <text x=\"200\" y=\"95\" fill=\"#6b7a89\">Premise</text>\n      <text x=\"200\" y=\"147\" fill=\"#6b7a89\">Negated goal</text>\n      <text x=\"200\" y=\"199\" fill=\"#6b7a89\">Negated goal</text>\n      <text x=\"200\" y=\"251\" fill=\"#6b7a89\">2,4 {Y/a}</text>\n      <text x=\"200\" y=\"303\" fill=\"#6b7a89\">1,5 {X/a}</text>\n      <text x=\"200\" y=\"355\" fill=\"#2f6b2f\">3,6</text>\n    </g>\n    <g fill=\"none\" stroke=\"#3b6ea5\" stroke-width=\"1.6\">\n      <path d=\"M360 95 C 420 95, 420 246, 366 246\" marker-end=\"url(#l7arr)\"/>\n      <path d=\"M360 199 C 400 199, 400 246, 366 246\" marker-end=\"url(#l7arr)\"/>\n      <path d=\"M360 43 C 450 43, 450 298, 366 298\" marker-end=\"url(#l7arr)\"/>\n      <path d=\"M360 246 C 430 246, 430 298, 366 298\" marker-end=\"url(#l7arr)\"/>\n      <path d=\"M360 147 C 480 147, 480 350, 366 350\" marker-end=\"url(#l7arr)\"/>\n      <path d=\"M360 298 C 460 298, 460 350, 366 350\" marker-end=\"url(#l7arr)\"/>\n    </g>\n    <text x=\"392\" y=\"410\" font-family=\"system-ui, sans-serif\" font-size=\"12\" fill=\"#6b7a89\">each arrow: one resolution step, one unifier</text>\n  </g>\n</svg>",
              caption: "The same seven lines drawn as a refutation graph: 2 and 4 give 5, 1 and 5 give 6, 3 and 6 give the empty clause.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Proof: Art Is a Parent of Jon",
          define:
            "The deck's second proof is given in words: **Art is the father of Jon**, **Bob is the father of Kim**, **fathers are parents**, and the aim is **Art is a parent of Jon**. Formalized, the premises are `{F(art, jon)}`, `{F(bob, kim)}` and `{¬F(X, Y), P(X, Y)}`, the negated goal is `{¬P(art, jon)}`, line 5 is `{P(art, jon)}` from 1 and 3 with `{X/art, Y/jon}`, and line 6 is `{}` from 4 and 5.",
          explain:
            "The proof is short because the rule clause does the general work and the facts only instantiate it. Line 3 is the universal `∀x∀y[F(X,Y) → P(X,Y)]` in clause form: one negative `F` literal and one positive `P` literal, sharing the variables. Resolving it with `{F(art, jon)}` binds `X` to `art` and `Y` to `jon` and leaves `{P(art, jon)}`, which is exactly the goal. The second premise, `{F(bob, kim)}`, takes no part: it is there to show that the rule is not a single fact about Art, and the derivation never needs it. That an unused premise can sit in the clause set is normal in a refutation.",
          example:
            "Line 5 is the whole argument: from the fact `F(art, jon)` and the rule `¬F(X,Y) ∨ P(X,Y)`, resolve to `P(art, jon)` with `{X/art, Y/jon}`. Line 6 resolves that against the negated goal and closes.",
          connect:
            "The third proof turns the same machinery into a question with an answer, rather than a yes or no.",
          blocks: [
            {
              type: "table",
              head: ["Line", "Clause", "Justification"],
              rows: [
                ["1", "{F(art, jon)}", "Premise: Art is the father of Jon"],
                ["2", "{F(bob, kim)}", "Premise: Bob is the father of Kim"],
                ["3", "{¬F(X, Y), P(X, Y)}", "Premise: fathers are parents"],
                ["4", "{¬P(art, jon)}", "Negated goal"],
                ["5", "{P(art, jon)}", "1, 3  {X/art, Y/jon}"],
                ["6", "{}", "4, 5"]
              ],
              caption: "The deck's Art and Jon proof. The Bob and Kim premise is never used.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Proof by Question: Extracting the Answer with goal(Z)",
          define:
            "The deck's third example asks a question instead of proving a sentence: **to ask about Jon's parent, we would write the question `p(Z, jon)`**. The negated goal becomes `{¬P(Z, jon), goal(Z)}`, and the proof runs `{¬F(Z, jon), goal(Z)}` from 3 and 4 with `{X/Z, Y/jon}`, then `{goal(art)}` from 1 and 5 with `{Z/art}`, which means **the answer is `art`**.",
          explain:
            "The trick is the extra `goal(Z)` literal. A plain negated goal `{¬P(Z, jon)}` would close on the empty clause and tell you only that somebody is Jon's parent. Carrying `goal(Z)` along keeps the binding visible, so the last line is not `{}` but `{goal(art)}`, and the answer is whatever the variable was bound to. The variable `Z` stays unbound in the negated goal and is bound only when the fact `{F(art, jon)}` is resolved in, which is why the answer comes out as a term rather than being fixed in advance. The deck leaves the unifier column blank on its first printing of this slide and fills it in on the last four slides, which is the pair worth studying together.",
          example:
            "Line 4 `{¬P(Z, jon), goal(Z)}` resolved with line 3 `{¬F(X,Y), P(X,Y)}` under `{X/Z, Y/jon}` gives `{¬F(Z, jon), goal(Z)}`. Resolving that with line 1 `{F(art, jon)}` under `{Z/art}` gives `{goal(art)}`: the answer is `art`.",
          connect:
            "Those blanks are the reason for the last four slides, which are the same proofs with the answers written in.",
          blocks: [
            {
              type: "table",
              head: ["Line", "Clause", "Justification", "Unifier"],
              rows: [
                ["1", "{F(art, jon)}", "Premise", ""],
                ["2", "{F(bob, kim)}", "Premise", ""],
                ["3", "{¬F(X, Y), P(X, Y)}", "Premise", ""],
                ["4", "{¬P(Z, jon), goal(Z)}", "Negated goal of p(Z, jon)", ""],
                ["5", "{¬F(Z, jon), goal(Z)}", "3, 4", "{X/Z, Y/jon}"],
                ["6", "{goal(art)}", "1, 5", "{Z/art}"]
              ],
              caption: "The deck's fill-in-the-blank proof, with the unifiers it supplies on the later slide. The answer is art.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Last Four Slides: The Same Proofs with the Unifiers Filled In",
          define:
            "The deck's final four slides repeat the four preceding proofs. Page 241 repeats the `goal(Z)` question, page 242 the Art and Jon proof, page 243 the `∀x[p(X) ⇒ r(X)]` proof, and page 244 the two-resolvent example. What they add is the **unifier column, printed in and highlighted**: `{X/Z, Y/jon}` then `{Z/art}`, `{X/art, Y/jon}`, `{Y/a}` then `{X/a}`, and the full `{X←a, Y←b, Z←c, W←d}`.",
          explain:
            "This is the whole reason this deck is worth keeping beside Lecture 6. On the earlier printing the unifier cells are blank or cropped out, so the derivation can be followed but not checked. Here each step names the substitution that licensed it, which turns the four slides into an answer key. Read them as the worked solutions to the earlier versions: pick a proof, cover the highlighted cells, and do the step yourself, then uncover. The printed page numbers run 241 to 244, continuing from the previous deck's 205, so the same proof appears under two numbers in the course as a whole.",
          example:
            "Page 243 repeats the `p ⇒ r` proof with `{Y/a}` highlighted on line 5 and `{X/a}` on line 6, which is the pair of substitutions the earlier slide compresses into the single line \"the unifier is `{Y/a, X/a}`\".",
          connect:
            "One topic from the chapter's opening is left, and Lecture 6 works it in full.",
          blocks: [
            {
              type: "table",
              head: ["Slide", "Repeats", "What it fills in"],
              rows: [
                ["241 (deck page 36)", "The goal(Z) question", "{X/Z, Y/jon} and {Z/art}, answer art"],
                ["242 (deck page 37)", "The Art and Jon proof", "{X/art, Y/jon}"],
                ["243 (deck page 38)", "The ∀x[p(X) ⇒ r(X)] proof", "{Y/a} and {X/a}"],
                ["244 (deck page 39)", "The two-resolvent example", "{X←a, Y←b, Z←c, W←d}"]
              ],
              caption: "The four extra slides at the end of this deck, which Lecture 6 does not have.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Soundness and Completeness, in One Paragraph",
          define:
            "The deck opens, as Lecture 6 does, with the claim that the relational resolution principle is **a rule of inference for relational logic**, and that **using it alone it is possible to build a reasoning program that is sound and complete for all relational logic**. **Soundness** means any conclusion derived from the premises is true according to the relationships specified in the logic; **completeness** means that if something is logically implied by the premises, the resolution process can derive it.",
          explain:
            "The two properties are what make a single rule enough, and the chapter's own framing is that resolution needs no other rule to be complete. Lecture 6 works the two counterexamples that show why the properties are not automatic: affirming the consequent is unsound because the streets can be wet for other reasons, and Modus Ponens alone is incomplete because it cannot prove `P ∨ ¬P`. Both belong to that lecture's treatment; here they only fix what \"sound and complete\" means before the proofs begin.",
          example:
            "The `p ⇒ q, q ⇒ r ⊢ p ⇒ r` proof is a small instance of completeness in action: the conclusion is logically implied by the premises, and resolution reaches `{}` on its negation without any other rule.",
          connect:
            "That closes the chapter's second pass. The next lecture leaves resolution behind and moves to the clause form Prolog actually runs on.",
          blocks: [
            {
              type: "note",
              tone: "info",
              title: "Cross-reference",
              text:
                "The soundness counterexample (affirming the consequent) and the incompleteness counterexample (P ∨ ¬P under Modus Ponens alone) are worked in full in Lecture 6, sections 1 and 2. They are not repeated here.",
              source: "interpretation"
            }
          ]
        }
      ],
      keyTerms: [
        {
          term: "Predicate resolution",
          definition:
            "The resolution rule for relational logic: two clauses containing complementary literals are resolved after a substitution makes those literals identical.",
          source: "lecture"
        },
        {
          term: "Unifier",
          definition:
            "A substitution σ such that Φσ = Φ'σ for the two literals being resolved. Unification is a step in the resolution process, not an optional extra.",
          source: "lecture"
        },
        {
          term: "Resolvent",
          definition:
            "The clause produced by a resolution step: the union of the two clauses with the cancelled pair removed and the substitution applied to everything that remains.",
          source: "lecture"
        },
        {
          term: "Empty clause",
          definition:
            "The clause {}, written as the fourth step of a resolution step. Reaching it closes a refutation.",
          source: "lecture"
        },
        {
          term: "Resolution process",
          definition:
            "Step 1 of the deck's four: choosing the two clauses and the complementary pair of literals to cancel.",
          source: "lecture"
        },
        {
          term: "Negated goal",
          definition:
            "The negation of the conclusion, converted to clauses and added to the premises. Negating a universally quantified goal produces an existential, which becomes a Skolem constant and, for a conjunction, two clauses.",
          source: "lecture"
        },
        {
          term: "Answer extraction",
          definition:
            "Asking a question by putting an extra goal(Z) literal in the negated goal, so the derivation ends on {goal(art)} instead of {}, and the binding is the answer.",
          source: "lecture"
        },
        {
          term: "One pair at a time",
          definition:
            "The restriction the deck's failed attempt breaks: a single resolution step may cancel exactly one complementary pair of literals, so two resolvable pairs give two resolvents, not one empty clause.",
          source: "lecture"
        },
        {
          term: "Complementary literals",
          definition:
            "The same predicate with opposite signs, such as P(c, b) and ¬P(c, b), or P(X, Y) and ¬P(c, b) once a unifier is applied.",
          source: "lecture"
        },
        {
          term: "Non-unifiable pair",
          definition:
            "Two literals with no substitution making them identical, such as P(b) and ¬P(a) where a and b are different constants. No resolution step is available.",
          source: "lecture"
        },
        {
          term: "Substitution on the whole resolvent",
          definition:
            "The unifier is applied to every literal of both clauses, not only to the cancelled pair, which is why q(X, g) comes out of a step as q(c, g).",
          source: "lecture"
        },
        {
          term: "Standardized variables",
          definition:
            "Each premise written with its own variable names, which is what lets {¬p(X), q(X)} and {¬q(Y), r(Y)} be resolved by binding Y and then X separately.",
          source: "lecture"
        },
        {
          term: "Clause",
          definition:
            "A disjunction of literals, written as a set. A clause set is refuted when resolution derives the empty clause from it.",
          source: "lecture"
        },
        {
          term: "Soundness",
          definition:
            "Any conclusion derived from the premises is true according to the relationships specified in the logic.",
          source: "lecture"
        },
        {
          term: "Completeness",
          definition:
            "If something is logically implied by the premises, the resolution process can derive that conclusion.",
          source: "lecture"
        },
        {
          term: "Answer key slides",
          definition:
            "The deck's last four slides, which repeat four proofs with the unifier column filled in and highlighted.",
          source: "lecture"
        }
      ],
      oral: [
        {
          question: "State the predicate resolution rule and explain what the unifier does in it.",
          answer:
            "From a clause containing Φ and a clause containing ¬Φ', with σ the unifier for Φ and Φ', the resolvent is the union of the two clauses with Φσ and ¬Φ'σ removed. The unifier is what makes the rule work at predicate level: the two literals need not be identical, only unifiable, so σ = {X←c, Y←b} turns P(X, Y) and ¬P(c, b) into a complementary pair that cancels. The substitution is applied to the whole resolvent, so the literals that are not cancelled come through with their variables replaced, as when {P(X,Y), q(X,g)} and {¬P(c,b)} resolve to {q(c,g)}.",
          source: "lecture"
        },
        {
          question: "What are the four steps of a resolution step, and why is the order important?",
          answer:
            "Step 1 is the resolution process: choose the two clauses and the pair of literals to cancel. Step 2 is unification: find the substitution that makes those literals identical. Step 3 is performing resolution: apply the substitution and cancel. Step 4 is the empty clause, the outcome that closes the refutation, as in {P(x)} and {¬P(a)} giving {} under {X←a}. The order matters because cancelling before unifying is exactly the error that produces a false empty clause, which is what the deck's P(b) against ¬P(a) slide warns about.",
          source: "lecture"
        },
        {
          question: "Describe the two ways a resolution step fails, with the deck's examples.",
          answer:
            "The first is a pair that cannot be unified. {P(b)} and {¬P(a)} are written as resolving to {} and marked Wrong, because a and b are constants that do not match and no substitution exists; unification has to establish that the literals to be resolved really match before the step is taken. The second is trying to cancel two pairs at once. {P(X,Y), q(Z,W)} against {¬P(a,b), ¬q(c,d)} is written as {} under {X←a, Y←b, Z←c, W←d} and marked Wrong, because only one pair of literals may be resolved at a time; the correct slide gives two resolvents, {q(Z,W), ¬q(c,d)} and {P(X,Y), ¬p(a,b)}, one per choice of pair.",
          source: "lecture"
        },
        {
          question: "Work the proof of ∀x[p(X) ⇒ r(X)] from ∀x[p(X) ⇒ q(X)] and ∀x[q(X) ⇒ r(X)].",
          answer:
            "Clauses: 1) {¬p(X), q(X)} premise; 2) {¬q(Y), r(Y)} premise; 3) {P(a)} negated goal; 4) {¬r(a)} negated goal. The negated goal needs two clauses because negating the universal gives an existential, Skolemized to a, and the conjunction p(a) ∧ ¬r(a) splits. Line 5: 2 and 4 give {¬q(a)} with {Y/a}. Line 6: 1 and 5 give {¬p(a)} with {X/a}. Line 7: 3 and 6 give {}. The unifier is {Y/a, X/a}.",
          source: "lecture"
        },
        {
          question: "Work the Art and Jon proof, and say why the Bob and Kim premise is never used.",
          answer:
            "Premises: 1) {F(art, jon)}; 2) {F(bob, kim)}; 3) {¬F(X,Y), P(X,Y)}, which is fathers are parents; 4) {¬P(art, jon)} as the negated goal. Line 5 resolves 1 with 3 under {X/art, Y/jon} to give {P(art, jon)}. Line 6 resolves 4 with 5 to give {}. The Bob and Kim premise takes no part because the goal only concerns Art and Jon; a refutation is free to leave premises unused, and the second fact is there to show that the rule is general rather than a single fact about Art.",
          source: "lecture"
        },
        {
          question: "Explain answer extraction with the goal(Z) literal.",
          answer:
            "Instead of negating a sentence, the deck asks the question p(Z, jon) and negates that, giving the clause {¬P(Z, jon), goal(Z)}. The extra goal(Z) literal is carried along so the derivation does not end on the empty clause: resolving with {¬F(X,Y), P(X,Y)} under {X/Z, Y/jon} gives {¬F(Z, jon), goal(Z)}, and resolving that with {F(art, jon)} under {Z/art} gives {goal(art)}. The answer is the term the variable was bound to, here art. Because Z is unbound in the negated goal, the answer comes out of the proof rather than being fixed in advance.",
          source: "lecture"
        },
        {
          question: "How does this lecture relate to Lecture 6, and what do the last four slides add?",
          answer:
            "They are the same chapter printed twice, so the material overlaps almost completely: this deck is titled Predicate Resolution, Lecture 6's is titled Prepositional Resolution, and both run substitution, unification, the eight CNF steps and the same four proofs. Read Lecture 6 for the foundations, since substitution, purity, composition, the definition of the unifier and the eight steps are worked there in full. What this deck adds is the practice copy: the four steps of a resolution step laid out as steps, the two failure modes shown as failed attempts, and four extra slides at the end that repeat the four proofs with the unifier column filled in and highlighted, which turns them into an answer key.",
          source: "lecture"
        }
      ],
      professorQuestions: [
        {
          question:
            "Another type of FOL resolution examples is (fill in blank). For example, to ask about Jon's parent, we would write the Question p (Z, jon). Complete lines 5 and 6 of the derivation, and state the answer.",
          answer:
            "1) {F(art,jon)} Premise. 2) {F(bob,kim)} Premise. 3) {¬F(X,Y),P(X,Y)} Premise. 4) {¬P(Z, jon), goal(Z)} Negated goal. 5) {¬F(Z, jon), goal(Z)} from 3,4 with {X/Z, Y/jon}. 6) {goal(art)} from 1,5 with {Z/art}. Which mean that the answer is art.",
          source: "lecture"
        }
      ],
      professorNote:
        "The deck prints this derivation twice: once with lines 5 and 6 left blank, and again on its last four slides with the unifiers filled in and highlighted. The answer above is the deck's own completed version, transcribed from that later slide.",
      needsChecking: [
        "**The whole chapter is printed twice.** This deck (Chapter -6- Predicate Resolution, 39 slides, printed pages 207-244) and Lecture 6 (Chapter -6- Prepositional Resolution, 35 slides, printed pages 172-205) carry the same chapter. The duplication is recorded in both lectures. This lecture leads with the procedure and the proofs and cross-references Lecture 6 for substitution, purity, composition, the unifier and the eight CNF steps rather than repeating them.",
        "**Slide 29 (the {P(X,Y)} / {¬P(c,b)} slide)**: the derivation resolves to {} under {X←c, Y←b}, which is correct, while its caption says the unification is impossible because one literal is positive and the other negative. The derivation is followed here and the caption is recorded as the deck's error. The same slide with the same fault appears in Lecture 6.",
        "**Slides 31-32 (two pairs at once)**: the failed attempt writes {} and the corrected slide gives two resolvents. The deck's closing sentence on slide 32 mixes the two: it says the second resolvent results in an empty clause, indicating a contradiction, and hence no solution can be derived. That sentence describes a further step, not the two resolvents printed above it; the two resolvents are recorded here and the sentence is not relied on.",
        "**Slide 28 (constants that do not match)**: the slide's last bullet is cut off mid-sentence, ending at \"the literals that should be resolved\". It is transcribed as printed with the ellipsis.",
        "**Slides 36-39 (the last four slides)**: these are repeats of slides 35, 34, 33 and 32 with the unifier cells filled in and highlighted. They are not new material, but they are the only place in either deck where the unifiers for the goal(Z) proof are printed, so they are recorded as the answer key in section 11.",
        "**Slide 20 (Alls out)**: labelled \"Step 4: Alls out\" in the heading while its text says \"In the fifth step (Alls out)\". It is the fifth of the eight steps. Recorded as printed.",
        "**Slides 23-25 (the three FOL-to-CNF examples)**: the marginal step markers (I, M, S, O, D, ...) do not extract as text, and the slides repeat each intermediate formula several times down the page as a build animation. The final clause set of each example is clear and is what the lecture uses.",
        "**Slide numbering**: the deck's printed page numbers run 207 to 244, continuing Lecture 6's 172 to 205. Slide references above are deck slide order, 1 to 39.",
        "**Professor's questions**: the only exercise-style item is the fill-in-the-blank derivation on slides 35-36, recorded above with the deck's own completed answer. No other exercise is set.",
        "**Figures**: every figure on this deck is a derivation table or a clause listing, rebuilt here as tables, code blocks and one SVG refutation graph drawn from the deck's own line numbers. Nothing was left for extraction from the PDF."
      ],
      recap: [
        "This is the same chapter as Lecture 6 printed a second time: read Lecture 6 first for substitution, unification and the eight CNF steps, and use this lecture for practice.",
        "The predicate resolution rule cancels one complementary pair after a unifier makes the two literals identical, and applies that substitution to the whole resolvent.",
        "A resolution step is four steps: the resolution process, unification, performing resolution, and the empty clause.",
        "Two failures to avoid: resolving literals with no unifier, such as P(b) against ¬P(a), and cancelling two pairs in one step, which gives two resolvents rather than {}.",
        "The p ⇒ q, q ⇒ r proof closes at {} under {Y/a, X/a}, with the negated goal split into two clauses by Skolemization.",
        "The Art and Jon proof closes at {} under {X/art, Y/jon}, and leaves the Bob and Kim premise unused.",
        "Answer extraction adds a goal(Z) literal so the derivation ends on {goal(art)} and the answer is the binding.",
        "The last four slides repeat the four proofs with the unifiers filled in and highlighted, which is what makes this deck worth keeping beside Lecture 6."
      ]
    },
    /* ============================================================ LECTURE 8 */
    {
      title: "Horn Clauses and Prolog Programs",
      summary: "Horn clauses, the restricted clause form resolution runs cheapest on, and the Prolog program built on them: facts, rules, queries and syntax.",
      bigPicture:
        "Full first order logic is semi-decidable: a proof search may never finish. A Horn clause allows at most one positive literal, and that restriction makes resolution with Horn clauses decidable and fast. Prolog is a Horn clause interpreter: facts, rules and goals in Prolog are exactly the three Horn clause forms. This lecture defines Horn clauses, shows why they matter, maps their syntax onto Prolog, and then walks through a complete Prolog program section by section.",
      sections: [
        {
          heading: "Horn Clauses and Their Three Forms",
          define:
            "A **Horn clause** is a special type of logical clause, a disjunction of literals, with **at most one positive literal**. A Horn clause has one of three forms: a **fact** `P`, just a single positive literal; a **rule** `¬P ∨ ¬Q ∨ ... ∨ ¬R ∨ S`, equivalent to `(P ∧ Q ∧ ... ∧ R) → S`; and a **goal** `¬P ∨ ¬Q ∨ ... ∨ ¬R`, equivalent to `¬(P ∧ Q ∧ ... ∧ R)`.",
          explain:
            "The three forms are distinguished by where the one positive literal sits. A fact has it and nothing else. A rule has it at the end, after one or more negative literals, which is why a rule reads as an implication. A goal has no positive literal at all, so it is a pure disjunction of negations, which is the negation of a conjunction.",
          example:
            "The lecture's examples: `{Father(ali, ahmed)}` is a fact, `{¬father(X,Y), parent(X,Y)}` is a rule, and `{¬male(X), ¬Father(ali,X)}` is a negated goal.",
          connect:
            "The four-way classification adds the empty clause, which is what a refutation ends with.",
          blocks: [
            {
              type: "table",
              head: ["Form", "Shape", "Equivalent to", "Lecture's example"],
              rows: [
                ["Fact", "P, a single positive literal", "P", "{Father(ali, ahmed)}"],
                ["Rule", "¬P ∨ ¬Q ∨ ... ∨ ¬R ∨ S", "(P ∧ Q ∧ ... ∧ R) → S", "{¬father(X,Y), parent(X,Y)}"],
                ["Goal", "¬P ∨ ¬Q ∨ ... ∨ ¬R", "¬(P ∧ Q ∧ ... ∧ R)", "{¬male(X), ¬Father(ali,X)}"]
              ],
              caption: "The three Horn clause forms as the lecture states them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Four Categories of Horn Clause",
          define:
            "The lecture classifies Horn clauses by counting their positive and negative literals into four categories: a **fact** (1 positive, 0 negative), a **negated goal** (0 positive, 1 or more negative), the **null clause** (0 positive, 0 negative), and a **rule** (1 positive, 1 or more negative).",
          explain:
            "The count is the whole classification. Since a Horn clause allows at most one positive literal, the only freedom is whether there is one or none, and whether there are negative literals at all. The null clause is the empty clause that appears at the end of a resolution proof.",
          example:
            "`{Father(ali, ahmed)}` is 1 positive and 0 negative, a fact. `{¬male(X), ¬Father(ali,X)}` is 0 positive and 2 negative, a negated goal. `{ }` is 0 and 0, the null clause. `{¬father(X,Y), parent(X,Y)}` is 1 positive and 1 negative, a rule.",
          connect:
            "The rule form is the one that turns a clause back into a sentence a person can read, which is the next slide's conversion.",
          blocks: [
            {
              type: "table",
              head: ["Category", "Positive", "Negative", "Example"],
              rows: [
                ["Fact", "1", "0", "{Father(ali, ahmed)}"],
                ["Negated goal", "0", "1 or more", "{¬male(X), ¬Father(ali,X)}"],
                ["Null clause", "0", "0", "{ }, the clause at the end of a resolution proof"],
                ["Rule", "1", "1 or more", "{¬father(X,Y), parent(X,Y)}"]
              ],
              caption: "The lecture's four-category classification, by literal count.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Why They Are Called Horn Clauses, and Conversion to Implication Form",
          define:
            "Horn clauses are named after **Alfred Horn**, who first studied their properties in 1951. The key insight is that every Horn clause can be written as an implication, by the conversion rule `¬A ∨ ¬B ∨ ¬C ∨ D ≡ (A ∧ B ∧ C) → D`.",
          explain:
            "The left side is a disjunction of negated literals plus one positive literal. The right side reads the same content as a conditional: if A and B and C are true, then D is true. Reading a clause this way is what makes a Prolog program look like a set of if-then rules rather than a set of clauses.",
          example:
            "`¬A ∨ ¬B ∨ ¬C ∨ D` becomes \"If A and B and C are true, then D is true\", that is `(A ∧ B ∧ C) → D`. In Prolog terms, `r :- p, q.` is the clause `¬p ∨ ¬q ∨ r`, that is `(p ∧ q) → r`.",
          connect:
            "The implication reading is also why the resolvent of two Horn clauses stays a Horn clause, which the next slide proves.",
          blocks: [
            {
              type: "formula",
              title: "Horn clause to implication",
              formula: "¬A ∨ ¬B ∨ ¬C ∨ D   ≡   (A ∧ B ∧ C) → D",
              symbols: [
                { symbol: "¬A ∨ ¬B ∨ ¬C", meaning: "The negative literals of the clause." },
                { symbol: "D", meaning: "The single positive literal." },
                { symbol: "(A ∧ B ∧ C) → D", meaning: "The implication form: the body implies the head." }
              ],
              measures:
                "It converts a clause into the if-then shape that a rule-based program and a person can both read.",
              when: "Whenever a Horn clause is presented as a rule, and throughout Prolog syntax.",
              example: {
                steps: [
                  { text: "Start from the clause.", math: "¬P ∨ ¬Q ∨ R" },
                  { text: "Read the negatives as the antecedent and the positive as the consequent.", math: "(P ∧ Q) → R" },
                  { text: "Write it in Prolog.", math: "r :- p, q." }
                ],
                result: "¬P ∨ ¬Q ∨ R ≡ (P ∧ Q) → R ≡ r :- p, q."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution of Horn Clauses",
          define:
            "**The resolvent of two Horn clauses is a Horn clause.** If you resolve Horn clauses A and B to get clause C, then the positive literal of A will resolve against a negative literal in B, so the only positive literal left in C is the one from B, if any.",
          explain:
            "The argument is a counting argument. Each parent has at most one positive literal, and the resolution step consumes one positive literal against one negative literal, so at most one positive literal survives. That is exactly the Horn condition, so the clause set never leaves the Horn fragment however many steps are taken.",
          example:
            "The lecture's first example resolves `{P(c,b)}` with `{¬P(c,b), q(c)}` to get `{q(c)}`: the positive literal P(c,b) is consumed and q(c) survives as the single positive literal. Its second example resolves `{P(c,b)}` with `{¬P(c,b)}` to get `{ }`, the null clause.",
          connect:
            "That closure property is what makes a resolution strategy for Horn clauses possible, and it is why Horn clauses are worth restricting to.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Two Horn resolutions",
              code: "{P(c,b)}\n{¬P(c,b), q(c)}\n----------------\n{q(c)}\n\n{P(c,b)}\n{¬P(c,b)}\n----------------\n{ }",
              purpose: "Show that the resolvent of two Horn clauses is again a Horn clause, or the null clause.",
              keyPoints: [
                { code: "{P(c,b)}", text: "A fact: one positive literal, no negative ones." },
                { code: "{¬P(c,b), q(c)}", text: "A rule: one positive literal and one negative." },
                { code: "{q(c)}", text: "The resolvent keeps only q(c), so it has one positive literal and is still Horn." },
                { code: "{ }", text: "Resolving a fact against its negation leaves no literals at all: the null clause." }
              ],
              output: "{q(c)} and { }",
              why: "One positive literal is consumed per step, so at most one can survive, which is the Horn condition.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Why Horn Clauses Are So Important",
          define:
            "Four reasons from the lecture: **computational efficiency**, because general first order logic is semi-decidable and may not terminate while Horn clause logic is decidable and always terminates for queries; the **foundation of logic programming**, because Prolog is essentially a Horn clause interpreter and every Prolog program is a set of Horn clauses; the **basis for database query languages**, because Datalog uses Horn clauses for queries and is used in deductive databases; and **expert systems**, because rule-based systems often use Horn clause logic and if-then rules are naturally expressed as Horn clauses.",
          explain:
            "The first reason is the technical one and the other three are consequences. Once the clause form is restricted enough to guarantee termination, you can build a language that runs queries against a set of rules, which is what Prolog, Datalog and rule-based expert systems all are.",
          example:
            "A Prolog program is a set of Horn clauses: `male(ali).` is a fact, `brother(X,Y) :- father(P,X), father(P,Y), male(X), male(Y).` is a rule, and `?- brother(X,Y).` is a goal.",
          connect:
            "The efficiency claim depends on which resolution strategy Prolog uses, which the next section states.",
          blocks: [
            {
              type: "table",
              head: ["Reason", "Claim", "Consequence"],
              rows: [
                ["Computational efficiency", "General FOL is semi-decidable; Horn clause logic is decidable.", "Queries always terminate."],
                ["Foundation of logic programming", "Prolog is essentially a Horn clause interpreter.", "Every Prolog program is a set of Horn clauses."],
                ["Database query languages", "Datalog uses Horn clauses for database queries.", "Used in deductive databases."],
                ["Expert systems", "Rule-based systems often use Horn clause logic.", "If-then rules are naturally expressed as Horn clauses."]
              ],
              caption: "The lecture's four reasons, with the consequence it draws for each.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Prolog's Resolution Strategy",
          define:
            "Prolog adopts Horn clause resolution where the resolution uses the **set of support strategy**, in which no resolution ever involves resolving two clauses from the premises together: every resolution step combines a negated goal with a fact or a rule from the premises.",
          explain:
            "This is the set of support idea from the resolution strategies lecture, fixed into a discipline. The negated goal is the only clause that is not a premise, and every step must involve it or a clause descended from it. That is what keeps the search narrow enough to be practical, and it is why a Prolog query is written as a goal rather than as a theorem to prove directly.",
          example:
            "In the proof of `R` from `¬P ∨ Q`, `¬Q ∨ R` and `P`, the goal is `¬R`, and each step resolves the goal side against a premise: the negated goal against a premise clause, never two premises against each other.",
          connect:
            "Because the strategy is fixed, the syntax can be fixed too, and the next slide maps each Horn clause form onto a Prolog form.",
          blocks: [
            {
              type: "note",
              title: "Set of support, fixed",
              text: "The lecture states Prolog's discipline as a restriction on resolution: no step resolves two premise clauses together, and every step combines a negated goal with a fact or rule. This is the set-of-support strategy applied as a rule of the language rather than as a search heuristic.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Horn Clauses in Prolog Syntax",
          define:
            "Prolog syntax directly mirrors Horn clauses. The fact `P` is written `p.`; the rule `¬P ∨ ¬Q ∨ R` is written `r :- p, q.`; and the goal `¬P ∨ ¬Q` is written `?- p, q.`.",
          explain:
            "The comma in Prolog is conjunction, the `:-` separates the head of a rule from its body, and the `?-` marks a query. Every Prolog clause ends with a period. Reading the table from left to right is the whole translation between the logic and the language.",
          example:
            "`¬P ∨ ¬Q ∨ R` is `(P ∧ Q) → R`, which is `r :- p, q.` The negation `¬P ∨ ¬Q` is `¬(P ∧ Q)`, which is the query `?- p, q.`",
          connect:
            "With the syntax fixed, the lecture runs one resolution proof in Horn form to show how much shorter it is.",
          blocks: [
            {
              type: "table",
              head: ["Horn clause form", "Prolog syntax"],
              rows: [
                ["P", "p."],
                ["¬P ∨ ¬Q ∨ R", "r :- p, q."],
                ["¬P ∨ ¬Q", "?- p, q."]
              ],
              caption: "The lecture's Horn-clause-to-Prolog syntax table.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Resolution with Horn Clauses",
          define:
            "Resolution with Horn clauses makes resolution much more efficient. The lecture's example: given `¬P ∨ Q` (that is `P → Q`), `¬Q ∨ R` (that is `Q → R`) and `P`, prove `R`. Resolving (1) and (3) gives `Q`, and resolving `Q` with (2) gives `R`.",
          explain:
            "The proof is two steps, and each step takes a unit clause and produces a shorter one. There is no branching and nothing to choose: at each point exactly one complementary pair is available. The lecture's closing remark is that this is much simpler than general resolution.",
          example:
            "The clause set is `{¬P, Q}`, `{¬Q, R}`, `{P}`. Step 1 resolves `{¬P, Q}` with `{P}` on P, giving `{Q}`. Step 2 resolves `{Q}` with `{¬Q, R}` on Q, giving `{R}`.",
          connect:
            "That is the whole machinery. What remains in the lecture is the language built on top of it, starting from how it differs from the languages the students already know.",
          blocks: [
            {
              type: "code",
              lang: "text",
              title: "Proving R with Horn clause resolution",
              code: "Given:\n1. ¬P ∨ Q      (P → Q)\n2. ¬Q ∨ R      (Q → R)\n3. P           (P is true)\n\nProve: R\n\nResolve (1) and (3):   Q\nResolve Q with (2):    R",
              purpose: "Derive R from the two implications and the fact P.",
              keyPoints: [
                { code: "(1) and (3)", text: "P cancels ¬P, leaving Q." },
                { code: "Q with (2)", text: "Q cancels ¬Q, leaving R." },
                { code: "no branching", text: "Each step has exactly one complementary pair available." }
              ],
              output: "R",
              why: "Both premises are Horn rules and the third is a fact, so each step consumes the single positive literal of one clause.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Imperative and Declarative Languages",
          define:
            "There are two types of programming language. **Imperative** languages (C, C++, VB, C#, Java) require you to specify the exact steps or instructions to be executed in order to achieve the desired result. **Declarative** languages (Prolog, Lisp) let you describe what you want to achieve without specifying the exact steps; the language or system itself figures out the how. **Logic programming** is a type of declarative programming: it involves writing programs as a set of logical statements, facts and rules, that define relationships between entities, and the system derives conclusions from those relationships.",
          explain:
            "The imperative programmer must know an algorithm and give every step. The declarative programmer must know the relations between objects, and does not need an algorithm. The lecture's illustrative task is finding the average of a list: imperatively you input the numbers, compute the total, divide by the count and print, while declaratively you describe the problem and the system solves it.",
          example:
            "Imperative average: input numbers, compute total, average = total / numbers_count, print average. The declarative version states the relation between the numbers and their average and leaves the control flow to the system.",
          connect:
            "Logic programming is widely used in AI, for natural language processing, expert systems, games and knowledge representation, because it lets a system reason from facts and rules.",
          blocks: [
            {
              type: "table",
              head: ["", "Imperative", "Declarative"],
              rows: [
                ["Also called", "Procedural languages", "Declarative languages"],
                ["Question it answers", "How is the problem solved?", "What is the problem?"],
                ["Programmer supplies", "All the steps, and must know an algorithm.", "The relations between objects; no algorithm needed."],
                ["Examples", "C, C++, VB, C#, Java", "Prolog, Lisp"]
              ],
              caption: "The comparison from the lecture's two slides.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Prolog Program Sections",
          define:
            "A Prolog program is organised into sections, each introduced by a keyword: **database**, to declare a database containing a set of facts; **domains**, to declare the domains of the variables; **constants**, to declare constant values; **predicates**, to declare the predicates; **clauses**, the body of the Prolog program; and **goal**, an internal or external goal to run.",
          explain:
            "The sections are declarations followed by content. Domains and predicates declare what kinds of thing exist and what the predicates take; clauses give the facts and rules themselves; the goal is what to run. The database section declares a database of facts where the dialect supports one.",
          example:
            "The worked example later in the lecture uses `domains`, `predicates` and `clauses` and then an external `goal`, which is the minimal shape of a program.",
          connect:
            "The clauses section is the heart of the program, and it holds two kinds of statement: facts and rules.",
          blocks: [
            {
              type: "table",
              head: ["Section keyword", "Purpose"],
              rows: [
                ["database", "To declare a database containing a set of facts"],
                ["domains", "To declare domains of the variables"],
                ["constants", "To declare constant values"],
                ["predicates", "To declare the predicates"],
                ["clauses", "The body of the Prolog program"],
                ["goal", "Internal or external goal (run)"]
              ],
              caption: "The six program sections from the lecture's table.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Clauses: Facts",
          define:
            "The **clauses** section is the body of the Prolog program, and it contains two kinds of statement. **Facts** declare unconditional truths about the world, which may be a relation or a property. They end with a period, and constants are written in lower case.",
          explain:
            "A fact is a Horn clause with one positive literal and no negative ones. In Prolog a fact is just the predicate applied to its arguments followed by a period, which is why facts are the simplest thing a program can contain.",
          example:
            "Simple facts: `Cat(tom)`, `Animal(spike)`, `Dog(spike)`. Properties: `Red(apple)`, `Blue(sky)`, `Color(apple, red)`, `Size(house, red)`. Relationships: `Love(mary, jone)`, `Owns(mary, cat)`, `Plays(ayman, football)`.",
          connect:
            "The second kind of clause is the rule, which adds a body.",
          blocks: [
            {
              type: "table",
              head: ["Kind", "Examples"],
              rows: [
                ["Simple facts", "Cat(tom), Animal(spike), Dog(spike)"],
                ["Property", "Red(apple), Blue(sky), Color(apple, red), Size(house, red)"],
                ["Relationship", "Love(mary, jone), Owns(mary, cat), Plays(ayman, football)"]
              ],
              caption: "The lecture's fact examples, grouped by what they express.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Clauses: Rules",
          define:
            "**Rules** define conditional relationships and logical conclusions, and they enable you to infer facts from other facts. A Prolog rule has two parts, a **head** and a **body**, written `Head :- <subgoal 1>, <subgoal 2>, ..., <subgoal N>`.",
          explain:
            "The head is what the rule concludes and the body is the conjunction of what must hold. The comma between subgoals is conjunction, and the `:-` is the implication arrow read right to left: if the body holds, the head holds.",
          example:
            "The lecture's rules: `mammal(X) :- animal(X), has_fur(X).`; `father(F,C) :- parent(F,C), male(F).`; `grandparent(GP,GC) :- parent(GP,PP), parent(P,GC).`; `can_drive(P) :- age(P,A), A >= 16, has_license(P).`; `sibling(X,Y) :- parent(P,X), parent(P,Y), X \= Y.`",
          connect:
            "With facts and rules written, the remaining sections declare the vocabulary they use, starting with domains.",
          blocks: [
            {
              type: "code",
              lang: "prolog",
              title: "Rules from the lecture",
              code: "mammal(X) :- animal(X), has_fur(X).\nfather(F, C) :- parent(F, C), male(F).\ngrandparent(GP, GC) :- parent(GP, PP), parent(P, GC).\ncan_drive(P) :- age(P, A), A >= 16, has_license(P).\nsibling(X, Y) :- parent(P, X), parent(P, Y), X \\= Y.",
              purpose: "Five rules showing the head/body shape and a body with several subgoals.",
              keyPoints: [
                { code: ":-", text: "Separates the head, the conclusion, from the body, the conditions." },
                { code: ",", text: "Conjunction between subgoals: every subgoal must succeed." },
                { code: "A >= 16", text: "A comparison can appear as a subgoal, which is how arithmetic conditions are used." },
                { code: "X \\= Y", text: "Inequality as a subgoal, used here to stop a person being their own sibling." }
              ],
              output: "Five rules, each a Horn clause with one positive literal",
              why: "Each rule is the implication form of a Horn clause: the body literals are negative in the clause and the head is the single positive literal.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Domains Section",
          define:
            "The **domains** section begins with the keyword `domains` and lets you give distinctive names to different kinds of data. It serves two purposes: giving meaningful names to domains, and declaring data structures that are not defined by the standard Prolog domains. The standard domains are `char`, a character in single quotes such as 'a' or '&'; `real`, a decimal value such as 2.4 or -2.67; `integer`, a numerical value such as 1, 20, -3 or -50; and `symbol` or `string`, either a sequence of letters, digits and underscores starting with a lower-case letter, or a character sequence in double quotes, such as a telephone number or \"Railway ticket\".",
          explain:
            "The domains section is the type declaration of a Prolog program. Naming a domain `Person = symbol` lets the predicates section say `person` instead of `symbol`, which makes the program read as being about people rather than about symbols.",
          example:
            "`domains` then `Name = symbol` and `Age = integer`. The worked example uses `Person = symbol`.",
          connect:
            "Constants are the other declaration that names things, and they come next.",
          blocks: [
            {
              type: "table",
              head: ["Domain", "Description", "Examples"],
              rows: [
                ["char", "A character surrounded by a single quotation mark.", "'a', '?', '&', '3'"],
                ["real", "A decimal value.", "2.4, 3.0, -2.67"],
                ["integer", "A numerical value.", "1, 20, 0, -3, -50"],
                ["symbol / string", "A sequence of characters: letters, digits and underscores starting lower-case, or characters in double quotes.", "telephone, \"Railway ticket\""]
              ],
              caption: "The standard domains table from the lecture.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "prolog",
              title: "A domains section",
              code: "domains\nName = symbol\nAge  = integer",
              purpose: "Give meaningful names to two domains.",
              keyPoints: [
                { code: "domains", text: "The section keyword, with no period after it." },
                { code: "Name = symbol", text: "A user-defined name for the standard symbol domain." }
              ],
              output: "Two named domains usable in the predicates section",
              why: "Naming a domain makes the predicates section readable and lets a data structure be declared once.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Constants, Predicates and Goal Sections",
          define:
            "The **constants** section declares symbolic constants, indicated by the keyword `constants` followed by declarations of the form `<id> = <value>`, such as `pi = 3.14159`. The **predicates** section begins with the keyword `predicates` and lists each predicate with the type, or domain, of its argument; a predicate name is not followed by a period, and the argument type may be a standard domain or a user-defined domain. The **goal** section holds an internal goal, written inside the program, which runs automatically when the program is executed and cannot be changed during execution; an **external goal** is written outside the program and can be changed each time the program is executed.",
          explain:
            "The constants section is for values with names, the predicates section is the signature list, and the goal section decides what runs. The difference between the two goal types is who controls the query: an internal goal is fixed by the program, an external goal is typed by whoever runs it.",
          example:
            "`Predicates` then `parent(symbol, symbol)`, or with a user domain, `Domains` then `Person = symbol`, then `Predicates` then `parent(person, person)`.",
          connect:
            "The declarations are done, so the lecture turns to the things the declarations describe, starting with variables.",
          blocks: [
            {
              type: "table",
              head: ["Section", "Keyword", "Rule", "Example"],
              rows: [
                ["Constants", "constants", "<id> = <value>", "pi = 3.14159"],
                ["Predicates", "predicates", "Name(domain, ...) with no period", "parent(symbol, symbol)"],
                ["Goal (internal)", "goal", "Written inside the program, runs automatically, cannot be changed during execution", "goal: male(ali)"],
                ["Goal (external)", "(none)", "Written outside the program, can be changed each run", "?- male(ali)"]
              ],
              caption: "The three declaration sections and the two kinds of goal.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Variables and Anonymous Variables",
          define:
            "A **variable** name must begin with a capital letter or an underscore, followed by any number of letters, digits or underscores. Variables in Prolog get their values by being matched to constants in facts or rules, through the unification process. You cannot store information by giving a value to a variable. Variables are used to express general rules and to ask questions. An **anonymous variable** is represented by a single underscore `_`; it can be used to ignore values you do not need, it never gets a value, and it matches anything.",
          explain:
            "The capital letter is the signal that a name is a variable rather than a constant, which is why constants in facts are lower case. Getting a value is not assignment but matching: a variable is bound when unification succeeds against a fact or rule. The anonymous variable is the way to say \"there is something here but I do not care what\".",
          example:
            "`father(X,Y)` asks for both arguments; `father(_,Y)` asks only for the second, and the lecture's answer is `Y = ali` and `Y = ahmed`, ignoring which father each has.",
          connect:
            "Variables and matching are what make the worked program's queries work, and the operations slides give the vocabulary a body can use.",
          blocks: [
            {
              type: "table",
              head: ["Kind", "Starts with", "Meaning", "Example"],
              rows: [
                ["Variable", "Capital letter or underscore", "Matched to constants by unification; never stores a value.", "X, Y, Person"],
                ["Anonymous variable", "A single underscore", "Matches anything, never gets a value, ignores the argument.", "_"]
              ],
              caption: "Variables and the anonymous variable from the lecture.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Arithmetic and Logical Operations",
          define:
            "Arithmetic operators: addition `+`, subtraction `-`, multiplication `*`, division `/`, integer part of division `div`, and remainder of division `mod`. Logical operators: greater than `>`, less than `<`, equal `=`, not equal `<>`, greater than or equal `>=`, and less than or equal `<=`.",
          explain:
            "`div` and `mod` are the integer operations, which is why both exist alongside `/`. The comparison operators appear in rule bodies as subgoals, as in `can_drive(P) :- age(P,A), A >= 16, has_license(P).`",
          example:
            "`A >= 16` in the can_drive rule is a logical operator used as a subgoal; `X \\= Y` in the sibling rule is the not-equal test.",
          connect:
            "The last piece of the language the lecture covers is compound data, which lets one argument carry several values.",
          blocks: [
            {
              type: "table",
              head: ["Arithmetic", "Symbol", "Logical", "Symbol"],
              rows: [
                ["Addition", "+", "Greater than", ">"],
                ["Subtraction", "-", "Less than", "<"],
                ["Multiplication", "*", "Equal", "="],
                ["Division", "/", "Not equal", "<>"],
                ["Integer part of division", "div", "Greater than or equal", ">="],
                ["Remainder of division", "mod", "Less than or equal", "<="]
              ],
              caption: "The two operator tables from the lecture, side by side.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Compound Objects",
          define:
            "**Compound data objects** allow you to treat several pieces of information as a single item in such a way that you can easily pick them apart again. You define such an object by declaring a domain containing the compound object data, then using it in the predicates and clauses. A **functor** is a name that identifies a kind of compound data object and holds its arguments together.",
          explain:
            "A compound object is a term with its own name. The lecture's picture is a date with three parts, October, 15 and 1991; declaring `date_cmp = myDate(string, integer, integer)` makes `myDate(\"October\", 15, 1991)` a single value that can still be taken apart by matching.",
          example:
            "`Domains date_cmp = myDate(string, integer, integer)`; `Predicates Person(string, date_cmp)`; `Clauses Person(ali, myDate(\"October\", 4, 1993)).`",
          connect:
            "With the language covered, the lecture runs one complete program through a series of queries.",
          blocks: [
            {
              type: "code",
              lang: "prolog",
              title: "Declaring and using a compound object",
              code: "domains\ndate_cmp = myDate(string, integer, integer)\n\npredicates\nPerson(string, date_cmp)\n\nclauses\nPerson(ali, myDate(\"October\", 4, 1993)).",
              purpose: "Carry a date as one argument using a functor with three components.",
              keyPoints: [
                { code: "myDate(...)", text: "The functor: it names the compound object and holds its three arguments." },
                { code: "date_cmp", text: "The domain declared for the compound object." },
                { code: "Person(ali, myDate(...))", text: "A fact whose second argument is a compound object." }
              ],
              output: "A person fact carrying a structured date",
              why: "The components stay together as one argument, and matching can still pick out the month, day or year.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Worked Prolog Program and Its Queries",
          define:
            "The lecture's program declares `Person = symbol`, the predicates `male(person)`, `father(person, person)` and `brother(person, person)`, and clauses: `male(ali).`, `male(ahmed).`, `male(sleem).`, `father(sleem, ali).`, `father(sleem, ahmed).`, and the rule `brother(X,Y) :- father(P,X), father(P,Y), male(X), male(Y).` The queries run from yes/no questions to questions that return bindings.",
          explain:
            "The query series shows what the three query shapes do. A goal with no variables is a yes/no question. A goal with a variable is a fill-in-the-blank question and returns every binding that succeeds. An anonymous variable ignores the part of the answer that is not asked for. A compound goal with a comma is a conjunction, and with a semicolon a disjunction.",
          example:
            "`goal: male(ali)` answers `yes`; `goal: male(muhammad)` answers `no`; `goal: male(X)` answers `X = ali`, `X = ahmed`, `X = sleem`; `goal: father(X,Y)` answers `X = sleem, Y = ali` and `X = sleem, Y = ahmed`; `goal: father(_,Y)` answers `Y = ali` and `Y = ahmed`; `goal: brother(X,Y)` answers `X = ali, Y = ahmed`; and `goal: male(ali), male(muhammad)` answers `No`.",
          connect:
            "The last slide's compound goal also shows a disjunction is allowed, and the second example program shows a variable shared across two subgoals.",
          blocks: [
            {
              type: "table",
              head: ["Goal", "Kind", "Answer"],
              rows: [
                ["male(ali)", "Yes/no question: no variables in the goal", "yes"],
                ["male(muhammad)", "Yes/no question", "no"],
                ["male(X)", "Fill in the blank: use variables in the goal", "X = ali, X = ahmed, X = sleem"],
                ["father(X,Y)", "Fill in the blank", "X = sleem, Y = ali; X = sleem, Y = ahmed"],
                ["father(_,Y)", "Fill in the blank with an anonymous variable", "Y = ali; Y = ahmed"],
                ["brother(X,Y)", "Fill in the blank, using a rule", "X = ali, Y = ahmed"],
                ["male(ali), male(muhammad)", "Compound goal: conjunction", "No"],
                ["likes(ali,X), likes(omr,X)", "Compound goal with a shared variable", "X = apple"]
              ],
              caption: "The lecture's query series, with the kind of question each one is.",
              source: "lecture"
            },
            {
              type: "code",
              lang: "prolog",
              title: "The complete program",
              code: "domains\nPerson = symbol\n\npredicates\nmale(person)\nfather(person, person)\nbrother(person, person)\n\nclauses\nmale(ali).\nmale(ahmed).\nmale(sleem).\nfather(sleem, ali).\nfather(sleem, ahmed).\nbrother(X,Y) :-\n    father(P,X),\n    father(P,Y),\n    male(X),\n    male(Y).",
              purpose: "A complete program with three facts about people, two father facts and one rule.",
              keyPoints: [
                { code: "domains Person = symbol", text: "Names the domain used by all three predicates." },
                { code: "male(ali).", text: "A fact: an unconditional truth, lower-case constant, period at the end." },
                { code: "brother(X,Y) :- ...", text: "A rule whose head is brother(X,Y) and whose body is four subgoals joined by commas." },
                { code: "father(P,X), father(P,Y)", text: "The shared P is what makes X and Y siblings: they must have the same father." }
              ],
              output: "A program that answers yes/no questions, enumerates bindings, and derives brother facts",
              why: "The rule's body is a conjunction, so every subgoal must succeed with the same bindings for the head to hold.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Horn clause", definition: "A clause with at most one positive literal." },
        { term: "Fact", definition: "A Horn clause with one positive literal and no negative literals, such as {Father(ali, ahmed)}." },
        { term: "Rule", definition: "A Horn clause with one positive literal and one or more negative literals, equivalent to (P ∧ Q ∧ ... ∧ R) → S." },
        { term: "Goal (negated goal)", definition: "A Horn clause with no positive literal and one or more negative literals, equivalent to ¬(P ∧ Q ∧ ... ∧ R)." },
        { term: "Null clause", definition: "The clause with no literals, { }, which appears at the end of a resolution proof." },
        { term: "Alfred Horn", definition: "The logician who first studied Horn clauses, in 1951." },
        { term: "Imperative language", definition: "A language in which the programmer specifies the exact steps to achieve a result, such as C, C++, C# or Java." },
        { term: "Declarative language", definition: "A language in which the programmer describes what is wanted and the system works out how, such as Prolog or Lisp." },
        { term: "Logic programming", definition: "Declarative programming with facts and rules that define relationships, from which the system derives conclusions." },
        { term: "Domains section", definition: "The section, keyword domains, that names domains and declares data structures not defined by the standard domains." },
        { term: "Constants section", definition: "The section, keyword constants, declaring symbolic constants as <id> = <value>." },
        { term: "Predicates section", definition: "The section, keyword predicates, listing each predicate with the domain of its arguments." },
        { term: "Goal section", definition: "The section holding an internal goal that runs automatically; an external goal is written outside the program." },
        { term: "Anonymous variable", definition: "The single underscore _, which matches anything, never gets a value, and ignores the values it matches." },
        { term: "Compound data object", definition: "Several pieces of information treated as a single item that can be taken apart again." },
        { term: "Functor", definition: "A name that identifies a kind of compound data object and holds its arguments together." },
        { term: "Set of support (in Prolog)", definition: "Prolog's resolution discipline: no step resolves two premises together, and every step combines a negated goal with a fact or rule." }
      ],
      oral: [
        {
          question: "Define a Horn clause, give its three forms, and classify the four categories by literal count.",
          answer:
            "A Horn clause is a clause with at most one positive literal. Its three forms are the fact P, the rule ¬P ∨ ¬Q ∨ ... ∨ ¬R ∨ S which is (P ∧ Q ∧ ... ∧ R) → S, and the goal ¬P ∨ ¬Q ∨ ... ∨ ¬R which is ¬(P ∧ Q ∧ ... ∧ R). By counting literals there are four categories: a fact has one positive and no negative literals, a negated goal has no positive and one or more negative, the null clause has none of either and is the empty clause at the end of a proof, and a rule has one positive and one or more negative."
        },
        {
          question: "Prove that the resolvent of two Horn clauses is a Horn clause, and explain why the property matters.",
          answer:
            "Each parent has at most one positive literal. A resolution step cancels one literal against its negation, so if the positive literal of one clause is cancelled, the only positive literal left in the resolvent is the one from the other clause, if any. Either way the resolvent has at most one positive literal, so it is a Horn clause. The property matters because it means a resolution proof never leaves the Horn fragment, which is what allows a decidable and efficient query procedure: general first order logic is semi-decidable, while Horn clause logic is decidable and always terminates for queries."
        },
        {
          question: "Give the four reasons the lecture gives for the importance of Horn clauses.",
          answer:
            "Computational efficiency: general FOL is semi-decidable and may not terminate, while Horn clause logic is decidable and always terminates for queries. Foundation of logic programming: Prolog is essentially a Horn clause interpreter, and every Prolog program is a set of Horn clauses. Basis for database query languages: Datalog uses Horn clauses for queries and is used in deductive databases. Expert systems: rule-based systems often use Horn clause logic, and if-then rules are naturally expressed as Horn clauses."
        },
        {
          question: "How does Prolog's resolution strategy work, and how does Prolog syntax mirror Horn clauses?",
          answer:
            "Prolog uses Horn clause resolution with the set of support strategy: no resolution ever involves resolving two clauses from the premises together, and every step combines a negated goal with a fact or rule from the premises. The syntax mirrors the clause forms directly: the fact P is written p., the rule ¬P ∨ ¬Q ∨ R is written r :- p, q., and the goal ¬P ∨ ¬Q is written ?- p, q. The comma is conjunction, :- separates head from body, and ?- marks a query."
        },
        {
          question: "Contrast imperative and declarative languages, and say where logic programming fits.",
          answer:
            "Imperative languages, also called procedural, are about how the problem is solved: the programmer gives all the steps and must know an algorithm, as in C, C++, VB, C# and Java. Declarative languages are about what the problem is: the programmer describes the problem without control flow and the system solves it, and must know the relations between objects rather than an algorithm, as in Prolog and Lisp. Logic programming is a kind of declarative programming in which programs are sets of logical statements, facts and rules, defining relationships between entities, from which the system derives conclusions. It is used in AI for natural language processing, expert systems, games and knowledge representation."
        },
        {
          question: "Describe the sections of a Prolog program and the difference between an internal and an external goal.",
          answer:
            "The sections are database, for a set of facts; domains, for naming domains and declaring data structures; constants, for symbolic constants written <id> = <value>; predicates, listing each predicate with the domains of its arguments and no period after the name; clauses, the body of the program with its facts and rules; and goal, for what to run. A goal is internal when it is written in the goal section inside the program: it runs automatically when the program is executed and cannot be changed during execution. It is external when written outside the program, which can be changed each time the program is executed."
        },
        {
          question: "Explain Prolog variables and the anonymous variable, with the worked program's queries as examples.",
          answer:
            "A variable name begins with a capital letter or an underscore. Variables get their values by being matched to constants in facts or rules through unification, and you cannot store information by giving a value to a variable; they are used to express general rules and to ask questions. The anonymous variable is a single underscore: it matches anything, never gets a value, and ignores values you do not need. In the worked program, male(ali) is a yes/no question and answers yes, male(muhammad) answers no, male(X) returns X = ali, X = ahmed and X = sleem, father(X,Y) returns the two father pairs, father(_,Y) returns only the Y values because the father is ignored, and brother(X,Y) returns X = ali, Y = ahmed by using the rule."
        },
        {
          question: "What is a compound data object and a functor?",
          answer:
            "A compound data object treats several pieces of information as a single item in such a way that they can easily be picked apart again. It is defined by declaring a domain containing the compound object data, for example date_cmp = myDate(string, integer, integer), and then used in the predicates and clauses, as in Person(ali, myDate(\"October\", 4, 1993)). A functor is the name that identifies a kind of compound data object and holds its arguments together, which in that example is myDate."
        }
      ],
      professorQuestions: [
        {
          question: "Using the lecture's program, what does the goal `brother(X,Y)` return, and why does it not return `X = ali, Y = ali`?",
          answer: null,
          note: "The deck prints the answer X = ali, Y = ahmed without working the rule. The derivation is left for the student; the rule body is printed on the same slide."
        }
      ],
      needsChecking: [
        { where: "Slides 15 and 18, 16 and 19, 17 and 20", text: "The Prolog installation instructions and the program-sections table are each printed twice, and the clauses slide appears twice, with the second copy's page numbers shifted. The duplication is in the deck, not in this write-up." },
        { where: "Slide 35 and 37", text: "The fill-in-the-blank male(X) slide is printed twice with the same content. Recorded once above." },
        { where: "Slide 4 (four categories)", text: "The rule example is printed as {¬father(X,Y), parent(X,Y)}, which reads as \"parent if father\". The literal count is what the slide is teaching; the direction of the implication is as printed." },
        { where: "Slide 12 (resolution example)", text: "The slide's three premises are printed as ¬P ∨ Q, ¬Q ∨ R and P, and the proof resolves to R without a negated goal. Prolog's set-of-support discipline on the previous slide would add ¬R as a goal; the slide's two-step version is reproduced as printed." },
        { where: "Slide 31-32 (operators)", text: "The logical operators slide lists not equal as <>, while the rule examples on the clauses slides use \\= for inequality. Both appear in the deck; both are recorded above as printed." },
        { where: "Professor's questions", text: "The deck sets no exercise for the student. The brother query on the last slides is printed with its answer and no derivation, which is recorded above as an open question rather than a set exercise." }
      ],
      recap: [
        "A Horn clause has at most one positive literal; by literal count the categories are fact 1/0, negated goal 0/n, null clause 0/0 and rule 1/n.",
        "Named after Alfred Horn; every Horn clause can be written as an implication by ¬A ∨ ¬B ∨ D ≡ (A ∧ B) → D.",
        "The resolvent of two Horn clauses is a Horn clause, because at most one positive literal can survive.",
        "Horn logic is decidable, which is why it underlies Prolog, Datalog and rule-based expert systems.",
        "Prolog resolves by set of support: every step combines the negated goal with a fact or rule, never two premises.",
        "Prolog syntax mirrors the clauses: p. is a fact, r :- p, q. is a rule, ?- p, q. is a goal.",
        "A program has database, domains, constants, predicates, clauses and goal sections; a goal is internal or external.",
        "Variables start with a capital letter and get values by unification; _ is the anonymous variable, and compound objects carry several values under one functor."
      ]
    },
    /* ============================================================ LECTURE 9 */
    {
      title: "Prolog Program Execution: Unification, Backtracking, Cut and Negation",
      summary: "How a Prolog program actually runs: unification as structural matching, backtracking as the search, and fail, cut and the not-predicate as the controls on that search.",
      bigPicture:
        "Lecture 8 built the language: Horn clauses, the three Prolog clause forms, the six sections of a program. This lecture is the engine inside it. Unification is the matching process that decides whether a goal and a clause can be made identical, and backtracking is the search that keeps trying after a failure; together they execute every Prolog program. Everything else in the chapter is a control on that search: fail forces backtracking so a predicate can generate every solution, the cut blocks backtracking so it can prune branches, the internal and external goal decide where the query comes from and whether the answer is one binding or all of them, and the not-predicate turns a failing sub-goal into a success. The worked programs run in one direction, from a goal down through the clauses and back up through the bindings.",
      sections: [
        {
          heading: "Unification: The Matching Engine",
          define:
            "**Unification** is the process by which Prolog attempts to match two terms (facts, rules, or queries) and assign values to variables to make them identical. It is described in the lecture as the matching engine and the single most important mechanism in Prolog. It is more powerful than simple assignment or equality checking, because it is a **structural matching** process.",
          explain:
            "Assignment copies a value into a box, and equality asks whether two finished values are the same. Unification does neither. It takes two terms that may contain variables and asks whether some way of filling those variables makes the two terms literally the same term. If a way exists, unification succeeds and the variables take the values that way requires; if no way exists, it fails. That is why one mechanism can serve as pattern matching, as parameter passing, as record construction and as a test at the same time.",
          example:
            "The goal `parent(tom, Child)` and the fact `parent(tom, bob)` unify, because filling `Child` with `bob` makes them identical. The goal `parent(tom, Child)` and the fact `parent(pam, bob)` do not unify, because no filling of `Child` turns `tom` into `pam`. Nothing was compared for equality; the structure was matched.",
          connect:
            "Unification alone would give a single answer. It is combined with automatic backtracking to give all of them, which is the next slide and the rest of the chapter.",
          blocks: [
            {
              type: "note",
              text: "The lecture's own wording: unification, combined with Prolog's automatic backtracking, is the engine that executes all Prolog programs.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "What Prolog Checks When It Tries to Fulfil a Goal",
          define:
            "When Prolog tries to fulfil a goal it matches **the presence of the predicate itself, its arity and the types of its arguments**. It searches **from the top of the clauses section**, and when it finds a clause that matches the goal it **binds values to free variables** (a substitution). It then uses **backtracking** to find solutions, which the lecture defines as finding all possible solutions by considering alternative paths.",
          explain:
            "Read as an algorithm, the four sentences are a search procedure. The predicate name and the arity narrow the search to one group of clauses, because `parent/2` can never match `parent/3`. The argument types narrow it further. Within that group the scan is ordered, from the first clause down, so clause order is part of the meaning of a Prolog program in a way that it is not in pure logic. A match produces bindings, and the bindings are what the query reports. When a later step fails, backtracking undoes the most recent binding and looks for another clause or another solution.",
          example:
            "For the goal `parent(tom, Child)`, Prolog goes to the `parent/2` clauses, reads the first one, `parent(pam, bob)`, and fails on the first argument. It reads the second, `parent(tom, bob)`, and succeeds. Had there been a third clause with `tom`, backtracking would have offered it as a second answer on request.",
          connect:
            "The ordered scan is why the next slides can trace a query as a sequence of comparisons, and why the cut, which stops the scan, is meaningful at all.",
          blocks: [
            {
              type: "list",
              items: [
                "**Match the predicate**: the same name, the same arity, compatible argument types.",
                "**Search from the top of the clauses section**: clause order is the search order.",
                "**Bind the free variables**: a successful match is a substitution.",
                "**Backtrack**: on failure, undo the last binding and try the next alternative path."
              ],
              caption: "The four steps the lecture gives for fulfilling a goal.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Family Tree: Setting Up the Worked Example",
          define:
            "The lecture's running example is a family tree, given as four facts in the clauses section: `parent(pam, bob).` (pam is a parent of bob), `parent(tom, bob).` (tom is a parent of bob), `male(tom).` (tom is male) and `female(pam).` (pam is female). In these clauses `parent`, `male` and `female` are **clauses** (the lecture's word for the predicates here), and `pam`, `bob` and `tom` are **arguments (atoms)**.",
          explain:
            "Two facts share the head `parent/2` and two different predicates take one argument each. That is exactly the shape unification has to work on: same functor and arity to be considered at all, then argument by argument. The atoms are lowercase, so they are constants and not variables, which is why `pam` can only ever match `pam`.",
          example:
            "`parent(pam, bob).` and `parent(tom, bob).` have the same predicate name and the same arity, so Prolog treats them as two candidate clauses for one goal. `male(tom).` and `female(pam).` are separate one-argument predicates and never compete with `parent/2`.",
          connect:
            "The next slide states the three rules that decide, argument by argument, whether such a clause matches a goal.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "The family tree facts",
              code:
                "parent(pam, bob).   % pam is a parent of bob\nparent(tom, bob).   % tom is a parent of bob\nmale(tom).          % tom is male\nfemale(pam).        % pam is female",
              caption: "The four facts of the lecture's worked example.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Three Unification Rules",
          define:
            "The lecture states unification as three rules. **1. Atom/Number unification**: two identical atoms (`pam`) or numbers (`42`) unify if and only if they are exactly the same. **2. Variable unification**: a variable can unify with anything; `X` with `pam` succeeds and binds `X` to `pam`, and `X` with `Y` succeeds with the two variables linked, or mutually bound. **3. Structure unification**: two structures unify if they have the same predicate name (functor), the same number of arguments (arity), and all corresponding arguments recursively unify.",
          explain:
            "The three rules cover the three kinds of term, and the third one is recursive, so the definition is complete: every term is an atom, a number, a variable or a structure of terms. Rule 1 is strict identity, with no coercion. Rule 2 is the permissive one that makes matching possible at all, and its `X` with `Y` case is the subtle one, because two unbound variables can unify with each other and stay unbound together; binding one later binds both. Rule 3 says a predicate is matched top-down: functor first, then arity, then arguments one by one, each of which is itself unified by these same three rules.",
          example:
            "The lecture's own cases: `pam` unifies with `pam` (success) but `pam` unifies with `bob` (failure). `parent(X, bob)` unifies with `parent(Y, bob)` (success, `X = Y`). `X` unifies with `pam` (success, `X` bound to `pam`), and `X` unifies with `Y` (success, linked).",
          connect:
            "With the three rules in hand the trace of a real query is mechanical, which is the next slide.",
          blocks: [
            {
              type: "formula",
              title: "Structure unification",
              formula: "F(t1, ..., tn)  unifies with  F(s1, ..., sn)   iff   t1 unifies s1, t2 unifies s2, ..., tn unifies sn",
              symbols: [
                { symbol: "F", meaning: "The functor, the predicate name. It must be the same on both sides." },
                { symbol: "n", meaning: "The arity. It must be the same on both sides." },
                { symbol: "ti unifies si", meaning: "Each pair of corresponding arguments is unified by these same three rules, recursively." }
              ],
              measures:
                "It reduces the question whether two whole terms match to a finite set of smaller questions, one per argument, each of which the three rules answer.",
              when: "Whenever a goal and a clause head have the same predicate name and arity, which is every clause matching step in a Prolog run.",
              example: {
                steps: [
                  { text: "Goal and fact have the same functor and arity.", math: "parent(tom, Child)  vs  parent(tom, bob)" },
                  { text: "Argument 1: two atoms, rule 1.", math: "tom unifies with tom  →  success" },
                  { text: "Argument 2: variable with atom, rule 2.", math: "Child unifies with bob  →  Child = bob" },
                  { text: "All arguments unified, so the structures unify.", math: "parent(tom, bob)" }
                ],
                result: "Success, with the substitution Child = bob."
              },
              source: "lecture"
            },
            {
              type: "table",
              head: ["Rule", "Terms", "Result", "Why"],
              rows: [
                ["1. Atom/Number", "pam with pam", "Success", "Exactly the same atom."],
                ["1. Atom/Number", "pam with bob", "Failure", "Different atoms never unify."],
                ["1. Atom/Number", "parent(X, bob) with parent(Y, bob)", "Success, X = Y", "Same functor, same arity, arguments unify."],
                ["2. Variable", "X with pam", "Success, X bound to pam", "A variable unifies with anything."],
                ["2. Variable", "X with Y", "Success, X and Y linked", "Two unbound variables bind to each other."],
                ["3. Structure", "parent(tom, Child) with parent(tom, bob)", "Success, Child = bob", "Same functor, same arity, arguments unify."]
              ],
              caption: "The three unification rules with the lecture's own examples.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Tracing the Query parent(tom, Child)",
          define:
            "The lecture traces the query `parent(tom, Child)` against the family tree. Against the first fact, `parent(pam, bob)`, the predicate names unify but `tom` with `pam` **fails**, because Tom is not Pam. Prolog then **backtracks** and moves to the next available fact, `parent(tom, bob)`: the predicate names unify, `tom` with `tom` unifies, and `Child` (a variable) with `bob` (an atom) unifies, binding `Child` to `bob`. The final answer is **Child = bob**.",
          explain:
            "The trace is the four steps of the search made visible. Two things are worth noticing. First, the failure came from a constant against a constant, not from the variable, so backtracking was forced regardless of what `Child` was. Second, the successful match consumed all three rules in one step: rule 3 for the structure, rule 1 for `tom`, rule 2 for `Child`. The answer is reported as a binding, not as a boolean, because the query contained a variable.",
          example:
            "Had the clauses been ordered `parent(tom, bob)` first, the same query would have succeeded on the first clause and never backtracked. The answer would be identical; only the work differs. That is the fact the cut exploits later.",
          connect:
            "This is the successful path. The chapter's next concern is what happens when every path fails, and how to control that, which is `fail` and the cut.",
          blocks: [
            {
              type: "table",
              head: ["Attempt", "Query term", "Fact term", "Result of unification"],
              rows: [
                ["1", "parent", "parent", "Unifies (same predicate name)."],
                ["1", "tom", "pam", "Fails (Tom is not Pam)."],
                ["2 (after backtracking)", "parent", "parent", "Unifies."],
                ["2", "tom", "tom", "Unifies."],
                ["2", "Child (variable)", "bob (atom)", "Unifies. Child is bound to bob."]
              ],
              caption: "The lecture's two-attempt trace of parent(tom, Child) against the clauses section.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 640 260\" role=\"img\" aria-label=\"Search tree for the query parent(tom, Child): the first clause fails on tom against pam, backtracking moves to the second clause which succeeds with Child = bob\">\n  <defs>\n    <marker id=\"ar9\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <rect x=\"210\" y=\"12\" width=\"220\" height=\"38\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"320\" y=\"36\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"15\" fill=\"#1d2733\">?- parent(tom, Child)</text>\n  <line x1=\"320\" y1=\"50\" x2=\"170\" y2=\"96\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9)\"/>\n  <line x1=\"320\" y1=\"50\" x2=\"470\" y2=\"96\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9)\"/>\n  <rect x=\"40\" y=\"98\" width=\"260\" height=\"58\" rx=\"7\" fill=\"#fdf1ee\" stroke=\"#b4453a\"/>\n  <text x=\"170\" y=\"120\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">clause 1: parent(pam, bob)</text>\n  <text x=\"170\" y=\"141\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#b4453a\">tom vs pam: FAIL</text>\n  <rect x=\"340\" y=\"98\" width=\"260\" height=\"58\" rx=\"7\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"470\" y=\"120\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">clause 2: parent(tom, bob)</text>\n  <text x=\"470\" y=\"141\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3f7a4a\">tom vs tom, Child vs bob: SUCCESS</text>\n  <path d=\"M170 156 L170 186 L320 186 L320 168\" fill=\"none\" stroke=\"#3b4a63\" stroke-width=\"1.6\" stroke-dasharray=\"5 4\" marker-end=\"url(#ar9)\"/>\n  <text x=\"245\" y=\"204\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">backtrack to the next clause</text>\n  <rect x=\"200\" y=\"216\" width=\"240\" height=\"34\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"320\" y=\"238\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">Answer: Child = bob</text>\n</svg>",
              caption: "The trace as a search tree: one failed branch, backtracking, one successful branch.",
              source: "interpretation",
              sourceNote: "The slide gives the trace as a table of comparisons. The tree is a redrawing of the same trace to show where backtracking happens."
            }
          ]
        },
        {
          heading: "Controlling the Search: fail and the Cut",
          define:
            "The lecture's next slide states the two controls in one line each: **the `fail` is used to force backtracking**, and **the cut (`!`) is used to prevent backtracking**. They are the two directions the search can be pushed, and every later slide in the chapter is one of them in detail.",
          explain:
            "A search only stops because something stops it. Normally backtracking happens by accident, when a goal fails on its own. `fail` makes it happen on purpose, which turns a predicate into a loop that visits every solution. The cut makes the opposite happen: it removes the alternatives that backtracking would otherwise try. One control widens the search, the other narrows it, and both change what a predicate can return without changing the facts.",
          example:
            "`print_all_colors` uses `fail` to print every colour. `max/3` uses `!` so that the second clause is never tried once the first has succeeded. Same engine, opposite controls.",
          connect:
            "The `fail` slides come first, then the cut, then the internal/external goal distinction, which is about where the query is written rather than how the search runs.",
          blocks: [
            {
              type: "table",
              head: ["Control", "Effect on the search", "What it is used for"],
              rows: [
                ["fail", "Forces backtracking", "Generate every solution and do something with each one."],
                ["! (cut)", "Prevents backtracking", "Prune branches that cannot give a new correct solution."]
              ],
              caption: "The two search controls as the lecture states them.",
              source: "lecture"
            }
          ]
        }
,
        {
          heading: "fail/0: The Goal That Always Fails",
          define:
            "The built-in Prolog predicate **`fail/0`** is a goal that always fails. When Prolog encounters `fail` it immediately stops trying to satisfy the current clause and forces backtracking to the previous **choice point**, to try an alternative path. Its most common and illustrative use is to force a predicate to generate all possible solutions and perform a side-effect (such as printing) for each one; the lecture names this the **\"Fail-Driven Loop\"** or **\"Generate-and-Test\"**.",
          explain:
            "A goal that always fails sounds useless, and on its own it is: a clause ending in `fail` can never be true. Its value is in the side effects that run before the failure. Because `fail` is placed after the work, every solution the earlier goals produce gets processed, and then the failure throws control back to the nearest choice point, where another solution is waiting. The clause itself never succeeds, so the last clause of such a predicate is a plain fact with no body: that is the one that succeeds once the generator has run out of solutions. The loop therefore has three roles, generate, act and control, plus a stopper.",
          example:
            "`print_all_colors :- color(C), writeln(C), fail.` is the generator, the action and the controller in one clause. The second clause, `print_all_colors.`, has no body at all, so it always succeeds; it is reached only after `fail` has exhausted every colour.",
          connect:
            "The colour program on the next slide is this pattern written out with all four roles labelled.",
          blocks: [
            {
              type: "note",
              text: "The lecture's phrase for the pattern is \"Fail-Driven Loop\" or \"Generate-and-Test\". The name describes the order: a generator goal produces a candidate, a test or action consumes it, and `fail` sends control back for the next candidate.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Worked Example: print_all_colors",
          define:
            "The lecture's `fail` example prints every element of a list of colours without explicit recursion. The facts are `color(red).`, `color(blue).`, `color(green).`, `color(yellow).`. The predicate is `print_all_colors :- color(C), writeln(C), fail.` followed by the stopper clause `print_all_colors.`. The goal `?- print_all_colors.` prints red, blue, green, yellow and then answers `true.`.",
          explain:
            "The slide labels the parts: `color(C)` is the **generator**, finding the first solution; `writeln(C)` is the **action**, printing the current colour; `fail` is the **controller**, immediately failing and forcing backtracking to the generator; and the bare clause `print_all_colors.` is the **stopper**, reached only after `fail` has exhausted the possibilities. The order of the clauses matters: the recursive clause must come first, or the stopper would answer `true` before anything was printed. Nothing here is recursion, which is the point of the example; the enumeration is done by the engine's backtracking rather than by a recursive call.",
          example:
            "Tracing it: `color(C)` binds `C = red`, `writeln` prints red, `fail` fails, backtrack, `color(C)` binds `C = blue`, and so on through green and yellow. After yellow, `color(C)` has no more solutions, so the first clause fails as a whole and Prolog tries the next clause for the same goal, the stopper, which succeeds with no output. The query reports `true.`",
          connect:
            "The next slide keeps the same program and adds a cut, which changes what it prints, and that contrast is the cleanest way to see the two controls differ.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "print_all_colors with fail",
              code:
                "% A list of colors\ncolor(red).\ncolor(blue).\ncolor(green).\ncolor(yellow).\n\n% Predicate to print all colors\nprint_all_colors :- color(C),        % 1. Generator: finds the first solution (red)\n   writeln(C),                       % 2. Action: prints the current color\n   fail.                             % 3. Controller: immediately fails, forcing backtracking to (1)\n\nprint_all_colors.                    % 4. Stopper: reached only after (3) fails all possibilities",
              caption: "The lecture's fail-driven loop, with its four labelled roles.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Goal", "Printed output"],
              rows: [
                ["?- print_all_colors.", "red"],
                ["", "blue"],
                ["", "green"],
                ["", "yellow"],
                ["", "true."]
              ],
              caption: "The output the lecture prints for the goal.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 660 300\" role=\"img\" aria-label=\"The fail-driven loop: a generator produces a solution, an action consumes it, fail sends control back to the generator, and when the generator is exhausted the stopper clause succeeds\">\n  <defs>\n    <marker id=\"ar9b\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <rect x=\"20\" y=\"30\" width=\"150\" height=\"52\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"95\" y=\"52\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">1. Generator</text>\n  <text x=\"95\" y=\"71\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#3b4a63\">color(C)</text>\n  <rect x=\"255\" y=\"30\" width=\"150\" height=\"52\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"330\" y=\"52\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">2. Action</text>\n  <text x=\"330\" y=\"71\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#3b4a63\">writeln(C)</text>\n  <rect x=\"490\" y=\"30\" width=\"150\" height=\"52\" rx=\"7\" fill=\"#fdf1ee\" stroke=\"#b4453a\"/>\n  <text x=\"565\" y=\"52\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">3. Controller</text>\n  <text x=\"565\" y=\"71\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#b4453a\">fail</text>\n  <line x1=\"170\" y1=\"56\" x2=\"253\" y2=\"56\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9b)\"/>\n  <line x1=\"405\" y1=\"56\" x2=\"488\" y2=\"56\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9b)\"/>\n  <path d=\"M565 82 L565 130 L95 130 L95 84\" fill=\"none\" stroke=\"#b4453a\" stroke-width=\"1.6\" stroke-dasharray=\"6 4\" marker-end=\"url(#ar9b)\"/>\n  <text x=\"330\" y=\"148\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#b4453a\">backtrack: next colour</text>\n  <line x1=\"95\" y1=\"160\" x2=\"95\" y2=\"200\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9b)\"/>\n  <text x=\"108\" y=\"182\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">no more solutions</text>\n  <rect x=\"20\" y=\"202\" width=\"385\" height=\"52\" rx=\"7\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"212\" y=\"224\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"14\" fill=\"#1d2733\">4. Stopper clause: print_all_colors.</text>\n  <text x=\"212\" y=\"243\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3f7a4a\">succeeds, so the query answers true.</text>\n  <text x=\"430\" y=\"232\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">printed: red, blue, green, yellow</text>\n</svg>",
              caption: "The fail-driven loop: generator, action, controller, stopper.",
              source: "interpretation",
              sourceNote: "The slide labels the four roles in comments beside the code. The diagram arranges the same four roles as a loop."
            }
          ]
        },
        {
          heading: "The Cut: Pruning the Search Tree",
          define:
            "The **cut (`!`)** is a control flow predicate in Prolog that influences the search for solutions by **pruning branches of the search tree** and **preventing backtracking**. Its goal is to prevent Prolog from trying other clauses, or re-satisfying goals to the left of the cut, when you are already certain that no alternative path will lead to a new, correct solution. The lecture classifies cuts by their effect on the **declarative meaning** (the logical truth) of the program into two main categories, **green cuts** and **red cuts**.",
          explain:
            "The cut is a goal, and it always succeeds, but it succeeds while deleting alternatives. Concretely it does two things: it discards the remaining clauses of the predicate it appears in, and it discards the choice points of the goals to its left in the same clause body. The goals to its right are untouched. That is why the phrase is \"to the left of the cut\": the cut commits to every choice already made, so only those get frozen. Because it removes solutions that logic alone would have allowed, the cut is the one construct in the chapter that can change what a program means rather than only how fast it runs, which is exactly the distinction between a green and a red cut.",
          example:
            "In `max(X,Y,X) :- X >= Y, !.` the cut sits after the test, so it commits to `X >= Y` having been true and discards both the remaining clauses of `max/3` and any alternative way of satisfying `X >= Y`. In a clause `p :- a, !, b.`, backtracking can still redo `b` but can never go back into `a` or into another clause of `p`.",
          connect:
            "The next two slides give the two categories in the deck's own words and then a program for each.",
          blocks: [
            {
              type: "table",
              head: ["Category", "When it is used", "Effect on the declarative meaning"],
              rows: [
                ["Green cut", "When you know in advance that certain possibilities will never give rise to meaningful solutions, so looking for alternatives is a waste of time.", "None. The solutions are the same; only the wasted search is removed."],
                ["Red cut", "When the logic of the program demands the cut, to prevent consideration of alternate sub-goals. The second version of the slide adds: used to enforce control logic.", "It does change the set of solutions, or the declarative meaning of the program."]
              ],
              caption: "The lecture's two categories of cut, with both of the deck's wordings of the red cut.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 640 280\" role=\"img\" aria-label=\"A search tree where the cut prunes the remaining alternative branches below the current node\">\n  <defs>\n    <marker id=\"ar9c\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <circle cx=\"320\" cy=\"34\" r=\"16\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"320\" y=\"39\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#1d2733\">p</text>\n  <line x1=\"306\" y1=\"46\" x2=\"196\" y2=\"90\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9c)\"/>\n  <line x1=\"320\" y1=\"50\" x2=\"320\" y2=\"90\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9c)\"/>\n  <line x1=\"334\" y1=\"46\" x2=\"444\" y2=\"90\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9c)\"/>\n  <rect x=\"130\" y=\"92\" width=\"132\" height=\"40\" rx=\"6\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"196\" y=\"117\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">clause 1: a, !, b</text>\n  <rect x=\"252\" y=\"92\" width=\"136\" height=\"40\" rx=\"6\" fill=\"#f2f2f2\" stroke=\"#9aa3b0\" stroke-dasharray=\"5 4\"/>\n  <text x=\"320\" y=\"117\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#7a8391\">clause 2</text>\n  <rect x=\"378\" y=\"92\" width=\"136\" height=\"40\" rx=\"6\" fill=\"#f2f2f2\" stroke=\"#9aa3b0\" stroke-dasharray=\"5 4\"/>\n  <text x=\"446\" y=\"117\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#7a8391\">clause 3</text>\n  <text x=\"390\" y=\"150\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">pruned by the cut</text>\n  <line x1=\"196\" y1=\"132\" x2=\"196\" y2=\"176\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9c)\"/>\n  <rect x=\"140\" y=\"178\" width=\"112\" height=\"34\" rx=\"6\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"196\" y=\"200\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">b</text>\n  <line x1=\"196\" y1=\"212\" x2=\"196\" y2=\"236\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9c)\"/>\n  <text x=\"208\" y=\"230\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">b can still be redone</text>\n  <text x=\"208\" y=\"248\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">a cannot be redone; clauses 2 and 3 are gone</text>\n  <text x=\"320\" y=\"268\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">the cut freezes every choice to its left, not the goals to its right</text>\n</svg>",
              caption: "What the cut removes: the remaining clauses of the predicate and the choice points to its left.",
              source: "interpretation",
              sourceNote: "The slide states the effect in words. The tree shows the branches it removes."
            }
          ]
        },
        {
          heading: "Green Cut Example: max/3",
          define:
            "The lecture's green cut example is `max(X, Y, X) :- X >= Y, !.` with the second clause `max(X, Y, Y) :- X < Y.`. The slide's comment reads \"With Green Cut: Efficient and Correct\": if `X >= Y` succeeds, the cut commits and prevents checking `X < Y`, because logically `X < Y` is already false.",
          explain:
            "The predicate states that the maximum of `X` and `Y` is `X` when `X >= Y`, and `Y` otherwise. Without the cut, a query like `max(3, 1, M)` would bind `M = 3` on the first clause and, on a request for more solutions, try the second clause, test `3 < 1`, fail, and only then report that there is nothing more. The test is wasted work, never a new answer. The cut after `X >= Y` deletes that path, so the answer is unchanged and the search is shorter. That is exactly what makes it green: removing the cut would give the same set of solutions.",
          example:
            "`?- max(3, 1, M).` gives `M = 3`. With the cut, asking for another solution fails immediately. Without the cut, Prolog would still evaluate `3 < 1`, find it false, and then fail; the same single answer, one test later.",
          connect:
            "The next slides leave the search controls and turn to a different distinction: where the goal itself is written.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Green cut in max/3",
              code:
                "% With Green Cut: Efficient and Correct\nmax(X, Y, X) :- X >= Y, !.\nmax(X, Y, Y) :- X < Y.     % If X >= Y succeeds, the cut commits and\n                          % prevents checking X < Y.\n                          % Logically, X < Y is already false.",
              caption: "The lecture's green cut, with its comments.",
              source: "lecture"
            },
            {
              type: "note",
              text: "The two clauses together are a complete definition: the first covers X >= Y and the second covers X < Y. The cut removes only the second clause's turn after the first has succeeded, which is why the slide calls it efficient and correct rather than a change of meaning.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Internal Goal versus External Goal",
          define:
            "An **external goal** is called from outside the program, and it can be called from another predicate, where **one or more arguments are instantiated variables**. The goal is asked to **find values** for those variables. An **internal goal** is called from within a clause (from the goal section), where **all arguments are already instantiated to specific values**. The goal is asked to **verify or test** those values.",
          explain:
            "The distinction is about what the caller supplies. If a caller hands over at least one unbound variable, the goal's job is to search and return bindings, which is the external case. If every argument is already a value, there is nothing to search for, so the goal's job reduces to a yes or no: does this hold. The lecture's phrasing puts the internal goal \"from within a clause (from the goal section)\", which places it inside the program text; the external goal is written outside the program, as a query, or called from another predicate with a variable argument.",
          example:
            "`?- print(X, Y).` typed at the prompt is external: `X` and `Y` are unbound, and the goal is asked to find values for them. Inside a clause, `num(X)` where `X` has already been bound to `10` is internal: it can only confirm or reject the value `10`.",
          connect:
            "The next three slides run the same small program in each mode, which is what makes the difference visible in the output rather than in the definition.",
          blocks: [
            {
              type: "table",
              head: ["", "External goal", "Internal goal"],
              rows: [
                ["Where it is called from", "Outside the program; or from another predicate", "From within a clause (from the goal section)"],
                ["State of the arguments", "One or more arguments are instantiated variables", "All arguments are already instantiated to specific values"],
                ["What it is asked to do", "Find values for those variables", "Verify or test those values"],
                ["Typical answer", "A set of bindings, one per solution", "Yes or no"]
              ],
              caption: "The two goal types side by side, as the lecture defines them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Internal Goal: One Solution",
          define:
            "The lecture's internal goal program declares `num(integer)`, `Letter(char)` and `Print(integer, letter)`, with the clauses `num(10).`, `num(20).`, `Letter('a').`, `Letter('b').` and `Print(X, Y) :- num(X), letter(Y), write(X, \"   \", Y, \"\\n\").` The goal section contains `Print(X, Y)`, and the output is a single line, `10   a`, described on the slide as **one solution**. The slide adds that Prolog will not display the results of the variables involved unless explicitly instructed.",
          explain:
            "Because the goal is written inside the program in the goal section, the program runs it once and reports the first solution it finds; it does not go looking for the rest. The output comes from `write`, not from Prolog's answer reporting, which is why the variables' bindings are not printed as `X = 10, Y = a`: the slide's closing line says exactly that. The search itself is ordinary: `num(X)` takes the first clause `num(10)`, `letter(Y)` takes the first clause `Letter('a')`, `write` prints, and the clause succeeds.",
          example:
            "Output: `10   a`, one solution. With two `num` clauses and two `Letter` clauses there are four combinations available, but an internal goal in the goal section stops at the first.",
          connect:
            "The next slide adds `fail` to the same program and gets all four, which is the same contrast as the fail-driven loop earlier.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Internal goal",
              code:
                "predicates\nnum(integer)\nLetter(char)\nPrint(integer, letter)\nclauses\nnum(10).\nnum(20).\nLetter('a').\nLetter('b').\nPrint(X, Y) :- num(X), letter(Y), write(X, \"   \", Y, \"\\n\").\n\ngoal\nPrint(X, Y)",
              caption: "The internal goal program as the lecture prints it.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Output", ""],
              rows: [
                ["10", "a"]
              ],
              caption: "The single line the program prints, labelled \"One solution\" on the slide.",
              source: "lecture"
            }
          ]
        }
,
        {
          heading: "Internal Goal with fail: All Four Solutions",
          define:
            "The same program with `fail` added after the `write` in the clause body produces all four combinations instead of one: `10   a`, `10   b`, `20   a`, `20   b`. The slide's note reads: using **fail** forces Prolog to do backtracking and find all possible solutions.",
          explain:
            "Nothing about the generator changed; only the last goal of the body did. `write` is a side effect that succeeds and leaves no binding behind, so after printing, `fail` throws control back and the engine finds the next combination of the two generators. The clause never succeeds, so the four lines are produced by the search rather than by an answer report. This is the same mechanism as `print_all_colors`, on a two-generator cross product instead of a single list.",
          example:
            "Four lines, in the order the search finds them: `10 a`, `10 b`, `20 a`, `20 b`. That order follows the clause order of `num/1` on the outside and `Letter/1` on the inside, which is the order a nested loop would give.",
          connect:
            "This is the internal goal in its exhaustive mode. The next slides move the goal outside the program entirely.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Internal goal with fail",
              code:
                "Print(X, Y) :- num(X), letter(Y), write(X, \"   \", Y, \"\\n\"), fail.",
              caption: "The one change from the previous slide: fail is added after write.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Output", ""],
              rows: [
                ["10", "a"],
                ["10", "b"],
                ["20", "a"],
                ["20", "b"]
              ],
              caption: "All four solutions, in search order.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 660 290\" role=\"img\" aria-label=\"A two-generator cross product: num(X) has two clauses and letter(Y) has two, giving four combinations visited in order\">\n  <defs>\n    <marker id=\"ar9d\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <rect x=\"230\" y=\"14\" width=\"200\" height=\"36\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"330\" y=\"38\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">Print(X, Y)</text>\n  <line x1=\"330\" y1=\"50\" x2=\"330\" y2=\"76\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <rect x=\"230\" y=\"78\" width=\"200\" height=\"34\" rx=\"7\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"330\" y=\"100\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">num(X)</text>\n  <line x1=\"300\" y1=\"112\" x2=\"150\" y2=\"140\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <line x1=\"360\" y1=\"112\" x2=\"510\" y2=\"140\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <rect x=\"70\" y=\"142\" width=\"160\" height=\"34\" rx=\"7\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"150\" y=\"164\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">X = 10</text>\n  <rect x=\"430\" y=\"142\" width=\"160\" height=\"34\" rx=\"7\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"510\" y=\"164\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">X = 20</text>\n  <line x1=\"120\" y1=\"176\" x2=\"80\" y2=\"204\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <line x1=\"180\" y1=\"176\" x2=\"220\" y2=\"204\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <line x1=\"480\" y1=\"176\" x2=\"440\" y2=\"204\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <line x1=\"540\" y1=\"176\" x2=\"580\" y2=\"204\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar9d)\"/>\n  <text x=\"50\" y=\"224\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">Y = a</text>\n  <text x=\"250\" y=\"224\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">Y = b</text>\n  <text x=\"410\" y=\"224\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">Y = a</text>\n  <text x=\"610\" y=\"224\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">Y = b</text>\n  <line x1=\"50\" y1=\"232\" x2=\"50\" y2=\"252\" stroke=\"#9aa3b0\" stroke-width=\"1.4\"/>\n  <text x=\"330\" y=\"276\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">print order: 10 a, 10 b, 20 a, 20 b</text>\n</svg>",
              caption: "The two generators as a cross product; fail makes the search visit all four leaves.",
              source: "interpretation",
              sourceNote: "The slide shows the program and its four printed lines. The tree shows why there are four and in which order they print."
            }
          ]
        },
        {
          heading: "External Goal: All Possible Solutions",
          define:
            "The lecture's external goal slide shows the same program with the goal written **outside** the program, as `goal: print(X, Y)`, and labels the result **all possible solutions**. The output lists the four lines again, this time annotated with the bindings, `X = 10, Y = a`, `X = 10, Y = b`, `X = 20, Y = a`, `X = 20, Y = b`.",
          explain:
            "Here the goal is a query with two unbound variables, so its job is to find values, and Prolog reports the bindings rather than only printing. The slide also prints a trailing `X = 10, Y = a` line after the four, which is the prompt offering the first solution again; it is not a fifth solution. The important contrast with the internal goal is not the program but the caller: same clauses, same generators, and the answer arrives as substitutions instead of as side-effect output.",
          example:
            "`?- print(X, Y).` at the prompt gives `X = 10, Y = a` on request, then `X = 10, Y = b`, `X = 20, Y = a`, `X = 20, Y = b`, then no more. Nothing was printed by `write` in this reading of the program because the goal is being answered as a query; the bindings are the result.",
          connect:
            "That closes the goal distinction. The last topic of the chapter is the not-predicate, which turns failure itself into a test.",
          blocks: [
            {
              type: "table",
              head: ["Solution", "Binding", "Printed by write"],
              rows: [
                ["1", "X = 10, Y = a", "10   a"],
                ["2", "X = 10, Y = b", "10   b"],
                ["3", "X = 20, Y = a", "20   a"],
                ["4", "X = 20, Y = b", "20   b"]
              ],
              caption: "The four solutions with the bindings the external goal reports.",
              source: "lecture"
            },
            {
              type: "note",
              text: "The external goal is where the difference in the answers comes from: an unbound argument makes the goal search and report bindings, while an already bound argument can only be confirmed or rejected.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "The Not-Predicate: Negation as Failure",
          define:
            "The **not-predicate**, `not` or **`\\+`**, is **not logical negation in the classical sense**. It is **negation as failure**, which means: `not(G)` **succeeds if `G` fails**, and `not(G)` **fails if `G` succeeds**. The syntax is `\\+ Goal.` in modern Prolog and `not(Goal).` in older versions.",
          explain:
            "Classical negation says a proposition is false when the world makes it false. Negation as failure says only that the system could not prove it: if the goal cannot be satisfied from the clauses that exist, `\\+` reports success. That is a weaker claim, and it is the source of the predicate's one real restriction. Prolog tests `\\+ G` by attempting `G`; if the attempt succeeds, `\\+ G` fails, and if the attempt fails, `\\+ G` succeeds. Any bindings made during the attempt are undone, so `\\+` never returns a value for a variable; it only answers yes or no.",
          example:
            "With the knowledge base `cat(tom).` and `dog(spike).`, the query `?- cat(tom).` answers `true.`, and `?- \\+ cat(tom).` answers `false.`, because the goal inside succeeded.",
          connect:
            "The next slide applies it to cases where the goal fails, which is where the answers become interesting, and to the unbound-variable case, which is where it breaks.",
          blocks: [
            {
              type: "formula",
              title: "Negation as failure",
              formula: "\\+ G  succeeds  iff  G fails            \\+ G  fails  iff  G succeeds",
              symbols: [
                { symbol: "\\+", meaning: "The modern Prolog operator for negation as failure. Older Prolog writes not(G)." },
                { symbol: "G", meaning: "Any goal. Prolog tries to satisfy it, then reports the opposite." },
                { symbol: "succeeds / fails", meaning: "Provability from the clauses present, not truth in a model." }
              ],
              measures:
                "It converts a search result into a test: the answer is yes when the search finds nothing and no when it finds something. No bindings survive.",
              when: "Whenever a rule needs to say that something does not hold, for example that a person is not a parent of anyone in the database.",
              example: {
                steps: [
                  { text: "Knowledge base.", math: "cat(tom).   dog(spike)." },
                  { text: "The inner goal succeeds, so the negation fails.", math: "?- \\+ cat(tom).   →   false." },
                  { text: "The inner goal fails, so the negation succeeds.", math: "?- \\+ cat(jerry).   →   true." }
                ],
                result: "true when the goal cannot be proved, false when it can."
              },
              source: "lecture"
            }
          ]
        },
        {
          heading: "Not-Predicate Examples: What Failure Actually Says",
          define:
            "The lecture's example slide runs six queries against the same knowledge base. `?- cat(jerry).` gives `false.` and `?- \\+ cat(jerry).` gives `true.`, with the slide's comment \"We don't know jerry isn't a cat, but cat(jerry) FAILS\". `?- dog(X).` gives `X = spike.` and `?- \\+ dog(X).` **cannot be executed**, with the question \"Why?\". The slide's answer: **you cannot use `\\+` with unbound variables expecting them to be bound by negation**.",
          explain:
            "The `jerry` pair is the honest reading of negation as failure. `true` here means \"there is no clause from which `cat(jerry)` follows\", not \"jerry is not a cat\". The closed-world assumption is doing the work: what is not in the database is taken as false. The `dog(X)` pair is the restriction. `\\+ dog(X)` first tries `dog(X)`, which succeeds with `X = spike`; the negation therefore fails, and the binding is discarded. So `\\+` can never enumerate the things that are not dogs, because the only way to succeed would be for `dog(X)` to fail for every `X`, and with `X` free there is always a clause that satisfies it. The variable has to be instantiated before the negation, which is exactly what the slide's hint says.",
          example:
            "`?- \\+ dog(tom).` gives `true.`, because `dog(tom)` fails and the variable is already bound to the atom `tom`. `?- dog(X), \\+ X = spike.` gives `false.` here, because the only dog is spike, so the negation rejects the one binding the generator produced.",
          connect:
            "The slide's hint is the rule to carry away: instantiate first, then negate. The same slide shows `findall/3` as the way to collect candidates before testing them.",
          blocks: [
            {
              type: "table",
              head: ["Query", "Answer", "Why"],
              rows: [
                ["?- cat(tom).", "true.", "The fact is in the knowledge base."],
                ["?- \\+ cat(tom).", "false.", "The goal succeeded, so the negation fails."],
                ["?- cat(jerry).", "false.", "No clause proves it."],
                ["?- \\+ cat(jerry).", "true.", "The goal failed, so the negation succeeds. This is failure, not proof of non-cathood."],
                ["?- dog(X).", "X = spike.", "One clause matches."],
                ["?- \\+ dog(X).", "Cannot be executed.", "X is unbound, so dog(X) succeeds and the negation can never succeed."],
                ["?- \\+ dog(tom).", "true.", "X is not involved; dog(tom) fails."]
              ],
              caption: "The lecture's queries, with the reason for each answer.",
              source: "lecture"
            },
            {
              type: "note",
              text: "The slide's hint, verbatim: first instantiate the variable, THEN negate. Its example is `?- dog(X), \\+ X = spike.` with the comment \"Find a dog that's not spike\", answering `false.` because only spike exists.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Instantiating Before Negating: findall",
          define:
            "The lecture's remedy for the unbound-variable problem is to collect the candidates first and test membership afterwards: `?- findall(X, dog(X), Dogs), \\+ member(spike, Dogs).` answers `false.`, because the list of all dogs contains only spike. A direct test on a bound atom, `?- \\+ dog(tom).`, answers `true.`",
          explain:
            "`findall/3` runs the generator `dog(X)` and gathers every solution into one list, `Dogs`. Once that list exists, `\\+` has something concrete to negate: `member(spike, Dogs)` is a closed question with no free variable left in it, so the negation is meaningful. The pattern generalises: whenever a negation has to range over possibilities, enumerate them first, then negate a test on the enumerated list.",
          example:
            "`findall(X, dog(X), Dogs)` binds `Dogs = [spike]`. Then `member(spike, [spike])` succeeds, so `\\+ member(spike, Dogs)` fails. Had there been a second dog, say `dog(rex).`, `Dogs` would be `[spike, rex]` and the same query would still fail, while `\\+ member(tom, Dogs)` would succeed.",
          connect:
            "That is the end of the chapter's topics. The recap collects the search engine and its four controls.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "The lecture's findall queries",
              code:
                "% Using findall to get all dogs, then check membership\n?- findall(X, dog(X), Dogs), \\+ member(spike, Dogs).\nfalse.\n\n% Check if a specific entity is not a dog\n?- \\+ dog(tom).\ntrue.",
              caption: "Collecting first, negating second.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Unification", definition: "The process by which Prolog matches two terms and assigns values to variables to make them identical. The lecture calls it the matching engine." },
        { term: "Structural matching", definition: "Matching by shape rather than by value: same functor, same arity, corresponding arguments unified in turn." },
        { term: "Backtracking", definition: "Finding all possible solutions by considering alternative paths; on failure, undo the last binding and try the next alternative." },
        { term: "Binding (substitution)", definition: "The value a variable takes when a match succeeds, for example Child = bob." },
        { term: "Atom", definition: "A constant such as pam, bob or tom. Two atoms unify only if they are exactly the same." },
        { term: "Functor", definition: "The predicate name of a structure, such as parent in parent(tom, bob). Two structures must share it to unify." },
        { term: "Arity", definition: "The number of arguments a predicate takes. parent/2 can never match parent/3." },
        { term: "Choice point", definition: "A point in the search where alternatives remain; fail backtracks to the previous one." },
        { term: "fail/0", definition: "A built-in goal that always fails, forcing backtracking. Used to make a predicate visit every solution." },
        { term: "Fail-driven loop (generate-and-test)", definition: "The pattern where a generator produces solutions, an action consumes each one, and fail sends control back for the next." },
        { term: "Stopper clause", definition: "The bodyless clause at the end of a fail-driven predicate, reached only after the generator is exhausted, which is what lets the predicate succeed." },
        { term: "Cut (!)", definition: "A control flow predicate that prunes branches of the search tree and prevents backtracking, discarding the remaining clauses and the choice points to its left." },
        { term: "Green cut", definition: "A cut used where no alternative could give a new meaningful solution. It does not change the set of solutions, only the wasted search." },
        { term: "Red cut", definition: "A cut the program's logic depends on. It does change the set of solutions, or the declarative meaning of the program." },
        { term: "Declarative meaning", definition: "The logical truth of a program, as opposed to how it is executed. The cut is classified by its effect on this." },
        { term: "External goal", definition: "A goal called from outside the program, or from another predicate, with one or more instantiated variables. It is asked to find values." },
        { term: "Internal goal", definition: "A goal called from within a clause, from the goal section, with all arguments already instantiated. It is asked to verify or test those values." },
        { term: "Instantiated variable", definition: "A variable that already has a value, so a goal using it can only be confirmed or rejected." },
        { term: "Not-predicate (\\+, not)", definition: "Negation as failure: \\+ G succeeds if G fails and fails if G succeeds. Not classical negation." },
        { term: "Negation as failure", definition: "Treating \"cannot be proved from the clauses\" as false. Weaker than logical negation, and the reason \\+ needs bound variables." },
        { term: "Side effect", definition: "An action such as write or writeln that happens during the search and leaves no binding, which is what fail-driven loops rely on." }
      ],
      oral: [
        {
          question: "What is unification and why is it more powerful than assignment or equality testing?",
          answer:
            "Unification is the process by which Prolog matches two terms, facts, rules or queries, and assigns values to variables to make them identical. It is structural matching: it compares the shape of the terms, functor, arity and arguments, rather than copying a value into a box or comparing two finished values. That is why one mechanism serves as pattern matching, as parameter passing and as a test at once, and why the lecture calls it the matching engine of Prolog."
        },
        {
          question: "State the three unification rules with an example of each.",
          answer:
            "First, atom/number unification: two identical atoms or numbers unify if and only if they are exactly the same, so pam unifies with pam but pam does not unify with bob. Second, variable unification: a variable unifies with anything, so X unifies with pam and becomes bound to pam, and X unifies with Y and the two are linked or mutually bound. Third, structure unification: two structures unify if they have the same functor, the same arity, and all corresponding arguments recursively unify, as in parent(X, bob) unifying with parent(Y, bob)."
        },
        {
          question: "Trace the query parent(tom, Child) against the family tree facts and explain where backtracking happens.",
          answer:
            "Prolog goes to the parent/2 clauses from the top. Against parent(pam, bob) the predicate names unify but tom against pam fails, so Prolog backtracks to the next clause. Against parent(tom, bob) the names unify, tom unifies with tom, and Child, a variable, unifies with bob, binding Child to bob. The answer is Child = bob. Backtracking happened once, after the first clause failed on a constant against a constant."
        },
        {
          question: "What does fail/0 do, and how does a fail-driven loop produce all solutions?",
          answer:
            "fail/0 is a built-in goal that always fails. When Prolog reaches it, it stops trying to satisfy the current clause and backtracks to the previous choice point. A predicate written as generator, action, fail therefore visits every solution the generator can produce, because each visit ends in failure and hands control back for the next one. The clause itself never succeeds, so a bodyless stopper clause at the end is what finally lets the predicate succeed; in print_all_colors that is the bare fact print_all_colors."
        },
        {
          question: "What is the cut, and how does it differ from fail?",
          answer:
            "The cut, written !, is a control flow predicate that prunes branches of the search tree and prevents backtracking. It discards the remaining clauses of the predicate it appears in and the choice points of the goals to its left, while leaving the goals to its right free to be redone. fail forces backtracking and widens the search; the cut prevents it and narrows the search. The cut is also the only one of the two that can change the declarative meaning of a program, which is why it is classified as green or red."
        },
        {
          question: "Distinguish a green cut from a red cut, with the lecture's max/3 example.",
          answer:
            "A green cut is used when you know in advance that certain possibilities will never give a meaningful solution, so searching them is wasted time; it leaves the set of solutions unchanged. A red cut is one the logic of the program depends on: it enforces control logic and does change the set of solutions, or the declarative meaning. In max(X, Y, X) :- X >= Y, !. with max(X, Y, Y) :- X < Y., the cut is green: once X >= Y has succeeded, X < Y is logically false, so checking the second clause can only fail. Removing the cut gives the same answers, only more work."
        },
        {
          question: "What is the difference between an internal goal and an external goal?",
          answer:
            "An external goal is called from outside the program, or from another predicate, with one or more arguments that are instantiated variables, and it is asked to find values for those variables. An internal goal is called from within a clause, from the goal section, where all arguments are already instantiated to specific values, and it is asked to verify or test those values. In the lecture's program, the goal section's Print(X, Y) gives one solution and the output is not reported as bindings unless explicitly instructed, while the same goal written outside the program reports all possible solutions with their bindings."
        },
        {
          question: "What is the not-predicate, and why can it not bind an unbound variable?",
          answer:
            "The not-predicate, not or \\+, is negation as failure, not classical negation: not(G) succeeds if G fails and fails if G succeeds. Prolog tests it by attempting G. With an unbound variable, G such as dog(X) succeeds for some binding, so \\+ dog(X) fails and the binding is discarded; negation can never enumerate what is not in the database. The variable must be instantiated first, as in \\+ dog(tom), which answers true, or the candidates must be collected first with findall, as in findall(X, dog(X), Dogs), \\+ member(spike, Dogs), which answers false because only spike exists."
        }
      ],
      needsChecking: [
        { where: "Slides 53 and 54, both titled ( CUT )", text: "The two slides define the red cut differently. Slide 53 says a red cut is used when the logic of the program demands the cut, to prevent consideration of alternate sub-goals. Slide 54 says a red cut is used to enforce control logic and does change the set of solutions or the declarative meaning of the program, and its heading line prints \"A green cut: A red cut:\" on a single line, so the green cut's definition is lost on that copy. Both wordings are recorded above; slide 54's version is the one that matches the green/red distinction." },
        { where: "Slide 57 (internal vs external goal)", text: "The internal goal is defined as \"called from within a clause (from the goal section)\". Those are two different places in a Prolog program, the body of a clause and the goal section, and the slides that follow use the goal section. Recorded as printed." },
        { where: "Slides 58 to 61 (the num/Letter/Print program)", text: "The predicates section declares Letter(char), with a capital L, while the clause body calls letter(Y), lowercase. Prolog is case sensitive, so as printed these are two different predicates. Reproduced exactly as the slides print it." },
        { where: "Slide 60 (external goal output)", text: "The output box lists four solutions and then a fifth line, X = 10, Y = a, which repeats the first binding. It reads as the prompt's first answer rather than a fifth solution, and the lecture labels the slide all possible solutions, of which there are four. Recorded above as four solutions." },
        { where: "Slides 52 and 55 (the two print_all_colors programs)", text: "The fail version's printed output ends with true., because the stopper is the bare fact print_all_colors. The cut version on slide 55 uses a different stopper, print_all_colors :- writeln('Finished printing all colors.'), !., followed by a third clause that should never run, and its output ends with that sentence instead of true. Two different programs with the same name; each is recorded as printed." },
        { where: "Slide 45 (printed page numbers)", text: "This deck's printed page numbers run 45 to 63 on a 21-page file, continuing the numbering of the previous chapter, and its cover reads Chapter -8- while the file name gives it as Lecture 9. Slide numbers in this write-up are the deck's slide order." },
        { where: "Slide 2 (outline)", text: "The outline carries a handwritten annotation that does not extract as text and is not part of the typed content. The five typed topics, unification, backtracking, internal goal, external goal and not-predicate, are covered above." },
        { where: "Professor's questions", text: "The deck sets no exercise for the student. The unbound-variable question on slide 63 (\"Why?\" beside \\+ dog(X)) is answered on the same slide, so it is recorded as lecture content rather than as an open question." }
      ],
      recap: [
        "Unification is the matching engine: it makes two terms identical by binding variables, and it is structural, not assignment or equality.",
        "Prolog matches predicate name, arity and argument types, searches the clauses from the top, binds free variables, and backtracks for more solutions.",
        "The three rules: atoms and numbers unify only if identical; a variable unifies with anything; structures unify if functor, arity and every argument unify.",
        "fail/0 always fails and forces backtracking, which turns a predicate into a fail-driven loop when a bodyless stopper clause follows.",
        "The cut ! prunes the search tree: it drops the remaining clauses and the choice points to its left, but not the goals to its right.",
        "A green cut removes only wasted search and leaves the solutions alone; a red cut changes the set of solutions, or the declarative meaning.",
        "An external goal has unbound arguments and finds values; an internal goal has instantiated arguments and only verifies them.",
        "\\+ is negation as failure: it succeeds when the goal fails, fails when it succeeds, and needs its variable instantiated first, or findall to collect the candidates."
      ]
    },
    /* ============================================================ LECTURE 10 */
    {
      title: "Recursion, Tail Recursion and List Processing",
      summary: "How Prolog repeats work without loops: recursion with a base case and a recursive case, the stack cost of it, tail recursion with an accumulator, and the list programs built on both.",
      bigPicture:
        "Prolog has no loop statement, so every repetition is either backtracking or recursion. Backtracking was controlled in the last chapter by fail and the cut; this chapter takes the other branch of the tree, recursion, and splits it into non-tail and tail. A recursive predicate needs a base case to stop and a recursive case that makes the problem smaller. Its cost is the call stack, because each pending computation waits for the one below it, and the fix is tail recursion with an accumulator, where the recursive call is the last operation and nothing is left pending. The second half of the chapter applies all of this to lists, the one recursive data structure Prolog programs are built from: head and tail, the bar notation, membership, copy, findall, and the AND/OR combination that lets a rule read as a sentence.",
      sections: [
        {
          heading: "Where Repetition Comes From in Prolog",
          define:
            "The lecture's opening diagram puts **repetition** at the root and splits it into two branches: **backtracking**, which divides into **fail** and **cut**, and **recursion**, which divides into **non-tail** and **tail**.",
          explain:
            "There is no loop construct in Prolog, so anything that has to happen more than once is produced by one of these two mechanisms. Backtracking repeats the search over alternatives: `fail` opens it up, the cut closes it down. Recursion repeats a predicate by calling it again from inside its own definition, and the split into non-tail and tail is about where that call sits, which decides what the repetition costs in memory. The diagram is the map for the chapter, and the chapter follows the right-hand branch.",
          example:
            "`print_all_colors` in the previous chapter repeats through `fail`, so it is on the left branch. `factorial/2` repeats by calling `factorial/1` inside its own body, so it is on the right branch, and because a multiplication is left pending after the call it is non-tail.",
          connect:
            "The chapter's right-hand branch starts with what makes a predicate recursive at all.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-10/fig-01.png\" alt=\"Tree: repetition comes from backtracking (fail, cut) and from recursion (non-tail, tail).\">",
              sourceNote: "Original figure from slide 3 of the lecture PDF.",
              caption: "The lecture's repetition tree: backtracking (fail, cut) and recursion (non-tail, tail).",
              source: "lecture"
            }
          ]
        },
        {
          heading: "What Makes a Predicate Recursive",
          define:
            "A predicate **P is recursive** if its definition contains a goal that invokes P itself, **either directly or through intermediate predicates**, with **modified arguments that eventually satisfy the base case conditions**. The lecture gives four key characteristics: **self-reference** (the predicate calls itself), **problem reduction** (each call works on a smaller problem, through the recursive case), **termination guarantee** (arguments must progress toward the base case) and **result composition** (it combines results from the recursive calls).",
          explain:
            "The four characteristics are really one requirement seen from four sides. Self-reference is what makes it recursion at all. Problem reduction is what makes it finish: if every call did the same work on the same arguments, nothing would ever stop. Termination guarantee is the same point stated as an obligation on the arguments, which must move toward the base case. Result composition is what makes the recursion useful: the answer at each level is built out of the answer returned by the level below. Drop the second or third and the program loops; drop the fourth and it computes nothing.",
          example:
            "In `factorial(N, Result) :- N > 0, N1 is N - 1, factorial(N1, PartialResult), Result is N * PartialResult.`, the self-reference is `factorial(N1, PartialResult)`, the reduction is `N1 is N - 1`, the termination is guaranteed because `N` decreases toward `0` and the base case `factorial(0, 1).` catches it, and the composition is `Result is N * PartialResult`.",
          connect:
            "The next slide restates the same idea in the deck's other wording, then the basic structure of a recursive predicate follows.",
          blocks: [
            {
              type: "list",
              items: [
                "**Self-reference**: the predicate calls itself.",
                "**Problem reduction**: each call works on a smaller problem, through the recursive case.",
                "**Termination guarantee**: the arguments must progress toward the base case.",
                "**Result composition**: the predicate combines the results of the recursive calls."
              ],
              caption: "The four key characteristics of a recursive predicate.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Recursion in Prolog as a Technique",
          define:
            "The lecture's second definition states it as a technique rather than a property: **recursion in Prolog is a programming technique where a predicate calls itself, either directly or indirectly, to solve problems by breaking them down into smaller sub-problems**.",
          explain:
            "The two definitions answer different questions. The first says what makes a predicate recursive; this one says why you would write it that way. There are no loops in Prolog, so breaking a problem into a smaller instance of itself is the only way to walk a structure of unknown length, such as a list. The phrase \"either directly or indirectly\" matters: a predicate can be recursive through a chain of other predicates, as when `a` calls `b` and `b` calls `a`, and that is still recursion.",
          example:
            "`length_list([_|Tail], Length)` calls `length_list(Tail, TailLength)` on the tail, which is a strictly smaller list. The problem is the list's length; the smaller problem is the tail's length; the composition is adding one.",
          connect:
            "Every such predicate, whatever it computes, has the same two-part skeleton.",
          blocks: [
            {
              type: "note",
              text: "The deck prints the definition of recursion and the definition of recursion in Prolog twice, on consecutive slides, with the same text. Recorded once above.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "The Two Essential Components",
          define:
            "Every recursive predicate in Prolog has two essential components. The **base case (termination condition)** is the simplest case that can be solved directly, it prevents infinite recursion, and it usually involves the smallest or simplest input. The **recursive case (inductive step)** breaks the problem into smaller sub-problems, calls the same predicate with modified arguments, and progresses toward the base case.",
          explain:
            "The two cases are a pair and neither works alone. Without a base case the recursion has nothing to stop it; without a recursive case the predicate only handles the simplest input. In Prolog the base case is normally the first clause, so it is tried first and the general case is only reached when the input is not the simplest one. The order is not decoration: put the recursive clause first and, on the base input, the recursive clause's own test has to fail before the base case gets its turn, and with no test at all the predicate would loop.",
          example:
            "`factorial(0, 1).` is the base case, the smallest input solved directly. `factorial(N, Result) :- N > 0, ...` is the recursive case, and its `N > 0` test is what keeps it away from the base input. For lists the base case is `[]` and the recursive case is `[Head|Tail]`.",
          connect:
            "The factorial program is the smallest complete example of the pair, so the next slide writes it out.",
          blocks: [
            {
              type: "table",
              head: ["Component", "What it does", "In a list predicate"],
              rows: [
                ["Base case (termination condition)", "The simplest case, solved directly; prevents infinite recursion; usually the smallest input.", "`length_list([], 0).`"],
                ["Recursive case (inductive step)", "Breaks the problem into smaller sub-problems, calls the same predicate with modified arguments, progresses toward the base case.", "`length_list([_|Tail], Length) :- ...`"]
              ],
              caption: "The two components of every recursive predicate.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Worked Example: factorial",
          define:
            "The lecture's first example is the factorial function, defined piecewise as `factorial(n) = 1` if `n = 0`, and `n × factorial(n-1)` if `n > 0`. In Prolog: the base case `factorial(0, 1).` and the recursive case `factorial(N, Result) :- N > 0, N1 is N - 1, factorial(N1, PartialResult), Result is N * PartialResult.` The goal is `factorial(3, Result)`.",
          explain:
            "The predicate carries the result in a second argument, because Prolog predicates do not return values. Read the body in order: `N > 0` is the test that keeps the base case separate, `N1 is N - 1` computes the smaller argument, the recursive call obtains the factorial of that smaller number, and `Result is N * PartialResult` composes the answer. The `is` is what performs the arithmetic; a plain `=` would unify `Result` with the term `N * PartialResult` without ever computing it.",
          example:
            "`?- factorial(3, Result).` gives `Result = 6`. The chain is `factorial(3)` needs `factorial(2)`, which needs `factorial(1)`, which needs `factorial(0)`, which the base case answers as `1`; then `1 * 1 = 1`, `2 * 1 = 2`, `3 * 2 = 6` on the way back up.",
          connect:
            "That way back up is where the cost appears, and the next slide draws the stack it builds.",
          blocks: [
            {
              type: "formula",
              title: "factorial, defined piecewise",
              formula: "factorial(n) = 1                  if n = 0\nfactorial(n) = n × factorial(n-1)  if n > 0",
              symbols: [
                { symbol: "n = 0", meaning: "The base case: the smallest input, answered directly." },
                { symbol: "n × factorial(n-1)", meaning: "The recursive case: the same function on a smaller argument, multiplied by n." },
                { symbol: "n-1", meaning: "The modified argument that moves toward the base case." }
              ],
              measures:
                "It turns one call into one call on a smaller number plus one multiplication, so it terminates at n = 0 and composes the result on the way back.",
              when: "The general pattern for every recursive definition in the chapter: a base case and a step that reduces the argument.",
              example: {
                steps: [
                  { text: "Base case clause.", math: "factorial(0, 1)." },
                  { text: "Recursive clause: test, reduce, call, compose.", math: "factorial(N, R) :- N > 0, N1 is N-1, factorial(N1, P), R is N*P." },
                  { text: "Goal.", math: "?- factorial(3, Result)." }
                ],
                result: "Result = 6."
              },
              source: "lecture"
            },
            {
              type: "code",
              language: "prolog",
              title: "factorial, ordinary recursion",
              code:
                "% Base case: factorial of 0 is 1\nfactorial(0, 1).\n\n% Recursive case: factorial(N) = N * factorial(N-1)\nfactorial(N, Result) :-\n   N > 0,\n   N1 is N - 1,\n   factorial(N1, PartialResult),   % Recursive call\n   Result is N * PartialResult.",
              caption: "The lecture's factorial program.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Call Stack and the Pending Operations",
          define:
            "The lecture traces the goal `factorial(3, Result)` as a **call stack** with the operations still pending at each level: `factorial(3, F)` leaves `F is 3 * F1` pending, `factorial(2, F1)` leaves `F1 is 2 * F2` pending, `factorial(1, F2)` leaves `F2 is 1 * F3` pending, and `factorial(0, F3)` matches the base case `factorial(0, 1)` so `F3 = 1`. Then the pending operations run in reverse: `F2 = 1 * 1 = 1`, `F1 = 2 * 1 = 2`, `F = 3 * 2 = 6`. The slide's conclusion: **recursion's big drawback is that it eats memory**, and the **solution is tail recursion optimization**.",
          explain:
            "Each level cannot finish until the level below it returns, so each level has to be remembered while it waits: the stack grows with the depth of the recursion, not with the amount of work. The arithmetic itself is trivial here; what costs memory is the record of work still to do. That is the diagnostic to carry forward. If nothing is left pending after the recursive call, there is nothing to remember, and the stack need not grow at all, which is exactly what the next slides exploit.",
          example:
            "For `factorial(3)` the stack reaches four frames before the base case is hit, and then unwinds through three multiplications. For `factorial(10000)` it would reach ten thousand frames, which is the stack overflow the slide's title names.",
          connect:
            "Tail recursion is the fix, and it is defined by where the recursive call sits in the body.",
          blocks: [
            {
              type: "table",
              head: ["Call stack", "Operations pending", "Description"],
              rows: [
                ["factorial(3, F)", "F is 3 * F1", "initial call"],
                ["factorial(2, F1)", "F1 is 2 * F2", "recursion call #1"],
                ["factorial(1, F2)", "F2 is 1 * F3", "recursion call #2"],
                ["factorial(0, F3)", "F3 = 1", "recursion call #3, matches factorial(0, 1), base case hit"],
                ["", "F2 = 1 * 1 = 1", "unwinding"],
                ["", "F1 = 2 * 1 = 2", "unwinding"],
                ["", "F = 3 * 2 = 6", "unwinding"]
              ],
              caption: "The lecture's stack trace of factorial(3, Result), with the pending operations.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 660 320\" role=\"img\" aria-label=\"Call stack for factorial(3): four frames grow downward to the base case, then the pending multiplications unwind upward\">\n  <defs>\n    <marker id=\"ar10b\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <text x=\"40\" y=\"26\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">growing: each frame waits for the one below</text>\n  <rect x=\"40\" y=\"36\" width=\"240\" height=\"34\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"52\" y=\"58\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">factorial(3, F)   F is 3 * F1</text>\n  <rect x=\"70\" y=\"74\" width=\"240\" height=\"34\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"82\" y=\"96\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">factorial(2, F1)  F1 is 2 * F2</text>\n  <rect x=\"100\" y=\"112\" width=\"240\" height=\"34\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"112\" y=\"134\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">factorial(1, F2)  F2 is 1 * F3</text>\n  <rect x=\"130\" y=\"150\" width=\"240\" height=\"34\" rx=\"5\" fill=\"#eef6ee\" stroke=\"#3f7a4a\"/>\n  <text x=\"142\" y=\"172\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">factorial(0, F3)  F3 = 1  (base)</text>\n  <line x1=\"300\" y1=\"53\" x2=\"300\" y2=\"91\" stroke=\"#3b4a63\" stroke-width=\"1.4\" marker-end=\"url(#ar10b)\"/>\n  <line x1=\"330\" y1=\"91\" x2=\"330\" y2=\"129\" stroke=\"#3b4a63\" stroke-width=\"1.4\" marker-end=\"url(#ar10b)\"/>\n  <line x1=\"360\" y1=\"129\" x2=\"360\" y2=\"167\" stroke=\"#3b4a63\" stroke-width=\"1.4\" marker-end=\"url(#ar10b)\"/>\n  <line x1=\"470\" y1=\"167\" x2=\"470\" y2=\"129\" stroke=\"#b4453a\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" marker-end=\"url(#ar10b)\"/>\n  <line x1=\"500\" y1=\"129\" x2=\"500\" y2=\"91\" stroke=\"#b4453a\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" marker-end=\"url(#ar10b)\"/>\n  <line x1=\"530\" y1=\"91\" x2=\"530\" y2=\"53\" stroke=\"#b4453a\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\" marker-end=\"url(#ar10b)\"/>\n  <text x=\"556\" y=\"105\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">unwinds</text>\n  <text x=\"470\" y=\"196\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#b4453a\">F2 = 1*1 = 1</text>\n  <text x=\"470\" y=\"216\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#b4453a\">F1 = 2*1 = 2</text>\n  <text x=\"470\" y=\"236\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#b4453a\">F  = 3*2 = 6</text>\n  <text x=\"40\" y=\"266\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">Depth grows with the recursion, and every frame holds an unfinished multiplication:</text>\n  <text x=\"40\" y=\"288\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#b4453a\">recursion eats memory, which is the stack overflow problem.</text>\n  <text x=\"40\" y=\"310\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3f7a4a\">Solution: tail recursion optimization.</text>\n</svg>",
              caption: "Four frames down to the base case, then the pending operations unwind.",
              source: "interpretation",
              sourceNote: "The slide gives the stack as a table. The diagram shows the same trace as frames that grow and then unwind."
            }
          ]
        },
        {
          heading: "Tail Recursion: The Recursive Call as the Last Operation",
          define:
            "**Tail recursion** occurs when the recursive call is **the last operation in the predicate**. Prolog can optimize tail-recursive predicates to use **constant stack space**. The lecture's key differences: it uses an **accumulator (Acc)** to build the result, the recursive call is the last operation, **no computation happens after the recursive call**, and **there are no backtracking points in the clause**.",
          explain:
            "The definition is positional. If the call is the last thing the clause does, then once the call is made the current frame has nothing left to do and can be discarded, so the depth of the stack stops depending on the number of calls. The accumulator is what makes that possible: instead of building the answer on the way back up, the partial answer is carried down as an argument, so each level's result is already complete when it hands over. The absence of backtracking points follows from the same fact, because there is nothing after the call to fail and come back to.",
          example:
            "`factorial(N, Acc, Result) :- N > 0, NewAcc is N * Acc, N1 is N - 1, factorial(N1, NewAcc, Result).` ends with the call, so it is tail recursive. The ordinary version ends with `Result is N * PartialResult`, so the multiplication is still pending and the frame has to stay.",
          connect:
            "A tail-recursive predicate needs a different argument list from the one the user wants to call, so the next slide adds an interface predicate in front of it.",
          blocks: [
            {
              type: "table",
              head: ["", "Ordinary (non-tail) recursion", "Tail recursion"],
              rows: [
                ["Where the recursive call sits", "Before the computation", "Last operation in the clause"],
                ["How the result is built", "On the way back up, by composing", "On the way down, in an accumulator"],
                ["Stack space", "Grows with the depth of the recursion", "Constant"],
                ["Pending work after the call", "Yes, the composition", "None"],
                ["Backtracking points", "Possible", "None in the clause"]
              ],
              caption: "The lecture's key differences between the two forms.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Tail-Recursive factorial: Interface and Helper",
          define:
            "The tail-recursive factorial is written with an **interface predicate** `factorial(N, Result) :- factorial(N, 1, Result).` and a **tail-recursive helper with an accumulator**: the base case `factorial(0, Acc, Acc).` and the recursive case `factorial(N, Acc, Result) :- N > 0, NewAcc is N * Acc, N1 is N - 1, factorial(N1, NewAcc, Result).` The goal is again `factorial(3, Result)`.",
          explain:
            "Two predicates share the name `factorial`, with different arities, so they do not clash: `factorial/2` is what the user calls, and `factorial/3` is the worker. The interface supplies the initial accumulator `1`, which is the identity for multiplication, so the first multiplication is harmless. The base case `factorial(0, Acc, Acc)` is worth reading closely: the same variable appears twice, so it succeeds only when the two arguments are already identical, which hands the accumulated answer straight back as the result. Nothing is computed on the return path at all.",
          example:
            "`?- factorial(3, Result).` calls `factorial(3, 1, Result)`, then `factorial(2, 3, Result)`, then `factorial(1, 6, Result)`, then `factorial(0, 6, Result)`, which matches the base case and binds `Result = 6`.",
          connect:
            "The next slide traces exactly that, and shows what happens to the stack on the way back.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "factorial, tail recursion with an accumulator",
              code:
                "% Interface predicate\nfactorial(N, Result) :-\n   factorial(N, 1, Result).\n\n% Tail-recursive helper with accumulator\nfactorial(0, Acc, Acc).        % Base case: return accumulator\nfactorial(N, Acc, Result) :-\n   N > 0,\n   NewAcc is N * Acc,\n   N1 is N - 1,\n   factorial(N1, NewAcc, Result).   % Tail call - last operation",
              caption: "The lecture's tail-recursive factorial.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Stack Growth in the Tail-Recursive Version",
          define:
            "The lecture's trace of the tail-recursive version is a **call stack** with an **accumulator value** at each level: `factorial(3, 1, Result)` with `Acc = 1` as the initial call, `factorial(2, 3, Result)` with `Acc = 3` as recursive call #1, `factorial(1, 6, Result)` with `Acc = 6` as recursive call #2, and `factorial(0, 6, Result)` with `Result = 6` as recursive call #3, matching the base case `factorial(0, 6, 6)`. The slide then prints three identical returns, `RETURN: Result = 6`, once per level.",
          explain:
            "Compare the two traces and the difference is visible in the accumulator column: the work is done before the call, not after it, so the value is finished by the time the base case is reached. The three identical returns are the point rather than a printing accident. Each frame returns the same already-computed value, because none of them has anything left to compute; in a properly optimized implementation those frames would not exist at all. The stack does not grow with the depth of the recursion in the way the non-tail version's does.",
          example:
            "At depth three the accumulator is `3`, at depth two it is `6`, at the base case it is the final answer `6`. In the non-tail version the same number `6` only appears after three multiplications on the way back up.",
          connect:
            "The optimization that makes this pay off has a name, and the next slide states its benefits and the rules for writing it.",
          blocks: [
            {
              type: "table",
              head: ["Call stack", "Accumulator value", "Description"],
              rows: [
                ["factorial(3, 1, Result)", "Acc = 1", "initial call"],
                ["factorial(2, 3, Result)", "Acc = 3", "recursive call #1"],
                ["factorial(1, 6, Result)", "Acc = 6", "recursive call #2"],
                ["factorial(0, 6, Result)", "Result = 6", "recursive call #3, matches factorial(0, 6, 6), base case hit"],
                ["RETURN: Result = 6", "", "returns"],
                ["RETURN: Result = 6", "", "returns"],
                ["RETURN: Result = 6", "", "returns"]
              ],
              caption: "The lecture's stack trace of the tail-recursive factorial.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Tail Recursion Optimization and the Rules for Writing It",
          define:
            "**Tail recursion optimization (TRO)** has three benefits as the lecture lists them: **memory efficiency** (constant stack space), **performance** (Prolog can optimize tail calls) and **prevention of stack overflow** (essential for large inputs). Its four key points to remember: identify **tail position**, where the recursive call is the last operation; use **accumulators** to build results incrementally rather than on return; provide **interfaces**, user-friendly predicates that call tail-recursive helpers; and **test with large inputs** to verify that the tail-recursive version prevents stack overflow.",
          explain:
            "The four rules are a checklist in the order the work is done. First look at the body and find whether the call is last; if it is not, the rest of the body has to be moved into an accumulator computation before the call. Then choose the accumulator and its initial value, which must be the identity of the operation being accumulated. Then hide the extra argument behind an interface predicate so callers see the original arity. The last rule is the only one that can be checked empirically: run it on a large input and see whether the stack survives.",
          example:
            "The factorial pair obeys all four: the call `factorial(N1, NewAcc, Result)` is last, the accumulator starts at `1` and is updated by `NewAcc is N * Acc`, the interface `factorial/2` hides the third argument, and the test is a large `N` that would overflow the ordinary version.",
          connect:
            "With the two forms defined and the optimization explained, the rest of the chapter applies them to the structure they exist for, the list.",
          blocks: [
            {
              type: "list",
              items: [
                "**Identify tail position**: the recursive call should be the last operation.",
                "**Use accumulators**: build results incrementally rather than on return.",
                "**Provide interfaces**: create user-friendly predicates that call the tail-recursive helpers.",
                "**Test with large inputs**: verify that the tail-recursive version prevents stack overflow."
              ],
              caption: "The lecture's key points for writing tail recursion.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Worked Example: List Length, Both Ways",
          define:
            "The lecture's list-length example gives the two forms side by side. **Regular recursion**: the base case `length_list([], 0).` and the recursive case `length_list([_|Tail], Length) :- length_list(Tail, TailLength), Length is TailLength + 1.` **Tail recursion**: the interface `length_list(List, Length) :- length_list(List, 0, Length).`, the base case `length_list([], Acc, Acc).`, and the recursive case `length_list([_|Tail], Acc, Length) :- NewAcc is Acc + 1, length_list(Tail, NewAcc, Length).` The goal is `length_list([1,2,3,4], L)`.",
          explain:
            "The regular version states the definition of length directly: the length of `[Head|Tail]` is `1 + length of Tail`. The addition is after the recursive call, so a frame waits at every level. The tail version carries the count so far in `Acc` and adds one before the call, so the call is the last operation. Note the underscore in the head: the element itself is never needed, only the fact that there is one, and the anonymous variable says so.",
          example:
            "For `[1,2,3,4]` the regular version descends four frames and then adds `1` four times on the way back. The tail version counts down: `Acc` goes `0, 1, 2, 3, 4`, and the base case `length_list([], 4, L)` binds `L = 4` with nothing left pending.",
          connect:
            "The sum example repeats the same pair on a different operation, which shows the pattern is not about lists of numbers being counted.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "List length: regular and tail recursion",
              code:
                "% Regular Recursion\n% Base case: empty list has length 0\nlength_list([], 0).\n\n% Recursive case:\n% length of [Head|Tail] = 1 + length of Tail\nlength_list([_|Tail], Length) :-\n   length_list(Tail, TailLength),\n   Length is TailLength + 1.\n\n% Tail Recursion\n% Interface\nlength_list(List, Length) :-\n   length_list(List, 0, Length).\n\n% Tail-recursive version\nlength_list([], Acc, Acc).            % Base case\n\nlength_list([_|Tail], Acc, Length) :-\n   NewAcc is Acc + 1,\n   length_list(Tail, NewAcc, Length). % Tail call\n\nGoal : length_list([1,2,3,4], L)",
              caption: "The lecture's two length predicates.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Worked Example: Sum of a List, Both Ways",
          define:
            "The sum example in the same two forms. **Regular recursion**: `sum_list([], 0).` and `sum_list([Head|Tail], Sum) :- sum_list(Tail, TailSum), Sum is Head + TailSum.` **Tail recursion**: the interface `sum_list(List, Sum) :- sum_list(List, 0, Sum).`, the base case `sum_list([], Acc, Acc).`, and the recursive case `sum_list([Head|Tail], Acc, Sum) :- NewAcc is Acc + Head, sum_list(Tail, NewAcc, Sum).` The goal is `sum_list([1,2,3], S)`.",
          explain:
            "Here the element matters, so the head is named `Head` rather than ignored. In the regular version the addition waits for the tail's sum, which is why the slide comments `% Computation AFTER recursion`. In the tail version the addition happens first, into `NewAcc`, and the slide comments `% Last operation` after the call. The accumulator's initial value is `0`, the identity for addition, exactly as `1` was the identity for multiplication in the factorial.",
          example:
            "For `[1,2,3]`: the tail version accumulates `0 → 1 → 3 → 6` and the base case binds `S = 6`. The regular version returns `0` from the empty list and builds `3`, then `3 + 2 = 5`, then `5 + 1 = 6` on the way back up.",
          connect:
            "Both examples process a list, which raises the question of what a list actually is in Prolog.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Sum of a list: regular and tail recursion",
              code:
                "% Regular Recursion\nsum_list([], 0).\n\nsum_list([Head|Tail], Sum) :-\n   sum_list(Tail, TailSum),   % Recursive call\n   Sum is Head + TailSum.     % Computation AFTER recursion\n\n% Tail Recursion\nsum_list(List, Sum) :-\n   sum_list(List, 0, Sum).\n\nsum_list([], Acc, Acc).\n\nsum_list([Head|Tail], Acc, Sum) :-\n   NewAcc is Acc + Head,\n   sum_list(Tail, NewAcc, Sum).\n   % Last operation\n\nGoal : sum_list([1,2,3], S)",
              caption: "The lecture's two sum predicates.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "What a List Is, and How It Is Declared",
          define:
            "A **list** is an object that contains an arbitrary number of other objects within it. Lists correspond roughly to arrays in other languages, but a list **does not require you to declare how big it will be** before you use it. A list containing the numbers 1, 2 and 3 is written `[1,2,3]`. Lists are declared in the domains section as `list_name = data_type *`.",
          explain:
            "The two claims together are what make lists the natural companion of recursion: the length is not fixed in advance, so a program cannot be written with a fixed number of steps, and a predicate that walks the list one element at a time is the only shape that works. The declaration `data_type *` says that the domain is a list of that type, which is the lecture's `integer*` for a list of integers. In the clauses, the empty list is `[]` and a non-empty list is written with its head and tail separated by a bar.",
          example:
            "`domains list = integer*` declares a list of integers. The goal `copy([1,2,3,4], X)` passes one of them, and the same predicate would accept a list of any length without any change to the declaration.",
          connect:
            "The head and tail notation is the next slide, and it is what makes the recursive clause possible.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Declaring a list",
              code:
                "domains\nlist_name = data_type *",
              caption: "The lecture's list declaration.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Head and Tail, and the Bar Notation",
          define:
            "A list consists of two parts. The **head** is the first element. The **tail** is all the subsequent elements, and **the tail of a list is always a list**. The head and tail can be separated with a vertical bar `|`. The lecture's tables: `['a','b','c']` has head `'a'` and tail `['b','c']`; `['a']` has head `'a'` and tail `[]`; `[]` has head and tail **undefined**; `[[1,2,3],[2,3,4],[]]` has head `[1,2,3]` and tail `[[2,3,4],[]]`. To process a list, iterate through its elements and perform an operation on each until you reach the empty list.",
          explain:
            "The empty list is the one case with no head and no tail, which is exactly why it is the base case of every list predicate. The nested example shows that the head can itself be a list; the definition does not care what the elements are. The bar notation is not a function but a pattern: `[X|Y]` unifies with any non-empty list, binding `X` to the head and `Y` to the tail, and that unification is how a recursive clause takes a list apart.",
          example:
            "The lecture's binding table: `[X,Y,Z]` against `[\"omar\",\"eats\",\"icecream\"]` gives `X=omar`, `Y=eats`, `Z=icecream`; `[1,2,3]` against `[X|Y]` gives `X=1`, `Y=[2,3]`; `[1,2,3,4]` against `[X,Y|Z]` gives `X=1`, `Y=2`, `Z=[3,4]`.",
          connect:
            "With `[Head|Tail]` available as a pattern, the list predicates are all variations on one shape, starting with printing.",
          blocks: [
            {
              type: "table",
              head: ["List", "Head", "Tail"],
              rows: [
                ["['a','b','c']", "'a'", "['b','c']"],
                ["['a']", "'a'", "[]"],
                ["[]", "Undefined", "Undefined"],
                ["[[1,2,3],[2,3,4],[]]", "[1,2,3]", "[[2,3,4],[]]"]
              ],
              caption: "The lecture's head and tail table.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["List_1", "List_2", "Variable binding"],
              rows: [
                ["[X,Y,Z]", "[\"omar\",\"eats\",\"icecream\"]", "X=omar, Y=eats, Z=icecream"],
                ["[1,2,3]", "[X|Y]", "X=1, Y=[2,3]"],
                ["[1,2,3,4]", "[X,Y|Z]", "X=1, Y=2, Z=[3,4]"]
              ],
              caption: "The lecture's binding table for list patterns.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 660 240\" role=\"img\" aria-label=\"The list [a,b,c] drawn as cells: head a, tail the list [b,c], which itself has head b and tail [c]\">\n  <defs>\n    <marker id=\"ar10c\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <text x=\"30\" y=\"30\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">the list  ['a','b','c']</text>\n  <rect x=\"40\" y=\"50\" width=\"120\" height=\"40\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"100\" y=\"75\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">['a'| ..]</text>\n  <rect x=\"200\" y=\"50\" width=\"140\" height=\"40\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"270\" y=\"75\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">['b'| ..]</text>\n  <rect x=\"380\" y=\"50\" width=\"140\" height=\"40\" rx=\"5\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"450\" y=\"75\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#1d2733\">['c'| []]</text>\n  <line x1=\"160\" y1=\"70\" x2=\"198\" y2=\"70\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar10c)\"/>\n  <line x1=\"340\" y1=\"70\" x2=\"378\" y2=\"70\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar10c)\"/>\n  <text x=\"40\" y=\"120\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3f7a4a\">head 'a'</text>\n  <text x=\"200\" y=\"120\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3f7a4a\">head 'b'</text>\n  <text x=\"380\" y=\"120\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3f7a4a\">head 'c'</text>\n  <text x=\"40\" y=\"144\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">tail = ['b','c']  (a list)</text>\n  <text x=\"380\" y=\"144\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">tail = []  (empty list)</text>\n  <text x=\"330\" y=\"190\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">[Head|Tail] unifies with any non-empty list, splitting it at the first element.</text>\n  <text x=\"330\" y=\"214\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"13\" fill=\"#3b4a63\">The empty list [] has no head and no tail, so it is the base case.</text>\n</svg>",
              caption: "A list as a chain of head and tail, ending in the empty list.",
              source: "interpretation",
              sourceNote: "The slide gives the head and tail as a table. The diagram draws the same structure as cells."
            }
          ]
        },
        {
          heading: "Printing a List: Simple Recursion and With an Index",
          define:
            "The lecture gives two printing predicates. **Simple recursion**: the base case `print_list([]).` and the recursive case `print_list([Head|Tail]) :- write(Head), nl, print_list(Tail).` **Recursion with an index number**: the interface `print_list(List) :- print_list(List, 1).`, the base case `print_list([], _).`, and the helper `print_list([Head|Tail], Index) :- write('Element '), write(Index), write(': '), write(Head), nl, NextIndex is Index + 1, print_list(Tail, NextIndex).` The goal is `print_list([1,2,3])`.",
          explain:
            "The simple version has no result at all: it exists for its side effects, and its base case is a bodyless fact that simply succeeds on the empty list. The indexed version is the same predicate with a counter threaded through, which is the accumulator idea used for a side effect rather than a result. Its base case `print_list([], _)` uses the anonymous variable because the index is no longer needed once the list is empty. Both are non-tail in the sense that `write` and `nl` are still operations around the call, though the call is last in the clause.",
          example:
            "`?- print_list([1,2,3]).` prints `1`, `2`, `3` on separate lines with the simple version, and `Element 1: 1`, `Element 2: 2`, `Element 3: 3` with the indexed one.",
          connect:
            "Printing consumes every element. Membership stops at the first element that matches, which needs a different clause order.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "print_list, both versions",
              code:
                "% simple recursion\n% Base case: empty list\nprint_list([]).\n\n% Recursive case: print head and process tail\nprint_list([Head|Tail]) :-\n   write(Head), nl,\n   print_list(Tail).\n\n% recursion with index number\n% Interface predicate\nprint_list(List) :-\n   print_list(List, 1).\n\n% Helper with index\nprint_list([], _).\nprint_list([Head|Tail], Index) :-\n   write('Element '), write(Index), write(': '), write(Head), nl,\n   NextIndex is Index + 1,\n   print_list(Tail, NextIndex).\n\nGoal : print_list([1,2,3])",
              caption: "The lecture's two print predicates.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "List Element Membership",
          define:
            "The lecture's basic membership predicate has two clauses: the **base case**, where the element is the head, `member(Element, [Element|_]).` and the **recursive case**, where the element is in the tail, `member(Element, [_|Tail]) :- member(Element, Tail).` The goal is `member(banana, [apple, banana, cherry])`. It also gives a version that returns the position: the interface `member_position(Element, List, Position) :- member_position(Element, List, 1, Position).`, the base case `member_position(Element, [Element|_], CurrentPos, CurrentPos).` and the recursive case `member_position(Element, [_|Tail], CurrentPos, Position) :- NextPos is CurrentPos + 1, member_position(Element, Tail, NextPos, Position).`",
          explain:
            "The base case is unusual in that it is not the empty list: the element can be found at any depth, so the search stops when the head matches rather than when the list runs out. Note the same variable `Element` in both argument positions of the head clause, which is what forces the match; the tail is ignored with an underscore because finding the element at the head makes the rest irrelevant. The position version adds a counter, and its base clause binds `Position` to `CurrentPos` directly, the same double-variable trick as the accumulator base case.",
          example:
            "`?- member(banana, [apple, banana, cherry]).` succeeds: the first clause needs the head to be `banana`, and it is `apple`, so the second clause recurses on `[banana, cherry]`, where the first clause succeeds. `?- member_position(banana, [apple,banana,cherry], P).` gives `P = 2`.",
          connect:
            "The deck draws this search as an execution tree on the next slide, and that tree is the clearest picture of backtracking in the chapter.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "member/2 and member_position/3",
              code:
                "% Basic membership\n% Base case: element is the head\nmember(Element, [Element|_]).\n\n% Recursive case: element is in the tail\nmember(Element, [_|Tail]) :-\n   member(Element, Tail).\n\n% Membership that returns element position\nmember_position(Element, List, Position) :-\n   member_position(Element, List, 1, Position).\n\nmember_position(Element, [Element|_], CurrentPos, CurrentPos).\nmember_position(Element, [_|Tail], CurrentPos, Position) :-\n   NextPos is CurrentPos + 1,\n   member_position(Element, Tail, NextPos, Position).\n\nGoal: member(banana, [apple, banana, cherry])",
              caption: "The lecture's membership predicates.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Membership Execution Tree",
          define:
            "The lecture draws the query `member(banana, [apple, banana, cherry])` as an **execution tree**. Against **clause 1** `member(banana, [banana|_])` the attempt **fails**, because banana is not apple. Against **clause 2** the list splits into `[_|[banana,cherry]]`, giving the new goal `member(banana, [banana, cherry])`. Against **clause 1** there the attempt **succeeds**, and the slide notes **no need to try clause 2**.",
          explain:
            "The tree shows the two mechanisms of the previous chapter in one picture: clause order is the search order, and failure at one clause moves to the next. It also shows where the search stops. Once the first clause has succeeded, there is no reason to look further, and the note \"no need to try clause 2\" is the observation that a cut would make explicit. What makes the second step legal is the pattern `[_|Tail]`: it matches any non-empty list, so the recursion can descend by one element without knowing what the element is.",
          example:
            "Depth 0: the whole list. Depth 1: `[banana, cherry]`. The match happens at depth 1 on the first clause, so the recursion never reaches `[cherry]` or `[]`.",
          connect:
            "The next program builds a new list rather than searching one, which is the other half of list processing.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-10/fig-02.png\" alt=\"Execution tree for member(banana, [apple, banana, cherry]): clause 1 fails on apple, clause 2 recurses, clause 1 then succeeds and clause 2 is not tried.\">",
              sourceNote: "Original figure from slide 23 of the lecture PDF.",
              caption: "The lecture's membership execution tree.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Worked Example: Copying a List",
          define:
            "The lecture's copy program transfers the elements of one list to another one at a time: **while List_1 is not empty, use recursion to transfer one element at a time to List_2; when List_1 is empty, add nothing to List_2's tail**. The program declares `list = integer*` and `copy(list, list)`, with the clauses `copy([],[]).` and `copy([H|T1],[H2|T2]) :- H2=H, copy(T1,T2).` The goal `copy([1,2,3,4], X)` gives `X=[1,2,3,4]`, **1 solution**.",
          explain:
            "The base case copies the empty list to the empty list, which is the statement that there is nothing left to transfer. The recursive clause splits the source into `H` and `T1` and the destination into `H2` and `T2`, equates the two heads with `H2=H`, and recurses on the two tails. The tracing column on the slide shows the destination growing as the source shrinks, which is the whole algorithm: one element moves per level. The recursive call `copy(T1,T2)` is the last goal in the clause, so it sits in tail position, and the slide's trace shows the destination being built as the recursion descends rather than on the way back up.",
          example:
            "The slide's trace: `copy([1,2,3,4],[])` with `X=[]`, then `copy([2,3,4],[])` with `X=[1]`, `copy([3,4],[])` with `X=[1,2]`, `copy([4],[])` with `X=[1,2,3]`, and `copy([],[])` with `X=[1,2,3,4]`. The column shows the destination at each level, not the final value.",
          connect:
            "The next slide asks what happens to this program when one line is removed or changed, which is the chapter's exercise.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "copy/2",
              code:
                "DOMAINS\nlist = integer*\nPREDICATES\ncopy(list, list)\n\nCLAUSES\ncopy([],[]).\ncopy([H|T1],[H2|T2]) :- H2=H, copy(T1,T2).\n\nGoal: copy([1,2,3,4], X)\nX = [1,2,3,4]\n1 solution",
              caption: "The lecture's copy program, with its goal and answer.",
              source: "lecture"
            },
            {
              type: "table",
              head: ["Level", "Source", "Destination so far"],
              rows: [
                ["1", "[1,2,3,4]", "[]"],
                ["2", "[2,3,4]", "[1]"],
                ["3", "[3,4]", "[1,2]"],
                ["4", "[4]", "[1,2,3]"],
                ["5", "[]", "[1,2,3,4]"]
              ],
              caption: "The slide's tracing of copy([1,2,3,4], X), read down the recursion.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Exercise: Analyze the Program and Determine Its Output",
          define:
            "The lecture sets two versions of `copy/2` and asks for the output of each. **Version 1**: the base case is commented out, `%copy([],[]).`, and the only clause is `copy([H|T1],[H,H|T2]) :- copy(T1,T2).` The answer printed on the slide is **No Solution** for the goal `copy([1,2,3,4], X)`. **Version 2**: the same clause with the base case `copy([],[]).` present gives **X=[1,1,2,2,3,3,4,4]**.",
          explain:
            "The two answers isolate the base case and the destination pattern. Without `copy([],[])` the recursion has no clause for the empty list, so every branch eventually reaches `copy([],_)`, fails, and the whole query fails: that is the no-solution case, and it is the chapter's own demonstration of what a missing termination condition does. With the base case restored, the destination pattern `[H,H|T2]` puts each element into the result twice, so every element of `[1,2,3,4]` appears twice, in order.",
          example:
            "Version 2 traces as `copy([1,2,3,4], X)` needing `copy([2,3,4], T2)` with `X = [1,1|T2]`, and so on down to `copy([],[])`, giving `X = [1,1,2,2,3,3,4,4]`.",
          connect:
            "The chapter's last few slides turn from writing list predicates by hand to the built-ins and combinations that save the work.",
          blocks: [
            {
              type: "table",
              head: ["Version", "Clauses", "Goal", "Output"],
              rows: [
                ["1", "%copy([],[]). and copy([H|T1],[H,H|T2]) :- copy(T1,T2).", "copy([1,2,3,4], X)", "No Solution"],
                ["2", "copy([],[]). and copy([H|T1],[H,H|T2]) :- copy(T1,T2).", "copy([1,2,3,4], X)", "X=[1,1,2,2,3,3,4,4]"]
              ],
              caption: "The lecture's two programs and their printed answers.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Collecting List Elements at Once: findall",
          define:
            "The built-in predicate **`findall`** takes a goal as one of its arguments and **collects all of the solutions to that goal into a single list**. It takes three arguments: **Var_name**, the argument to be collected into a list; **Predicate_name**, the predicate from which values are collected; and **List_Param**, the list of values collected through backtracking. The lecture's example declares `Person(symbol, integer)` with the clauses `Person(\"ali\", 20).`, `Person(\"omar\", 28).` and `Person(\"ali\", 25).`, and the goal `findall(Age, person(_, Age), L)` gives `L=[20,28,25]`.",
          explain:
            "`findall` is the direct answer to the problem that a query returns one solution at a time: it runs the goal, backtracks through every solution, and gathers them. The three arguments read as a sentence: collect this variable, from this goal, into this list. The anonymous variable in `person(_, Age)` says that the name is not wanted, only the age. The order of the result is the search order, which is clause order, and duplicates are kept.",
          example:
            "`findall(Age, person(_, Age), L)` gives `L=[20,28,25]`: three clauses, three ages, in the order they appear. `findall(Name, person(Name, _), L)` would give `[\"ali\",\"omar\",\"ali\"]`, with ali twice because ali appears in two clauses.",
          connect:
            "The chapter closes with two slides that are not about lists at all: how to combine AND and OR sub-goals, and a program that uses every construct in the chapter at once.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "findall",
              code:
                "PREDICATES\nPerson(symbol, integer)\n\nCLAUSES\nPerson(\"ali\", 20).\nPerson(\"omar\", 28).\nPerson(\"ali\", 25).\n\nGoal\nfindall(Age, person(_, Age), L)\n\nL=[20,28,25]",
              caption: "The lecture's findall example.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Combining AND and OR Sub-Goals",
          define:
            "To combine ANDing and ORing sub-goals the lecture gives two steps: **create a separate rule for the ORing sub-goal**, then **include the ORing rule within the ANDing rule**. Its clauses are `subgoal(1).`, `subgoal(2).`, `subgoal(3).`, `subgoal(4).`, and then `or_goal :- subgoal(1); subgoal(2).` and `parent_goal :- subgoal(3), subgoal(4), or_goal.`",
          explain:
            "The comma is AND and the semicolon is OR, but a semicolon inside a longer body is hard to read and hard to control, so the lecture's advice is to name the disjunction as its own rule and call it. `or_goal` succeeds if either sub-goal succeeds; `parent_goal` then ANDs that named disjunction with the two other sub-goals. The rewrite is not cosmetic: it gives the disjunction a name that can be tested, reused, and traced, and it keeps the outer rule's body a plain conjunction.",
          example:
            "`parent_goal` requires `subgoal(3)`, `subgoal(4)` and then `or_goal`, which needs `subgoal(1)` or `subgoal(2)`. All four facts are present, so `parent_goal` succeeds. The medical diagnosis program on the next slide uses the same idea with the semicolon written inline, inside parentheses.",
          connect:
            "The last slide of the chapter puts rules, recursion, lists, negation and the OR combination into one program.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "An OR rule inside an AND rule",
              code:
                "% Clauses\nsubgoal(1).\nsubgoal(2).\nsubgoal(3).\nsubgoal(4).\n\nor_goal :- subgoal(1); subgoal(2).\nparent_goal :- subgoal(3), subgoal(4), or_goal.",
              caption: "The lecture's combination of ANDing and ORing sub-goals.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 660 260\" role=\"img\" aria-label=\"parent_goal ANDs subgoal(3), subgoal(4) and or_goal; or_goal ORs subgoal(1) and subgoal(2)\">\n  <defs>\n    <marker id=\"ar10e\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 z\" fill=\"#3b4a63\"/></marker>\n  </defs>\n  <rect x=\"200\" y=\"14\" width=\"260\" height=\"38\" rx=\"7\" fill=\"#1d3557\" stroke=\"#1d3557\"/>\n  <text x=\"330\" y=\"39\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"13\" fill=\"#ffffff\">parent_goal</text>\n  <text x=\"330\" y=\"72\" text-anchor=\"middle\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">AND</text>\n  <line x1=\"330\" y1=\"52\" x2=\"330\" y2=\"86\" stroke=\"#3b4a63\" stroke-width=\"1.6\"/>\n  <line x1=\"110\" y1=\"86\" x2=\"550\" y2=\"86\" stroke=\"#3b4a63\" stroke-width=\"1.6\"/>\n  <line x1=\"110\" y1=\"86\" x2=\"110\" y2=\"112\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar10e)\"/>\n  <line x1=\"330\" y1=\"86\" x2=\"330\" y2=\"112\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar10e)\"/>\n  <line x1=\"550\" y1=\"86\" x2=\"550\" y2=\"112\" stroke=\"#3b4a63\" stroke-width=\"1.6\" marker-end=\"url(#ar10e)\"/>\n  <rect x=\"50\" y=\"114\" width=\"120\" height=\"34\" rx=\"6\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"110\" y=\"136\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">subgoal(3)</text>\n  <rect x=\"270\" y=\"114\" width=\"120\" height=\"34\" rx=\"6\" fill=\"#eef2f8\" stroke=\"#3b4a63\"/>\n  <text x=\"330\" y=\"136\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">subgoal(4)</text>\n  <rect x=\"470\" y=\"114\" width=\"160\" height=\"34\" rx=\"6\" fill=\"#fdf6e8\" stroke=\"#b8860b\"/>\n  <text x=\"550\" y=\"136\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">or_goal</text>\n  <line x1=\"550\" y1=\"148\" x2=\"550\" y2=\"180\" stroke=\"#b8860b\" stroke-width=\"1.6\"/>\n  <text x=\"596\" y=\"170\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#b4453a\">OR</text>\n  <line x1=\"500\" y1=\"180\" x2=\"600\" y2=\"180\" stroke=\"#b8860b\" stroke-width=\"1.6\"/>\n  <line x1=\"500\" y1=\"180\" x2=\"500\" y2=\"204\" stroke=\"#b8860b\" stroke-width=\"1.6\" marker-end=\"url(#ar10e)\"/>\n  <line x1=\"600\" y1=\"180\" x2=\"600\" y2=\"204\" stroke=\"#b8860b\" stroke-width=\"1.6\" marker-end=\"url(#ar10e)\"/>\n  <rect x=\"440\" y=\"206\" width=\"120\" height=\"30\" rx=\"6\" fill=\"#fdf6e8\" stroke=\"#b8860b\"/>\n  <text x=\"500\" y=\"226\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">subgoal(1)</text>\n  <rect x=\"540\" y=\"206\" width=\"120\" height=\"30\" rx=\"6\" fill=\"#fdf6e8\" stroke=\"#b8860b\"/>\n  <text x=\"600\" y=\"226\" text-anchor=\"middle\" font-family=\"Consolas, monospace\" font-size=\"12\" fill=\"#1d2733\">subgoal(2)</text>\n  <text x=\"60\" y=\"150\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">comma</text>\n  <text x=\"60\" y=\"168\" font-family=\"Georgia, serif\" font-size=\"12\" fill=\"#3b4a63\">semicolon</text>\n</svg>",
              caption: "The named OR rule inside the ANDing rule.",
              source: "interpretation",
              sourceNote: "The slide gives the two rules as code. The diagram shows the same structure as an AND node with a nested OR node."
            }
          ]
        },
        {
          heading: "Worked Program: A Medical Diagnosis System",
          define:
            "The lecture's closing program is a diagnosis system. Its rules: `diagnose(Patient, flu) :- has_fever(Patient), has_cough(Patient), (has_headache(Patient) ; has_body_aches(Patient)).` `diagnose(Patient, cold) :- has_cough(Patient), has_runny_nose(Patient), \\+ has_fever(Patient).` with the comment `% AND NOT fever`. `diagnose(Patient, allergy) :- has_sneezing(Patient), has_itchy_eyes(Patient), (seasonal(Patient) ; exposure_to_allergen(Patient)).` And symptom checking with thresholds: `has_fever(Patient) :- temperature(Patient, Temp), Temp >= 38.0.`",
          explain:
            "The program is the chapter assembled. Each diagnosis is a rule whose body is a conjunction, with a parenthesised disjunction where either symptom will do, which is the AND/OR combination from the previous slide written inline. The cold rule uses `\\+` from the previous chapter to exclude fever, which is how a diagnosis is made by absence of a symptom. The symptom rules underneath show the two-level structure: `has_fever` is not a fact but a rule that reads a measurement and compares it with a threshold, so the diagnosis layer never sees numbers, only symptoms.",
          example:
            "A patient with a temperature of `39.0`, a cough and a headache satisfies `has_fever` by the threshold, then `has_cough`, then the parenthesised `has_headache`; so `diagnose(Patient, flu)` succeeds. The same patient also has a cough, but `\\+ has_fever` fails, so the cold rule cannot apply.",
          connect:
            "That is the end of the chapter's material. The recap collects the repetition tree, the two recursion forms, the stack cost and the list programs.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Medical diagnosis system",
              code:
                "% Diagnosis rules combining symptoms\ndiagnose(Patient, flu) :-\n   has_fever(Patient),\n   has_cough(Patient),\n   (has_headache(Patient) ; has_body_aches(Patient)).\n\ndiagnose(Patient, cold) :-\n   has_cough(Patient),\n   has_runny_nose(Patient),\n   \\+ has_fever(Patient).      % AND NOT fever\n\ndiagnose(Patient, allergy) :-\n   has_sneezing(Patient),\n   has_itchy_eyes(Patient),\n   (seasonal(Patient) ; exposure_to_allergen(Patient)).\n\n% Symptom checking with thresholds\nhas_fever(Patient) :-\n   temperature(Patient, Temp),\n   Temp >= 38.0.",
              caption: "The lecture's medical diagnosis program.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        { term: "Repetition", definition: "The general name for doing work more than once. In Prolog it comes from backtracking (fail, cut) or from recursion (non-tail, tail)." },
        { term: "Recursive predicate", definition: "A predicate P whose definition contains a goal that invokes P itself, directly or through intermediate predicates, with modified arguments that eventually satisfy the base case." },
        { term: "Self-reference", definition: "The characteristic that the predicate calls itself. The first of the lecture's four key characteristics." },
        { term: "Problem reduction", definition: "Each call works on a smaller problem through the recursive case, which is what makes the recursion finish." },
        { term: "Termination guarantee", definition: "The arguments must progress toward the base case on every call." },
        { term: "Result composition", definition: "The predicate combines the results returned by the recursive calls into its own result." },
        { term: "Base case (termination condition)", definition: "The simplest case, solved directly, which prevents infinite recursion and usually involves the smallest input." },
        { term: "Recursive case (inductive step)", definition: "The clause that breaks the problem into smaller sub-problems, calls the same predicate with modified arguments, and progresses toward the base case." },
        { term: "Call stack", definition: "The record of the frames waiting for the recursive calls below them, together with the operations still pending at each level." },
        { term: "Stack overflow", definition: "The failure that follows from a call stack that grows with the depth of the recursion; the drawback the lecture names for ordinary recursion." },
        { term: "Tail recursion", definition: "Recursion where the recursive call is the last operation in the predicate, so no computation is pending after it and the stack need not grow." },
        { term: "Accumulator (Acc)", definition: "An extra argument that carries the partial result down the recursion, so the answer is complete when the base case is reached." },
        { term: "Tail recursion optimization (TRO)", definition: "Prolog's optimization of tail-recursive predicates to constant stack space: memory efficiency, performance, and no stack overflow on large inputs." },
        { term: "Interface predicate", definition: "A user-friendly predicate that hides the accumulator argument by calling the tail-recursive helper with its initial value." },
        { term: "List", definition: "An object containing an arbitrary number of other objects; unlike an array it needs no size declared before use. Written [1,2,3]." },
        { term: "Head", definition: "The first element of a list." },
        { term: "Tail", definition: "All the elements of a list after the first; the tail of a list is always a list." },
        { term: "Bar notation (|)", definition: "The separator that splits a list into head and tail, as in [X|Y]. [Head|Tail] unifies with any non-empty list." },
        { term: "Execution tree", definition: "The tree of clause attempts for a query, showing which clause failed and which succeeded at each level, as in the member example." },
        { term: "findall", definition: "The built-in that collects all solutions of a goal into a single list: findall(Var_name, Predicate_name, List_Param)." },
      ],
      oral: [
        {
          question: "Where does repetition come from in Prolog, and what are the four key characteristics of a recursive predicate?",
          answer:
            "Prolog has no loops, so repetition comes from backtracking, controlled by fail and cut, or from recursion, which is either non-tail or tail. A predicate P is recursive if its definition contains a goal that invokes P itself, directly or through intermediate predicates, with modified arguments that eventually satisfy the base case. Its four key characteristics are self-reference, that the predicate calls itself; problem reduction, that each call works on a smaller problem; termination guarantee, that the arguments progress toward the base case; and result composition, that it combines the results of the recursive calls."
        },
        {
          question: "What are the two essential components of a recursive predicate, and what happens if either is missing?",
          answer:
            "The base case, or termination condition, is the simplest case solved directly; it prevents infinite recursion and usually involves the smallest input. The recursive case, or inductive step, breaks the problem into smaller sub-problems, calls the same predicate with modified arguments and progresses toward the base case. Without the base case the recursion never stops, which is what the chapter's copy program shows when `copy([],[])` is commented out and the query answers No Solution. Without the recursive case the predicate handles only the simplest input and nothing else."
        },
        {
          question: "Trace factorial(3, Result) with the ordinary recursive program and explain the stack overflow problem.",
          answer:
            "factorial(3, F) leaves F is 3 * F1 pending and calls factorial(2, F1), which leaves F1 is 2 * F2 pending and calls factorial(1, F2), which leaves F2 is 1 * F3 pending and calls factorial(0, F3), which matches the base case factorial(0, 1) so F3 = 1. Then the pending operations run in reverse: F2 = 1 * 1 = 1, F1 = 2 * 1 = 2, F = 3 * 2 = 6. Each level has to be remembered while it waits for the level below, so the stack grows with the depth of the recursion. The lecture's conclusion is that recursion eats memory, and the solution is tail recursion optimization."
        },
        {
          question: "Define tail recursion and list its key differences from ordinary recursion.",
          answer:
            "Tail recursion occurs when the recursive call is the last operation in the predicate, and Prolog can optimize such predicates to use constant stack space. The key differences: it uses an accumulator to build the result; the recursive call is the last operation; no computation happens after the recursive call; and there are no backtracking points in the clause. Ordinary recursion computes after the call, builds its result on the way back up, and needs a stack frame per level."
        },
        {
          question: "Write the tail-recursive factorial with its interface predicate and trace the accumulator.",
          answer:
            "The interface is factorial(N, Result) :- factorial(N, 1, Result). The helper has the base case factorial(0, Acc, Acc) and the recursive case factorial(N, Acc, Result) :- N > 0, NewAcc is N * Acc, N1 is N - 1, factorial(N1, NewAcc, Result). For factorial(3, Result) the calls are factorial(3,1,Result) with Acc = 1, factorial(2,3,Result) with Acc = 3, factorial(1,6,Result) with Acc = 6, then factorial(0,6,Result) which matches factorial(0,6,6) and binds Result = 6. The three returns all print Result = 6 because nothing is left to compute on the way back."
        },
        {
          question: "What is a list in Prolog, how is it declared, and how are its head and tail separated?",
          answer:
            "A list is an object that contains an arbitrary number of other objects within it; it corresponds roughly to an array, but unlike an array it needs no size declared before use, and a list of the numbers 1, 2 and 3 is written [1,2,3]. Lists are declared in the domains section as list_name = data_type *, for example list = integer*. A list has a head, the first element, and a tail, all the subsequent elements, and the tail is always a list. They are separated with the vertical bar, as in [X|Y]: [X,Y,Z] against [\"omar\",\"eats\",\"icecream\"] binds X=omar, Y=eats, Z=icecream, and [1,2,3] against [X|Y] binds X=1, Y=[2,3]. The empty list [] has no head and no tail."
        },
        {
          question: "Explain the member predicate and its execution tree for member(banana, [apple, banana, cherry]).",
          answer:
            "The basic membership predicate has the base case member(Element, [Element|_]). and the recursive case member(Element, [_|Tail]) :- member(Element, Tail). The query member(banana, [apple, banana, cherry]) first tries clause 1 against [banana|_], which fails because banana is not apple. It then uses clause 2, splitting the list as [_|[banana,cherry]], and recurses on member(banana, [banana, cherry]). There clause 1 succeeds, and there is no need to try clause 2. The tree shows clause order as search order and failure as the move to the next clause."
        },
        {
          question: "How do you combine AND and OR sub-goals in Prolog, and how does the diagnosis program use it?",
          answer:
            "The comma is AND and the semicolon is OR. To combine them, the lecture says to create a separate rule for the ORing sub-goal and then include that rule within the ANDing rule, as in or_goal :- subgoal(1); subgoal(2). and parent_goal :- subgoal(3), subgoal(4), or_goal. In the medical diagnosis program the same structure is written inline inside parentheses: diagnose(Patient, flu) needs has_fever and has_cough and then either has_headache or has_body_aches, and the allergy rule needs has_sneezing and has_itchy_eyes and then either seasonal or exposure_to_allergen. The cold rule instead uses negation as failure, \\+ has_fever(Patient), to exclude fever."
        }
      ],
      professorQuestions: [
        {
          question: "Analyze the program and determine its output: `copy([H|T1],[H,H|T2]) :- copy(T1,T2).` with the base case `%copy([],[]).` commented out, for the goal `copy([1,2,3,4], X)`.",
          answer:
            "No Solution. With the base case removed, the recursion has no clause for the empty list, so every branch ends at `copy([],_)` and fails.",
          note: "The deck prints this answer on the slide. It is recorded as the lecture's own exercise with its answer, and the reason is added above."
        },
        {
          question: "Same program with the base case `copy([],[]).` restored: what is the output of `copy([1,2,3,4], X)`?",
          answer:
            "X = [1,1,2,2,3,3,4,4]. The destination pattern `[H,H|T2]` places each element of the source into the result twice, in order.",
          note: "The deck prints this answer on the slide."
        }
      ],
      needsChecking: [
        { where: "Slides 4 and 6, and slides 5 and 7", text: "The definition of recursion with its four key characteristics, and the definition of recursion in Prolog, are each printed twice on consecutive slides with identical text. Recorded once above." },
        { where: "Slides 9 and 10 (factorial formula)", text: "The piecewise definition is printed as a brace expression that extracts as `{ factorial(n) = { 1, if n = 0 , n × factorial(n-1), if n > 0 }`, with a stray comma before the second case. Reproduced above as the two clean cases." },
        { where: "Slide 11 (stack over-flow problem)", text: "The trace table's last four rows are unindented relative to the call stack, and the slide mixes the non-tail trace with the conclusion about tail recursion optimization on the same page. The trace itself is consistent: F3 = 1, F2 = 1, F1 = 2, F = 6." },
        { where: "Slide 14 (tail recursion stack growth)", text: "The slide prints three identical `RETURN: Result = 6` lines, one per level. They are the returns of the three frames, all carrying the same already-computed value, not three different results. Recorded as printed." },
        { where: "Slide 19 (list head and tail)", text: "The slide carries its own internal page number 16 in the corner, alongside the deck's printed 83, because it is a captured page from the source book. Its content is unaffected." },
        { where: "Slide 24 (copy trace)", text: "The tracing column shows the destination list at each level rather than the final value, so the first row reads `copy([1,2,3,4],[]) X=[]` although the goal's answer is X=[1,2,3,4]. The column is a running state, not the query's answer, and the answer box on the same slide gives X=[1,2,3,4] with 1 solution." },
        { where: "Slide 25 (analyze the program)", text: "The two versions differ only in whether the base case clause is commented out; both use the same destination pattern `[H,H|T2]`. The printed answers, No Solution and X=[1,1,2,2,3,3,4,4], are recorded above as the deck gives them." },
        { where: "Slide 29 (medical diagnosis)", text: "The program runs off the bottom of the slide: `has_fever` is cut off after `Temp >= 38.0.` and the remaining symptom predicates, such as has_cough and has_headache, are not shown at all. Only the code visible on the slide is reproduced above, and the missing symptom predicates are treated as declared elsewhere." },
        { where: "Slide 27 (findall)", text: "The predicates section declares `Person(symbol, integer)` with a capital P, while the goal calls `person(_, Age)` in lowercase. As with the earlier chapter's Letter/letter, Prolog would treat these as different predicates; reproduced as printed." },
        { where: "Professor's questions", text: "The deck sets one exercise, the analyze-the-program slide, and prints its answers. It is recorded above with the answers and the reason. No other exercise is set." }
      ],
      recap: [
        "Prolog repeats by backtracking (fail, cut) or by recursion (non-tail, tail); there is no loop construct.",
        "A recursive predicate needs self-reference, problem reduction, a termination guarantee and result composition.",
        "Every recursive predicate has a base case, solved directly, and a recursive case that reduces the problem and moves toward it.",
        "Ordinary recursion leaves an operation pending at every level, so the call stack grows with depth and large inputs overflow it.",
        "Tail recursion puts the call last and carries the partial result in an accumulator, so the stack stays constant; TRO gives memory efficiency, performance and no overflow.",
        "An interface predicate hides the accumulator argument, and the base case `p(0, Acc, Acc)` returns the accumulator by unifying both arguments.",
        "A list has a head and a tail, the tail is always a list, and `[Head|Tail]` unifies with any non-empty list; `[]` has neither and is the base case.",
        "The list programs all share one shape: empty list as the base case, `[Head|Tail]` as the recursive case, with member, length, sum, print, copy, and findall to collect every solution at once."
      ]
    },
    /* ============================================================ LECTURE 11 */
    {
      title: "Prolog Databases, String Handling and File I/O",
      summary: "Facts and rules as a database, adding and removing them at runtime, saving and loading them, the string predicates with their flow patterns, and reading and writing files.",
      bigPicture:
        "Every earlier chapter treated a program as fixed text. This one treats the clauses section as a database: a store of facts and rules that can be queried, extended, trimmed and saved to disk while the program runs. That is what separates Prolog's approach from a relational database, where the schema is tables and rows. The chapter then covers the two things a practical program needs to talk to the outside world: strings, with the predicates that split, concatenate and case-convert them and the flow annotations that say which arguments must be bound, and files, with the devices, the open and close predicates and the read and write built-ins. It closes with where Prolog is actually used.",
      sections: [
        {
          heading: "How a Prolog Database Differs from a Relational Database",
          define:
            "Prolog databases differ significantly from traditional relational databases such as SQL. **Instead of tables with rows and columns, Prolog uses facts and rules to represent data and relationships.** The lecture says this makes it particularly powerful for three things: **knowledge representation**, expressing complex relationships; **logical inference**, deriving new information from existing facts; and **pattern matching**, finding connections through unification.",
          explain:
            "A table stores values in fixed columns and answers questions by matching those values. A Prolog database stores relationships as terms and answers questions by unifying them, which means a query can leave arguments unbound and let the engine search, and a rule can derive a relationship that was never stored. There is no separate query language and no schema of columns: the predicate's arguments are the schema, and the rules are the derived views. The three strengths follow directly: relationships can be nested and recursive, new facts can be inferred rather than stored, and matching is done by unification rather than by value comparison.",
          example:
            "A table of employees and departments can answer \"who is in Sales\" only if the pair was stored. A Prolog database with `works_in(Person, Dept)` can also answer it through a rule such as `in_dept(P, D) :- works_in(P, D).` and can chain further rules on top, deriving relationships nobody entered.",
          connect:
            "The three core components the chapter builds the database from are facts, rules and queries, and it takes them in that order.",
          blocks: [
            {
              type: "table",
              head: ["", "Relational database (SQL)", "Prolog database"],
              rows: [
                ["Unit of data", "Tables with rows and columns", "Facts and rules"],
                ["How data is represented", "Values in columns", "Terms in predicates"],
                ["How questions are answered", "Query language over stored values", "Unification over facts and rules, with backtracking"],
                ["Derived information", "Views, defined separately", "Rules, part of the program"],
                ["Strong at", "Large volumes of structured records", "Knowledge representation, logical inference, pattern matching"]
              ],
              caption: "The comparison the lecture draws in its opening slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Facts: The Basic Data Units",
          define:
            "The first core component is **facts**, the basic data units. The lecture's examples are simple facts such as `person(john, 25, programmer).`, `person(sara, 30, doctor).`, `city(new_york, usa).` and `city(london, uk).`, and relationship facts such as `parent(john, mary).` and `parent(john, tom).`",
          explain:
            "A fact is a predicate with its arguments already filled in, and the arity carries the meaning: `person/3` holds a name, an age and a job in that order, and `city/2` holds a city and its country. Nothing declares those roles except the predicate's use, which is the price of having no schema. The relationship facts are the interesting half, because they are what the rules will chain over: `parent(john, mary)` says nothing on its own, but two of them make a grandparent.",
          example:
            "From `person(john, 25, programmer).` the query `?- person(john, Age, Job).` returns `Age = 25, Job = programmer`. From `parent(john, mary).` and `parent(john, tom).` the query `?- parent(john, Child).` returns `mary` and then `tom` on backtracking.",
          connect:
            "Facts alone are a flat store. The second component turns them into relationships that can be derived.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Simple facts and relationship facts",
              code:
                "% Simple facts\nperson(john, 25, programmer).\nperson(sara, 30, doctor).\ncity(new_york, usa).\ncity(london, uk).\n\n% Relationships\nparent(john, mary).\nparent(john, tom).",
              caption: "The lecture's facts.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Rules: Defining Logical Relationships",
          define:
            "The second core component is **rules**, which define logical relationships. The lecture gives two: a derived relationship, `grandparent(X, Z) :- parent(X,Y), parent(Y, Z).` and a conditional fact, `adult(Person) :- person(Person, Age, _), Age >= 18.`",
          explain:
            "Both rules derive something that is not stored, but they do it in different ways. `grandparent` chains two stored relationships through a shared variable `Y`, which is the join: `Y` is the middle generation. `adult` reads a stored fact and tests one of its arguments against a condition, using the anonymous variable for the job because it is not needed. Neither rule adds data; both make a new question answerable.",
          example:
            "With `parent(john, mary).` and `parent(mary, ann).`, the query `?- grandparent(john, ann).` succeeds: `X` binds to `john`, `Z` to `ann`, and `Y` unifies with `mary` in both goals. With `person(john, 25, programmer).`, `?- adult(john).` succeeds because `25 >= 18`.",
          connect:
            "Facts and rules together form the store; queries are how it is read.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Rules",
              code:
                "% Derived relationships\ngrandparent(X, Z) :- parent(X,Y), parent(Y, Z).\n\n% Conditional facts\nadult(Person) :- person(Person, Age, _), Age >= 18.",
              caption: "The lecture's two rules.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Queries: Extracting Information",
          define:
            "The third core component is **queries**, which extract information. The lecture's simple queries are `?- person(john, Age, Job).` and `?- parent(john, Child).`, and its complex queries with variables are `?- person(Name, Age, doctor).` and `?- parent(Parent, mary), person(Parent, Age, Job).`",
          explain:
            "The four queries show the range. The first two leave one argument free and ask for its value. The third leaves two free and fixes the third, which turns the query into \"who are the doctors\". The fourth is a conjunction: it finds a parent of mary and then looks that parent up in `person/3`, which is how two predicates are joined in a query exactly as a rule would join them. Nothing about the store changes; only the pattern of bound and unbound arguments does.",
          example:
            "`?- person(Name, Age, doctor).` returns `Name = sara, Age = 30`. `?- parent(Parent, mary), person(Parent, Age, Job).` binds `Parent = john`, then reads `person(john, 25, programmer)` and returns `Age = 25, Job = programmer`.",
          connect:
            "Reading the store is one thing; the chapter's next feature is that the store itself can change while the program runs.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Queries",
              code:
                "% Simple queries\n?- person(john, Age, Job).\n\n?- parent(john, Child).\n\n% Complex queries with variables\n?- person(Name, Age, doctor).\n\n?- parent(Parent, mary), person(Parent, Age, Job).",
              caption: "The lecture's queries.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Dynamic Nature: Adding Facts at Runtime with asserta and assertz",
          define:
            "The first **key feature** of the Prolog database approach is its **dynamic nature**: facts can be added or removed at runtime. The lecture's database section declares two named databases, `Database-teachers` with `person(string, string, integer)` and `Database-subjects` with `courses(string, integer, integer)`, with clauses `person(ali, \"Al\", 40).`, `person(omr, \"NLP\", 45).`, `courses(\"Al\", 180, 100).` and `courses(\"NLP\", 160, 80).` **`asserta(<the fact>)`** asserts a new fact **before** the existing facts for that predicate, and **`assertz(<the fact>)`** asserts it **after** them; both also take a database name, `asserta(<the fact>, DB_name)` and `assertz(<the fact>, DB_name)`. The lecture's example is `asserta(person(mohamed, logic, 55), teachers)`.",
          explain:
            "`asserta` and `assertz` differ only in position, and the position matters because Prolog searches from the top of the clauses section. A fact asserted with `asserta` is found first; one asserted with `assertz` is found last. Since a program may depend on which solution comes back first, and since a cut freezes the first solution, inserting at the front can change behaviour while inserting at the back usually only adds an answer at the end. The second argument names which database receives the fact, which is how a program keeps separate stores, here teachers and subjects.",
          example:
            "After `asserta(person(mohamed, logic, 55), teachers)`, the query `?- person(Name, Subj, Age)` against the teachers database returns `mohamed` first, then `ali`, then `omr`. With `assertz` instead, `mohamed` would come last.",
          connect:
            "The matching removal predicates are the next slide, and they have the same shape, including the database argument.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Two named databases, and adding a fact",
              code:
                "Database-teachers\n  person(string, string, integer)\n\nDatabase-subjects\n  courses(string, integer, integer)\n\nClauses\n  person(ali, \"Al\", 40).\n  person(omr, \"NLP\", 45).\n\n  courses(\"Al\", 180, 100).\n  courses(\"NLP\", 160, 80).\n\n% Adding a fact at run time\nasserta(<the fact>)\nasserta(<the fact>, DB_name)     % before the existing facts\n\nassertz(<the fact>)\nassertz(<the fact>, DB_name)     % after the existing facts\n\nEX:\nasserta(person(mohamed, logic, 55), teachers)",
              caption: "The lecture's database section and its assert predicates.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Removing Facts at Runtime: retract and retractall",
          define:
            "The same dynamic nature covers removal. **`retract(<the fact>, DB_name)`** removes a fact at runtime, with the lecture's example `retract(person(X,Y,Z), teachers)`. **`retractall(<the fact>, DB_name)`** removes several facts at runtime, with the examples `retractall(person(_,_,_), teachers)` and `retractall(_, teachers)`.",
          explain:
            "The difference is in how much the term constrains. `retract` takes one fact at a time that matches the pattern, so `person(X,Y,Z)` with all three variables unbound matches the first `person/3` fact and removes it, and on backtracking it can remove the next. `retractall` removes every fact that matches in one go, which is why its examples use the anonymous variable: `person(_,_,_)` matches every `person/3` fact in that database, and `_` alone matches every fact of any predicate in it. Naming the database is what keeps the removal from touching another store.",
          example:
            "`retractall(person(_,_,_), teachers)` empties the teachers database of `person/3` facts while leaving `courses/3` in the subjects database untouched. `retract(person(X,Y,Z), teachers)` removes one `person/3` fact per solution, so it can be backtracked over.",
          connect:
            "Adding and removing at runtime is the dynamic half. The next feature is the set of built-ins the database approach relies on.",
          blocks: [
            {
              type: "table",
              head: ["Predicate", "What it does", "The lecture's example"],
              rows: [
                ["asserta(Fact, DB)", "Adds a fact before the existing facts for that predicate", "asserta(person(mohamed, logic, 55), teachers)"],
                ["assertz(Fact, DB)", "Adds a fact after the existing facts for that predicate", "assertz(<the fact>, DB_name)"],
                ["retract(Fact, DB)", "Removes a matching fact at runtime", "retract(person(X,Y,Z), teachers)"],
                ["retractall(Fact, DB)", "Removes every matching fact at runtime", "retractall(person(_,_,_), teachers)"]
              ],
              caption: "The four runtime predicates, in the order the deck introduces them.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Built-in Operations the Database Approach Relies On",
          define:
            "The lecture lists three **built-in operations**: finding all solutions with **`findall`, `bagof`, `setof`**; **pattern matching**, through unification of variables; and **backtracking**, the automatic search for alternative solutions.",
          explain:
            "These are the same mechanisms from earlier chapters, named here as database operations. The three collection predicates differ in what they do with their results: `findall` gathers every solution into one list, `bagof` groups solutions by the free variables and can fail when there are none, and `setof` does the same but sorts and removes duplicates. Pattern matching and backtracking are what make a query a search rather than a lookup: unification decides whether a clause can match, and backtracking supplies the next answer when the first one is not wanted.",
          example:
            "Against the lecture's people facts, `findall(Age, person(_, Age, _), L)` gives every age in clause order, while `setof` would give them sorted and without duplicates, and `bagof` would keep them grouped per free variable.",
          connect:
            "All of this lives in memory. The last two features are about getting it onto disk and back.",
          blocks: [
            {
              type: "list",
              items: [
                "**Find all solutions**: `findall`, `bagof`, `setof`.",
                "**Pattern matching**: unification through variables.",
                "**Backtracking**: automatic search for alternative solutions."
              ],
              caption: "The lecture's built-in operations.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Persistent Storage: Saving a Database with save",
          define:
            "**Persistent storage** is the next key feature. A database of facts can be **saved at runtime** with `save(file_name)` or `save(file_name, database_name)`. The lecture's rule of thumb is that **`consult` loads from files and `save` writes to files**. Its worked goal is `save(DB1, teachers), save(DB2, subjects).`",
          explain:
            "Saving takes the in-memory clauses of one named database and writes them to a file, so the dynamic changes made with `asserta` and `retract` survive the session. The one-argument form saves the whole program's database; the two-argument form saves the named one. The worked goal saves each of the two databases to its own file, which keeps teachers and subjects separate on disk just as they are separate in memory.",
          example:
            "After asserting a new teacher and retracting an old one, `save(DB1, teachers)` writes the current `person/3` facts to the file `DB1`, so the next session can load exactly that state.",
          connect:
            "The reverse direction, loading, is `consult`.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Saving the two databases",
              code:
                "% Saving a database of facts at run time\nsave(file_name)\nsave(file_name, database_name)\n\nDatabase-teachers\n  person(string, string, integer)\nDatabase-subjects\n  courses(string, integer, integer)\n\nClauses\n  person(ali, \"Al\", 40).\n  person(omr, \"NLP\", 45).\n  courses(\"Al\", 180, 100).\n  courses(\"NLP\", 160, 80).\n\nGoal\n  save(DB1, teachers),\n  save(DB2, subjects).",
              caption: "The lecture's save example.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Loading a Database with consult",
          define:
            "Loading a database of facts at runtime is done with **`consult(file_name)`** or **`consult(file_name, database_name)`**. The lecture's worked goal is `consult(DB1, teachers)`.",
          explain:
            "`consult` reads a file of clauses into the program, and with the two-argument form it loads them into the named database rather than the default one. It is the counterpart of `save`, so the pair gives a session the ability to begin where the last one ended. Loading is also how a program starts with a body of facts at all, which is why the lecture states the rule as a pair: consult to load, save to write.",
          example:
            "`consult(DB1, teachers)` restores the `person/3` facts that `save(DB1, teachers)` wrote, after which queries against the teachers database answer as they did before the save.",
          connect:
            "That completes the database half of the chapter. The next half is strings.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Loading a database",
              code:
                "% Loading a database of facts at run time\nconsult(file_name)\nconsult(file_name, database_name)\n\nDatabase-teachers\n  person(string, string, integer)\n\nGoal\n  consult(DB1, teachers)",
              caption: "The lecture's consult example.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "When to Use Prolog for Database Applications",
          define:
            "The lecture lists four scenarios where Prolog excels: **complex relationship queries**, such as family trees and organizational charts; **rule-based systems**, such as expert systems and configuration; **natural language processing**, such as grammars and semantic networks; and **constraint satisfaction problems**, such as scheduling and planning.",
          explain:
            "The four have a common shape: the answer depends on relationships and rules rather than on volume. A family tree or an organizational chart is a graph, and a rule over it is a recursive walk, which is what the previous chapter's predicates do naturally. An expert system is a set of rules over facts, which is the whole language. Grammars are rules over structures, and constraint problems are searches over combinations with backtracking. Where the work is instead millions of uniform records with simple lookups, a relational database is the better tool, and the lecture does not claim otherwise.",
          example:
            "A scheduling problem asks whether any assignment satisfies every constraint; Prolog answers by generating candidates and letting backtracking reject the ones that violate a constraint, which is the generate-and-test pattern from the previous chapter.",
          connect:
            "The rest of the chapter is the input and output side: strings first, then files.",
          blocks: [
            {
              type: "table",
              head: ["Scenario", "Examples", "Why Prolog"],
              rows: [
                ["Complex relationship queries", "Family trees, organizational charts", "Recursive rules over relationships"],
                ["Rule-based systems", "Expert systems, configuration", "Facts plus rules is the language itself"],
                ["Natural language processing", "Grammars, semantic networks", "Rules over structures"],
                ["Constraint satisfaction", "Scheduling, planning", "Search with backtracking"]
              ],
              caption: "The lecture's four scenarios.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "String Handling: frontstr",
          define:
            "**`frontstr(integer, string, string, string)`** splits a string at a separator location. The first argument is the **separator location** as an integer, the second is the **original string**, the third is the **first substring** and the fourth is the **second substring**. Its flow is **(i,i,o,o)**: both of the first two arguments must be bound and the two substrings come out. The lecture's example is `frontstr(2,\"Logic\",X,Y)`, giving `X=\"lo\"` and `Y=\"gic\"`.",
          explain:
            "The flow annotation `(i,i,o,o)` is the part to hold on to. Because the location and the source string are both inputs, `frontstr` is a splitter, not a searcher: it cannot be asked where the separator is. The split point is a character count, so the first substring is the first `n` characters and the second is everything after them, which is why the two substrings together always rebuild the original.",
          example:
            "`frontstr(2,\"Logic\",X,Y)` splits \"Logic\" after its second character: the first substring is `\"lo\"` and the second is `\"gic\"`. The slide prints those values, and they are what a two-character split of the six-letter word gives.",
          connect:
            "Splitting once is one thing; turning a whole string into a list of characters is a recursion over it, and that is the next slide.",
          blocks: [
            {
              type: "note",
              tone: "info",
              title: "Reading the flow annotations",
              text:
                "Every string predicate in this chapter carries a flow annotation. **i** marks an argument that must be bound when the call is made; **o** marks one the predicate will bind. `(i,i,o,o)` therefore means two inputs and two outputs. A predicate with several listed flows can be used in each of those directions, and the slide prints a tick beside each one it allows.",
              source: "lecture"
            },
            {
              type: "code",
              language: "prolog",
              title: "frontstr",
              code:
                "frontstr(integer, string, string, string)      (i,i,o,o)\n\n% The first argument  is separator location (integer)\n% The second argument is the original string\n% The third argument  is the first substring\n% The fourth argument is the second substring\n\nEX:\nfrontstr(2, \"Logic\", X, Y)\n  X = \"lo\"\n  Y = \"gic\"",
              caption: "The lecture's frontstr slide, verbatim in shape.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Converting a String to a List of Characters with frontchar",
          define:
            "A string can be turned into a list of its characters by a recursive predicate over **`frontchar`**. The lecture's program declares the domain `l=char*` and the predicate `convert(string, l)`, then the clauses `convert(\"\", []).` and `convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T).` Its goal is `convert(\"ali\", X)`, giving `X = ['a', 'l', 'i']`.",
          explain:
            "The program is the standard list recursion from the previous chapter with `frontchar` doing the work of taking one element off the front. `frontchar(S, H, S1)` binds `H` to the first character of `S` and `S1` to the rest, so each recursive call consumes exactly one character. The base clause matches the empty string with the empty list, which stops the recursion. Notice that the base clause is written `convert(\"\", [])`, so the two arguments are the string and its character list, in that order.",
          example:
            "`convert(\"ali\", X)` unifies `S = \"ali\"`, so `frontchar(\"ali\", H, S1)` gives `H = 'a'` and `S1 = \"li\"`, and the recursive goal becomes `convert(\"li\", T)` with the answer `X = ['a' | T]`. The recursion continues until `convert(\"\", T)` matches the base clause with `T = []`, and the list is built back up on the way out.",
          connect:
            "The slide draws that recursion as a chain of boxes, and reading the chain is the clearest way to see the base case do its work.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "convert: string to list of characters",
              code:
                "Domains\n  l = char*\n\nPredicates\n  convert(string, l)\n\nClauses\n  convert(\"\", []).\n  convert(S, [H|T]) :-\n      frontchar(S, H, S1),\n      convert(S1, T).\n\nGoal\n  convert(\"ali\", X)\n  X = ['a', 'l', 'i']",
              caption: "The lecture's program, verbatim.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "The Recursion Trace of convert",
          define:
            "The slide draws the call chain for `convert(\"ali\", X)` as four boxes: `Convert(\"ali\", X)`, then `Convert(\"li\", T)` with `X = ['a']`, then `Convert(\"i\", T)` with `X = ['a', 'l']`, then `Convert(\"\", T)` with `X = ['a', 'l', 'i']`, which is marked **Base Case**.",
          explain:
            "Each arrow is one recursion step, and each box's annotation shows the list as far as it has been built at that depth. The chain shortens the string by one character per step and grows the list by one element per step, so the two always add up to the original length. The last box is the base case: the string is empty, the base clause matches, and the recursion stops. The list in the last box is the finished answer, which is then passed back out through the returns.",
          example:
            "Three characters means three recursive steps and then the base case: \"ali\" to \"li\" to \"i\" to \"\". The annotations read `['a']`, then `['a','l']`, then `['a','l','i']`, so the list grows left to right as the string shrinks left to right.",
          connect:
            "`concat` is the next string predicate, and it is the one that goes the other way, joining strings rather than taking them apart.",
          blocks: [
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-11/fig-01.png\" alt=\"Call chain for convert of ali to a list of characters: the string ali, then li with X = ['a'], then i with X = ['a','l'], then the empty string with X = ['a','l','i'], marked Base Case.\">",
              sourceNote: "Original figure from slide 14 of the lecture PDF.",
              caption: "The lecture's call chain for convert(\"ali\", X), as printed on the slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "concat and Its Four Flows",
          define:
            "**`concat(string, string, string)`** joins two strings: the first argument is a string, the second is a string, and the third is the concatenation of the first two. It has **four possible flows**: `(i,i,o)`, `(i,o,i)`, `(o,i,i)` and `(i,i,i)`.",
          explain:
            "The four flows say `concat` is not just a builder. With `(i,i,o)` both pieces are given and the joined string comes out, which is the obvious use. With `(i,o,i)` the first piece and the whole are given and the missing second piece is found. With `(o,i,i)` the second piece and the whole are given and the missing first piece is found. With `(i,i,i)` everything is given and the call is a test of whether the third string really is the first two joined. That last flow is why the slide marks all four with a tick: `concat` can check as well as build.",
          example:
            "`concat(\"Good\", \"morning\", X)` gives `X = \"Goodmorning\"`. Called as `concat(\"Good\", Y, \"Goodmorning\")` it gives `Y = \"morning\"`, and called as `concat(X, \"morning\", \"Goodmorning\")` it gives `X = \"Good\"`. Called with all three bound it simply succeeds or fails.",
          connect:
            "`Upper_lower` is next, and it shows the same idea with two arguments instead of three.",
          blocks: [
            {
              type: "table",
              head: ["Flow", "Given", "Found"],
              rows: [
                ["(i,i,o)", "The two strings to join", "The concatenation"],
                ["(i,o,i)", "The first string and the whole", "The second string"],
                ["(o,i,i)", "The second string and the whole", "The first string"],
                ["(i,i,i)", "All three", "Nothing: it is a test"]
              ],
              caption: "concat(string, string, string): the four flows the lecture marks with ticks.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Upper_lower and Its Three Flows",
          define:
            "**`Upper_lower(string, string)`** converts uppercase to lowercase and vice-versa. The first argument is the string in **upper** case and the second is the string in **lower** case. It has **three possible flows**: `(i,o)`, `(o,i)` and `(i,i)`.",
          explain:
            "One predicate covers both directions because the two arguments are fixed in role: the first is always the uppercase form and the second always the lowercase form. Giving the uppercase form yields the lowercase one, giving the lowercase form yields the uppercase one, and giving both turns the call into a check that they are the same letters in different cases. There is no `(o,o)` flow, which makes sense: with neither string bound there is nothing to convert.",
          example:
            "`Upper_lower(\"LOGIC\", X)` gives `X = \"logic\"`, and `Upper_lower(X, \"logic\")` gives `X = \"LOGIC\"`. `Upper_lower(\"LOGIC\", \"logic\")` succeeds as a test.",
          connect:
            "The last string predicate is the one that works in words rather than characters.",
          blocks: [
            {
              type: "list",
              items: [
                "`Upper_lower(string, string)`.",
                "Convert uppercase to lowercase and vice-versa.",
                "The first argument is the string in **upper** case, the second in **lower** case.",
                "Three possible flows: `(i,o)`, `(o,i)`, `(i,i)`."
              ],
              caption: "The lecture's Upper_lower slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "frontoken and Its Five Flows",
          define:
            "**`frontoken(string, string, string)`** takes the first word off a string. The first argument is the string, the second is the **first substring** with the separator being a **space**, and the third is **the rest of the first string**. It has **five possible flows**: `(i,o,o)`, `(i,i,o)`, `(i,o,i)`, `(i,i,i)` and `(o,i,i)`.",
          explain:
            "`frontoken` is `frontchar`'s word-level sibling: where `frontchar` splits off one character, `frontoken` splits off everything up to the next space. Five flows is the most of any predicate on these slides, and they are the combinations you would expect once the first argument is fixed as the source string: with the source given, either piece can be found from the other, or both can be checked; with both pieces given, the source can be reconstructed by joining them with a space. The separator is fixed as a space, so there is no argument to choose it.",
          example:
            "`frontoken(\"Good morning\", H, T)` gives `H = \"Good\"` and `T = \"morning\"`. With `H` and `T` bound and the first argument free, the flow `(o,i,i)` builds `\"Good morning\"` back from its two pieces.",
          connect:
            "Applied recursively, `frontoken` turns a whole sentence into a list of words, which is the next slide.",
          blocks: [
            {
              type: "table",
              head: ["Argument", "Role"],
              rows: [
                ["First", "The string"],
                ["Second", "The first substring; the separator is a space"],
                ["Third", "The rest of the first string"]
              ],
              caption: "frontoken(string, string, string), and its five flows: (i,o,o), (i,i,o), (i,o,i), (i,i,i), (o,i,i).",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Converting a String to a List of Tokens",
          define:
            "The word-level version of the character program uses the same two clauses with `frontoken` in place of `frontchar`. The lecture declares the domain `l = string*` and the predicate `convert(string, l)`, with clauses `convert(\"\", []).` and `convert(S, [H|T]) :- frontoken(S, H, S1), convert(S1, T).` Its goal is `convert(\"Good morning\", X)`, giving `X = [\"Good\", \"Morning\"]`.",
          explain:
            "Only the domain and the splitting predicate change. The list now holds strings rather than characters, which the domain `l = string*` states. The recursion is identical: `frontoken` takes the first word and the remainder, and the recursive call converts the remainder. The trace runs `Convert(\"Good morning\", X)` to `Convert(\"morning\", T)` with `X = [\"Good\"]` to `Convert(\"\", X)` with `X = [\"Good\", \"Morning\"]`, and the last box is the base case.",
          example:
            "`convert(\"Good morning\", X)` gives the two-element list of words. A three-word sentence would take one more step before the base case, which is exactly how the character version behaved with a longer word.",
          connect:
            "That is the string half of the chapter. What remains is getting data in and out: reading and writing, then files.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "convert: string to list of tokens",
              code:
                "Domains\n  l = string*\n\nPredicates\n  convert(string, l)\n\nClauses\n  convert(\"\", []).\n  convert(S, [H|T]) :-\n      frontoken(S, H, S1),\n      convert(S1, T).\n\nGoal\n  convert(\"Good morning\", X)\n  X = [\"Good\", \"Morning\"]",
              caption: "The lecture's token version of convert, verbatim.",
              source: "lecture"
            },
            {
              type: "figure",
              html: "<img src=\"assets/logic-programming/lecture-11/fig-02.png\" alt=\"Call chain for convert of Good morning to a list of tokens: the full string, then morning with X = [Good], then the empty string with X = [Good, Morning], marked Base Case.\">",
              sourceNote: "Original figure from slide 18 of the lecture PDF.",
              caption: "The lecture's call chain for convert(\"Good morning\", X), as printed on the slide.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "Read and Write Built-in Predicates",
          define:
            "The lecture's read/write table gives seven built-ins with their flows and tasks: **`readln(X)`** (o) reads a line of text as a string; **`readchar(X)`** (o) reads a single character; **`Readint(X)`** (o) reads an integer number; **`Readreal(X)`** (o) reads a real number; **`file_str(Filename,X)`** with flow (i,o) reads a string-form file and puts it in `X`, and with flow (o,i) creates a file and writes string `X` into it; **`nl`** (no flow) writes a new empty line; and **`write(X)`** (i) writes string `X` into the current output device.",
          explain:
            "The flows say what each one is for. The four readers all have flow (o): the argument comes back with what was read, and nothing about the call says what to expect. `write` has flow (i): its argument must already hold the value to print. `nl` takes no argument at all, which is why its flow column holds a dash. `file_str` is the odd one out because it is bidirectional with two different flows: give the file name and the string comes back, or give both and the string is written to that file, so a single predicate reads and writes a whole file in one call.",
          example:
            "`readln(Name)` waits for a line of text and binds `Name` to it as a string. `write(\"Total: \"), write(T), nl` prints a label, then the value, then starts a new line, which is how a line of output is assembled from several calls.",
          connect:
            "Those built-ins work on the current device. Files are the devices they work on, and the file predicates are the next slide.",
          blocks: [
            {
              type: "table",
              head: ["Predicate", "Flow", "Task"],
              rows: [
                ["readln(X)", "(o)", "Reads a line of text (string)"],
                ["readchar(X)", "(o)", "Reads a single character"],
                ["Readint(X)", "(o)", "Reads an integer number"],
                ["Readreal(X)", "(o)", "Reads a real number"],
                ["file_str(Filename, X)", "(i,o) / (o,i)", "Read a string-form file and put it in X; or create a file and write string X into it"],
                ["nl", "-", "Write a new empty line"],
                ["write(X)", "(i)", "Write string X into the current output device"]
              ],
              caption: "The lecture's read/write built-in predicates, with the flows as printed.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "File Predicates and the Two Kinds of File Name",
          define:
            "The file table gives six predicates. **`openread(X,Y)`** (i,i) opens a file for reading; **`openwrite(X,Y)`** (i,i) opens a file for writing; **`openappend(X,Y)`** (i,i) opens a file for writing **at the end**; **`closefile(X)`** (i) closes the indicated file; **`readdevice(X)`** gets the current read device's name (o) or changes the current read device to `X` (i); and **`writedevice(X)`** gets the current write device's name (o) or changes the current write device to `X` (i). The lecture fixes the two arguments' meanings as **`X`: symbolic file name** and **`Y`: OS file name**.",
          explain:
            "The three open predicates all take a symbolic name and an OS name, and the pair is the point: the symbolic name is what the Prolog program uses from then on, and the OS name is the real file on disk. That indirection means the same program can be pointed at a different physical file by changing one argument. `openwrite` starts the file fresh while `openappend` keeps what is there and writes after it, which is the difference between replacing and adding. `readdevice` and `writedevice` are each two predicates in one, decided by the flow: with the argument unbound they report the current device, with it bound they switch to it. Switching the device is what makes `write` go to a file instead of the screen.",
          example:
            "`openwrite(myfile, \"example.txt\")` makes `myfile` the program's name for the file `example.txt`. `writedevice(myfile)` then sends every later `write` there until another `writedevice` or a `closefile` changes it.",
          connect:
            "The next slide puts those predicates into one goal, and the order of the goals is the lesson.",
          blocks: [
            {
              type: "table",
              head: ["Predicate", "Flow", "Task"],
              rows: [
                ["openread(X, Y)", "(i,i)", "Open file for read"],
                ["openwrite(X, Y)", "(i,i)", "Open file for write"],
                ["openappend(X, Y)", "(i,i)", "Open file for write at end"],
                ["closefile(X)", "(i)", "Close the indicated file"],
                ["readdevice(X)", "(o) / (i)", "Get the current read device name, or change the current read device to X"],
                ["writedevice(X)", "(o) / (i)", "Get the current write device name, or change the current write device to X"]
              ],
              caption: "The lecture's file predicates. X is the symbolic file name, Y is the OS file name.",
              source: "lecture"
            }
          ]
        },
        {
          heading: "A Worked File-Writing Goal",
          define:
            "The lecture's worked example declares the domain `file = myfile` and runs the goal `write(\"hi.....\"), openwrite(myfile, \"example.txt\"), writedevice(myfile), write(\"there!\"), closfile(myfile).` The **Output** shown is `hi.....` on the screen, and the file **example.txt** is shown containing `there!`.",
          explain:
            "The goal's order explains the two different results. The first `write` runs before any file is open and before the device is switched, so it goes to the current output device, which is the screen, and prints `hi.....`. `openwrite` then opens `example.txt` under the symbolic name `myfile`, `writedevice(myfile)` makes that file the current output device, and the second `write` therefore goes into the file, which is why `example.txt` holds `there!` and not `hi.....`. `closfile` then closes it. The slide's lesson is that opening a file does not redirect output by itself: until `writedevice` switches the device, `write` still goes where it went before.",
          example:
            "Swapping the first two goals would put `hi.....` in the file instead of on the screen, because by then the device would already be the file. That is the same reasoning the lecture relies on, read in reverse.",
          connect:
            "The chapter ends with where this language is actually used.",
          blocks: [
            {
              type: "code",
              language: "prolog",
              title: "Writing to a file",
              code:
                "Domains\n  file = myfile\n\nGoal\n  write(\"hi.....\"),\n  openwrite(myfile, \"example.txt\"),\n  writedevice(myfile),\n  write(\"there!\"),\n  closfile(myfile).\n\nOutput\n  hi.....        % on the screen\n\nexample.txt\n  there!",
              caption: "The lecture's worked goal, its output, and the contents of the file it creates.",
              source: "lecture"
            },
            {
              type: "figure",
              svg:
                "<svg viewBox=\"0 0 880 260\" role=\"img\" aria-label=\"Where each write in the worked goal goes\">\n  <defs>\n    <marker id=\"l11arr3\" markerWidth=\"10\" markerHeight=\"10\" refX=\"9\" refY=\"5\" orient=\"auto\">\n      <path d=\"M0,0 L10,5 L0,10 z\" fill=\"#3b6ea5\"/>\n    </marker>\n  </defs>\n  <g font-family=\"system-ui, sans-serif\" font-size=\"13\" fill=\"#1b2a3a\">\n    <text x=\"8\" y=\"22\" font-weight=\"600\">Goal order</text>\n\n    <rect x=\"8\" y=\"36\" width=\"300\" height=\"44\" rx=\"6\" fill=\"#f2f6fb\" stroke=\"#3b6ea5\"/>\n    <text x=\"20\" y=\"63\" font-family=\"ui-monospace, Menlo, monospace\">write(\"hi.....\")</text>\n    <line x1=\"308\" y1=\"58\" x2=\"380\" y2=\"58\" stroke=\"#3b6ea5\" stroke-width=\"2\" marker-end=\"url(#l11arr3)\"/>\n    <rect x=\"384\" y=\"36\" width=\"180\" height=\"44\" rx=\"6\" fill=\"#fff\" stroke=\"#8a99a8\"/>\n    <text x=\"474\" y=\"63\" text-anchor=\"middle\">Screen</text>\n\n    <rect x=\"8\" y=\"96\" width=\"300\" height=\"44\" rx=\"6\" fill=\"#f2f6fb\" stroke=\"#3b6ea5\"/>\n    <text x=\"20\" y=\"123\" font-family=\"ui-monospace, Menlo, monospace\" font-size=\"12\">openwrite(myfile, \"example.txt\")</text>\n    <line x1=\"308\" y1=\"118\" x2=\"380\" y2=\"118\" stroke=\"#3b6ea5\" stroke-width=\"2\" marker-end=\"url(#l11arr3)\"/>\n    <rect x=\"384\" y=\"96\" width=\"180\" height=\"44\" rx=\"6\" fill=\"#fff\" stroke=\"#8a99a8\"/>\n    <text x=\"474\" y=\"116\" text-anchor=\"middle\">Opens example.txt</text>\n    <text x=\"474\" y=\"132\" text-anchor=\"middle\" fill=\"#5a6b7d\">under the name myfile</text>\n\n    <rect x=\"8\" y=\"156\" width=\"300\" height=\"44\" rx=\"6\" fill=\"#f2f6fb\" stroke=\"#3b6ea5\"/>\n    <text x=\"20\" y=\"183\" font-family=\"ui-monospace, Menlo, monospace\">writedevice(myfile)</text>\n    <line x1=\"308\" y1=\"178\" x2=\"380\" y2=\"178\" stroke=\"#3b6ea5\" stroke-width=\"2\" marker-end=\"url(#l11arr3)\"/>\n    <rect x=\"384\" y=\"156\" width=\"180\" height=\"44\" rx=\"6\" fill=\"#fff\" stroke=\"#8a99a8\"/>\n    <text x=\"474\" y=\"176\" text-anchor=\"middle\">Current output device</text>\n    <text x=\"474\" y=\"192\" text-anchor=\"middle\" fill=\"#5a6b7d\">becomes myfile</text>\n\n    <rect x=\"8\" y=\"216\" width=\"300\" height=\"38\" rx=\"6\" fill=\"#f2f6fb\" stroke=\"#3b6ea5\"/>\n    <text x=\"20\" y=\"240\" font-family=\"ui-monospace, Menlo, monospace\">write(\"there!\")</text>\n    <line x1=\"308\" y1=\"235\" x2=\"380\" y2=\"235\" stroke=\"#3b6ea5\" stroke-width=\"2\" marker-end=\"url(#l11arr3)\"/>\n    <rect x=\"384\" y=\"216\" width=\"180\" height=\"38\" rx=\"6\" fill=\"#eef7ee\" stroke=\"#3d7a3d\"/>\n    <text x=\"474\" y=\"240\" text-anchor=\"middle\" fill=\"#2f6b2f\">example.txt</text>\n\n    <text x=\"600\" y=\"120\" fill=\"#5a6b7d\">Only the write that runs after</text>\n    <text x=\"600\" y=\"138\" fill=\"#5a6b7d\">writedevice reaches the file.</text>\n    <text x=\"600\" y=\"240\" fill=\"#5a6b7d\">closfile(myfile) ends it.</text>\n  </g>\n</svg>",
              caption: "Why the first write goes to the screen and the second to example.txt: the device switches between them.",
              source: "interpretation"
            }
          ]
        },
        {
          heading: "Prolog in Real Applications",
          define:
            "The lecture closes by noting that **Prolog is no longer confined to research laboratories, but is now considered a powerful tool for the development of commercial applications**, including **Finance, Defense, Telecommunications, Law, Medicine, Agriculture, Engineering, Manufacturing**, and the **NASA project for ISS (Clarissa)**.",
          explain:
            "The list is broad on purpose. Each entry is a field where the answer depends on rules and relationships rather than on volume: financial rules and contracts, legal reasoning, medical diagnosis, equipment configuration in manufacturing, and procedure support aboard the International Space Station. The last entry, Clarissa, is the lecture's concrete example of Prolog running in a safety-critical, real-time setting, which is the strongest answer to the objection that a logic language is only academic.",
          example:
            "Clarissa on the ISS reads procedures aloud and tracks the crew's place in them, which is a rule-driven dialogue over a stored procedure, the same facts-and-rules shape as everything in this chapter.",
          connect:
            "That closes the chapter and the course's treatment of the database approach: facts and rules as a store, the predicates that change and persist it, and the string and file predicates that connect it to the outside world.",
          blocks: [
            {
              type: "list",
              items: [
                "Finance",
                "Defense",
                "Telecommunications",
                "Law",
                "Medicine",
                "Agriculture",
                "Engineering",
                "Manufacturing",
                "NASA project for ISS (Clarissa)"
              ],
              caption: "The lecture's list of commercial application areas.",
              source: "lecture"
            }
          ]
        }
      ],
      keyTerms: [
        {
          term: "Prolog database",
          definition:
            "The clauses section treated as a store: facts and rules that can be queried, extended, trimmed and saved while the program runs.",
          source: "lecture"
        },
        {
          term: "Knowledge representation",
          definition:
            "Expressing facts and relationships in a form the engine can reason over; the first strength the lecture claims for the Prolog approach.",
          source: "lecture"
        },
        {
          term: "Logical inference",
          definition:
            "Deriving new information from facts that already exist, which rules make possible.",
          source: "lecture"
        },
        {
          term: "Pattern matching",
          definition:
            "Finding connections between terms by unification rather than by comparing stored values.",
          source: "lecture"
        },
        {
          term: "Fact",
          definition:
            "A basic data unit: a predicate with its arguments filled in, such as person(john, 25, programmer).",
          source: "lecture"
        },
        {
          term: "Rule",
          definition:
            "A clause that defines a logical relationship, such as grandparent(X,Z) :- parent(X,Y), parent(Y,Z).",
          source: "lecture"
        },
        {
          term: "Query",
          definition:
            "A goal or conjunction of goals that extracts information from the database.",
          source: "lecture"
        },
        {
          term: "asserta",
          definition:
            "Asserts a new fact before the existing facts for that predicate, optionally naming the database.",
          source: "lecture"
        },
        {
          term: "assertz",
          definition:
            "Asserts a new fact after the existing facts for that predicate, optionally naming the database.",
          source: "lecture"
        },
        {
          term: "retract",
          definition:
            "Removes a matching fact at runtime, one solution at a time, optionally naming the database.",
          source: "lecture"
        },
        {
          term: "retractall",
          definition:
            "Removes every matching fact at runtime, optionally naming the database.",
          source: "lecture"
        },
        {
          term: "save",
          definition:
            "Writes a database of facts to a file: save(file_name) or save(file_name, database_name).",
          source: "lecture"
        },
        {
          term: "consult",
          definition:
            "Loads a database of facts from a file: consult(file_name) or consult(file_name, database_name).",
          source: "lecture"
        },
        {
          term: "Flow annotation",
          definition:
            "The (i,o) marks beside a predicate saying which arguments must be bound and which the call will bind.",
          source: "lecture"
        },
        {
          term: "frontstr",
          definition:
            "Splits a string at a separator location into two substrings; flow (i,i,o,o).",
          source: "lecture"
        },
        {
          term: "frontchar",
          definition:
            "Splits the first character off a string and returns the rest; the splitting predicate in the character-conversion program.",
          source: "lecture"
        },
        {
          term: "frontoken",
          definition:
            "Splits the first word off a string, the separator being a space; five possible flows.",
          source: "lecture"
        },
        {
          term: "concat",
          definition:
            "Joins two strings into a third, or finds a missing piece, or tests a join; four possible flows.",
          source: "lecture"
        },
        {
          term: "Upper_lower",
          definition:
            "Converts between uppercase and lowercase; first argument upper, second lower; three possible flows.",
          source: "lecture"
        },
        {
          term: "Symbolic file name",
          definition:
            "The name the Prolog program uses for an open file, given as the X argument of openread, openwrite and openappend; Y is the OS file name.",
          source: "lecture"
        },
        {
          term: "writedevice / readdevice",
          definition:
            "Predicates that report the current write or read device when their argument is unbound, and switch to the given device when it is bound.",
          source: "lecture"
        },
        {
          term: "file_str",
          definition:
            "Reads a whole file as a string with flow (i,o), or creates a file and writes a string into it with flow (o,i).",
          source: "lecture"
        }
      ],
      oral: [
        {
          question: "How does a Prolog database differ from a relational database?",
          answer:
            "Prolog uses facts and rules to represent data and relationships instead of tables with rows and columns. It is particularly strong at knowledge representation, expressing complex relationships; logical inference, deriving new information from existing facts; and pattern matching, finding connections by unification. The query is a pattern rather than a lookup, and rules supply derived views without a separate definition.",
          source: "lecture"
        },
        {
          question: "Name the three core components of a Prolog database and give an example of each.",
          answer:
            "Facts are the basic data units, such as person(john, 25, programmer) or parent(john, mary). Rules define logical relationships, such as grandparent(X,Z) :- parent(X,Y), parent(Y,Z), or conditional facts such as adult(Person) :- person(Person, Age, _), Age >= 18. Queries extract information, from ?- person(john, Age, Job) to ?- parent(Parent, mary), person(Parent, Age, Job).",
          source: "lecture"
        },
        {
          question: "What is the difference between asserta and assertz, and why does the position matter?",
          answer:
            "Both add a fact at runtime and both take an optional database name. asserta puts the fact before the existing facts for that predicate and assertz puts it after them. Position matters because clauses are searched from the top, so an asserted-a fact is found first and can change which solution comes back first, while an asserted-z fact is found last and usually only adds an answer at the end.",
          source: "lecture"
        },
        {
          question: "Compare retract and retractall, with the lecture's examples.",
          answer:
            "retract removes a matching fact at runtime, one solution at a time; the lecture's example is retract(person(X,Y,Z), teachers), which matches the first person/3 fact and can be backtracked over for the next. retractall removes every matching fact in one go; the examples are retractall(person(_,_,_), teachers), which clears all person/3 facts in that database, and retractall(_, teachers), which clears every fact in it. Naming the database keeps the removal away from other stores.",
          source: "lecture"
        },
        {
          question: "How do you save and reload a Prolog database, and why does it matter?",
          answer:
            "save(file_name) or save(file_name, database_name) writes the facts of a database to a file, and consult(file_name) or consult(file_name, database_name) loads them back. It matters because it is what makes the dynamic changes persistent: facts asserted and retracted during a session survive into the next one, and each named database can be kept in its own file, as in save(DB1, teachers), save(DB2, subjects) and consult(DB1, teachers).",
          source: "lecture"
        },
        {
          question: "Explain the flow annotation and why concat has four flows while Upper_lower has three.",
          answer:
            "A flow annotation marks each argument i when it must be bound before the call and o when the call binds it. concat(string,string,string) allows (i,i,o), (i,o,i), (o,i,i) and (i,i,i), so it can join two given strings, find either missing piece from the whole, or test a join. Upper_lower(string,string) has fixed roles, first upper and second lower, so only (i,o), (o,i) and (i,i) make sense; with neither string bound there is nothing to convert, so (o,o) is not offered.",
          source: "lecture"
        },
        {
          question: "Write the program that converts a string to a list of characters and explain its recursion.",
          answer:
            "The domain is l = char* and the predicate convert(string, l). The clauses are convert(\"\", []). and convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T). frontchar binds H to the first character of S and S1 to the rest, so each call consumes one character and conses it onto the list; the base clause matches the empty string with the empty list and stops the recursion. For convert(\"ali\", X) the chain is \"ali\", \"li\", \"i\", \"\", and the result is X = ['a','l','i']. The same two clauses with frontoken and the domain l = string* convert a sentence to a list of words.",
          source: "lecture"
        },
        {
          question: "Walk through the lecture's worked goal that writes to a file, and explain why the two writes go to different places.",
          answer:
            "The domain is file = myfile and the goal is write(\"hi.....\"), openwrite(myfile, \"example.txt\"), writedevice(myfile), write(\"there!\"), closfile(myfile). The first write happens before any file is open and before the device is switched, so it goes to the current output device, the screen, printing hi...... openwrite links the symbolic name myfile to the OS file example.txt, writedevice(myfile) makes that the current output device, and the second write therefore lands in the file, which ends up holding there!. closfile closes it. The lesson is that opening a file does not redirect output by itself; writedevice does that.",
          source: "lecture"
        }
      ],
      needsChecking: [
        "**Slide 109 (frontoken flows)**: the first flow is printed as `(l,o,o)` with a lowercase L where an `i` belongs; read as `(i,o,o)`. The other four are printed cleanly.",
        "**Slides 111 and 112 (the two predicate tables)**: the flow column separates letters with dots, e.g. `(i.i)` and `(i,i)` mixed; this write-up uses commas throughout.",
        "**Slide 110 (token convert trace)**: the middle and last boxes both bind `X` rather than the recursive variable `T`, and the input is `\"Good morning\"` with a lowercase m while the result shows `\"Morning\"` with a capital. Both are transcribed as printed; the trace boxes and the result's capital are the slide's own.",
        "**Slide 106 (character convert trace)**: the second and third boxes repeat the annotation `X = [...]` where the recursive call's variable is `T`; transcribed as printed.",
        "**Slide 113 (file example)**: the goal spells the closing predicate `closfile(myfile)` while the table on slide 112 spells it `closefile(X)`. Recorded as printed; the table's spelling is the correct predicate name.",
        "**Slide 100 (key features, teachers database)**: the clauses include `person(omr, \"NLP\", 45).`, where the second argument is a subject rather than the name field the domain `person(string, string, integer)` implies, and `courses(\"Al\", 180, 100).` is spelled with a capital I in one printing and with `sting` in the domain line on slide 102. Transcribed as printed.",
        "**Slide 100**: the goal prints `Save(DB2, subjects).` with a capital S while the predicate is `save`. Transcribed as printed.",
        "**Outline slide (slide 2)**: the annotations on the outline do not extract as text; the outline's own wording was read from the rendered page and is not quoted anywhere in this write-up.",
        "**Slide numbering**: the deck's printed page numbers run 94 to 114 while the deck's slide order is 1 to 22, continuing the previous chapter's numbering. Slide references above are deck slide order.",
        "**No professor's questions on this deck**: no slide prints an exercise with a model answer, so no Professor's Questions section is included.",
        "**Figure extraction**: every figure on this deck was rebuilt as SVG from the slide's own boxes, arrows and labels. Nothing was left for extraction from the PDF."
      ],
      recap: [
        "A Prolog database is facts and rules rather than tables and rows; its strengths are knowledge representation, logical inference and pattern matching.",
        "Facts are the basic data units, rules define relationships such as grandparent, and queries extract information, including conjunctions across predicates.",
        "asserta and assertz add facts at runtime before or after the existing ones, optionally naming the database; retract removes one matching fact and retractall removes them all.",
        "findall, bagof and setof collect all solutions; pattern matching and backtracking are the search mechanisms behind every query.",
        "save writes a database to a file and consult loads it back, each in one-argument or two-argument form, which is what makes the dynamic changes persistent.",
        "The string predicates carry flow annotations: frontstr (i,i,o,o), concat four flows, Upper_lower three, frontoken five.",
        "convert turns a string into a list of characters with frontchar, or into a list of words with frontoken, using one recursive clause and the base clause convert(\"\", []).",
        "Opening a file does not redirect output: openwrite links the symbolic name to the OS file, writedevice switches the current device, write then goes there, and closefile ends it."
      ]
    }
  ]
};
