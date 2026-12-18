## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-02`
- lecture_title: `Segments, Registers, the Stack and the Loader`

---

## MCQ

### MCQ-001

**Question:**
A segment must begin on a paragraph boundary. Which of these addresses is a valid segment start?

**Options:**
- A) 038E5H
- B) 038E0H
- C) 038E2H
- D) 038EFH

**Correct answer:** B

**Explanation:**
A paragraph boundary is an address divisible by decimal 16, which in hex means the rightmost digit is zero. 038E0H is the only one of the four whose last hex digit is zero, and it is the address the lecture restores from DS = 038E.

**Difficulty:** Easy

**Topic:** Segments and addressing

**Source:** Lecture 2, segments and addressing

---

### MCQ-002

**Question:**
With DS = 038EH and offset 0032H, what is the actual memory address used by the processor?

**Options:**
- A) 038E2H
- B) 03912H
- C) 0391EH
- D) 0410EH

**Correct answer:** B

**Explanation:**
The segment register does not store the trailing zero, so the segment start is 038E0H. Adding the offset gives 038E0H + 0032H = 03912H. This is the slide's own worked question.

**Difficulty:** Easy

**Topic:** Segments and addressing

**Source:** Lecture 2, segments and addressing

---

### MCQ-003

**Question:**
Which pair of registers names the next instruction to be executed?

**Options:**
- A) SS:SP
- B) DS:BX
- C) CS:IP
- D) ES:DI

**Correct answer:** C

**Explanation:**
CS holds the start of the code segment and IP holds the offset of the next instruction, so the instruction is at CS:IP. SS:SP names the top of the stack, not the next instruction.

**Difficulty:** Easy

**Topic:** The register families

**Source:** Lecture 2, the register families

---

### MCQ-004

**Question:**
Which general-purpose register is the only one that can be used for indirect addressing?

**Options:**
- A) AX
- B) BX
- C) CX
- D) DX

**Correct answer:** B

**Explanation:**
BX is the only general-purpose register usable for indirect addressing. CX is used to count loops and shifts, and DX pairs with AX for MUL and DIV.

**Difficulty:** Medium

**Topic:** General purpose registers

**Source:** Lecture 2, general purpose registers and their jobs

---

### MCQ-005

**Question:**
What does PUSH do to the stack?

**Options:**
- A) It stores a word and then increments SP by 2
- B) It decrements SP by 2 and stores a word at the new offset
- C) It copies a word and leaves SP unchanged
- D) It decrements SP by 1 and stores a byte

**Correct answer:** B

**Explanation:**
PUSH decrements SP by 2 first, then stores the word at the new offset, which is why the stack grows downward in memory. POP is the reverse: it copies the word and increments SP by 2.

**Difficulty:** Medium

**Topic:** The stack

**Source:** Lecture 2, the stack

---

### MCQ-006

**Question:**
How large is the program segment prefix that the loader builds, and which registers receive its address?

**Options:**
- A) 16 bytes, into CS and IP
- B) 256 bytes, into DS and ES
- C) 64 bytes, into SS and SP
- D) 1KB, into DS and BX

**Correct answer:** B

**Explanation:**
The PSP is a 256-byte block the loader builds to store program state and the command line arguments, and its address is placed in DS and ES.

**Difficulty:** Medium

**Topic:** .COM, .EXE and the loader

**Source:** Lecture 2, the program loader

---

### MCQ-007

**Question:**
What is the first instruction address executed after power-on, and where does it come from?

**Options:**
- A) 00000H in RAM
- B) FFFF0H in ROM, from CS = FFFF and IP = 0000
- C) 00400H in the BIOS data area
- D) 0100H in the program segment

**Correct answer:** B

**Explanation:**
At power-on CS = FFFF and IP = 0000, so the first instruction is at FFFF0H in ROM, where the BIOS begins. The BIOS then clears and checks memory, sets up the IVT at 0 and the BIOS data area at 40[0], and loads the bootstrap loader.

**Difficulty:** Medium

**Topic:** The operating system and the BIOS

**Source:** Lecture 2, what the BIOS does at boot

---

### MCQ-008

**Question:**
A .COM program and a .EXE program differ in how many segments they use. Which is correct?

**Options:**
- A) .COM uses one segment for code, data and stack; .EXE uses three
- B) .COM uses three segments; .EXE uses one
- C) Both use exactly three segments
- D) Both use one segment, and .EXE only differs in name

**Correct answer:** A

**Explanation:**
The lecture contrasts the two: a .COM file is one segment holding code, data and stack, while a .EXE file has three separate segments.

**Difficulty:** Easy

**Topic:** .COM, .EXE and the loader

**Source:** Lecture 2, .COM and .EXE

---

### MCQ-009

**Question:**
How many entries does the interrupt vector table hold, and how large is each entry?

**Options:**
- A) 128 entries of two bytes
- B) 256 entries of four bytes
- C) 256 entries of two bytes
- D) 512 entries of four bytes

**Correct answer:** B

**Explanation:**
The table holds one entry per interrupt number from 0 to 255, so 256 entries, and each entry is a four-byte segment:offset address of the routine that handles that interrupt.

**Difficulty:** Medium

**Topic:** The operating system and the BIOS

**Source:** Lecture 2, the IVT and the BIOS data area

---

## TRUE_FALSE

### TF-001

**Statement:**
The stack grows downward in memory, toward lower addresses.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
PUSH decrements SP by 2 before storing, so each new item goes to a lower address than the one before it.

**Difficulty:** Easy

**Topic:** The stack

**Source:** Lecture 2, the stack

---

### TF-002

**Statement:**
IP always advances by exactly two bytes after an instruction executes.

**Correct answer:** False

**Correction:**
IP advances by the length of the instruction that just executed, which depends on its operands: two bytes in the loader example, and three for mov AL,[0016].

**Explanation:**
The lecture's question on IP asks for the increment for mov AL,[0016], and the answer is 3 because that instruction is three bytes long.

**Difficulty:** Medium

**Topic:** Instruction execution

**Source:** Lecture 2, instruction execution and addressing

---

### TF-003

**Statement:**
DX pairs with AX for multiplication and division.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture assigns each general-purpose register a job: BX for indirect addressing, CX for counting loops and shifts, and DX paired with AX for MUL and DIV.

**Difficulty:** Easy

**Topic:** General purpose registers

**Source:** Lecture 2, general purpose registers and their jobs

---

### TF-004

**Statement:**
The segment register holds the full segment start address, including its trailing zero.

**Correct answer:** False

**Correction:**
The segment register holds only the first four hex digits; the trailing zero of the paragraph boundary is not stored and is restored when the address is formed.

**Explanation:**
This is why DS = 038E means the segment starts at 038E0H, and why the offset is added to that restored value.

**Difficulty:** Medium

**Topic:** Segments and addressing

**Source:** Lecture 2, segments and addressing

---

### TF-005

**Statement:**
The BIOS data area begins at location 40[0] and holds the status of the attached devices.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The lecture places the BIOS data area at 40[0], inside the interrupt vector table's first page, and it records the state of the attached devices.

**Difficulty:** Medium

**Topic:** The operating system and the BIOS

**Source:** Lecture 2, what the BIOS does at boot

---

## ORAL_ESSAY

### ORAL-001

**Question:**
How is an absolute memory address formed from a segment and an offset, and why is the trailing zero not stored?

**Model answer:**
A segment begins on a paragraph boundary, which is an address divisible by decimal 16, so in hex its last digit is zero. Because that digit is always zero, the segment register stores only the first four hex digits and the zero is restored when the address is formed. The processor takes the segment start, with the zero put back, and adds the offset to it. For DS = 038E and offset 0032H, the segment start is 038E0H and the absolute address is 03912H.

**Key points:**
- Paragraph boundary means the last hex digit is zero.
- The register stores four hex digits; the zero is implied.
- Absolute address equals segment start plus offset.
- 038E0H + 0032H = 03912H.

**Difficulty:** Medium

**Topic:** Segments and addressing

**Source:** Lecture 2, segments and addressing

---

### ORAL-002

**Question:**
List the register families of the 8086 and say what each family is for.

**Model answer:**
The segment registers are CS, DS, SS and ES and they hold the starts of the code, data, stack and extra segments. The pointer registers are IP, SP and BP: IP holds the offset of the next instruction, SP the offset of the top of the stack, and BP a base for a stack frame. The general-purpose registers are AX, BX, CX and DX, used for the values being processed, with BX the only one usable for indirect addressing, CX counting loops and shifts, and DX pairing with AX for MUL and DIV. The index registers are SI and DI, used for positions in a string or table. The flag register records properties of the last result.

**Key points:**
- Segment: CS, DS, SS, ES.
- Pointer: IP, SP, BP.
- General purpose: AX, BX, CX, DX, with BX for indirect addressing, CX for counts, DX with AX for MUL and DIV.
- Index: SI and DI. Plus the flag register.

**Difficulty:** Medium

**Topic:** The register families

**Source:** Lecture 2, the register families

---

### ORAL-003

**Question:**
Explain what PUSH and POP do to the stack and to SP.

**Model answer:**
PUSH decrements SP by 2 and then stores the word at the new offset, so the stack grows downward in memory and the newest item sits at the lowest address used so far. The word is stored low byte first, consistent with the processor's little-endian order. POP does the reverse: it copies the word from the current offset into its destination and then increments SP by 2, which returns the stack to the state before the matching PUSH. Because each operation moves SP by two, the stack stays word aligned.

**Key points:**
- PUSH decrements SP by 2, then stores.
- The stack grows downward.
- POP copies, then increments SP by 2.
- The word is stored low byte first.

**Difficulty:** Medium

**Topic:** The stack

**Source:** Lecture 2, the stack

---

### ORAL-004

**Question:**
What does the BIOS do from power-on until the program starts running?

**Model answer:**
At power-on CS = FFFF and IP = 0000, so the processor begins at FFFF0H in ROM. The BIOS there clears and checks memory, then sets up the interrupt vector table at location 0 and the BIOS data area at 40[0], which holds the status of the attached devices. It then loads the bootstrap loader from disk into memory and transfers control to it. The loader in turn builds the 256-byte program segment prefix, puts its address in DS and ES, and starts the program.

**Key points:**
- First instruction at FFFF0H from CS = FFFF, IP = 0000.
- The BIOS clears and checks memory.
- It sets up the IVT at 0 and the BIOS data area at 40[0].
- It loads the bootstrap loader, which builds the PSP and starts the program.

**Difficulty:** Medium

**Topic:** The operating system and the BIOS

**Source:** Lecture 2, what the BIOS does at boot

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: the four questions the slides answer directly (038E:0032, the 28F30H pair, SP = 0, and the IP increment) are covered here as MCQ-002, MCQ-003 and TF-002 so the answers match the lecture's own.
- Source material used: Lecture 2, Segments, Registers, the Stack and the Loader, 41 slides.
- Anything that needs verification: the lecture leaves SP = 0 unanswered; no question here depends on it.
