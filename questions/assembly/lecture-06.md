## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-06`
- lecture_title: `Data Transfer Instructions and Addressing Modes`

---

## MCQ

### MCQ-001

**Question:**
What is the form of the MOV instruction, and what does it move?

**Options:**
- A) `MOV R/M, R/M/I`, moving data from the address of the second operand to the address of the first
- B) `MOV R, M`, moving only from memory to a register
- C) `MOV M, M`, moving from memory to memory
- D) `MOV I, R`, moving an immediate into a register only

**Correct answer:** A

**Explanation:**
MOV takes a register or memory destination and a register, memory or immediate source, and copies the data from the source's address to the destination's address.

**Difficulty:** Easy

**Topic:** The MOV instruction

**Source:** Lecture 6, the MOV instruction and the size rule

---

### MCQ-002

**Question:**
Which combination of operands does the assembler refuse?

**Options:**
- A) Register to register
- B) Immediate to register
- C) Memory to memory
- D) Register to memory

**Correct answer:** C

**Explanation:**
The two operands of MOV must agree in size, and memory to memory is not allowed: at least one operand must be a register or an immediate. MOVS and CMPS are the only instructions that work with two memory operands.

**Difficulty:** Easy

**Topic:** The MOV instruction

**Source:** Lecture 6, the size rule

---

### MCQ-003

**Question:**
What does LEA do?

**Options:**
- A) It loads the data stored at a memory address
- B) It loads the offset address of a memory operand into a register
- C) It exchanges two operands
- D) It loads a segment register

**Correct answer:** B

**Explanation:**
LEA, `LEA R, M`, puts the offset address of the memory operand into a register instead of the data at that address. The assembler operator OFFSET does the same thing in a MOV.

**Difficulty:** Medium

**Topic:** LEA

**Source:** Lecture 6, LEA

---

### MCQ-004

**Question:**
Which flags do INC and DEC affect?

**Options:**
- A) OF, SF and ZF
- B) AF, CF, PF, OF, SF and ZF
- C) Only ZF
- D) Only CF

**Correct answer:** A

**Explanation:**
INC and DEC change the operand by 1 and affect OF, SF and ZF, which is why DEC combined with JNZ makes the countdown loop. The six-flag list belongs to ADD and SUB.

**Difficulty:** Medium

**Topic:** INC and DEC

**Source:** Lecture 6, INC and DEC

---

### MCQ-005

**Question:**
`DIV` is given a byte operand. Where do the two results go?

**Options:**
- A) Quotient in AL, remainder in AH
- B) Quotient in AX, remainder in DX
- C) Quotient in AH, remainder in AL
- D) Quotient in DX, remainder in AX

**Correct answer:** A

**Explanation:**
DIV is unsigned. With a byte operand, AX is divided by the operand, the quotient goes to AL and the remainder to AH. With a word operand, the quotient goes to AX and the remainder to DX.

**Difficulty:** Medium

**Topic:** Arithmetic instructions

**Source:** Lecture 6, the arithmetic instructions

---

### MCQ-006

**Question:**
What does the INT instruction save on the stack?

**Options:**
- A) Only IP
- B) The flags, then CS and IP
- C) AX, BX, CX and DX
- D) The segment registers only

**Correct answer:** B

**Explanation:**
INT pushes the flags, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine. IRET pops those registers back and returns to the instruction after the INT.

**Difficulty:** Medium

**Topic:** The INT instruction

**Source:** Lecture 6, the INT instruction

---

### MCQ-007

**Question:**
Which registers may hold an address in indirect memory addressing, and which segment does BP use by default?

**Options:**
- A) BX, BP, DI, SI; BP uses SS
- B) AX, BX, CX, DX; BP uses DS
- C) BX, CX, DX, SI; BP uses ES
- D) BX, BP, DI, SI; BP uses DS

**Correct answer:** A

**Explanation:**
Indirect addressing brackets one of BX, BP, DI or SI. The segment pairing follows the register: BX, SI and DI use DS, while BP uses SS.

**Difficulty:** Medium

**Topic:** Indirect memory addressing

**Source:** Lecture 6, indirect memory addressing

---

### MCQ-008

**Question:**
What is the segment override prefix for ES, and where does it go?

**Options:**
- A) 26H, inserted immediately before the instruction
- B) 2EH, inserted after the instruction
- C) 26H, inserted at the end of the segment
- D) 36H, placed in a register first

**Correct answer:** A

**Explanation:**
The override is a one-byte prefix, 26H for ES, that the assembler inserts immediately before the instruction so it uses that segment instead of the default. It is written in source as ES: [BX].

**Difficulty:** Hard

**Topic:** The segment override prefix

**Source:** Lecture 6, the segment override prefix

---

### MCQ-009

**Question:**
What is the difference between a NEAR address and a FAR address?

**Options:**
- A) NEAR is a 16-bit offset that assumes DS for data and CS for instructions; FAR is segment:offset and can reach another segment
- B) NEAR is segment:offset; FAR is an offset only
- C) NEAR can reach any segment; FAR only the current one
- D) There is no difference in the 8086

**Correct answer:** A

**Explanation:**
A NEAR address is only the 16-bit offset, so the instruction assumes DS for data and CS for instructions. A FAR address carries both a segment and an offset and can therefore reach another segment.

**Difficulty:** Medium

**Topic:** NEAR and FAR addresses

**Source:** Lecture 6, NEAR and FAR addresses

---

### MCQ-010

**Question:**
`Byte_TABEL[2]` and `Byte_TABEL+2` are written in source. How does the assembler treat them, and what does the 2 count?

**Options:**
- A) As different expressions; the 2 counts entries
- B) As the same expression; the 2 counts bytes
- C) As different expressions; the 2 counts words
- D) As the same expression; the 2 counts bits

**Correct answer:** B

**Explanation:**
Direct-offset addressing writes a named address plus a constant, and the assembler treats the bracketed and added forms as the same expression. The offset counts bytes, not entries.

**Difficulty:** Medium

**Topic:** Direct-offset addressing

**Source:** Lecture 6, direct-offset addressing

---

## TRUE_FALSE

### TF-001

**Statement:**
XCHG allows both of its operands to be memory locations.

**Correct answer:** False

**Correction:**
XCHG swaps the contents of its two operands, but only one of them may be memory; the other must be a register.

**Explanation:**
The same restriction that stops MOV from moving memory to memory applies to XCHG.

**Difficulty:** Easy

**Topic:** XCHG

**Source:** Lecture 6, XCHG

---

### TF-002

**Statement:**
In register addressing, both operands are registers, and the slide calls it the fastest type of operation because there is no reference to memory.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Register addressing is the (R,R) mode, and with no memory access the operation completes fastest.

**Difficulty:** Easy

**Topic:** Register addressing

**Source:** Lecture 6, register addressing

---

### TF-003

**Statement:**
In immediate addressing, the first operand defines the length of the data.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The second operand is the constant held in the instruction, and the destination, which is the first operand, settles whether one byte or two are involved.

**Difficulty:** Medium

**Topic:** Immediate addressing

**Source:** Lecture 6, immediate addressing

---

### TF-004

**Statement:**
Base-index addressing adds two of BX, BP, DI and SI to each other, as in [BX+SI].

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Base-index addressing combines two of those four registers, and adding a displacement as well, as in [BX+SI+10], makes it base-index with displacement.

**Difficulty:** Easy

**Topic:** Base-index addressing

**Source:** Lecture 6, base-index addressing

---

### TF-005

**Statement:**
MOVSX and MOVZX are original 8086 instructions for moving between sizes.

**Correct answer:** False

**Correction:**
MOVSX and MOVZX were introduced with the 80386 and later processors; they solve the size problem by copying a smaller operand into a larger one and filling the new high bits.

**Explanation:**
On the 8086 the two operands of MOV must agree in size, so a move between sizes needs a separate step.

**Difficulty:** Medium

**Topic:** MOVSX and MOVZX

**Source:** Lecture 6, MOVSX and MOVZX

---

## ORAL_ESSAY

### ORAL-001

**Question:**
State the size rule for MOV and explain how MOVSX and MOVZX deal with it.

**Model answer:**
The two operands of MOV must agree in size, and memory to memory is not allowed, so one operand is a register or an immediate. That rule means a byte cannot be moved directly into a word register. MOVSX and MOVZX, added with the 80386 and later, solve this: both copy a smaller operand into a larger one, and MOVSX fills the new high bits with copies of the sign bit so the value keeps its sign, while MOVZX fills them with zeros so the value is treated as unsigned.

**Key points:**
- MOV operands must match in size; no memory to memory.
- MOVSX and MOVZX move a smaller operand into a larger one.
- MOVSX sign-extends; MOVZX zero-extends.
- They exist from the 80386 onward.

**Difficulty:** Medium

**Topic:** The MOV instruction

**Source:** Lecture 6, the size rule and MOVSX/MOVZX

---

### ORAL-002

**Question:**
Explain LEA and OFFSET, and why loading an address rather than data matters.

**Model answer:**
LEA, `LEA R, M`, loads the offset address of a memory operand into a register instead of loading the data stored there. The assembler operator OFFSET does the same thing inside a MOV, as in `MOV BX,OFFSET DATA`. Loading an address rather than data is what makes indirect addressing and loops possible: once a register holds the address of a table entry, the program can use that register to reach the data, change the register to move along the table, and repeat. Only BX, DI and SI are used this way with LEA in the lecture's examples.

**Key points:**
- LEA puts an offset address into a register.
- OFFSET is the assembler operator that returns a label's offset.
- The address, not the data, is what indirect addressing and loops need.
- BX, DI and SI are the registers used.

**Difficulty:** Medium

**Topic:** LEA

**Source:** Lecture 6, LEA

---

### ORAL-003

**Question:**
Name the addressing modes of the 8086 as the lecture presents them and give one example of each.

**Model answer:**
Register addressing has both operands as registers, as in MOV AX,BX. Immediate addressing has a constant in the instruction, as in MOV AL,25. Direct memory addressing names a memory location, as in MOV AL,[1234H]. Direct-offset addressing adds a constant to a name, as in Byte_TABEL[2] or Byte_TABEL+2. Indirect memory addressing puts the address in a register, as in [BX]. Base displacement addressing adds a displacement to one base register, as in [BX+2] or [DI+12]. Base-index addressing adds two registers, as in [BX+SI], and with a displacement as in [BX+SI+10] it is base-index with displacement.

**Key points:**
- Register: both operands registers.
- Immediate: a constant in the instruction.
- Direct: a named address.
- Direct-offset: name plus constant, counted in bytes.
- Indirect: address in BX, BP, DI or SI.
- Base displacement and base index, with and without a displacement.

**Difficulty:** Medium

**Topic:** Addressing modes

**Source:** Lecture 6, the addressing mode sections

---

### ORAL-004

**Question:**
Explain the INT instruction and its return.

**Model answer:**
INT performs a program interrupt. It pushes the flags onto the stack, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine that handles that interrupt number. The routine does its work and returns with IRET, which pops IP, CS and the flags back, restoring the interrupted program so it continues at the instruction after the INT. In this lecture the three programs use INT to print characters, to read a character from the keyboard, and to exit to DOS.

**Key points:**
- INT pushes the flags, clears IF and TF, then pushes CS and IP.
- Control goes to the interrupt routine.
- IRET pops IP, CS and the flags.
- Execution resumes after the INT.

**Difficulty:** Medium

**Topic:** The INT instruction

**Source:** Lecture 6, the INT instruction

---

### ORAL-005

**Question:**
How does the processor choose the segment for a memory operand, and how can that choice be changed?

**Model answer:**
In the register-based addressing modes the segment is fixed by the register used: BX, SI and DI pair with DS, and BP pairs with SS. In direct memory addressing the operand names the address and DS is used. A NEAR address is only an offset and so follows the same rules, while a FAR address carries its own segment. To use a different segment for one instruction, the programmer writes a segment override such as ES: [BX], and the assembler inserts the one-byte prefix 26H immediately before the instruction.

**Key points:**
- BX, SI and DI use DS; BP uses SS.
- Direct memory addressing uses DS.
- NEAR is an offset and follows the defaults; FAR carries its segment.
- The override prefix, 26H for ES, is inserted before the instruction.

**Difficulty:** Hard

**Topic:** Segment override prefix

**Source:** Lecture 6, the segment override prefix

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: this lecture has no questions slide, so the questions come from its own instruction forms, flag lists, addressing modes and the three programs.
- Source material used: Lecture 6, Data Transfer Instructions and Addressing Modes, 34 slides.
- Anything that needs verification: several slide-level defects (the stray RET beside DIV, the MOV ES examples, the missing addresses on two examples, the 2020-2021 header) are recorded in the lecture's Needs Checking, and no question here depends on them.
