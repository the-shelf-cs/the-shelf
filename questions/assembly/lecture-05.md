## METADATA

- subject_slug: `assembly`
- subject_code: `CS214P`
- subject_name: `Assembly Language`
- lecture_id: `lecture-05`
- lecture_title: `Assembling, Linking, and Executing Programs`

---

## MCQ

### MCQ-001

**Question:**
Which six phases take a program from source text to a running instruction?

**Options:**
- A) Editor, preprocessor, compiler, linker, loader, and the CPU executing each instruction
- B) Editor, assembler, debugger, linker, loader, and the operating system
- C) Compiler, assembler, debugger, linker, loader, and the BIOS
- D) Editor, preprocessor, assembler, debugger, loader, and the CPU

**Correct answer:** A

**Explanation:**
The slide's six phases are the editor, the preprocessor, the compiler (the assembler in this course), the linker, the loader, and then the CPU executing each instruction.

**Difficulty:** Easy

**Topic:** Six phases

**Source:** Lecture 5, six phases

---

### MCQ-002

**Question:**
What does the assembler build during its first pass?

**Options:**
- A) The .EXE file
- B) The symbol table of names and labels with their relative offsets
- C) The map file
- D) The program segment prefix

**Correct answer:** B

**Explanation:**
The first pass builds the symbol table, recording the names and labels with the number of bytes each occupies and its start and stop offsets in the segment, and determines how many bytes each instruction takes.

**Difficulty:** Easy

**Topic:** The first pass

**Source:** Lecture 5, the assembler's first pass

---

### MCQ-003

**Question:**
Which file tells you which instructions reference which data items?

**Options:**
- A) The .OBJ file
- B) The .LIST file
- C) The .CRF file
- D) The .map file

**Correct answer:** C

**Explanation:**
The cross-reference file, .CRF, records which instructions reference which data items. The .LIST file is for the machine code of each instruction and for error diagnostics, and the .OBJ file is what the linker needs.

**Difficulty:** Medium

**Topic:** The three files

**Source:** Lecture 5, the assembler's second pass

---

### MCQ-004

**Question:**
Which of these does the linker do?

**Options:**
- A) Translate assembly source into object code
- B) Convert .OBJ into .EXE, complete unresolved offsets and combine separately assembled programs
- C) Build the program segment prefix
- D) Execute each instruction

**Correct answer:** B

**Explanation:**
Linking converts the object file into an executable, initialises the module with the specialized instructions for loading and execution, completes unresolved offsets, and can combine separately assembled programs. Building the PSP is the loader's job.

**Difficulty:** Easy

**Topic:** Linking

**Source:** Lecture 5, linking and the .map file

---

### MCQ-005

**Question:**
What does the loader put into CS and IP?

**Options:**
- A) The address of the PSP
- B) The program entry point, shown on the map as 0005:0000
- C) The stack segment and the stack pointer
- D) The start of the data segment twice

**Correct answer:** B

**Explanation:**
The loader sets CS:IP to the program entry point, which the slide's Prog.map prints as 0005:0000. DS and ES receive the PSP address, and SS:SP the stack.

**Difficulty:** Medium

**Topic:** Loading and executing

**Source:** Lecture 5, loading and executing: the PSP

---

### MCQ-006

**Question:**
How large is the program segment prefix, and where does the .EXE go in relation to it?

**Options:**
- A) 64 bytes, with the .EXE before it
- B) 256 bytes, with the .EXE stored after it
- C) 256 bytes, with the .EXE stored inside it
- D) 1KB, with the .EXE before it

**Correct answer:** B

**Explanation:**
The loader constructs the 256-byte PSP on the available segment and stores the .EXE after it, then loads DS and ES with the PSP's address.

**Difficulty:** Medium

**Topic:** Loading and executing

**Source:** Lecture 5, loading and executing: the PSP

---

### MCQ-007

**Question:**
What does the second pass of the assembler produce?

**Options:**
- A) Only the symbol table
- B) The complete object code for each instruction, using the symbol table
- C) The map file and the entry point
- D) The PSP and the segment registers

**Correct answer:** B

**Explanation:**
The second pass reads the source again, uses the symbol table built in the first pass to generate the complete object code for each instruction, and writes the .OBJ, .LIST and .CRF files.

**Difficulty:** Medium

**Topic:** The second pass

**Source:** Lecture 5, the assembler's second pass

---

### MCQ-008

**Question:**
What does the map file list for each segment?

**Options:**
- A) Only its name
- B) Its START, STOP and LENGTH with its NAME and CLASS, plus the program entry point
- C) The machine code of every instruction
- D) The names of the data items and the instructions that use them

**Correct answer:** B

**Explanation:**
Prog.map gives each segment's START, STOP and LENGTH along with its NAME and CLASS, and it prints the program entry point, which is what the loader uses for CS:IP.

**Difficulty:** Medium

**Topic:** Linking and the .map file

**Source:** Lecture 5, linking and the .map file

---

## TRUE_FALSE

### TF-001

**Statement:**
The .OBJ file is the assembler's output and is required for linking a program into an EXE.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
The object file holds the object code and a header for unresolved offsets, and the linker needs it to produce the .EXE.

**Difficulty:** Easy

**Topic:** The three files

**Source:** Lecture 5, the assembler's second pass

---

### TF-002

**Statement:**
Assembling a program means translating the source into object code, calculating the offsets of data and instructions, and creating a header for unresolved offsets.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
Those three actions are the lecture's own definition of assembling.

**Difficulty:** Medium

**Topic:** Six phases

**Source:** Lecture 5, six phases

---

### TF-003

**Statement:**
The loader translates the assembly source into object code.

**Correct answer:** False

**Correction:**
The loader loads an executable into memory for execution: it resolves incomplete offsets, drops the header, builds the PSP and sets the segment registers and CS:IP. Translating source into object code is the assembler's job.

**Explanation:**
Each of the six phases does one job, and the loader is the last of them before the CPU executes the instructions.

**Difficulty:** Easy

**Topic:** Loading and executing

**Source:** Lecture 5, loading and executing: the PSP

---

### TF-004

**Statement:**
The .LIST file is used for knowing the generated machine code for each instruction and for error diagnostics.

**Correct answer:** True

**Correction:**
N/A

**Explanation:**
That is exactly how the lecture describes the listing file, as distinct from the .CRF file, which shows which instructions reference which data items.

**Difficulty:** Easy

**Topic:** The three files

**Source:** Lecture 5, the assembler's second pass

---

### TF-005

**Statement:**
The linker builds the program segment prefix.

**Correct answer:** False

**Correction:**
The loader builds the 256-byte program segment prefix. The linker converts the .OBJ file into an .EXE and completes the unresolved offsets.

**Explanation:**
The PSP belongs to loading, which is the phase after linking.

**Difficulty:** Medium

**Topic:** Linking

**Source:** Lecture 5, linking and loading

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Walk through the six phases a program passes through, naming the file each phase produces.

**Model answer:**
The editor writes the source, prog.asm. The preprocessor prepares it, and the compiler, which in this course is the assembler, translates it into object code, prog.obj, with the optional listing prog.lst and cross-reference prog.crf. The linker converts the object file into an executable, prog.exe, and can also produce a library prog.lib and a map prog.map. The loader then loads the executable into memory, builds the PSP, drops the header and sets the registers so that execution can begin. Finally the CPU executes each instruction.

**Key points:**
- Editor produces prog.asm.
- Assembler produces prog.obj, with optional .lst and .crf.
- Linker produces prog.exe, with optional .lib and .map.
- Loader loads and sets up; the CPU executes.

**Difficulty:** Easy

**Topic:** Six phases

**Source:** Lecture 5, six phases and the file flow

---

### ORAL-002

**Question:**
Explain the two passes of the assembler and why two are needed.

**Model answer:**
On the first pass the assembler reads the source and builds the symbol table: every name and label with the number of bytes it occupies and its start and stop offsets within the segment, and it works out how many bytes each instruction will take. On the second pass it reads the source again and uses that table to generate the complete object code for each instruction, writing the .OBJ file for the linker, the .LIST file with the machine code and any errors, and the .CRF file showing which instructions reference which data items. Two passes are needed because a forward reference names something whose address is not yet known when the line is first read; the first pass records the name and the second fills in the address once every offset is settled.

**Key points:**
- First pass builds the symbol table and the instruction sizes.
- Second pass generates object code from the table.
- Three files: .OBJ, .LIST, .CRF.
- Forward references need the second pass.

**Difficulty:** Medium

**Topic:** The two passes

**Source:** Lecture 5, the first and second passes

---

### ORAL-003

**Question:**
What does the linker do, and what does its map file tell you?

**Model answer:**
The linker converts the .OBJ file into an .EXE, initialises the module with the specialized instructions needed for loading and execution, completes the unresolved offsets left in the object file, and combines separately assembled programs into one executable. Its map file, Prog.map, lists each segment with its NAME and CLASS and its START, STOP and LENGTH addresses, and it prints the program entry point, the segment and offset the loader will put into CS:IP.

**Key points:**
- .OBJ to .EXE.
- Adds the specialized loading instructions.
- Completes unresolved offsets and combines modules.
- The map lists START, STOP, LENGTH, NAME, CLASS and the entry point.

**Difficulty:** Medium

**Topic:** Linking

**Source:** Lecture 5, linking and the .map file

---

### ORAL-004

**Question:**
What does the loader do to a program before the first instruction runs?

**Model answer:**
The loader loads the executable into memory and resolves any incomplete offsets, then drops the header that the linker left at the start of the file. It builds the 256-byte program segment prefix on the available segment, stores the .EXE after it, and loads DS and ES with the PSP's address. It sets CS:IP to the program entry point, which the map file shows as 0005:0000, and SS:SP to the stack. When all of that is done the program's first instruction is ready to execute.

**Key points:**
- Loads and resolves incomplete offsets.
- Drops the header.
- Builds the 256-byte PSP, stores the .EXE after it, puts its address in DS and ES.
- Sets CS:IP to the entry point and SS:SP to the stack.

**Difficulty:** Medium

**Topic:** Loading and executing

**Source:** Lecture 5, loading and executing: the PSP

---

## AUTHOR NOTES (OPTIONAL)

- Notes for the Agent: this lecture has no questions slide, so every question here is built from the lecture's own definitions of the six phases, the two passes, the three files, linking and loading.
- Source material used: Lecture 5, Assembling, Linking, and Executing Programs, 11 slides.
- Anything that needs verification: the lecture's figure-only slides are credited to Peter Abel's book, which is recorded in the lecture's Needs Checking.
