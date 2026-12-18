# QUESTIONS FILE

## METADATA

- subject_slug: `software-engineering`
- subject_code: `SE`
- subject_name: `Software Engineering`
- lecture_id: `lecture-04`
- lecture_title: `Software Testing`

---

## MCQ

### MCQ-001

**Question:**
Are we building the product right is the question asked by which activity?

**Options:**
- A) Verification
- B) Validation
- C) Debugging
- D) Regression testing

**Correct answer:** A

**Explanation:**
Verification asks are we building the product right, and the software should conform to its specification. Validation asks are we building the right product, and the software should do what the user really requires.

**Difficulty:** Easy

**Topic:** Verification versus validation

**Source:** Slide 5

---

### MCQ-002

**Question:**
Which statement about software inspections is correct?

**Options:**
- A) They require the system to be executed with test data
- B) They are static verification and do not require execution of a system
- C) They can only be applied to the source code
- D) They cannot discover errors in requirements

**Correct answer:** B

**Explanation:**
Software inspections are concerned with analysis of the static system representation to discover problems, they do not require execution of a system, and they may be applied to any representation of the system, including requirements, design and test data.

**Difficulty:** Easy

**Topic:** Software inspections

**Source:** Slides 6 and 7

---

### MCQ-003

**Question:**
Which of the following can inspections NOT check?

**Options:**
- A) Conformance with a specification
- B) Non-functional characteristics such as performance and usability
- C) Anomalies in the design
- D) Defects in the test data

**Correct answer:** B

**Explanation:**
The slide says inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability.

**Difficulty:** Medium

**Topic:** Inspections and testing

**Source:** Slide 9

---

### MCQ-004

**Question:**
According to the definition on the slides, testing is the process of doing what?

**Options:**
- A) Executing a program with the intention of finding errors
- B) Proving that a program has no errors
- C) Reading the program to find anomalies
- D) Running the program once to see that it starts

**Correct answer:** A

**Explanation:**
The slide quotes G. Myers: testing is the process of executing a program with the intention of finding errors. Reading the program to find anomalies is inspection, and proving absence of errors is impossible, as Dijkstra's line on the same slide says.

**Difficulty:** Easy

**Topic:** Program testing

**Source:** Slide 11

---

### MCQ-005

**Question:**
What is a test suite?

**Options:**
- A) The inputs devised to test a system
- B) A set of test cases for a system
- C) A story to be tested
- D) The expected output of one test

**Correct answer:** B

**Explanation:**
A test suite is a set of test cases for a system. Test data are the inputs devised to test a system, a test scenario is a story to be tested, and a test case is a specification of the inputs and the expected output.

**Difficulty:** Easy

**Topic:** Terminology

**Source:** Slide 13

---

### MCQ-006

**Question:**
Unit testing should focus on testing what?

**Options:**
- A) The functionality of objects or methods
- B) Component interfaces
- C) Component interactions
- D) The customer's real requirements

**Correct answer:** A

**Explanation:**
Unit testing should focus on testing the functionality of objects or methods. Component testing focuses on component interfaces, and system testing focuses on component interactions.

**Difficulty:** Easy

**Topic:** Development testing

**Source:** Slide 18

---

### MCQ-007

**Question:**
In automated unit testing, when is the test result reported as PASSED?

**Options:**
- A) When the test finishes without crashing
- B) When the expected output is the same as the actual output
- C) When the assertion evaluates to false
- D) When the test was written before the code

**Correct answer:** B

**Explanation:**
The slides give two results: PASSED, when the expected output is the same as the actual output, and FAILED, when the expected output is different from the actual output.

**Difficulty:** Easy

**Topic:** Automated testing

**Source:** Slide 20

---

### MCQ-008

**Question:**
Calling a binary search method with a parameter that is an unordered array is given as an example of which interface error?

**Options:**
- A) Interface misuse
- B) Interface misunderstanding
- C) Timing error
- D) Parameter interface error

**Correct answer:** B

**Explanation:**
Interface misunderstanding is when a calling component embeds assumptions about the behaviour of the called component which are incorrect, and the slide's example is a binary search method called with an unordered array, where the search would then fail.

**Difficulty:** Medium

**Topic:** Interface errors

**Source:** Slide 28

---

### MCQ-009

**Question:**
In test-driven development, when do you move on to the next increment?

**Options:**
- A) When the design for the increment is complete
- B) When the code that you have developed passes its test
- C) When the whole system has been integrated
- D) When the release testing team approves it

**Correct answer:** B

**Explanation:**
You develop code incrementally, along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test.

**Difficulty:** Easy

**Topic:** Test-driven development

**Source:** Slide 32

---

### MCQ-010

**Question:**
What is regression testing?

**Options:**
- A) Testing a system for the first time before release
- B) Running all your tests after every change, to check that changes have not broken previously working code
- C) Testing only the code that was changed
- D) Testing the system in the user's own environment

**Correct answer:** B

**Explanation:**
Regression testing is running all your tests after every change, and it checks that changes have not broken previously working code. All tests are rerun every time a change is made, and they must run successfully before the change is committed.

**Difficulty:** Easy

**Topic:** Regression testing

**Source:** Slide 35

---

## TRUE_FALSE

### TF-001

**Statement:**
Software inspections do not require execution of a system.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide states that inspections do not require execution of a system, and that they may be applied to any representation of the system.

**Difficulty:** Easy

**Topic:** Software inspections

**Source:** Slide 7

---

### TF-002

**Statement:**
Inspections and testing are opposing verification techniques, so a project should choose one of them.

**Correct answer:** False

**Correction:**
Inspections and testing are complementary and not opposing verification techniques, and both should be used during the V&V process.

**Explanation:**
The slide is explicit that the two are complementary, because each covers something the other cannot: inspections reach the documents and the static representation, and testing exercises the running system.

**Difficulty:** Easy

**Topic:** Inspections and testing

**Source:** Slide 9

---

### TF-003

**Statement:**
Testing can show the presence of bugs but never their absence.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
This is Dijkstra's statement as quoted on the slide, and it is the reason testing is defined by its intention of finding errors rather than by proving correctness.

**Difficulty:** Easy

**Topic:** Program testing

**Source:** Slide 11

---

### TF-004

**Statement:**
Exhaustive testing tries to find all errors by using every possible input.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide defines exhaustive testing as a way of testing which tries to find all errors by using every possible input.

**Difficulty:** Easy

**Topic:** Exhaustive testing

**Source:** Slide 31

---

### TF-005

**Statement:**
Component testing should focus on testing component interactions.

**Correct answer:** False

**Correction:**
Component testing should focus on testing component interfaces. System testing should focus on testing component interactions.

**Explanation:**
The three levels each have their own focus: unit testing on functionality, component testing on interfaces, and system testing on interactions.

**Difficulty:** Medium

**Topic:** Development testing

**Source:** Slide 18

---

### TF-006

**Statement:**
In a manual testing process regression testing is expensive, but with automated testing it is simple and straightforward.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide says exactly this, and adds that all tests are rerun every time a change is made and must run successfully before the change is committed.

**Difficulty:** Easy

**Topic:** Regression testing

**Source:** Slide 35

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the difference between verification and validation, and say which is the more general process.

**Model answer:**
Verification asks are we building the product right, and it means the software should conform to its specification. Validation asks are we building the right product, and it means the software should do what the user really requires. Validation is a more general process than verification. Together, verification and validation are intended to show that a system conforms to its specification and meets the requirements of the system customer, and they involve checking and review processes and system testing.

**Key points:**
- Verification: are we building the product right, conformance to specification.
- Validation: are we building the right product, doing what the user requires.
- Validation is the more general process.
- V&V shows conformance to specification and meeting the customer's requirements.

**Difficulty:** Easy

**Topic:** Verification and validation

**Source:** Slides 4 and 5

---

### ORAL-002

**Question:**
What are software inspections, and why are inspections and testing both needed?

**Model answer:**
Software inspections involve people examining the source representation with the aim of discovering anomalies and defects. They do not require execution of a system, they may be applied to any representation of the system such as requirements, design or test data, and they are a very effective technique for discovering errors. Both are needed because inspections and testing are complementary and not opposing verification techniques: inspections can check conformance with a specification but not conformance with the customer's real requirements, and inspections cannot check non-functional characteristics such as performance and usability. So both should be used during the V&V process.

**Key points:**
- Inspections: people examine the representation, no execution needed.
- They apply to any representation and are very effective for finding errors.
- Inspections cannot check the customer's real requirements or non-functional characteristics.
- Inspections and testing are complementary; use both.

**Difficulty:** Medium

**Topic:** Inspections and testing

**Source:** Slides 6, 7 and 9

---

### ORAL-003

**Question:**
Explain the three levels of development testing and what each one focuses on.

**Model answer:**
Development testing includes all testing activities carried out by the team developing the system, and it has three levels. Unit testing tests individual components in isolation, and it should focus on testing the functionality of objects or methods. Component testing is where several individual units are integrated to create composite components, and it should focus on testing component interfaces, because software components are often composite components accessed through a defined interface. System testing is where some or all of the components in a system are integrated and the system is tested as a whole, and it should focus on testing component interactions. System testing also differs from component testing because reusable and off-the-shelf components may be integrated at that stage, and because it is a collective rather than an individual process.

**Key points:**
- Unit testing: individual components in isolation, functionality of objects or methods.
- Component testing: units integrated into components, focus on interfaces.
- System testing: the integrated system, focus on component interactions.
- System testing can involve bought-in components and is collective.

**Difficulty:** Medium

**Topic:** Development testing

**Source:** Slide 18

---

### ORAL-004

**Question:**
What is test-driven development, and what are its benefits?

**Model answer:**
Test-driven development is an approach to program development in which you inter-leave testing and code development. You develop code incrementally along with a test for that increment, and you do not move on to the next increment until the code that you have developed passes its test. It was introduced as part of agile methods such as Extreme Programming, but it can also be used in plan-driven development processes. It has four benefits. Code coverage: every code segment written has at least one associated test, and code is tested as it is written so defects are discovered early. Regression testing: a regression test suite is developed incrementally as the program is developed. Simplified debugging: when a test fails it should be obvious where the problem lies, because the newly written code needs to be checked and modified. System documentation: the tests themselves are a form of documentation that describes what the code should be doing.

**Key points:**
- Testing and code development are inter-leaved.
- Do not move on until the code passes its test.
- Benefits: code coverage, regression testing, simplified debugging, system documentation.

**Difficulty:** Medium

**Topic:** Test-driven development

**Source:** Slides 32 and 34

---

### ORAL-005

**Question:**
What is regression testing, and how is debugging different from testing?

**Model answer:**
Regression testing is running all your tests after every change, and it is testing the system to check that changes have not broken previously working code. In a manual testing process it is expensive, but with automated testing it is simple and straightforward: all tests are rerun every time a change is made to the program, and the tests must run successfully before the change is committed. Debugging is a different process from testing. Verification and validation is concerned with establishing the existence of defects in a program, while debugging is concerned with locating and repairing these errors, and it involves formulating a hypothesis about program behaviour and then testing these hypotheses to find the system error.

**Key points:**
- Regression testing reruns all tests after every change.
- It checks that previously working code has not been broken.
- Cheap with automation; tests must pass before a change is committed.
- Testing establishes that defects exist; debugging locates and repairs them by testing hypotheses.

**Difficulty:** Medium

**Topic:** Regression testing and debugging

**Source:** Slides 35 and 36

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: no question depends on the JUnit example, because the expected result of the second test case is ambiguous in the file.
- Source material used: software_testing.pdf, slides 3 to 36.
- Anything that needs verification: none beyond the JUnit second test case, which is listed in the lecture's Needs Checking.
