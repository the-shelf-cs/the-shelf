# QUESTIONS FILE

## METADATA

- subject_slug: `logic-programming`
- subject_code: `CS313P`
- subject_name: `Logic Programming`
- lecture_id: `lecture-11`
- lecture_title: `Prolog Databases, String Handling and File I/O`

---

## MCQ

### MCQ-001

**Question:**
What does a Prolog database use to represent data and relationships, instead of tables with rows and columns?

**Options:**
- A) Facts and rules
- B) Views and indexes
- C) Records and fields
- D) Classes and objects

**Correct answer:** A

**Explanation:**
The lecture states that Prolog databases differ significantly from traditional relational databases such as SQL: instead of tables with rows and columns, Prolog uses facts and rules to represent data and relationships.

**Difficulty:** Easy

**Topic:** Prolog database approach

**Source:** "Prolog database" slide

---

### MCQ-002

**Question:**
Which three things does the lecture say the Prolog database approach is particularly powerful for?

**Options:**
- A) Indexing, joining and sorting
- B) Knowledge representation, logical inference and pattern matching
- C) Compilation, optimization and execution
- D) Transactions, rollback and recovery

**Correct answer:** B

**Explanation:**
The slide names knowledge representation (expressing complex relationships), logical inference (deriving new information from existing facts) and pattern matching (finding connections through unification).

**Difficulty:** Easy

**Topic:** Prolog database approach

**Source:** "Prolog database" slide

---

### MCQ-003

**Question:**
Given `person(john, 25, programmer).` and `person(sara, 30, doctor).`, what does the query `?- person(Name, Age, doctor).` return?

**Options:**
- A) Name = john, Age = 25
- B) Name = sara, Age = 30
- C) All four arguments, one per line
- D) No solution, because the third argument is bound

**Correct answer:** B

**Explanation:**
The third argument is fixed to doctor, so only the sara fact matches and the two free variables come back bound: Name = sara, Age = 30.

**Difficulty:** Medium

**Topic:** Queries

**Source:** "Queries" slide

---

### MCQ-004

**Question:**
What is the difference between `asserta` and `assertz`?

**Options:**
- A) asserta adds a rule, assertz adds a fact
- B) asserta adds the fact before the existing facts, assertz adds it after them
- C) asserta works only in the default database, assertz only in a named one
- D) asserta removes a fact, assertz adds one

**Correct answer:** B

**Explanation:**
Both assert a new fact at runtime; asserta places it before the existing facts for that predicate and assertz places it after them. Both also accept a database name.

**Difficulty:** Easy

**Topic:** Dynamic nature of the database

**Source:** "Key features of Prolog database approach" slide

---

### MCQ-005

**Question:**
Which pair of calls removes every `person/3` fact from the teachers database, versus a single matching fact?

**Options:**
- A) retractall(person(_,_,_), teachers) removes all; retract(person(X,Y,Z), teachers) removes one
- B) retract(person(_,_,_), teachers) removes all; retractall(person(X,Y,Z), teachers) removes one
- C) assertz(person(_,_,_), teachers) removes all; retract removes one
- D) Both remove exactly one fact per call

**Correct answer:** A

**Explanation:**
retractall removes several facts at runtime, which is why its examples use the anonymous variable; retract removes a fact at runtime, matching one solution at a time.

**Difficulty:** Medium

**Topic:** Dynamic nature of the database

**Source:** "Key features of Prolog database approach" slide

---

### MCQ-006

**Question:**
According to the lecture, what does each of `save` and `consult` do?

**Options:**
- A) save loads from files, consult writes to files
- B) save writes to files, consult loads from files
- C) Both load from files
- D) save compiles the program, consult runs it

**Correct answer:** B

**Explanation:**
The slide's persistent storage bullets are "Use consult to load from files" and "Use save to write to files", with save(file_name, database_name) and consult(file_name, database_name) as the two-argument forms.

**Difficulty:** Easy

**Topic:** Persistent storage

**Source:** "Key features of Prolog database approach" slide

---

### MCQ-007

**Question:**
`frontstr(2, "Logic", X, Y)` has flow (i,i,o,o). What are X and Y?

**Options:**
- A) X = "Lo", Y = "gic"
- B) X = "lo", Y = "gic"
- C) X = "Logic", Y = ""
- D) X = "gic", Y = "lo"

**Correct answer:** B

**Explanation:**
The lecture's example prints X = "lo" and Y = "gic": the separator location 2 splits off the first two characters as the first substring and the remainder as the second.

**Difficulty:** Medium

**Topic:** String handling predicates

**Source:** "String handling predicates" slide

---

### MCQ-008

**Question:**
How many possible flows does `frontoken(string, string, string)` have?

**Options:**
- A) Two
- B) Three
- C) Four
- D) Five

**Correct answer:** D

**Explanation:**
The slide lists five flows: (i,o,o), (i,i,o), (i,o,i), (i,i,i) and (o,i,i). concat has four and Upper_lower three.

**Difficulty:** Medium

**Topic:** String handling predicates

**Source:** "Some string handling predicates" slide

---

### MCQ-009

**Question:**
In the program `convert("", []).` and `convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T).`, what does `frontchar` contribute to each recursive step?

**Options:**
- A) It binds H to the first character of S and S1 to the rest of the string
- B) It binds H to the last character of S and S1 to the string reversed
- C) It converts S to uppercase before the recursive call
- D) It tests that S is non-empty and leaves S unchanged

**Correct answer:** A

**Explanation:**
frontchar splits one character off the front, so each call consumes exactly one character and conses it onto the list, while the base clause matches the empty string with the empty list.

**Difficulty:** Medium

**Topic:** String to list conversion

**Source:** "Some string handling predicates" slide

---

### MCQ-010

**Question:**
In the worked goal `write("hi....."), openwrite(myfile, "example.txt"), writedevice(myfile), write("there!"), closfile(myfile).`, why does `hi.....` appear on the screen rather than in the file?

**Options:**
- A) Because openwrite always prints its argument to the screen first
- B) Because the first write runs before the output device is switched to the file
- C) Because example.txt was opened for reading, not writing
- D) Because closfile flushes the first write back to the screen

**Correct answer:** B

**Explanation:**
Opening a file does not redirect output by itself. The first write happens before openwrite and writedevice, so it goes to the current output device, the screen; only the write after writedevice(myfile) goes into example.txt.

**Difficulty:** Hard

**Topic:** File I/O

**Source:** "Reading / writing files predicates" slide

---

## TRUE_FALSE

### TF-001

**Statement:**
In the Prolog database approach, a rule such as `grandparent(X, Z) :- parent(X,Y), parent(Y, Z).` derives a relationship that does not have to be stored as a fact.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
Rules define logical relationships over stored facts, so the grandparent relation is derived by chaining two parent facts rather than being stored.

**Difficulty:** Easy

**Topic:** Rules

**Source:** "Rules" slide

---

### TF-002

**Statement:**
`assertz(person(mohamed, logic, 55), teachers)` inserts the new fact at the front of the teachers database.

**Correct answer:** False

**Correction:**
assertz inserts the fact after the existing facts; asserta is the one that inserts before them.

**Explanation:**
The slide distinguishes the two: asserta(<the fact>) asserts before the existing facts and assertz(<the fact>) asserts after them, both optionally taking a database name.

**Difficulty:** Easy

**Topic:** Dynamic nature of the database

**Source:** "Key features of Prolog database approach" slide

---

### TF-003

**Statement:**
`findall`, `bagof` and `setof` are listed among the built-in operations for finding all solutions.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide's built-in operations are findall, bagof and setof for all solutions, pattern matching through unification, and backtracking for alternative solutions.

**Difficulty:** Easy

**Topic:** Built-in operations

**Source:** "Key features of Prolog database approach" slide

---

### TF-004

**Statement:**
`Upper_lower(string, string)` has four possible flows: (i,o), (o,i), (i,i) and (o,o).

**Correct answer:** False

**Correction:**
It has three possible flows: (i,o), (o,i) and (i,i). Four flows is concat's count, and there is no (o,o) flow for Upper_lower.

**Explanation:**
The first argument is the upper-case string and the second the lower-case one; with neither bound there is nothing to convert, so only three flows are listed.

**Difficulty:** Medium

**Topic:** String handling predicates

**Source:** "Some string handling predicates" slide

---

### TF-005

**Statement:**
`convert("Good morning", X)` gives `X = ["Good", "Morning"]` when the recursive clause uses `frontoken` and the domain is `l = string*`.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
frontoken splits off the first word (the separator being a space) and the recursion collects the words into a list of strings, as the slide's goal and result show.

**Difficulty:** Easy

**Topic:** String to list conversion

**Source:** "Some string handling predicates" slide

---

### TF-006

**Statement:**
In `openwrite(X, Y)`, X is the OS file name and Y is the symbolic file name.

**Correct answer:** False

**Correction:**
X is the symbolic file name and Y is the OS file name, as the lecture's legend states above the file predicate table.

**Explanation:**
The symbolic name is what the program uses from then on, and the OS name is the real file; writedevice and readdevice then refer to the symbolic name.

**Difficulty:** Medium

**Topic:** File I/O

**Source:** "Reading / writing files predicates" slide

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain how a Prolog database differs from a relational database, and what it is particularly powerful for.

**Model answer:**
Prolog databases differ significantly from traditional relational databases such as SQL. Instead of tables with rows and columns, Prolog uses facts and rules to represent data and relationships. That makes it particularly powerful for knowledge representation, expressing complex relationships; logical inference, deriving new information from existing facts; and pattern matching, finding connections through unification. In practice a query is a pattern with some arguments bound and some free, and rules supply derived relations that were never stored.

**Key points:**
- Facts and rules instead of tables, rows and columns
- Knowledge representation
- Logical inference from existing facts
- Pattern matching through unification

**Difficulty:** Easy

**Topic:** Prolog database approach

**Source:** "Prolog database" slide

---

### ORAL-002

**Question:**
Describe the three core components of a Prolog database, with the lecture's examples.

**Model answer:**
The three components are facts, rules and queries. Facts are the basic data units: person(john, 25, programmer), person(sara, 30, doctor), city(new_york, usa), city(london, uk), and relationship facts such as parent(john, mary) and parent(john, tom). Rules define logical relationships: grandparent(X, Z) :- parent(X,Y), parent(Y, Z) for a derived relationship, and adult(Person) :- person(Person, Age, _), Age >= 18 for a conditional fact. Queries extract information, from the simple ?- person(john, Age, Job) and ?- parent(john, Child) to complex ones with variables such as ?- person(Name, Age, doctor) and ?- parent(Parent, mary), person(Parent, Age, Job).

**Key points:**
- Facts as basic data units, including relationship facts
- Rules for derived relationships and conditional facts
- Queries, simple and with variables
- A query can join two predicates in one conjunction

**Difficulty:** Medium

**Topic:** Core components

**Source:** "Facts", "Rules" and "Queries" slides

---

### ORAL-003

**Question:**
Explain the dynamic nature of the Prolog database approach, covering adding and removing facts.

**Model answer:**
Facts can be added and removed at runtime. asserta(<the fact>) asserts a new fact before the existing facts for that predicate and assertz(<the fact>) asserts it after them; both also take a database name, as in asserta(person(mohamed, logic, 55), teachers). Removal is the mirror image: retract(person(X,Y,Z), teachers) removes a matching fact, while retractall(person(_,_,_), teachers) and retractall(_, teachers) remove several at once. Naming the database keeps the change inside the store it belongs to, here teachers or subjects.

**Key points:**
- asserta before, assertz after the existing facts
- Database name as the second argument
- retract removes one matching fact, retractall removes them all
- Anonymous variables in retractall to match broadly

**Difficulty:** Medium

**Topic:** Dynamic nature of the database

**Source:** "Key features of Prolog database approach" slides

---

### ORAL-004

**Question:**
How is a Prolog database made persistent, and what are the lecture's worked goals?

**Model answer:**
Persistence uses two predicates: consult loads a database from a file and save writes a database to a file, each in a one-argument form and a two-argument form that names the database. The saving example declares Database-teachers with person(string, string, integer) and Database-subjects with courses(string, integer, integer), gives the clauses person(ali, "Al", 40), person(omr, "NLP", 45), courses("Al", 180, 100) and courses("NLP", 160, 80), and runs save(DB1, teachers), save(DB2, subjects). The loading example runs consult(DB1, teachers). Because the changes made with asserta, assertz and retract live in memory, save and consult are what carry them from one session to the next.

**Key points:**
- consult loads from files, save writes to files
- One-argument and two-argument forms
- Two named databases saved to separate files
- Persistence is what preserves runtime changes

**Difficulty:** Medium

**Topic:** Persistent storage

**Source:** "Key features of Prolog database approach" slides

---

### ORAL-005

**Question:**
Write and explain the program that converts a string into a list of characters, and say how it changes for words.

**Model answer:**
The domain is l = char* and the predicate is convert(string, l). The clauses are convert("", []). and convert(S, [H|T]) :- frontchar(S, H, S1), convert(S1, T). frontchar binds H to the first character of S and S1 to the rest of the string, so each recursive call consumes one character and conses it onto the list; the base clause matches the empty string with the empty list and stops the recursion. For convert("ali", X) the call chain is "ali", then "li" with X = ['a'], then "i" with X = ['a','l'], then "" with X = ['a','l','i'], which is the base case. Changing the domain to l = string* and frontchar to frontoken, whose separator is a space, converts a sentence into a list of words instead: convert("Good morning", X) gives X = ["Good", "Morning"].

**Key points:**
- Domain l = char*, predicate convert(string, l)
- Base clause convert("", []) and the recursive clause with frontchar
- The trace through "ali" to the base case
- frontoken with l = string* for words

**Difficulty:** Hard

**Topic:** String to list conversion

**Source:** "Some string handling predicates" slide

---

### ORAL-006

**Question:**
Explain the file predicates and walk through the lecture's worked goal, including why the output is split between screen and file.

**Model answer:**
openread(X,Y) opens a file for read, openwrite(X,Y) opens one for write, openappend(X,Y) opens one for writing at the end, and closefile(X) closes the indicated file; X is the symbolic file name and Y the OS file name. readdevice(X) and writedevice(X) report the current device with flow (o) or change it with flow (i). The worked example declares file = myfile and runs write("hi....."), openwrite(myfile, "example.txt"), writedevice(myfile), write("there!"), closfile(myfile). The first write happens before any device change, so it prints hi..... to the screen; openwrite links myfile to example.txt, writedevice makes that the current output device, and the second write therefore goes into the file, which ends up containing there!. The output is therefore split: hi..... on the screen and there! inside example.txt, which closfile then closes.

**Key points:**
- The three open predicates and closefile
- Symbolic name versus OS name
- readdevice and writedevice are (o) or (i)
- The order of goals decides which device each write reaches

**Difficulty:** Hard

**Topic:** File I/O

**Source:** "Reading / writing files predicates" slide

---

## AUTHOR NOTES (OPTIONAL)

- Every question above is drawn from slides 1 to 22 of the Lecture 11 deck; no question uses material from another lecture.
- MCQ-007 keeps the slide's printed result X = "lo" (lowercase l). The deck does not explain the case, and the answer is marked from the slide's own output, not from a convention.
- MCQ-008 and TF-004 are the pair that separates frontoken's five flows from concat's four and Upper_lower's three; the deck prints all three counts on consecutive slides.
- The deck prints `closfile` in the worked file goal but `closefile` in the file predicate table. ORAL-006 uses the printed goal as written and does not silently correct it.
