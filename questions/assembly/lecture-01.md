## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-01`
- lecture_title: `Assembly Language: An Introduction`

---

## MCQ

### MCQ-001

**Question:**
Which program translates a program written in assembly language into machine language?

**Options:**
- A) The compiler
- B) The assembler
- C) The linker
- D) The loader

**Correct answer:** B

**Explanation:**
The slides define the assembler as the program that translates assembly language into machine language. A compiler goes from a high-level language to assembly, and the linker and loader work on the object and executable files later in the chain.

**Difficulty:** Easy

**Topic:** Levels of programming

**Source:** Lecture 1, levels of programming

---

### MCQ-002

**Question:**
How many machine instructions does one assembly language instruction correspond to?

**Options:**
- A) Exactly one
- B) At least two
- C) As many as the compiler decides
- D) It depends on the length of the line

**Correct answer:** A

**Explanation:**
Assembly is a low-level language with a one-to-one correspondence to machine code: each assembly instruction is one machine instruction. This is the property that separates it from a high-level language, where one statement generates many low-level instructions.

**Difficulty:** Easy

**Topic:** What is assembly language

**Source:** Lecture 1, levels of programming

---

### MCQ-003

**Question:**
The 8086 has 1MB of memory and, on these slides, a word size of one byte. How many bits wide is its address bus?

**Options:**
- A) 16 bits
- B) 20 bits
- C) 24 bits
- D) 32 bits

**Correct answer:** B

**Explanation:**
1MB is 2^20 bytes, and with one byte per word that is 2^20 words, so 20 bits are needed to name every word. The slide's own question "How many bits for address bus?" is answered with 20 bits.

**Difficulty:** Medium

**Topic:** Intel 8086

**Source:** Lecture 1, the 8086 slides

---

### MCQ-004

**Question:**
How is the value 0529H stored in memory on an x86 processor?

**Options:**
- A) 05 at the lower address, 29 at the higher
- B) 29 at the lower address, 05 at the higher
- C) Both bytes in the same location
- D) 05 only, since the low byte is dropped

**Correct answer:** B

**Explanation:**
x86 is little-endian: the least significant byte is stored at the lowest address. The low byte 29H goes to the lower address and the high byte 05H to the next one up.

**Difficulty:** Easy

**Topic:** Little-endian storage

**Source:** Lecture 1, addressing data in memory

---

### MCQ-005

**Question:**
A location is given as the segment:offset pair 04F00h:0003h. What absolute address does it name?

**Options:**
- A) 04F03h
- B) 04F30h
- C) 4F003h
- D) 00034F00h

**Correct answer:** A

**Explanation:**
The two parts are added: 04F00h + 0003h = 04F03h. The result is the 20-bit absolute address of the location.

**Difficulty:** Easy

**Topic:** Absolute and segment:offset addresses

**Source:** Lecture 1, absolute addresses

---

### MCQ-006

**Question:**
Where does the 8086's memory map place video RAM?

**Options:**
- A) 640K starting at 00000h
- B) 128K starting at A0000h
- C) 256K starting at C0000h
- D) The top of the 1MB space

**Correct answer:** B

**Explanation:**
The slide's memory map gives RAM 640K from 00000h, video RAM 128K from A0000h, and ROM 256K from C0000h.

**Difficulty:** Medium

**Topic:** The 8086 memory map

**Source:** Lecture 1, the 8086 memory map

---

### MCQ-007

**Question:**
What does the control unit of the processor do?

**Options:**
- A) It performs the arithmetic and logic operations
- B) It stores the values being worked on
- C) It directs the operation of the processor
- D) It carries the address to memory

**Correct answer:** C

**Explanation:**
The slides separate the two parts of the processor: the ALU performs arithmetic and logic operations, and the control unit directs the operation.

**Difficulty:** Easy

**Topic:** The CPU

**Source:** Lecture 1, the CPU and the three buses

---

### MCQ-008

**Question:**
In which order does the processor carry out its three repeating steps?

**Options:**
- A) Decode, fetch, execute
- B) Fetch, execute, decode
- C) Fetch, decode, execute
- D) Execute, fetch, decode

**Correct answer:** C

**Explanation:**
The processor reads the instruction (fetch), works out what it is (decode), and carries it out (execute), then repeats.

**Difficulty:** Easy

**Topic:** Fetch, decode, execute

**Source:** Lecture 1, fetch, decode, execute

---

### MCQ-009

**Question:**
Which statement about the 8086's data bus is correct?

**Options:**
- A) It is 8 bits wide, so one word is fetched at a time
- B) It is 16 bits wide, so two words are fetched at a time
- C) It is 20 bits wide, one bit per address line
- D) It is 32 bits wide, so four words are fetched at a time

**Correct answer:** B

**Explanation:**
The data bus is 16 bits wide and a word is 8 bits on these slides, so two words are transferred at a time. That is the slide's answer to "How many words can be fetched from a memory at a time?".

**Difficulty:** Medium

**Topic:** Intel 8086

**Source:** Lecture 1, the 8086 slides

---

## TRUE_FALSE

### TF-001

**Statement:**
A program written in assembly language for the 8086 can be assembled unchanged for a different processor family.

**Correct answer:** False

**Correction:**
A program written in assembly language is specific to one processor family; the instructions and registers it names belong to that processor, so it has to be rewritten or reassembled from different source for a different family.

**Explanation:**
Assembly is a low-level language designed for a specific processor, which is why the slides call it machine specific.

**Difficulty:** Easy

**Topic:** What is assembly language

**Source:** Lecture 1, levels of programming

---

### TF-002

**Statement:**
One statement in a high-level language can generate many low-level instructions.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
A high-level language is designed to eliminate the technicality of low-level hardware details, and one statement expands into many low-level instructions through the compiler.

**Difficulty:** Easy

**Topic:** Levels of programming

**Source:** Lecture 1, levels of programming

---

### TF-003

**Statement:**
An absolute address on the 8086 is a 20-bit value that directly references a specific memory location.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The 20-bit width follows from the 1MB address space, and an absolute address names one location directly, without a segment and an offset to add.

**Difficulty:** Easy

**Topic:** Absolute and segment:offset addresses

**Source:** Lecture 1, absolute addresses

---

### TF-004

**Statement:**
Storing the value 0529H takes two words, because a word is one byte on these slides.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
With a word size of one byte, each byte of the value occupies one word, so 0529H occupies two words at consecutive addresses.

**Difficulty:** Medium

**Topic:** Little-endian storage

**Source:** Lecture 1, addressing data in memory

---

### TF-005

**Statement:**
The ROM region of the 8086 memory map is 256K starting at C0000h.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The map gives RAM 640K at 00000h, video RAM 128K at A0000h, and ROM 256K at C0000h.

**Difficulty:** Medium

**Topic:** The 8086 memory map

**Source:** Lecture 1, the 8086 memory map

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What is assembly language, and why is it called a low-level language?

**Model answer:**
Assembly language is a programming language whose instructions are written in a symbolic format designed for one specific processor, and each of its instructions corresponds to exactly one machine instruction. It is called low-level because it sits one step above the machine's own binary code and keeps the processor's own view of the world: the programmer names registers, memory addresses and individual instructions, rather than describing a problem in general terms the way a high-level language does. The translation to machine language is done by the assembler.

**Key points:**
- Instructions are symbolic but tied to one processor family.
- One assembly instruction equals one machine instruction.
- The assembler does the translation.
- A high-level language hides hardware detail and expands one statement into many instructions.

**Difficulty:** Easy

**Topic:** What is assembly language

**Source:** Lecture 1, levels of programming

---

### ORAL-002

**Question:**
Explain the three levels of programming and how each level is translated into the level below it.

**Model answer:**
The three levels are machine language, low-level assembly language, and high-level language. Machine language is the sequence of ones and zeros the processor executes directly, one instruction at a time. Assembly language writes those same instructions symbolically, so it needs only the assembler to become machine language. A high-level language removes the hardware detail, and one of its statements can generate many low-level instructions, so it needs the compiler to become assembly language and then the assembler to become machine language. The chain is therefore high-level to assembly by compiler, and assembly to machine by assembler.

**Key points:**
- Machine language is executed directly.
- Assembly maps one instruction to one machine instruction and is translated by the assembler.
- A compiler turns high-level language into assembly.
- The full path is high-level, then assembly, then machine language.

**Difficulty:** Medium

**Topic:** Levels of programming

**Source:** Lecture 1, levels of programming

---

### ORAL-003

**Question:**
Given a memory size and a word size, how do you work out how many bits the address bus needs? Apply it to the 8086.

**Model answer:**
Divide the memory size by the word size to get the number of words, then take the base-2 logarithm of that number, because each address bit doubles the number of words that can be named. On the 8086 the memory is 1MB and, on these slides, the word size is one byte, so there are 2^20 words and the address bus needs 20 bits. The same reasoning explains the data bus: it is 16 bits wide and a word is 8 bits, so two words are fetched at a time.

**Key points:**
- Number of words equals memory size divided by word size.
- Address bits equal log base 2 of the number of words.
- 1MB with one byte per word gives 2^20 words and 20 address bits.
- A 16-bit data bus with 8-bit words moves two words per transfer.

**Difficulty:** Medium

**Topic:** Intel 8086

**Source:** Lecture 1, the 8086 slides

---

### ORAL-004

**Question:**
Why does the 8086 use a segment and an offset instead of a single address, and how do the two combine?

**Model answer:**
The 8086 has 16-bit registers, so a register can hold only 16 bits, while the address space needs 20 bits to reach all of 1MB. A single 16-bit register therefore cannot hold a complete address. The processor splits the address into two 16-bit parts, the start of a segment and an offset into it, and adds them to produce the 20-bit absolute address. For example 04F00h with offset 0003h gives 04F03h. This keeps every address expressible with the registers the processor actually has.

**Key points:**
- Registers are 16 bits; the address space is 20 bits.
- A segment start plus an offset are added to form the absolute address.
- 04F00h:0003h gives 04F03h.
- The pair lets 16-bit registers reach the whole 1MB.

**Difficulty:** Medium

**Topic:** Absolute and segment:offset addresses

**Source:** Lecture 1, absolute addresses

---

### ORAL-005

**Question:**
What does little-endian mean, and how is the value 0529H stored?

**Model answer:**
Little-endian is the x86 rule that the least significant byte of a value is stored at the lowest address. For 0529H the least significant byte is 29H, so 29H goes at the lower address and 05H at the next address up. With a word size of one byte on these slides, each byte occupies one word, so the value takes two words: 29 at the first address and 05 at the one after it. Reading the two bytes back in address order would give 2905, so the processor must know the order to reassemble the value correctly.

**Key points:**
- Least significant byte at the lowest address.
- 29H at the lower address, 05H at the higher one.
- Two bytes means two words when a word is one byte.
- The order is a property of the processor, not of the value.

**Difficulty:** Medium

**Topic:** Little-endian storage

**Source:** Lecture 1, addressing data in memory

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: every question is drawn from Lecture 1's own slides, including the three questions the slides answer directly (address bus width, words fetched at a time, words needed).
- Source material used: Lecture 1, Assembly Language, Dr. Sara El-Metwally, 29 slides.
- Anything that needs verification: the slide set gives the word size as one byte, which is the definition the address-bus arithmetic in these questions rests on; later lectures use the same convention.
