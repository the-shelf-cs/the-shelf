## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-04`
- lecture_title: `Requirements for Coding in Assembly Language`

---

## MCQ

### MCQ-001

**Question:**
A statement line in assembly has four fields. Which is the correct order?

**Options:**
- A) Operation, identifier, operand, comment
- B) [identifier] Operation [operand(s)] [; comment]
- C) [comment] Operation [identifier] [operand(s)]
- D) Operand, operation, identifier, comment

**Correct answer:** B

**Explanation:**
The identifier comes first when there is one, then the operation, then the operands, then a comment after a semicolon. The operation is either an instruction, which becomes machine code, or a directive, which generates none.

**Difficulty:** Easy

**Topic:** The statement line

**Source:** Lecture 4, the statement line and its four fields

---

### MCQ-002

**Question:**
Which of these is a directive rather than an instruction?

**Options:**
- A) MOV
- B) ADD
- C) .MODEL
- D) INC

**Correct answer:** C

**Explanation:**
A directive tells the assembler to perform an action and generates no machine code. MOV, ADD and INC are instructions that the assembler translates into machine code.

**Difficulty:** Easy

**Topic:** Directives

**Source:** Lecture 4, directives and the statement line

---

### MCQ-003

**Question:**
X is defined with `X DB 82`. After `MOV AL,X` executes, what is in AL?

**Options:**
- A) 82H
- B) 52H
- C) 38H
- D) 0FH

**Correct answer:** B

**Explanation:**
Without a radix suffix or quotes, 82 is a decimal constant, and 82 decimal is 52H. This is the slide's own question and its marked answer.

**Difficulty:** Medium

**Topic:** Numeric constants

**Source:** Lecture 4, numeric constants

---

### MCQ-004

**Question:**
X is defined with `X DB '82'`. After `MOV AL,X` executes, what is in AL?

**Options:**
- A) 82H
- B) 52H
- C) 38H
- D) The address of X

**Correct answer:** C

**Explanation:**
In quotes the digits are a character string, so the byte stored is the ASCII code of the first character, '8', which is 38H.

**Difficulty:** Medium

**Topic:** Character strings

**Source:** Lecture 4, character strings

---

### MCQ-005

**Question:**
X is defined with `X DB 5 DUP(15)`. After `MOV AL,X` executes, what is in AL?

**Options:**
- A) 15H
- B) 0FH
- C) 05H
- D) The offset of X

**Correct answer:** B

**Explanation:**
5 DUP(15) stores the decimal value 15 five times, and 15 decimal is 0FH. MOV AL,X reads the first of those bytes.

**Difficulty:** Medium

**Topic:** DUP

**Source:** Lecture 4, DUP

---

### MCQ-006

**Question:**
Which data directive defines a data type of ten bytes?

**Options:**
- A) DB
- B) DW
- C) DD
- D) DT

**Correct answer:** D

**Explanation:**
The five data directives are DB for a byte, DW for a word, DD for a doubleword, DQ for a quadword and DT for ten bytes.

**Difficulty:** Easy

**Topic:** Defining data types

**Source:** Lecture 4, defining data types

---

### MCQ-007

**Question:**
If CS = 1000H and IP = 2000H, what is the address of the next instruction executed?

**Options:**
- A) 3000H
- B) 12000H
- C) 10200H
- D) 1002000H

**Correct answer:** B

**Explanation:**
The physical address is the segment shifted one hex digit, giving 10000H, plus the offset 2000H, which is 12000H.

**Difficulty:** Medium

**Topic:** Segment and offset arithmetic

**Source:** Lecture 4, the exam program on the Q slide

---

### MCQ-008

**Question:**
`Std DD 1,6,5,8,9` begins at offset 2002H. What is the offset of the second value, 6?

**Options:**
- A) 2003H
- B) 2004H
- C) 2006H
- D) 200AH

**Correct answer:** C

**Explanation:**
Each DD is four bytes, so the first value occupies 2002H to 2005H and the second value begins at 2006H.

**Difficulty:** Medium

**Topic:** Defining data types

**Source:** Lecture 4, the exam program on the Q slide

---

### MCQ-009

**Question:**
AX contains 6521H. After `SUB AL, AH` executes, what does AX contain?

**Options:**
- A) 65BCH
- B) 2165H
- C) 4400H
- D) 0065H

**Correct answer:** A

**Explanation:**
AH is 65H and AL is 21H. SUB AL,AH computes 21H - 65H = BCH with a borrow, and writes the result into AL, so AX becomes 65BCH while AH keeps its value.

**Difficulty:** Hard

**Topic:** Arithmetic and register halves

**Source:** Lecture 4, the exam program on the Q slide

---

### MCQ-010

**Question:**
A microprocessor uses 6 bits for its operation code. How many different operations can it support?

**Options:**
- A) 6
- B) 12
- C) 64
- D) 128

**Correct answer:** C

**Explanation:**
Six bits give 2^6, which is 64 different codes, so the system can support 64 operations.

**Difficulty:** Easy

**Topic:** Instruction encoding

**Source:** Lecture 4, the exam program on the Q slide

---

## TRUE_FALSE

### TF-001

**Statement:**
An identifier may begin with a digit as long as the rest of the name is valid.

**Correct answer:** False

**Correction:**
A digit may not be the first character of an identifier; letters, ?, _ and $ may, and @ should be avoided while . may appear but not first.

**Explanation:**
This rule is why $50 and 23AC are invalid data item names on the slide's own question.

**Difficulty:** Easy

**Topic:** Identifiers

**Source:** Lecture 4, which characters an identifier may use

---

### TF-002

**Statement:**
The EQU directive gives a name to a value, and the assembler substitutes that value wherever the name appears.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
`Val EQU 5` or `Val=5` makes Val stand for 5 throughout the program, substituted by the assembler rather than stored in memory.

**Difficulty:** Easy

**Topic:** EQUATE directives

**Source:** Lecture 4, EQUATE directives

---

### TF-003

**Statement:**
With PUBLIC combining, segments of the same name are placed at the same start address and their sizes are added.

**Correct answer:** False

**Correction:**
With PUBLIC combining, segments of the same name are joined end to end. Placing them at the same start address with the largest size is COMMON, and adding their sizes is STACK.

**Explanation:**
The three combine values behave differently: PUBLIC joins end to end, COMMON overlays at the same address, and STACK adds the sizes.

**Difficulty:** Hard

**Topic:** Segment directives

**Source:** Lecture 4, PUBLIC, COMMON and STACK combining

---

### TF-004

**Statement:**
ASSUME tells the assembler which segment register belongs to which segment, and it generates no machine code.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
ASSUME is a directive in the form ASSUME SS: stackname, DS: datasegname, CS: codesegname; it informs the assembler and produces nothing in the object code.

**Difficulty:** Medium

**Topic:** ASSUME

**Source:** Lecture 4, ASSUME

---

### TF-005

**Statement:**
A comment on a source line generates no machine code.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Text after a semicolon is a comment for the reader; the assembler ignores it and emits nothing for it.

**Difficulty:** Easy

**Topic:** Comments

**Source:** Lecture 4, comments

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Describe the four fields of an assembly statement line and say which of them produce machine code.

**Model answer:**
A statement line is [identifier] Operation [operand(s)] [; comment]. The identifier is optional and is a name for a data item or a label for an instruction, procedure or segment. The operation is required and is either an instruction, which the assembler translates into machine code, or a directive, which tells the assembler to do something and generates none. The operands give the data or addresses the operation works on. The comment starts with a semicolon and is for the reader only. So only the operation field, when it holds an instruction, produces machine code, together with whatever its operands encode.

**Key points:**
- Order: identifier, operation, operands, comment.
- Identifier names a data item or labels an instruction.
- Operation is an instruction (machine code) or a directive (none).
- Comment follows a semicolon and generates nothing.

**Difficulty:** Easy

**Topic:** The statement line

**Source:** Lecture 4, the statement line and its four fields

---

### ORAL-002

**Question:**
Explain the difference between a name and a label, and give the identifier rules.

**Model answer:**
Both are identifiers, which are names applied to items in the program that you expect to reference. A name refers to the address of a data item, as in COUNTER DB 0. A label refers to the address of an instruction, a procedure or a segment, as in B30: ADD BL,25. The rules for the characters are that an identifier may contain letters, digits, ?, _, $, @ and ., but a digit may not be the first character and neither may a period, and @ should be avoided. Reserved words cannot be used as identifiers at all, because the assembler has already claimed them.

**Key points:**
- A name addresses data; a label addresses an instruction, procedure or segment.
- Letters, digits, ?, _, $, @ and . are allowed.
- No digit or period first; @ avoided.
- Reserved words are not available as names.

**Difficulty:** Medium

**Topic:** Identifiers

**Source:** Lecture 4, identifiers and which characters an identifier may use

---

### ORAL-003

**Question:**
Explain the SEGMENT directive and the three combine values PUBLIC, COMMON and STACK.

**Model answer:**
A segment is declared with segment-name SEGMENT [align] [combine] ['class'] and closed with segment-name ENDS. The align value decides the boundary the segment starts on, with PARA causing it to begin on a paragraph boundary. The combine value decides how segments of the same name are joined at link time: PUBLIC joins them end to end, COMMON puts them at the same start address and takes the largest size, and STACK adds their sizes together. The class name groups segments of the same kind.

**Key points:**
- Form: name SEGMENT [align] [combine] ['class'] and name ENDS.
- PARA aligns on a paragraph boundary.
- PUBLIC joins end to end, COMMON overlays at the same address, STACK adds sizes.
- The class groups segments of a kind.

**Difficulty:** Hard

**Topic:** Segment directives

**Source:** Lecture 4, SEGMENT and ENDS

---

### ORAL-004

**Question:**
Explain the simplified segment directives .MODEL, .STACK, .DATA and .CODE and the defaults they carry.

**Model answer:**
The simplified directives replace the full SEGMENT declarations. .MODEL comes first, before any segment, and states the memory model: Small, Medium, Compact, Large or Huge, which fixes how many code segments and how many data segments the program will use. .STACK then declares the stack segment, with a default size of 1024 bytes, and .DATA and .CODE declare the data and code segments with the default names _DATA and _TEXT, the stack taking the name STACK. .STARTUP and .EXIT generate the program's entry and exit code, so the programmer does not write them out.

**Key points:**
- .MODEL comes first and names the memory model.
- .STACK defaults to 1024 bytes and the name STACK.
- .DATA and .CODE default to _DATA and _TEXT.
- .STARTUP and .EXIT generate entry and exit code.

**Difficulty:** Medium

**Topic:** Simplified segment directives

**Source:** Lecture 4, .MODEL, .STACK, .DATA and .CODE

---

### ORAL-005

**Question:**
Explain how DB, DW, DD, DQ and DT define data, and what `?` and DUP do.

**Model answer:**
Data is defined as [name] Dn expression, where the directive fixes how many bytes each value takes: DB one byte, DW a word, DD a doubleword, DQ a quadword and DT ten bytes. A question mark reserves space without giving it a value, so the contents are whatever was already in memory. DUP repeats a definition: n DUP(value) makes n copies of value, and DUPs can be nested, as in 3 DUP(2 DUP(2 DUP('5'))). Character strings go in quotes, where each character contributes its ASCII code.

**Key points:**
- DB, DW, DD, DQ, DT give one, two, four, eight and ten bytes.
- `?` reserves space with no value.
- n DUP(value) makes n copies and may be nested.
- Quoted characters store their ASCII codes.

**Difficulty:** Medium

**Topic:** Defining data types

**Source:** Lecture 4, defining data types, DUP and character strings

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the exam questions on the slides (marked answers included) are the source for MCQ-003 to MCQ-010 and TF-001. Where the slide's own wording is ambiguous it is recorded in the lecture's Needs Checking rather than copied into a question.
- Source material used: Lecture 4, Requirements for Coding in Assembly Language, 37 slides, including the twenty questions on the Q slide.
- Anything that needs verification: the slide marks PROG.CRP as the cross-reference file; that spelling is flagged in the lecture's Needs Checking, so no question here depends on it.
