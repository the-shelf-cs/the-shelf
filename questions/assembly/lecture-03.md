## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-03`
- lecture_title: `The Debug Program`

---

## MCQ

### MCQ-001

**Question:**
In DEBUG, what does the number 25 that you type mean?

**Options:**
- A) 25 decimal
- B) 25H, which is 37 decimal
- C) 25 binary
- D) An error, because numbers must be decimal

**Correct answer:** B

**Explanation:**
One of DEBUG's rules is that every number you type is hexadecimal, so 25 means 25H, which is 37 in decimal.

**Difficulty:** Easy

**Topic:** Rules of DEBUG commands

**Source:** Lecture 3, rules of DEBUG commands

---

### MCQ-002

**Question:**
A dump line produced by the D command has three parts. Which are they?

**Options:**
- A) The command, the count and the checksum
- B) The address of the first byte, sixteen bytes in hex, and the same sixteen bytes as ASCII
- C) The segment, the offset and the flags
- D) The opcode, the operands and the comment

**Correct answer:** B

**Explanation:**
Each dump line shows the address of its first byte, then sixteen bytes in hexadecimal, then the same sixteen bytes shown as ASCII characters.

**Difficulty:** Easy

**Topic:** The Display command: D

**Source:** Lecture 3, the D command

---

### MCQ-003

**Question:**
Which DEBUG command assembles symbolic instructions into machine code as you type them?

**Options:**
- A) A
- B) U
- C) E
- D) T

**Correct answer:** A

**Explanation:**
A accepts symbolic assembly instructions and converts them into machine code in memory. U does the opposite: it turns machine code back into symbolic code.

**Difficulty:** Easy

**Topic:** The A command

**Source:** Lecture 3, the A command

---

### MCQ-004

**Question:**
What does the U command do?

**Options:**
- A) Uploads a file into memory
- B) Unassembles machine code back into symbolic code, showing the address and the bytes
- C) Updates the registers
- D) Undoes the last command

**Correct answer:** B

**Explanation:**
Unassemble converts machine code back into symbolic code and shows the address and the bytes of each instruction, which is how you check what A actually produced.

**Difficulty:** Easy

**Topic:** The U command

**Source:** Lecture 3, the U command

---

### MCQ-005

**Question:**
The command `G=200 206` is given. What does 206 mean?

**Options:**
- A) The number of instructions to execute
- B) The breakpoint where execution stops
- C) The number of bytes to display
- D) The value to put in IP at the start

**Correct answer:** B

**Explanation:**
G runs the program, and the address after the starting address is the breakpoint: execution stops when it is reached. Here it starts at 200 and stops at 206.

**Difficulty:** Medium

**Topic:** The G command

**Source:** Lecture 3, commands and rules

---

### MCQ-006

**Question:**
Before an INT that needs a specific service, where does the function code go?

**Options:**
- A) In AL
- B) In AH
- C) In the flags
- D) In IP

**Correct answer:** B

**Explanation:**
A function code is a number placed in AH before an INT to request a specific action from the interrupt service, such as 2A for the date.

**Difficulty:** Medium

**Topic:** The INT instruction

**Source:** Lecture 3, using the INT instruction

---

### MCQ-007

**Question:**
What does the PTR operator do?

**Options:**
- A) It states the size of an operand, as in WORD PTR or BYTE PTR
- B) It points the assembler at a label
- C) It prints the registers
- D) It sets a breakpoint

**Correct answer:** A

**Explanation:**
PTR states the size of an operand when the instruction itself does not make it clear: WORD PTR for two bytes and BYTE PTR for one.

**Difficulty:** Medium

**Topic:** The PTR operator

**Source:** Lecture 3, using the PTR operator

---

### MCQ-008

**Question:**
Which command runs a single instruction and then shows the registers?

**Options:**
- A) R
- B) T
- C) P
- D) E

**Correct answer:** B

**Explanation:**
T traces one instruction and shows the registers after it, including how far IP advanced. R shows and edits the registers without executing anything, and P runs a whole procedure or interrupt routine.

**Difficulty:** Easy

**Topic:** The T command

**Source:** Lecture 3, E, R and T

---

### MCQ-009

**Question:**
How many software interrupts can the INT instruction name?

**Options:**
- A) 8
- B) 16
- C) 256
- D) 1024

**Correct answer:** C

**Explanation:**
The interrupt vector table has an entry for every interrupt number from 0 to 255, so INT X can name 256 different interrupts.

**Difficulty:** Medium

**Topic:** The INT instruction

**Source:** Lecture 3, using the INT instruction

---

## TRUE_FALSE

### TF-001

**Statement:**
In DEBUG, upper case and lower case letters mean different things, so commands must be typed in capitals.

**Correct answer:** False

**Correction:**
Case does not matter in DEBUG: commands work the same whether typed in upper or lower case.

**Explanation:**
That is one of the four rules of DEBUG commands, along with hexadecimal numbers, spaces only separating parameters, and segment:offset addresses.

**Difficulty:** Easy

**Topic:** Rules of DEBUG commands

**Source:** Lecture 3, rules of DEBUG commands

---

### TF-002

**Statement:**
The E command writes bytes into memory.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
E enters bytes at an address; R shows and edits registers; T traces one instruction.

**Difficulty:** Easy

**Topic:** The E command

**Source:** Lecture 3, E, R and T

---

### TF-003

**Statement:**
DEBUG writes addresses in the form segment:offset, with the segment before the colon.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That is one of DEBUG's rules, and an address such as 073F:0100 has the segment 073F before the colon and the offset 0100 after it.

**Difficulty:** Easy

**Topic:** Rules of DEBUG commands

**Source:** Lecture 3, rules of DEBUG commands

---

### TF-004

**Statement:**
The area at 40:00 holds the BIOS data area, which begins with four words of serial port addresses and four words of parallel port addresses.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture reads that area with D and shows the serial port addresses, then the parallel port addresses, then the equipment status word at offset 10.

**Difficulty:** Medium

**Topic:** Reading the ROM BIOS with D

**Source:** Lecture 3, reading the ROM BIOS with D

---

### TF-005

**Statement:**
DEBUG can only run a program from beginning to end; it cannot stop part way through.

**Correct answer:** False

**Correction:**
DEBUG can stop part way through: T executes one instruction at a time, and G runs until a breakpoint you give it.

**Explanation:**
Single-step mode and breakpoints are two of the reasons DEBUG is used to trace execution.

**Difficulty:** Medium

**Topic:** Tracing execution

**Source:** Lecture 3, E, R and T; the G command

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What is DEBUG, and what are its rules for typing commands?

**Model answer:**
DEBUG is a program that lets you view memory, enter programs into memory and trace their execution, showing all code and data in hexadecimal. It follows four rules. Case does not matter, so commands may be typed in upper or lower case. Every number typed is hexadecimal, so 25 means 25H, which is 37 decimal. Spaces only separate parameters and carry no other meaning. Addresses are written as segment:offset, with the segment before the colon and the offset after it, as in 073F:0100.

**Key points:**
- DEBUG views memory, enters programs and traces execution, all in hex.
- Case does not matter.
- All numbers are hexadecimal.
- Spaces only separate parameters.
- Addresses are segment:offset.

**Difficulty:** Easy

**Topic:** Rules of DEBUG commands

**Source:** Lecture 3, rules of DEBUG commands

---

### ORAL-002

**Question:**
Describe the commands used to enter and inspect a program in DEBUG, and what each one shows you.

**Model answer:**
A assembles symbolic instructions into machine code in memory, and U unassembles those bytes back into symbolic code, showing each address and its bytes, so A and U check each other. E writes bytes directly into memory. R shows the registers and lets you edit them. T executes one instruction and displays the registers afterwards, which is how you watch IP advance by the length of that instruction. G runs the program until a breakpoint you name, as in G=200 206. P runs a whole procedure or interrupt routine instead of stepping into it.

**Key points:**
- A assembles, U unassembles.
- E enters bytes; R shows and edits registers.
- T is single-step and shows IP advancing.
- G runs to a breakpoint.
- P runs a whole routine.

**Difficulty:** Medium

**Topic:** DEBUG commands

**Source:** Lecture 3, DEBUG commands

---

### ORAL-003

**Question:**
How does the INT instruction work, and what is the function code for?

**Model answer:**
INT X generates a software interrupt: the processor uses the number X to select an entry in the interrupt vector table, which holds 256 four-byte segment:offset addresses beginning at location 0, and transfers control to the routine that entry names. When the service needs to know which of its actions you want, you put a function code in AH before the INT, such as 2A to ask for the date. In DEBUG, T steps into the interrupt routine instruction by instruction while P runs the whole routine and returns.

**Key points:**
- INT X is a software interrupt chosen by the number X.
- The IVT has 256 entries of four bytes each, from location 0.
- The function code goes in AH before the INT.
- T steps into the routine, P runs it whole.

**Difficulty:** Medium

**Topic:** The INT instruction

**Source:** Lecture 3, using the INT instruction

---

### ORAL-004

**Question:**
Why does assembly need a PTR operator, and when do you use WORD PTR rather than BYTE PTR?

**Model answer:**
An instruction does not always make the size of its operand clear, and the assembler has to know whether it is working with one byte or two in order to choose the right instruction. The PTR operator states that size: WORD PTR says the operand is two bytes and BYTE PTR says it is one. It is used where the other operand does not settle the size, for example when a constant is being moved to a memory address whose declared type does not match the size you intend.

**Key points:**
- The assembler must know the operand size.
- PTR states it explicitly.
- WORD PTR is two bytes, BYTE PTR is one.
- Used where the instruction alone does not settle the size.

**Difficulty:** Medium

**Topic:** The PTR operator

**Source:** Lecture 3, using the PTR operator

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the slides ask two questions of their own, "How many?" beside INT X and "?why"; the first is answered by MCQ-009, and the second has no answer on the slide, so nothing here depends on it.
- Source material used: Lecture 3, The Debug Program, 37 slides.
- Anything that needs verification: the slide's "?why" question is left unanswered in the source, and no question in this file asks for it.
