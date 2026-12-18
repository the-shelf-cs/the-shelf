## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-08`
- lecture_title: `Machine Language: How Instructions Become Bytes`

---

## MCQ

### MCQ-001

**Question:**
What are the four fields of a 16-bit mode instruction, in order?

**Options:**
- A) Opcode, MOD-REG-R/M, displacement, immediate
- B) Opcode, displacement, immediate, MOD-REG-R/M
- C) Immediate, displacement, opcode, MOD-REG-R/M
- D) MOD-REG-R/M, opcode, immediate, displacement

**Correct answer:** A

**Explanation:**
The slide's Figure 4-1(a) gives opcode (1-2 bytes), MOD-REG-R/M (0-1 byte), displacement (0-1 byte) and immediate (0-2 bytes), in that order. A field that is not needed is left out.

**Difficulty:** Easy

**Topic:** The instruction format

**Source:** Lecture 8, the 16-bit instruction format

---

### MCQ-002

**Question:**
What does D = 1 mean in an instruction's opcode byte?

**Options:**
- A) The data flows to REG from R/M
- B) The data flows from REG to R/M
- C) A word moves
- D) A byte moves

**Correct answer:** A

**Explanation:**
D is the direction bit: D = 1 means the data flows to REG from R/M, and D = 0 means it flows from REG to R/M. W is the separate size bit, 1 for word and above, 0 for a byte.

**Difficulty:** Easy

**Topic:** The D and W bits

**Source:** Lecture 8, the D and W bits

---

### MCQ-003

**Question:**
What does MOD = 01 mean in the MOD-REG-R/M byte?

**Options:**
- A) No displacement
- B) An 8-bit sign-extended displacement follows
- C) A 16-bit signed displacement follows
- D) R/M is a register

**Correct answer:** B

**Explanation:**
Table 4-1 gives 00 as no displacement, 01 as an 8-bit sign-extended displacement, 10 as a 16-bit signed displacement, and 11 as R/M being a register.

**Difficulty:** Easy

**Topic:** The MOD field

**Source:** Lecture 8, Table 4-1

---

### MCQ-004

**Question:**
With MOD = 11, which register does the R/M code 101 name when W = 1?

**Options:**
- A) CH
- B) BP
- C) DI
- D) SI

**Correct answer:** B

**Explanation:**
Table 4-3 gives 101 as CH with W = 0 and BP with W = 1. With MOD = 11 the R/M field is read from that table rather than from the memory modes of Table 4-4.

**Difficulty:** Medium

**Topic:** The REG and R/M codes

**Source:** Lecture 8, Table 4-3

---

### MCQ-005

**Question:**
What is MOV BP,SP encoded as?

**Options:**
- A) 8BEC
- B) 8AC3
- C) 8CCB
- D) 885600

**Correct answer:** A

**Explanation:**
The opcode byte is 10001011, the MOV bits with D = 1 and W = 1, which is 8BH. The second byte is MOD = 11, REG = 101 for BP and R/M = 100 for SP, which is ECH.

**Difficulty:** Medium

**Topic:** Worked encodings

**Source:** Lecture 8, MOV BP,SP

---

### MCQ-006

**Question:**
What is MOV AL,BL encoded as?

**Options:**
- A) 8BEC
- B) 8AC3
- C) 8A15
- D) 8CCB

**Correct answer:** B

**Explanation:**
The data flows from BL into AL, so D = 0, and both are bytes, so W = 0, giving the opcode byte 10001010, which is 8AH. The second byte is 11 011 000, MOD = 11, REG = BL, R/M = AL, which is C3H.

**Difficulty:** Medium

**Topic:** Worked encodings

**Source:** Lecture 8, MOV AL,BL

---

### MCQ-007

**Question:**
MOV DL,[DI] is 8A15 and MOV DL,[DI+1] is 8A5501. What makes the second one a byte longer?

**Options:**
- A) The opcode changed
- B) MOD went from 00 to 01, so a one-byte displacement follows
- C) W changed from 0 to 1
- D) The REG field changed

**Correct answer:** B

**Explanation:**
The opcode byte and the REG and R/M fields are the same in both. The second byte differs only in MOD: 00 means no displacement, 01 means an 8-bit sign-extended displacement follows, which is the extra byte 01.

**Difficulty:** Medium

**Topic:** Worked encodings

**Source:** Lecture 8, MOV DL,[DI] and MOV DL,[DI+1]

---

### MCQ-008

**Question:**
What is MOV AX,F000H encoded as, and which template does it use?

**Options:**
- A) B800F0, from the immediate-to-register form 1 0 1 1 w reg
- B) C78700103412, from the immediate-to-memory form
- C) 88160010, from the direct addressing form
- D) 058947, from the accumulator form

**Correct answer:** A

**Explanation:**
The immediate-to-register form is 1011 followed by w and reg. With w = 1 and reg = 000 for AX the opcode byte is B8H, and the constant F000H follows low byte first as 00 F0.

**Difficulty:** Medium

**Topic:** Immediate forms

**Source:** Lecture 8, MOV AX,F000H

---

### MCQ-009

**Question:**
Why is MOV [1000H],DL four bytes long while MOV [BP],DL is three, when both have R/M = 110?

**Options:**
- A) Because W differs between them
- B) Because MOD = 00 with R/M = 110 is direct addressing, so a two-byte address follows
- C) Because DL is a byte register in one of them
- D) Because one of them uses a segment override

**Correct answer:** B

**Explanation:**
With MOD = 00 the R/M code 110 means direct addressing, the special addressing mode, so the instruction carries a two-byte address. With MOD = 01 the same code means SS:[BP] and only a one-byte displacement follows, which is 00.

**Difficulty:** Hard

**Topic:** Direct addressing

**Source:** Lecture 8, MOV [1000H],DL and MOV [BP],DL

---

### MCQ-010

**Question:**
What is INC AL encoded as, and what does the fixed REG field of its template mean?

**Options:**
- A) FEC0, and REG = 000 because INC names no second operand
- B) 40, and REG = 000 because INC names no second operand
- C) FEC0, and REG = 000 names AX as the destination
- D) 8AC3, and REG = 011 names BL

**Correct answer:** A

**Explanation:**
The template is 1111111 W followed by Mod 000 R/M. With W = 0 the opcode byte is FEH, and the second byte is 11 000 000 for MOD = 11 and R/M = AL, which is C0H. The REG bits are fixed at 000 because INC has only one operand.

**Difficulty:** Medium

**Topic:** INC encoding

**Source:** Lecture 8, INC

---

## TRUE_FALSE

### TF-001

**Statement:**
Machine language instructions on the 8086 through the 80286 vary in length from one byte to as many as thirteen bytes.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The slide gives that range and adds that there are over 100,000 variations of machine language instructions, with no complete list of them.

**Difficulty:** Easy

**Topic:** What machine language is

**Source:** Lecture 8, what machine language is

---

### TF-002

**Statement:**
In Table 4-4, the R/M code 110 always means the operand is at SS:[BP].

**Correct answer:** False

**Correction:**
The code 110 means SS:[BP] only when MOD is not 00. With MOD = 00 it is the special addressing mode, direct addressing, and a two-byte address follows the operand byte.

**Explanation:**
The slide's table marks that row with a note pointing to the special addressing mode, and MOV [1000H],DL shows the case in practice.

**Difficulty:** Hard

**Topic:** The R/M codes

**Source:** Lecture 8, Table 4-4 and the direct addressing slide

---

### TF-003

**Statement:**
In the segment-register MOV, the general register is named in the R/M field and the segment register in the REG field.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
MOV BX,CS is 8C CB: MOD = 11, REG = 001 which Table 4-6 reads as CS, and R/M = 011 which Table 4-3 reads as BX.

**Difficulty:** Medium

**Topic:** Segment registers

**Source:** Lecture 8, MOV BX,CS and Table 4-6

---

### TF-004

**Statement:**
CS can be loaded with a MOV instruction.

**Correct answer:** False

**Correction:**
MOV CS,R/M and POP CS are not allowed. CS can be read, as in MOV BX,CS, but not loaded that way; a far jump or a far return changes it.

**Explanation:**
The note on the segment register table states the restriction explicitly.

**Difficulty:** Medium

**Topic:** Segment registers

**Source:** Lecture 8, Table 4-6

---

### TF-005

**Statement:**
The immediate-to-accumulator form of ADD needs no operand byte, so ADD AX,4789H is three bytes long.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The template is 0000010 W followed directly by the data. With W = 1 the opcode byte is 05H and the constant follows as 89 47, giving 05 89 47.

**Difficulty:** Medium

**Topic:** ADD encoding

**Source:** Lecture 8, ADD AX,4789H

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Take MOV DL,[DI+1] apart into its bytes and explain what each field does.

**Model answer:**
The instruction is 8A 55 01. The first byte 8AH is 1000 1010: the six MOV opcode bits 100010, then D = 0 and W = 0, which says a byte flows from the REG operand into the R/M operand, so the memory location is the destination. The second byte 55H is 01 010 101: MOD = 01 says a one-byte displacement follows, REG = 010 is DL from Table 4-3 with W = 0, and R/M = 101 is DS:[DI] from Table 4-4. The last byte 01H is the displacement, sign-extended to sixteen bits.

**Key points:**
- 8A: MOV, D = 0, W = 0, so a byte goes to memory.
- MOD = 01 means one displacement byte.
- REG = 010 is DL; R/M = 101 is DS:[DI].
- 01 is the displacement.

**Difficulty:** Medium

**Topic:** Worked encodings

**Source:** Lecture 8, MOV DL,[DI+1]

---

### ORAL-002

**Question:**
Explain the MOD field, its four values, and why the R/M field has two meanings.

**Model answer:**
MOD is the first two bits of the MOD-REG-R/M byte. 00 means there is no displacement, 01 means an 8-bit sign-extended displacement follows, 10 means a 16-bit signed displacement follows, and 11 means the R/M field names a register rather than a memory operand. That last value is why the R/M field has two meanings: with MOD = 11 it is read from Table 4-3, the register table, and with 00, 01 or 10 it is read from Table 4-4, the memory addressing modes. One three-bit field, two tables, and MOD decides which one applies.

**Key points:**
- MOD = 00 no displacement, 01 one sign-extended byte, 10 two signed bytes, 11 register.
- MOD = 11 makes R/M a register from Table 4-3.
- Otherwise R/M is a memory mode from Table 4-4.
- MOD also decides the instruction's length.

**Difficulty:** Medium

**Topic:** The MOD field

**Source:** Lecture 8, Table 4-1 and the two register tables

---

### ORAL-003

**Question:**
How do you encode an immediate into a memory location? Use MOV WORD PTR [BX+1000H],1234H.

**Model answer:**
The immediate-to-R/M template is 1100011 W followed by Mod 000 R/M and then the data, and here W = 1 because a word is written, so the opcode byte is 11000111, which is C7H. The second byte is MOD = 10 because the displacement 1000H needs two bytes, REG = 000 as the fixed marker of this template, and R/M = 111 which is DS:[BX] in Table 4-4, giving 1000 0111, which is 87H. Then come the two displacement bytes 00 10 for 1000H and the two immediate bytes 34 12 for 1234H, both low byte first. The whole instruction is C7 87 00 10 34 12.

**Key points:**
- Template 1100011 W with the REG bits fixed at 000.
- W = 1 gives the opcode C7.
- MOD = 10 and R/M = 111 give 87, the DS:[BX] mode with a two-byte displacement.
- Displacement then immediate, each low byte first.

**Difficulty:** Hard

**Topic:** Immediate to memory

**Source:** Lecture 8, MOV WORD PTR [BX+1000H],1234H

---

### ORAL-004

**Question:**
Why does ADD have three code templates while INC has one?

**Model answer:**
ADD has three because its operand pairs are too different for one encoding: R/M with R, 000000 d W, covers a register or memory destination with a register source and uses d for the direction; immediate to R/M, 100000 s W, covers a constant destination that is not the accumulator and uses s for the size of the constant; and immediate to AC, 0000010 W, is a short form for adding a constant to the accumulator, which needs no operand byte at all. INC has a single operand, so there is no direction to choose and no second register to name: its template is 1111111 W followed by Mod 000 R/M, with the REG bits fixed, and INC AL comes out as FE C0.

**Key points:**
- ADD: R/M with R, immediate to R/M, immediate to accumulator.
- d chooses direction, s chooses the constant's size.
- The accumulator form needs no operand byte.
- INC has one operand, so its REG bits are fixed at 000.

**Difficulty:** Hard

**Topic:** ADD and INC encoding

**Source:** Lecture 8, the ADD and INC slides

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: this lecture set has no questions slide, so the questions are built from its encodings and tables. The worked byte strings are the ones printed on the slides.
- Source material used: Lecture 8, Machine Language, 25 slides.
- Anything that needs verification: the s bit in ADD's immediate form and the meaning of AC are not explained on the slides; they are recorded in the lecture's Needs Checking and only used here as the slides use them.
