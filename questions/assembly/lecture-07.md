## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-07`
- lecture_title: `Short, Near and Far Jumps, Loops and Procedures`

---

## MCQ

### MCQ-001

**Question:**
A short address in a jump instruction is one byte. What distance can it reach?

**Options:**
- A) -128 (80H) to 127 (7FH), inside the same segment
- B) -32768 to 32767, inside the same segment
- C) Anywhere in another segment
- D) 0 to 255 bytes forward only

**Correct answer:** A

**Explanation:**
A short address is one byte and its range is -128 to 127, written 80H to 7FH in two's complement, and it stays inside the current segment.

**Difficulty:** Easy

**Topic:** Short, near and far addresses

**Source:** Lecture 7, short, near and far addresses

---

### MCQ-002

**Question:**
Which instruction is available in short form only, with no near or far form?

**Options:**
- A) JMP
- B) Jnnn
- C) LOOP
- D) CALL

**Correct answer:** C

**Explanation:**
The slide's table gives LOOP short only. JMP can be short, near or far; a conditional jump can be short or near from the 386 on but never far; CALL can be near or far but never short.

**Difficulty:** Medium

**Topic:** Which instruction can reach how far

**Source:** Lecture 7, which instruction can reach how far

---

### MCQ-003

**Question:**
What does LOOP do?

**Options:**
- A) It decrements CX and jumps back while CX is not zero
- B) It increments CX and jumps while CX is not zero
- C) It tests ZF and jumps if it is set
- D) It compares two operands and stores the difference

**Correct answer:** A

**Explanation:**
LOOP decrements CX implicitly and jumps back to its target while CX is not zero, which makes it the counted loop of the processor.

**Difficulty:** Easy

**Topic:** LOOP

**Source:** Lecture 7, LOOP and its two conditional variants

---

### MCQ-004

**Question:**
What does LOOPNE (LOOPNZ) test in addition to CX?

**Options:**
- A) That ZF = 1
- B) That ZF = 0
- C) That CF = 1
- D) That SF = 0

**Correct answer:** B

**Explanation:**
LOOPNZ/LOOPNE loops while CX > 0 and ZF = 0. Its counterpart LOOPZ/LOOPE loops while CX > 0 and ZF = 1.

**Difficulty:** Medium

**Topic:** LOOP variants

**Source:** Lecture 7, LOOP and its two conditional variants

---

### MCQ-005

**Question:**
What does CMP do with its result?

**Options:**
- A) It stores the difference in the first operand
- B) It stores the difference in the second operand
- C) It stores nothing; it only sets the flags
- D) It stores the result in AX

**Correct answer:** C

**Explanation:**
CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing. The conditional jumps read those flags afterwards.

**Difficulty:** Easy

**Topic:** CMP

**Source:** Lecture 7, CMP

---

### MCQ-006

**Question:**
After CMP, which jump tests for unsigned "above"?

**Options:**
- A) JA / JNBE, which needs CF = 0 and ZF = 0
- B) JG / JNLE, which needs OF, SF and ZF
- C) JB / JNAE, which needs CF = 1
- D) JLE / JNG, which needs OF, SF and ZF

**Correct answer:** A

**Explanation:**
The unsigned words are above and below: JA/JNBE jumps when CF and ZF are both clear, which means the first operand was above the second. JG and JL belong to signed comparisons.

**Difficulty:** Medium

**Topic:** Conditional jumps on unsigned data

**Source:** Lecture 7, conditional jumps on unsigned data

---

### MCQ-007

**Question:**
Which flags does JG (JNLE) test?

**Options:**
- A) CF and ZF
- B) OF, SF and ZF
- C) SF only
- D) No flags at all

**Correct answer:** B

**Explanation:**
The signed jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three again.

**Difficulty:** Medium

**Topic:** Conditional jumps on signed data

**Source:** Lecture 7, conditional jumps on signed data

---

### MCQ-008

**Question:**
Which flag does JCXZ test?

**Options:**
- A) CF
- B) ZF
- C) SF
- D) None; it tests CX itself

**Correct answer:** D

**Explanation:**
JCXZ is the odd one in the special tests: it jumps when CX is zero, so it needs no flag at all. The others test CF, OF, PF or SF.

**Difficulty:** Medium

**Topic:** Special arithmetic tests

**Source:** Lecture 7, the special arithmetic tests

---

### MCQ-009

**Question:**
What does CALL save, and what does RET do with it?

**Options:**
- A) CALL saves the flags; RET restores them
- B) CALL saves the address of the next instruction on the stack; RET pops it and returns there
- C) CALL saves the arguments; RET discards them
- D) CALL saves BP; RET restores BP

**Correct answer:** B

**Explanation:**
CALL transfers control to the procedure and pushes the address of the instruction after the CALL. RET pops that address and returns, so nested calls return in the reverse order they were made.

**Difficulty:** Easy

**Topic:** CALL and RET

**Source:** Lecture 7, CALL and RET

---

### MCQ-010

**Question:**
After the standard prologue `PUSH BP` and `MOV BP,SP`, where is the return address?

**Options:**
- A) At BP
- B) At BP+2
- C) At BP+4
- D) At BP+6

**Correct answer:** B

**Explanation:**
The saved BP is at BP, the return address at BP+2, and the arguments begin at BP+4 and above, which is why the by-value example reads [BP+6] and [BP+4].

**Difficulty:** Medium

**Topic:** Passing parameters

**Source:** Lecture 7, passing parameters by value

---

## TRUE_FALSE

### TF-001

**Statement:**
A near address is two bytes and can reach another segment.

**Correct answer:** False

**Correction:**
A near address is two bytes, -32768 to 32767, but it stays inside the current segment. It is the far address, four bytes, that can reach another segment.

**Explanation:**
Short and near both remain in the segment and differ only in the distance they can encode; only far carries a segment.

**Difficulty:** Easy

**Topic:** Short, near and far addresses

**Source:** Lecture 7, short, near and far addresses

---

### TF-002

**Statement:**
A jump to a label that appears above it in the source goes backward and can be encoded on the first pass.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
A backward jump refers to a label the assembler has already seen, so the distance is known immediately. A forward jump needs the second pass to fill the distance in.

**Difficulty:** Medium

**Topic:** Backward and forward jumps

**Source:** Lecture 7, backward and forward jumps

---

### TF-003

**Statement:**
CMP can be used to compare character strings directly.

**Correct answer:** False

**Correction:**
CMP compares numeric data only; CMPS is the instruction for comparing strings.

**Explanation:**
The slide states both halves of the rule: only compare numeric data, and use CMPS for string comparing.

**Difficulty:** Easy

**Topic:** CMP

**Source:** Lecture 7, CMP

---

### TF-004

**Statement:**
A procedure that passes its arguments on the stack and returns with `RET 4` discards four bytes of arguments as it returns.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The optional immediate on RET is added to SP after the return address is popped, which removes the pushed arguments and restores the caller's stack.

**Difficulty:** Medium

**Topic:** CALL and RET

**Source:** Lecture 7, CALL and RET

---

### TF-005

**Statement:**
Passing a parameter by reference gives the procedure the data itself, so it works on a copy.

**Correct answer:** False

**Correction:**
Passing by reference gives the procedure the addresses of the data, with LEA or PUSH OFFSET, so it can read and change the original through indirect addressing. Giving the data itself is passing by value.

**Explanation:**
The lecture contrasts the two: by value sends a copy, by reference sends the address.

**Difficulty:** Easy

**Topic:** Passing parameters

**Source:** Lecture 7, passing parameters by value and by reference

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the three address sizes in a jump instruction and which instructions may use each.

**Model answer:**
A short address is one byte and reaches -128 to 127, staying in the segment. A near address is two bytes and reaches -32768 to 32767, also inside the segment. A far address is four bytes and carries a segment and an offset, so it can reach another segment. The instructions differ in what they may use: JMP can be short, near or far; a conditional jump can be short, or near from the 386 onward, but never far; LOOP is short only; and CALL can be near or far but never short.

**Key points:**
- Short: one byte, -128 to 127, same segment.
- Near: two bytes, -32768 to 32767, same segment.
- Far: four bytes, segment:offset, another segment.
- JMP all three, Jnnn short or near, LOOP short only, CALL near or far.

**Difficulty:** Medium

**Topic:** Short, near and far addresses

**Source:** Lecture 7, short, near and far addresses and the reach table

---

### ORAL-002

**Question:**
Explain CMP and how the conditional jumps use its flags, for unsigned and for signed data.

**Model answer:**
CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing, so the operands are unchanged. The conditional jumps then read those flags. For unsigned data the words are above and below: JA/JNBE needs CF and ZF clear, JAE/JNB and JB/JNAE test CF, and JBE/JNA tests the flags that follow from the subtraction. For signed data the words are greater and less, and the jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three. Equality is ZF in both worlds, which is why JE and JNE appear in both tables.

**Key points:**
- CMP subtracts and stores nothing, setting six flags.
- Unsigned: JA, JAE, JB, JBE with CF and ZF.
- Signed: JG, JGE, JL, JLE with OF, SF and ZF.
- JE and JNE test ZF and serve both.

**Difficulty:** Hard

**Topic:** CMP and conditional jumps

**Source:** Lecture 7, CMP and the two jump tables

---

### ORAL-003

**Question:**
Explain what happens on the stack when one procedure calls another, using the lecture's nested-call program.

**Model answer:**
The main program calls B10, so CALL pushes the address of the instruction after it, 0003, and jumps to B10. B10 calls C10, so its CALL pushes the address of its own next instruction, 000B, and jumps to C10. C10 returns first, and its RET pops 000B, so control comes back into B10 at the instruction after its CALL. B10's RET then pops 0003, returning to the main program. The stack therefore holds the return addresses in the order they were pushed and releases them in the reverse order, which is why the two RETs restore the calls correctly. With the stack starting at SP = 0040H, the first push moves SP to 003EH.

**Key points:**
- CALL pushes the address of the next instruction.
- Nested calls push their return addresses in order.
- RET pops in the reverse order, so C10 returns to B10 and B10 to main.
- SP moves down by two for each push.

**Difficulty:** Hard

**Topic:** CALL and the stack

**Source:** Lecture 7, the nested-call program and the stack

---

### ORAL-004

**Question:**
Explain passing parameters by value and by reference, in registers and on the stack.

**Model answer:**
Passing by value gives the procedure the data itself, so it works on a copy. In registers that means loading the values into registers, as in MOV AX,MULTIPLICAND and MOV BX,MULTIPLIER, then calling the procedure. On the stack it means PUSH MULTIPLICAND and PUSH MULTIPLIER before the call, and the procedure sets up a frame with PUSH BP and MOV BP,SP so that it can read them at BP+6 and BP+4. Passing by reference gives the procedure the addresses instead: in registers with LEA BX,MULTIPLICAND and LEA SI,MULTIPLIER, or on the stack with PUSH OFFSET, after which the procedure loads the addresses into registers and reads through them. By reference lets the procedure change the caller's data; by value cannot.

**Key points:**
- By value sends a copy, in registers or pushed on the stack.
- The frame makes the pushed arguments reachable at BP+4 and above.
- By reference sends addresses, with LEA or PUSH OFFSET.
- Only by reference can change the original data.

**Difficulty:** Medium

**Topic:** Passing parameters

**Source:** Lecture 7, passing parameters by value and by reference

---

### ORAL-005

**Question:**
What is the standard prologue and epilogue for a called procedure, and what does it protect?

**Model answer:**
The standard practice begins with PUSH BP and MOV BP,SP, which saves the caller's frame pointer and establishes a new frame for this procedure. Then PUSHF and PUSHA save the flags and the eight general registers, and at the end POPA and POPF restore them, followed by POP BP and RET. Saving the registers and flags means the procedure can use them freely without changing what the caller had, so the caller sees nothing of the procedure's work except its result.

**Key points:**
- PUSH BP and MOV BP,SP set up the frame.
- PUSHF and PUSHA save flags and registers.
- POPA, POPF and POP BP restore them before RET.
- The caller's registers and flags come back unchanged.

**Difficulty:** Medium

**Topic:** A common practice

**Source:** Lecture 7, a common practice for a called procedure

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the JBE row on the slide prints AF where the other unsigned rows use CF, and that discrepancy is recorded in the lecture's Needs Checking, so no question here depends on JBE's flag list.
- Source material used: Lecture 7, Short, Near and Far Jumps, Loops and Procedures, 27 slides.
- Anything that needs verification: the stack trace slides keep SP at 003EH after the second push; the lecture flags this, and ORAL-003 only uses the first push's SP value.
