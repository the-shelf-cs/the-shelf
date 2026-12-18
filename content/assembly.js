/* ==========================================================================
   ASSEMBLY LANGUAGE — CS214P, third year Computer Science, Mansoura University.
   Lectures follow the professor's slides in her order: Sara El-Metwally, Ph.D.
   Written to the rules in AUTHORING.md.
   ========================================================================== */
window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["assembly"] = {
  "slug": "assembly",
  "title": "Assembly Language",
  "subtitle": "The 8086, DEBUG, and programs you can watch run.",
  "kicker": "Third year · CS214P",
  "accent": "#2f4b7c",
  "description": "Eight lectures that start from what a computer actually is, then build up: registers and memory addresses, DEBUG on DOSBox, the assembler's own syntax, assembling and linking, data transfer and addressing modes, branches, procedures and the stack, and finally how every one of those instructions becomes a string of bytes. The slides are the source; every example and every question comes from them.",
  "order": 1,
  "lectures": [
    {
      "title": "Assembly Language: An Introduction",
      "summary": "What the course covers, what assembly language is, and what you must know about the computer before you can write a line of it.",
      "bigPicture": "This first lecture does two jobs. It tells you how the course is run and graded, and it puts the subject in its place among the levels of programming. Then it starts the technical work: a computer is memory full of bytes with addresses, a processor that fetches and executes them, and buses that carry addresses and data between the two. Everything in the other seven lectures is built on that picture.",
      "sections": [
        {
          "heading": "The course on one page",
          "define": "**CS214P Assembly Language** meets on **Sunday, 12.20 pm – 2:10 pm**. The grade is split five ways: practical exam **10%**, midterm **10%**, oral **10%**, project **10%**, and final **60%**. The labs are assignments and solved exercises on **DOSBox**, the **Debug program**, an **8086 emulator**, and **AE-TASM**. The teaching assistants are Eng. Amira Sami, Eng. Ahmed Yousri, Eng. Ola Magdy, and Eng. Amany Sherief.",
          "explain": "Four of the five grade items are small and continuous, and together they are worth 40% before you sit the final. The tools named here are the ones you will use in every lab: DOSBox runs a small DOS machine, Debug lets you type machine code by hand and watch it run, the emulator shows the 8086 itself, and AE-TASM is the assembler that turns your source file into an executable program.",
          "example": "A student who takes the full 10% practical, 10% midterm, 10% oral and 10% project and then scores half of the 60% final finishes with 70 out of 100. The continuous work is not a formality.",
          "connect": "Every later lecture assumes these tools. Lecture 3 is entirely DEBUG, and Lecture 4 is the assembler, so the two programs named on this slide carry most of the practical side of the course.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Activities",
                "Percentages"
              ],
              "rows": [
                [
                  "Practical exam",
                  "10%"
                ],
                [
                  "Midterm",
                  "10%"
                ],
                [
                  "Oral",
                  "10%"
                ],
                [
                  "Project",
                  "10%"
                ],
                [
                  "Final",
                  "60%"
                ]
              ],
              "caption": "The grading table, as it appears on the slide.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Course labs",
                "What it is"
              ],
              "rows": [
                [
                  "Assignments and solving some exercises",
                  "The written lab work."
                ],
                [
                  "DOSBox",
                  "Runs a DOS machine on a modern computer."
                ],
                [
                  "Debug program",
                  "Types machine code directly and traces it instruction by instruction."
                ],
                [
                  "Emulator 8086",
                  "Shows the processor itself while a program runs."
                ],
                [
                  "AE-TASM",
                  "The assembler that builds an executable from your source file."
                ]
              ],
              "caption": "The lab tools named on the slide.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Course objectives",
          "define": "The course sets out to make you understand **the hardware of the personal computer**, **machine-language code and the hexadecimal format**, and **the steps involved in assembling, linking and executing a program**. On top of that you must **write assembly programs** that handle the keyboard and the screen, perform arithmetic, convert between ASCII and binary, search and sort tables, and do disk I/O; **trace machine execution** as a debugging aid; **write your own macro instructions**; and **link separately assembled programs into one executable**.",
          "explain": "Read the list in two halves. The first half is understanding: hardware, hex, and the assemble-link-execute chain. The second half is doing: keyboard and screen, arithmetic, ASCII conversion, table search and sort, disk I/O, tracing, macros, and linking. The doing half is what the project and the practical exam test.",
          "example": "The keyboard-and-screen objective is exactly what Lecture 6 delivers. Reading one character with `INT 21H` and function `01H`, then printing it back with function `02H`, is the smallest program that satisfies it.",
          "connect": "The objectives explain the shape of the whole course. Understanding the hardware (Lectures 1 and 2) comes before machine code and hex (Lectures 3 and 8), and the assemble-link-execute chain is Lecture 5.",
          "blocks": [
            {
              "type": "list",
              "ordered": false,
              "source": "lecture",
              "items": [
                "Understand the HW of the personal computer.",
                "Understand machine-language code and hexa-decimal format.",
                "Understand the steps involved in assembling, linking, and executing a program.",
                "Write programs in assembly language to handle the keyboard and screen, perform arithmetic, convert between ASCII and binary formats, perform table searches and sorts, and handle disk I/O.",
                "Trace machine execution as an aid in program debugging.",
                "Write your own macro instructions to facilitate faster coding.",
                "Linking separately assembled programs into one executable program."
              ]
            }
          ]
        },
        {
          "heading": "Where this course sits: the prerequisites chain",
          "define": "**Logic Design** is a first academic year subject, **Computers Architecture and Organization** is second year, **Assembly Language** is third year, and **Compilers, Microprocessors** and **Embedded Systems** are fourth year.",
          "explain": "The chain runs in one direction. Logic design gives you the gates and the registers; architecture gives you the organisation of a processor and its memory; assembly is where you program that organisation directly; and the fourth-year subjects either translate into it (compilers) or extend it onto real chips (microprocessors, embedded systems).",
          "example": "When Lecture 8 encodes `MOV AX,F000H` as `B8 00 F0`, you are using first-year logic (bit fields), second-year architecture (a register file and an opcode), and this course's assembler at the same time.",
          "connect": "This is why the lecture can move quickly into 8086 detail: the memory and bus material is a second-year topic being re-used, not introduced from nothing.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The prerequisites chain, in the order the slide gives it.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-01.png\" alt=\"Four academic years in order: logic design in the first year, computers architecture and organization in the second, assembly language in the third, then compilers, microprocessors and embedded systems in the fourth\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Why assembly? (Knowledge)",
          "define": "Assembly shows **how a program interfaces with the operating system, the processor and the BIOS**; **how data is represented and stored in memory and on external devices**; **how processors access and execute instructions, and how those instructions access and process data**; and **how a program accesses external devices**.",
          "explain": "These four points are all about seeing the layer that a high-level language hides. When you write in C or Python you are told what happens; in assembly you watch it happen, in registers you can name, one instruction at a time.",
          "example": "The second point is the one you can test in DEBUG: a word stored at an address is two bytes in memory, low byte first, and you can dump the memory and see the two bytes yourself.",
          "connect": "This is the argument for the whole course, and the next slide makes the same argument for the present day rather than for general knowledge.",
          "blocks": [
            {
              "type": "list",
              "ordered": false,
              "source": "lecture",
              "items": [
                "Shows how program interface with operating system, processor and BIOS.",
                "Show how data is represented and stored in memory and on external devices.",
                "Show how processors access and execute instructions and how instructions access and process data.",
                "Show how a program access external devices."
              ]
            }
          ]
        },
        {
          "heading": "Why assembly in 2026?",
          "define": "Programs written in assembly **require less memory and execution time**; they **give the programmer the flexibility to perform low-level machine operations and highly technical tasks**; and although most software is written in high-level languages, **a common practice is to recode in assembly those sections that are time-critical**.",
          "explain": "The third point is the honest one. Nobody writes a whole application in assembly today; they write the small hot part in assembly and the rest in something easier. Assembly survives because it is the only way to say exactly what the machine should do, with no compiler deciding for you.",
          "example": "The repetitive-move program in Lecture 6 copies twelve characters with a loop of four instructions. A high-level loop does the same work, but the assembly version says precisely which register holds the count and precisely when it is decremented.",
          "connect": "This is the same argument the prerequisites slide makes from the other side: compilers (fourth year) are the thing that generates this code, so knowing the output is knowing what a compiler must produce.",
          "blocks": [
            {
              "type": "note",
              "title": "Two slides with no readable text",
              "source": "interpretation",
              "text": "The lecture carries two further **Why Assembly in 2026?** slides that are pictures only. Their content cannot be read from the file, so nothing is claimed about them here. See Needs Checking."
            }
          ]
        },
        {
          "heading": "Levels of programming",
          "define": "**Machine language**: instructions in a sequence of ones and zeros that the processor executes one at a time. **Low-level assembly language**: instructions in a symbolic format designed for a specific processor, with a **one-to-one** correspondence to machine code. **High-level language**: designed to eliminate the technicality of low-level hardware details, and it **generates many low-level instructions** from one of its own.",
          "explain": "The three levels differ in how many machine instructions one written line becomes. One line of machine language is one instruction. One line of assembly is one instruction. One line of a high-level language is many instructions, chosen by the compiler. A **compiler** translates high-level language down to assembly, and an **assembler** translates assembly down to machine language.",
          "example": "`ADD AX,BX` in assembly is a single machine instruction such as `03 C3`. The single high-level line `c = a + b;` becomes several: load `a`, load `b`, add, store `c`, plus whatever the compiler needs around it.",
          "connect": "This slide is the definition of the subject: assembly is the level where the programmer still writes one line per machine instruction, which is why every instruction in Lectures 6 to 8 can be encoded by hand.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The translation chain on the slide: high-level language, compiler, low-level assembly language, assembler, machine language.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-02.png\" alt=\"The translation chain: high-level language source, a compiler, low-level assembly language, an assembler, and the machine language bits it produces\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Level",
                "What one line becomes",
                "Who translates it"
              ],
              "rows": [
                [
                  "Machine language",
                  "One instruction, written in ones and zeros",
                  "Nobody: the processor runs it directly"
                ],
                [
                  "Low-level assembly language",
                  "One instruction, in a symbolic format for one processor",
                  "The assembler"
                ],
                [
                  "High-level language",
                  "Many low-level instructions",
                  "The compiler"
                ]
              ],
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "What is assembly language?",
          "define": "**Assembly language is a low-level programming language for a computer or other programmable device, specific to a particular computer architecture.** Each personal computer has a **microprocessor** that manages the computer's arithmetical, logical and control activities, and each family of processors has **its own set of instructions** for handling operations such as getting input from the keyboard or displaying information on the screen.",
          "explain": "Two words carry the meaning. **Low-level**: you are close to the machine, one line per instruction, and you decide which register holds what. **Specific to a particular architecture**: the same program is not portable. Instructions that exist on an 8086 may not exist on another processor family, and the encodings are certainly different.",
          "example": "This course writes 8086 assembly. `MOV AX,BX` and `INT 21H` are meaningful because the 8086 and DOS provide them. Move the same source to a different processor family and the instruction set changes with it.",
          "connect": "The definition closes the loop with the levels slide: assembly sits between the machine code the processor executes and the high-level languages a compiler produces, and it is tied to one processor family by definition.",
          "blocks": []
        },
        {
          "heading": "You need to know your computer: addresses, words and memory",
          "define": "Memory is a long row of bytes. Each byte has an **address**, and a **word** is the group of bits the processor handles as one unit, with a **word size** measured in bits. The lecture's picture puts the value `0101 0000 0000` at address `500H`, an instruction `LOAD 361` at `502H`, and the data `2` at `361H`. Memory here is **1MB**.",
          "explain": "An address is a house number and memory is the street. The processor does not read a value, it reads **the value at an address**. That is why the same number can mean a piece of data or an instruction: it depends only on where it sits and what the processor is told to do with it.",
          "example": "In the slide's picture the instruction at `502H` is `LOAD 361`, and the data it loads is the `2` stored at `361H`. One address holds a command, another holds a number, and the command names the number's address.",
          "connect": "This is the vocabulary the rest of the course uses: addresses, words, and memory sizes. The next two slides turn it into arithmetic with the memory-size formula.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Memory as bytes with addresses: binary, hex, and the bytes themselves.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-03.png\" alt=\"Memory as bytes with addresses: a table of binary addresses and their hex values beside a column of memory bytes\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "formula",
              "title": "Memory size in words",
              "formula": "memory size in words = memory size in bits / word size",
              "symbols": [
                {
                  "symbol": "memory size in bits",
                  "meaning": "The total number of bits the memory holds. For 1MB that is 2^10 x 2^10 x 2^3 bits."
                },
                {
                  "symbol": "word size",
                  "meaning": "The size of one word in bits. Here the word is 1 byte, so 2^3 bits."
                },
                {
                  "symbol": "memory size in words",
                  "meaning": "How many separately addressable words the memory contains."
                }
              ],
              "measures": "How many addressable words a memory of a given size holds, once the word size is fixed.",
              "when": "When you need to know how many addresses a memory has, which is what decides the width of the address bus.",
              "example": {
                "steps": [
                  {
                    "text": "Write 1MB in bits.",
                    "math": "2^10 x 2^10 x 2^3 = 2^23 bits"
                  },
                  {
                    "text": "Divide by the word size, 1 byte = 2^3 bits.",
                    "math": "2^23 / 2^3 = 2^20 words"
                  },
                  {
                    "text": "Take the base-2 logarithm to get the address width.",
                    "math": "log2(2^20) = 20 bits"
                  }
                ],
                "result": "1MB of byte-sized words gives 2^20 addresses, so 20 address bits."
              },
              "source": "lecture"
            },
            {
              "type": "figure",
              "caption": "One word of memory, 01010110, with the address 0x1122F written in binary and in hex.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-04.png\" alt=\"One word of memory holding 01010110 with its address in binary and as 0x1122F, next to a 1MB memory block diagram\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Fetch, decode, execute",
          "define": "The processor repeats three steps: it **fetches** the next instruction from memory, it **decodes** it to find out which operation it is, and it **executes** it. On the slide, the byte `01110011` is fetched from memory, decoded as `ADD 5,2`, and executed to produce `00000111`, which is `7`.",
          "explain": "The processor can only do one thing with a byte pattern: look it up. The decode step is a lookup that turns `01110011` into the operation add, with 5 and 2 as its operands. Execution then produces the answer, `7`, which is `00000111` in eight bits.",
          "example": "`01110011` is the machine code, `ADD 5,2` is the same instruction in assembly language, and `00000111` is the result. Three different-looking things, one operation: this is why assembly and machine code are said to correspond one to one.",
          "connect": "This is the loop that every program in the course runs under, including the DEBUG traces in Lecture 3, where the `T` command performs exactly one fetch-decode-execute and then prints the registers.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Fetch, decode, execute, as drawn on the slide.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-05.png\" alt=\"Fetch, decode and execute as drawn on the slide: fetch the instruction, decode it, add 5 and 2, execute, with the instruction and a memory column\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The CPU and the three buses",
          "define": "The **ALU** (arithmetic and logic unit) does the arithmetic and the logic, the **CU** (control unit) directs the operation, and the **registers** hold the values being worked on. The three **buses** are the **address bus**, which carries the address, the **data bus**, which carries the data, and the **control bus**, which carries the signals that say whether this is a read or a write.",
          "explain": "A bus is a set of parallel wires that several parts of the machine share. The address bus is one-way: the processor says where. The data bus is two-way: data comes in on a read and goes out on a write. The control bus carries the timing and the read/write decision, so the memory knows which of the other two to obey.",
          "example": "Reading the instruction at `502H` is one bus cycle: the address bus carries `502H`, the control bus carries the read signal, and the data bus brings back the byte stored there.",
          "connect": "These are the wires that make fetch, decode and execute possible. They also set the machine's limits, which is the next slide: a 20-bit address bus is why the 8086 can reach 1MB.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Processor, memory and buses, with the direction each bus travels.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-06.png\" alt=\"Processor, memory and buses: ALU, CU and registers in the CPU, RAM and devices on the other side, joined by address, data and control buses\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Intel 8086 (x86 architecture)",
          "define": "The 8086 has **16-bit registers**, a **16-bit data bus**, **1MB** of internal memory, and a **word size of 1 byte**. Two questions follow from those numbers: **how many bits for the address bus? 20 bits**, and **how many words can be fetched from memory at a time? 2 words**.",
          "explain": "The address-bus answer comes from the memory size: 1MB is 2^20 bytes, and one byte is one word here, so 20 bits are needed to name every word. The fetch answer comes from the data bus: it is 16 bits wide and a word is 8 bits, so two words travel on it at once.",
          "example": "With 16-bit registers the largest value a register can hold is `FFFFH`, 65535. With a 20-bit address bus the largest address is `FFFFFH`, 1048575, which is the top of the 1MB.",
          "connect": "These four numbers are used in every lecture that follows: the registers of Lecture 2 are 16 bits, the addresses of Lecture 2 are 20 bits, and the machine-code fields of Lecture 8 are built from this word size.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Feature",
                "Value on the 8086",
                "What it follows from"
              ],
              "rows": [
                [
                  "Registers",
                  "16-bit",
                  "The processor's working width"
                ],
                [
                  "Data bus",
                  "16-bit",
                  "Two words can be fetched at a time"
                ],
                [
                  "Internal memory",
                  "1 MB",
                  "The size the address bus must reach"
                ],
                [
                  "Word size",
                  "1 byte",
                  "One word is one addressable unit"
                ],
                [
                  "Address bus",
                  "20 bits",
                  "1MB = 2^20 words needs 20 bits"
                ]
              ],
              "source": "lecture"
            },
            {
              "type": "figure",
              "caption": "The slide's two-part figure: CPU, RAM and devices on the system bus, and the execution unit beside the bus interface unit with its registers.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-07.png\" alt=\"The slide's two-part figure: the execution unit and bus interface unit inside the CPU on the left, and the CPU, ROM and RAM on the system bus on the right\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The 8086 memory map",
          "define": "The 1MB is divided into three blocks. **ROM, 256K**, runs from `C0000h` to `FFFFFh` and holds the **64K base system ROM** and the **192K memory expansion area ROM**. **Video display RAM, 128K**, runs from `A0000h` to `BFFFFh`. **RAM, 640K**, runs from `00000h` to `9FFFFh`, and at its bottom sit the **Interrupt Vector Table** and the **BIOS data area**.",
          "explain": "The three blocks add to the whole megabyte: 640K of RAM, 128K of video memory, and 256K of ROM. The RAM block is the part a program uses. Its lowest addresses are not free for your data, because the interrupt vector table and the BIOS data area live there.",
          "example": "A program's variables sit in the 640K RAM block. The BIOS data area inside it is the one DEBUG displays in Lecture 3, where `40[0]H` shows the serial and parallel port addresses and the equipment status word.",
          "connect": "This map explains why segment addresses in the next slides start where they do, and why the interrupt vector table that Lecture 3 reads through `INT` has a fixed address at the bottom of RAM.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The 1MB memory map with its three blocks and their addresses.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-08.png\" alt=\"The 1MB memory map: 64K base system ROM and 192K memory expansion area above, video display RAM and ROM in the middle, BIOS data area and 640K RAM below, interrupt vector table at the bottom\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Addressing data in memory: little-endian",
          "define": "**The Intel x86 processors use little-endian.** To store `0529H` in memory you need **2 words**, and the bytes go in low byte first: `29` at `04A26` and `05` at `04A27`. In the register the value is written `05 29`; in memory it is found `29` then `05`.",
          "explain": "Little-endian means the **least significant byte goes to the lowest address**. So the byte you would write second, `29`, is stored first, and the byte you would write first, `05`, is stored second. Reading the two bytes back in address order and swapping them gives the original number.",
          "example": "Store `0529H` at `04A26`: memory shows `29` at `04A26` and `05` at `04A27`. Read the word back from `04A26` and the processor assembles `05` as the high byte and `29` as the low byte, so the value is `0529H` again.",
          "connect": "This is the rule behind every memory dump in DEBUG, and it is why Lecture 3's `MOV [0016],AX` with `AX = 0248` shows `48 02` in memory rather than `02 48`.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Storing 0529H: the register holds 05 29, memory holds 29 at the lower address.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-09.png\" alt=\"Storing 0529H: the register holds 05 29, memory holds 29 at the lower address 04A26 and 05 at 04A27, with the stack labelled\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Absolute addresses and segment:offset addresses",
          "define": "**An absolute address** is a 20-bit value that directly references a specific location in memory. **A segment : offset address** combines the starting address of a segment with an offset value. On the slide, `04F03 = 04F00 + 0003`, where `04F00` is the segment and `0003` is the offset.",
          "explain": "A 20-bit address does not fit in a 16-bit register, so the 8086 keeps it in two pieces: the segment, which is where the block starts, and the offset, which is how far into that block the location sits. Add the two and you have the absolute address the memory sees.",
          "example": "The segment `04F00` with offset `0003` gives the absolute address `04F03`. Change the offset to `0001` and you are at `04F01`; change the segment to `04C00` and the same offset `0003` now points at `04C03`.",
          "connect": "This is the mechanism the whole of Lecture 2 develops: how `CS:IP`, `SS:SP` and `DS:BX` each name an absolute address from a pair of 16-bit registers.",
          "blocks": [
            {
              "type": "figure",
              "caption": "04F03 as segment 04F00 plus offset 0003, and where the segments sit in memory.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-01/fig-10.png\" alt=\"04F03 read as segment 04F00 plus offset 0003, with the segment start address, the offset, and the segments marked in a memory column\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Term",
                "Definition from the lecture"
              ],
              "rows": [
                [
                  "Absolute address",
                  "A 20-bit value that directly references a specific location in memory."
                ],
                [
                  "Segment : offset address",
                  "Combines the starting address of a segment with an offset value."
                ],
                [
                  "Example",
                  "04F03 = 04F00 + 0003"
                ]
              ],
              "source": "lecture"
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Machine language",
          "definition": "Instructions in a sequence of ones and zeros that the processor executes one at a time."
        },
        {
          "term": "Low-level assembly language",
          "definition": "Instructions in a symbolic format designed for a specific processor, with a one-to-one correspondence to machine code."
        },
        {
          "term": "High-level language",
          "definition": "A language designed to eliminate the technicality of low-level hardware details; one statement generates many low-level instructions."
        },
        {
          "term": "Compiler",
          "definition": "The program that translates a high-level language into low-level assembly language."
        },
        {
          "term": "Assembler",
          "definition": "The program that translates assembly language into machine language."
        },
        {
          "term": "Microprocessor",
          "definition": "The chip that manages the computer's arithmetical, logical and control activities."
        },
        {
          "term": "Word",
          "definition": "The group of bits the processor handles as one unit; on this course's 8086 slides the word size is 1 byte."
        },
        {
          "term": "Word size",
          "definition": "The size of one word, measured in bits."
        },
        {
          "term": "Address",
          "definition": "The number that names one location in memory."
        },
        {
          "term": "Absolute address",
          "definition": "A 20-bit value that directly references a specific location in memory."
        },
        {
          "term": "Segment : offset address",
          "definition": "An address written as the start of a segment plus an offset into it; the two are added to give the absolute address."
        },
        {
          "term": "Little-endian",
          "definition": "The x86 rule that the least significant byte of a value is stored at the lowest address."
        },
        {
          "term": "ALU",
          "definition": "Arithmetic and Logic Unit: the part of the processor that performs arithmetic and logic operations."
        },
        {
          "term": "CU",
          "definition": "Control Unit: the part of the processor that directs the operation."
        },
        {
          "term": "Register",
          "definition": "A small storage location inside the processor that holds the values being worked on."
        },
        {
          "term": "Bus",
          "definition": "A shared set of wires carrying addresses, data or control signals between the processor, memory and devices."
        },
        {
          "term": "Fetch, decode, execute",
          "definition": "The three steps the processor repeats: read the instruction, work out what it is, carry it out."
        }
      ],
      "oral": [
        {
          "concept": "What is assembly language, and why is it called low-level?",
          "answer": "Assembly language is a low-level programming language for a particular computer architecture, in which each instruction is written in a symbolic format and corresponds one to one with a machine instruction. It is called low-level because the programmer works directly with the processor's registers and memory addresses instead of leaving those decisions to a compiler. That also makes it machine specific: the instruction set belongs to one family of processors."
        },
        {
          "concept": "Explain the three levels of programming and how they are translated.",
          "answer": "Machine language is a sequence of ones and zeros that the processor executes one at a time. Low-level assembly language is the same instructions in a symbolic format for one processor, translated to machine language by an assembler. High-level language hides the hardware details, and one statement generates many low-level instructions, which a compiler produces. So the compiler sits above the assembler in the chain."
        },
        {
          "concept": "Given a memory size and a word size, how do you find the number of address bits?",
          "answer": "Divide the memory size in bits by the word size in bits to get the number of words, then take the base-2 logarithm of that number. For 1MB with a word of one byte, the memory is two to the twenty-three bits, the word is two to the three bits, so there are two to the twenty words, and twenty bits are needed to address them."
        },
        {
          "concept": "Why does the 8086 need a segment and an offset instead of one address?",
          "answer": "Because its registers are 16 bits wide and can hold only values up to FFFFH, while the address bus is 20 bits wide and reaches FFFFFH. The processor therefore stores the address in two parts, the start of a segment and an offset into that segment, and adds them to form the 20-bit absolute address. For example 04F00 plus 0003 gives the absolute address 04F03."
        },
        {
          "concept": "What does little-endian mean, and how is 0529H stored?",
          "answer": "Little-endian means the least significant byte of a value is stored at the lowest address. To store 0529H you need two words, and the byte 29 goes to the lower address 04A26 while 05 goes to 04A27. Reading the two bytes back and combining them restores the value 0529H."
        }
      ],
      "professorQuestions": [
        {
          "question": "How many bits for address bus?",
          "answer": "20 bits. The 8086 has 1MB of memory, which is 2^20 words when the word size is one byte, so 20 bits are needed to address every word."
        },
        {
          "question": "How many words can be fetched from a memory at a time?",
          "answer": "2 words. The data bus is 16 bits wide and a word is 8 bits, so two words are transferred at a time."
        },
        {
          "question": "How many words we need?",
          "answer": "2 words. Storing 0529H takes two bytes, and with a word size of one byte that is two words: 29 at the lower address 04A26 and 05 at 04A27."
        }
      ],
      "professorNote": "These three questions are the ones written on the slides, with the answers the slides give.",
      "needsChecking": [
        {
          "text": "The slide titled Course outlines / Course Text Book has no book named on it. The textbook for the course is not stated anywhere in the file.",
          "where": "Lecture 1, slide 3"
        },
        {
          "text": "Two slides titled Why Assembly in 2026? are pictures only, with no readable text in the PDF. Nothing is claimed about their content here.",
          "where": "Lecture 1, slides 10 and 11"
        },
        {
          "text": "The lecture states Word size = 1 byte for the 8086, and the memory arithmetic follows from it, but the 8086's word is normally described as 16 bits. The slides use word to mean one addressable byte, which is the reading kept throughout this page.",
          "where": "Lecture 1, slide 21 and the memory-size formula slide"
        },
        {
          "text": "The address-width line on the formula slide is written as a circled 20 followed by words = 20 bits, which is a compressed way of writing log2(2^20) = 20. The formula block here writes the step out in full.",
          "where": "Lecture 1, slides 18 and 19"
        }
      ],
      "recap": [
        "Assembly is low-level and machine specific: one assembly instruction is one machine instruction, translated by the assembler.",
        "A compiler turns high-level language into assembly; the assembler turns assembly into machine language.",
        "The 8086 has 16-bit registers, a 16-bit data bus, 1MB of memory, and a word size of 1 byte on these slides.",
        "1MB at one byte per word gives 2^20 words, so the address bus is 20 bits and two words are fetched at a time.",
        "Memory map: RAM 640K at 00000h, video RAM 128K at A0000h, ROM 256K at C0000h, with the IVT and BIOS data area at the bottom of RAM.",
        "x86 is little-endian: the least significant byte goes to the lowest address, so 0529H is stored 29 then 05.",
        "An absolute address is 20 bits; a segment : offset pair adds to it, as in 04F00 + 0003 = 04F03.",
        "Fetch, decode, execute: the processor reads the instruction, decodes it, and carries it out, one instruction at a time."
      ]
    },
    {
      "title": "Segments, Registers, the Stack and the Loader",
      "summary": "How a 20-bit address is built from two 16-bit registers, what each register is for, how the stack works, and how a program gets into memory.",
      "bigPicture": "Lecture 1 ended with a 20-bit address that does not fit in a 16-bit register. This lecture solves that: every address the 8086 uses is a segment plus an offset, and the registers are grouped by which half of the address they hold. It then follows a program from the disk into memory, through the BIOS boot, the loader and the program segment prefix, and finally watches PUSH and POP move the stack pointer. By the end you can take any instruction on the slides and say exactly which registers it uses and what memory address it touches.",
      "sections": [
        {
          "heading": "Segments and addressing",
          "define": "A program is divided into a **code segment** for its instructions, a **data segment** for its data, and a **stack segment** for subroutines and their calls. Each segment is named by a **segment register**: **CS** for code, **DS** for data, **SS** for stack, and **ES** as an extra segment. A **segment begins on a paragraph boundary, which is an address divisible by decimal 16, or hex 10 (i.e. always the rightmost hex digit is zero)**. It is **unnecessary to store the zero digit in the segment register**, so **038E0H = 038EH = 038E[0]H**. **All memory locations within a segment are relative to the segment starting address.**",
          "explain": "A segment register holds the first four hex digits of the segment's start, and the zero at the end is understood rather than stored. That is why a 16-bit register can name a 20-bit starting address: the missing low digit is always zero. The offset then says how far into that block you are, and the processor adds the two.",
          "example": "With **DS = 038E(0)H** and **offset = 0032H**, the actual address is `038E0H + 0032H = 03912H`. In the other direction, the actual address `28F30H` can be written as `28F3:0000`, because the segment part is the first four digits and the last digit is the zero that is not stored.",
          "connect": "This is the same addition as the `04F03 = 04F00 + 0003` example at the end of Lecture 1, now attached to named segments: the code segment is read through `CS`, the data through `DS`, and the stack through `SS`.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The program's three segments and the registers that point at them.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-02/fig-01.png\" alt=\"The program's stack, data and code segments as memory columns, with SS, DS and CS pointing at them and the addresses 04F03, 04F00, 04C00 and 04A00\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Rule",
                "Example from the lecture"
              ],
              "rows": [
                [
                  "A segment begins on a paragraph boundary: divisible by decimal 16 or hex 10",
                  "the rightmost hex digit of the start address is always zero"
                ],
                [
                  "The zero digit is not stored in the segment register",
                  "038E0H = 038EH = 038E[0]H"
                ],
                [
                  "Locations inside a segment are relative to its start",
                  "DS = 038E(0)H, offset = 0032H gives 03912H"
                ],
                [
                  "Any absolute address can be split more than one way",
                  "28F30H can be written 28F3:0000"
                ]
              ],
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "The register families",
          "define": "The 8086 registers come in five families. **Segment registers**: `CS, DS, SS, ES`. **Pointer registers**: `IP, SP, BP`. **General purpose registers**: `AX, BX, CX, DX`. **Index registers**: `SI, DI`. **Flag register**: the status bits.",
          "explain": "The family tells you the job. Segment registers hold the start of a block, pointer registers hold an offset into a block, general purpose registers hold the values being worked on, and index registers hold positions inside arrays and strings.",
          "example": "A single instruction can use all three kinds at once. `MOV AX,[BX]` uses `DS` for the segment, `BX` for the offset, and `AX` to receive the value, which is why the slide writes `DS:BX` beside it.",
          "connect": "The pointer registers only make sense with the segment registers they pair with, and the next section shows those pairs: `CS:IP` and `SS:SP`.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Family",
                "Registers",
                "What they hold"
              ],
              "rows": [
                [
                  "Segment",
                  "CS, DS, SS, ES",
                  "The start of a segment, with the trailing zero understood"
                ],
                [
                  "Pointer",
                  "IP, SP, BP",
                  "An offset: the next instruction, the top of the stack, a frame base"
                ],
                [
                  "General purpose",
                  "AX, BX, CX, DX",
                  "The values being processed"
                ],
                [
                  "Index",
                  "SI, DI",
                  "A position inside a string or a table"
                ],
                [
                  "Flag",
                  "OF DF IF TF SF ZF AF PF CF",
                  "The status of the last operation"
                ]
              ],
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "How a pair of registers names an address",
          "define": "**IP** is the **offset address of the next instruction that is to execute**, and the address the processor uses to locate the instruction is **CS:IP**. **SP** is the **offset address** of the stack, and the address the processor uses to locate stack data is **SS:SP**, or **SS:BP** when `BP` is the base.",
          "explain": "Notice that `IP` and `SP` are offsets, not addresses. They are added to their segment register to make the 20-bit address. `IP` always points at the instruction about to run, so changing `IP` changes which instruction runs next, which is exactly what a jump does.",
          "example": "With `CS = 05BE` and `IP = 0000` the processor fetches from `05BE0H`. After a two-byte instruction, `IP` becomes `0002`, and the next fetch comes from `05BE2H`.",
          "connect": "The pairs are the mechanism behind everything the later lectures do: the loader sets `CS:IP` to start a program, `CALL` and `RET` in Lecture 7 push and pop `IP`, and `PUSH` in the next section moves `SP`.",
          "blocks": []
        },
        {
          "heading": "General purpose registers and their jobs",
          "define": "**AX** is used for I/O and arithmetic. **DX** is used for I/O and for **MUL and DIV of large numbers**, where the value is held as **DX:AX**. **CX** holds the **value that controls the number of times a loop is repeated**, and the **value to shift bits left or right**. **BX** is **the only general-purpose register which may be used for indirect addressing, `MOV [BX],AX`**, and it is also used for **computation** and **string addressing and indexing**.",
          "explain": "These are specialisations, not restrictions on arithmetic. `AX` and `DX` are the two ends of a 32-bit value when a multiply or divide produces more than 16 bits, `CX` is the counter that `LOOP` decrements, and `BX` is the one register the processor will accept inside brackets for an address.",
          "example": "In Lecture 6 the loop that copies twelve characters sets `CX` to 12 and ends with `DEC CX` and `JNZ A20`. In Lecture 7 `LOOP` does the same decrement for you, because the processor knows `CX` is the count.",
          "connect": "The special jobs explain why the same instruction looks different depending on which register it names, and they set up the flag register: the arithmetic on `AX` is what sets the flags the jumps of Lecture 7 test.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Register",
                "Jobs given on the slide"
              ],
              "rows": [
                [
                  "AX",
                  "I/O, arithmetic"
                ],
                [
                  "DX",
                  "I/O, MUL and DIV of large numbers held in DX:AX"
                ],
                [
                  "CX",
                  "Value that controls the number of times a loop is repeated; value to shift bits left or right"
                ],
                [
                  "BX",
                  "The only general-purpose register that may be used for indirect addressing, as in MOV [BX],AX; computation; string addressing and indexing"
                ]
              ],
              "source": "lecture"
            },
            {
              "type": "figure",
              "caption": "AX is 16 bits and splits into AH and AL; the 32-bit EAX contains it.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-02/fig-02.png\" alt=\"AX as a 16-bit register splitting into AH and AL as two 8-bit halves, with EAX the 32-bit register that contains it\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The flag register",
          "define": "The flag register is 16 bits wide, numbered 15 down to 0. Nine of those bits are named: **OF** at bit 11, **DF** at 10, **IF** at 9, **TF** at 8, **SF** at 7, **ZF** at 6, **AF** at 4, **PF** at 2, and **CF** at 0. The slide gives the register the value **0F19H** and asks you to write the current status of the system from it.",
          "explain": "A flag is one bit that records something about the last result: `CF` whether there was a carry out, `ZF` whether the result was zero, `SF` whether it was negative, `OF` whether a signed overflow happened. Reading the register is reading the last operation's report card.",
          "example": "`0F19H` is `0000 1111 0001 1001` in binary. Reading the named bits: OF = 1, DF = 1, IF = 1, TF = 1, SF = 0, ZF = 0, AF = 1, PF = 0, CF = 1. So the last operation did carry, its low nibble did not need adjusting, and its result was not zero.",
          "connect": "The conditional jumps of Lecture 7 are tests of exactly these bits. `JC` reads `CF`, `JZ` reads `ZF`, `JS` reads `SF`, and `JO` reads `OF`, which is why the flags have to be understood before the jumps can be.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Bit",
                "Flag",
                "Value in 0F19H"
              ],
              "rows": [
                [
                  "11",
                  "OF",
                  "1"
                ],
                [
                  "10",
                  "DF",
                  "1"
                ],
                [
                  "9",
                  "IF",
                  "1"
                ],
                [
                  "8",
                  "TF",
                  "1"
                ],
                [
                  "7",
                  "SF",
                  "0"
                ],
                [
                  "6",
                  "ZF",
                  "0"
                ],
                [
                  "4",
                  "AF",
                  "1"
                ],
                [
                  "2",
                  "PF",
                  "0"
                ],
                [
                  "0",
                  "CF",
                  "1"
                ]
              ],
              "caption": "The nine named bits, read straight off the slide's 16-bit row 0000 1111 0001 1001.",
              "source": "lecture"
            },
            {
              "type": "figure",
              "caption": "The flag register's named bits and their positions.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-02/fig-03.png\" alt=\"The flag register's 16 bits numbered 15 down to 0, with arrows to OF, DF, IF, TF, SF, ZF, AF, PF and CF\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "What the operating system does, and what the BIOS does at boot",
          "define": "The **features of an operating system** on the slide are **file management, input/output, program loading, memory management** and **interrupt handling**. At power-on the processor is in its **reset state** with **CS = FFFF[0]H** and **IP = 0000**, so the first instruction comes from **FFFF0H, the entry point to BIOS in ROM**. The BIOS **clears memory locations to zero**, **performs a parity check of memory**, and **contains a set of routines to provide device support**, checking ports to identify and initialise devices and providing services for I/O. The **Interrupt Vector Table begins at location 0 and contains 256 four-byte addresses in the form segment:offset** for handling interrupts, and the **BIOS data area begins at location 40[0]** with the status of attached devices. Finally **BIOS checks the disk for the system files and accesses the bootstrap loader**, and **the bootstrap loader loads the system files from the disk into memory and transfers control to them**.",
          "explain": "The order matters. Reset puts `CS:IP` at `FFFF0H`, which is ROM, so the first code to run is the BIOS's own. The BIOS makes the machine usable (memory cleared, memory checked, devices found, interrupt table ready), then it hands control to whatever is on the disk. The stack of layers is drawn on the next slide: user programs on top, then the operating system, then the BIOS, then the hardware.",
          "example": "When your program calls `INT 21H` to print a character, the request travels down that stack: the operating system service runs, and underneath it the BIOS routines talk to the screen hardware.",
          "connect": "The interrupt vector table named here is the one DEBUG displays in Lecture 3, where entry 0 holds a `segment:offset` pair and the ISR code sits at that address.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The I/O interface: user programs, operating system, BIOS, hardware.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-02/fig-04.png\" alt=\"The I/O interface: user programs on top, the operating system below, then BIOS, then hardware and devices\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Step at power-on",
                "What happens"
              ],
              "rows": [
                [
                  "Reset state",
                  "CS = FFFF[0]H, IP = 0000, so the first instruction is at FFFF0H in ROM"
                ],
                [
                  "Memory",
                  "Locations are cleared to zero and a parity check of memory is performed"
                ],
                [
                  "Devices",
                  "BIOS routines check ports to identify and initialise devices and provide I/O services"
                ],
                [
                  "Tables",
                  "The IVT at location 0 gets 256 four-byte segment:offset addresses; the BIOS data area starts at 40[0]"
                ],
                [
                  "Disk",
                  "BIOS checks the disk for the system files and accesses the bootstrap loader"
                ],
                [
                  "Control",
                  "The bootstrap loader loads the system files into memory and transfers control to them"
                ]
              ],
              "source": "lecture"
            }
          ]
        },
        {
          "heading": ".COM and .EXE, and the program loader",
          "define": "A **.COM** program **consists of one segment that contains code, data and stack**, and it **could be used as a small utility program or a resident program in memory**. A **.EXE** program **consists of separate segments for code, data and stack**. The **program loader** builds a **256-byte program segment prefix, PSP**, which **stores program state and gets command line arguments**, and **loads the address of the PSP in DS and ES**. It then **transfers control to the program, beginning with the first instruction at the code segment with offset 0**, with `SS:SP` set for the stack.",
          "explain": "The difference is the number of segments. One segment for everything is the `.COM` form; separate segments are the `.EXE` form, which is why the `.EXE` layout on the slide shows code, data and stack as three separate blocks on disk. The loader is the program that puts them in memory and points the registers at them.",
          "example": "That is why the standard program skeleton in Lecture 4 begins by copying `@data` into `DS`. The loader has just pointed `DS` at the PSP, not at your data, so the first thing your code must do is move it to your own data segment.",
          "connect": "This is the loader that Lecture 5 describes in more detail, and the `256-byte PSP` is the reason `DS` and `ES` do not yet point at your variables when your program starts.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "",
                ".COM",
                ".EXE"
              ],
              "rows": [
                [
                  "Segments",
                  "One segment holding code, data and stack",
                  "Separate segments for code, data and stack"
                ],
                [
                  "Typical use",
                  "Small utility program, or a resident program in memory",
                  "A full program with its own stack"
                ],
                [
                  "What the loader sets",
                  "DS and ES to the PSP, CS:IP to the first instruction at offset 0",
                  "DS and ES to the PSP, CS:IP to the first instruction at offset 0, SS:SP for the stack"
                ]
              ],
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "The stack",
          "define": "The stack **saves the return address when a program calls a subroutine**, **saves data that will pass to a subroutine**, and **saves the current status of system registers, so they can be used for other calculations**. Its address is **SS:SP**. It **stores data at the highest location in the segment and stores data downward through memory**. The **portion of the stack reserved for a particular routine is called a stack frame**. **PUSH** puts a word on the stack and **POP** takes one off.",
          "explain": "The stack is a last-in first-out store that grows towards lower addresses. `PUSH` decrements `SP` by two and stores the word at the new `SP`; `POP` copies the word back and increments `SP` by two. Because it grows downward, the newest item is always at the lowest address, which is what makes last-in first-out work.",
          "example": "With `AX = 026B`, `BX = 04E3` and `SP = 36`: `PUSH AX` makes `SP = 34` and writes `6B` at offset 34 and `02` at offset 35, low byte first. `PUSH BX` makes `SP = 32` and writes `E3` at 32 and `04` at 33. `POP BX` restores `BX = 04E3` and sets `SP = 34`; `POP AX` restores `AX = 026B` and sets `SP = 36`.",
          "connect": "This trace is the whole mechanism of `CALL` and `RET` in Lecture 7: `CALL` pushes the return address, `RET` pops it back into `IP`, and a procedure's `PUSH BP` and `POP BP` save the caller's frame pointer in exactly this way.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "PUSH AX and PUSH BX, then POP BX and POP AX, traced on the slide",
              "code": "AX=026B   BX=04E3   SP=36\n\nPUSH AX        ; SP = 34, 34: 6B   35: 02\nPUSH BX        ; SP = 32, 32: E3   33: 04\nPOP  BX        ; BX = 04E3, SP = 34\nPOP  AX        ; AX = 026B, SP = 36",
              "purpose": "Show that PUSH decrements SP by 2 and stores the word low byte first, and that POP reverses it.",
              "keyPoints": [
                {
                  "code": "PUSH AX",
                  "text": "Decrements SP by 2 and stores the contents of AX at the new offset."
                },
                {
                  "code": "34: 6B   35: 02",
                  "text": "AX = 026B is stored little-endian: 6B at the lower offset, 02 at the next one."
                },
                {
                  "code": "POP BX",
                  "text": "Restores the contents of BX and increments SP by 2."
                },
                "The two POPs come out in the opposite order to the two PUSHes, which is what last-in first-out means."
              ],
              "trace": [
                {
                  "step": "Before anything, the stack frame is empty and SP is 36.",
                  "vars": "SP = 36"
                },
                {
                  "step": "PUSH AX.",
                  "vars": "SP = 34, [34] = 6B, [35] = 02"
                },
                {
                  "step": "PUSH BX.",
                  "vars": "SP = 32, [32] = E3, [33] = 04"
                },
                {
                  "step": "POP BX.",
                  "vars": "BX = 04E3, SP = 34"
                },
                {
                  "step": "POP AX.",
                  "vars": "AX = 026B, SP = 36"
                }
              ],
              "output": "AX=026B  BX=04E3  SP=36",
              "why": "The stack returns to its starting state because the pops undo the pushes in reverse order. The bytes at 32 to 35 are still there; only SP says whether they count as stack.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Instruction execution and addressing",
          "define": "A programmer **writes a program in symbolic code and uses the assembler to translate it into machine code as a .COM or .EXE program**, and **for execution the system loads only the machine code into memory**. **Every instruction consists of at least one operation** such as move, add or return, and **depending on the operation an instruction may have one or more operands that reference the data**. The processor's basic steps are **fetch, decode and execute**, and **these operations can be overlapped**.",
          "explain": "Overlapping is the interesting part. While one instruction is executing, the next can already be decoding and the one after that can be fetched, so the processor is not idle between instructions. Each of the three steps takes its turn on a different instruction, which is why the slide draws them as three staggered rows.",
          "example": "The loader places an `.EXE` at `05BE0H` and sets `CS = 05BE`, `IP = 0000`. With a word size of 8 bits and an instruction size of 2 bytes, the processor increments `IP` by 2, so the next instruction runs at `05BE2`. When the instruction is `mov AL,[0016]` with `DS = 05D1H`, the data address is `05D10H + 0016H = 05D26H`, and the byte there, `4A`, lands in `AL`. The instruction itself was three bytes long, so `IP` moves by 3 and the next instruction is at `05C06`.",
          "connect": "The two examples show the two halves of every instruction: the operand that names data is resolved through `DS`, and the instruction stream itself moves through `IP`. The next section lists what an operand can be.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "The loader's notes, worked through",
              "code": "mov AL,[0016]      ; three bytes: A0 16 00\n\nCS = 05BE  IP = 0000     -> code starts at 05BE0H\nIP increments by 2        -> next instruction 05BE2H\n\nDS = 05D1  offset = 0016  -> data at 05D26H\n[05D26] = 4A              -> AL = 4A, AX = 004A\n\nIP increments by 3        -> next instruction 05C06H",
              "purpose": "Follow one instruction from its bytes in the code segment to its operand in the data segment, and on to the next instruction.",
              "keyPoints": [
                "The instruction's own address comes from CS:IP, the operand's address from DS:offset.",
                "IP advances by the length of the instruction: 2 bytes in the loader example, 3 bytes for mov AL,[0016].",
                "The opcode A0 means move the byte at a 16-bit direct address into AL."
              ],
              "trace": [
                {
                  "step": "The loader sets CS and IP, so the first fetch is at 05BE0H.",
                  "vars": "CS = 05BE, IP = 0000"
                },
                {
                  "step": "A two-byte instruction runs, so IP becomes 0002.",
                  "vars": "IP = 0002"
                },
                {
                  "step": "mov AL,[0016] is fetched from 05C03 and is three bytes long.",
                  "vars": "IP = 05C03"
                },
                {
                  "step": "DS:0016 resolves to the data segment address 05D26.",
                  "vars": "DS = 05D1, offset = 0016, address = 05D26"
                },
                {
                  "step": "The byte 4A is copied into AL.",
                  "vars": "AX = 004A"
                },
                {
                  "step": "IP advances by 3 to the next instruction.",
                  "vars": "IP = 05C06"
                }
              ],
              "output": "AX = 004A, next instruction at 05C06",
              "why": "The byte was already in memory at 05D26; the instruction only named its address. IP moved by the instruction's own length, which is why the next address is not 05C04.",
              "source": "lecture"
            },
            {
              "type": "figure",
              "caption": "Overlapped fetch, decode and execute on the slide.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-02/fig-05.png\" alt=\"Overlapped fetch, decode and execute: an Execute box, a Decode box, and a second Execute box with its own decode step\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Instruction operands",
          "define": "**An instruction may have zero, one, two, or three operands.** On the slide, with `WORDX DW 0` defined, the four forms are `MOV CX, WORDX`, where **the operand is a normal name**; `MOV CX, 25`, where **the operand is a number**; `MOV CX, BX`, a register; and `MOV CX, [BX]`, a memory location at **DS:BX**.",
          "explain": "The same `MOV CX,` prefix takes four different kinds of operand: a named variable, a constant, a register, and an address held in a register. The brackets are what turn `BX` from a value into an address. Without them you copy what `BX` holds; with them you copy what `BX` points at.",
          "example": "`MOV CX,BX` copies the number in `BX` into `CX`. `MOV CX,[BX]` copies the word stored at the address `DS:BX`. The two instructions look almost the same and do completely different things.",
          "connect": "These four forms are the foundation of the addressing modes in Lecture 6, where the same four become register, immediate, direct memory and indirect memory addressing.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Instruction",
                "Operand kind",
                "What is copied into CX"
              ],
              "rows": [
                [
                  "MOV CX, WORDX",
                  "A normal name",
                  "The value stored in the variable WORDX"
                ],
                [
                  "MOV CX, 25",
                  "A number",
                  "The constant 25"
                ],
                [
                  "MOV CX, BX",
                  "A register",
                  "The value held in BX"
                ],
                [
                  "MOV CX, [BX]",
                  "A memory location at DS:BX",
                  "The word stored at that address"
                ]
              ],
              "source": "lecture"
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Segment",
          "definition": "A block of memory that begins on a paragraph boundary, named by a segment register."
        },
        {
          "term": "Paragraph boundary",
          "definition": "An address divisible by decimal 16, or hex 10, so its rightmost hex digit is zero."
        },
        {
          "term": "Code segment",
          "definition": "The segment that holds the program's instructions; its start is in CS."
        },
        {
          "term": "Data segment",
          "definition": "The segment that holds the program's data; its start is in DS."
        },
        {
          "term": "Stack segment",
          "definition": "The segment that holds the stack; its start is in SS."
        },
        {
          "term": "IP",
          "definition": "The offset address of the next instruction to execute; the instruction is at CS:IP."
        },
        {
          "term": "SP",
          "definition": "The offset address of the top of the stack; stack data is at SS:SP."
        },
        {
          "term": "BP",
          "definition": "A pointer register used as a base for a stack frame; with SS it forms SS:BP."
        },
        {
          "term": "General purpose register",
          "definition": "AX, BX, CX or DX: a register used to hold the values being processed."
        },
        {
          "term": "Index register",
          "definition": "SI or DI: a register used to hold a position in a string or table."
        },
        {
          "term": "Flag",
          "definition": "One bit in the flag register that records a property of the last result, such as a carry or a zero."
        },
        {
          "term": "Interrupt Vector Table",
          "definition": "256 four-byte segment:offset addresses beginning at location 0, one per interrupt."
        },
        {
          "term": "BIOS data area",
          "definition": "The area beginning at location 40[0] that holds the status of the attached devices."
        },
        {
          "term": "Bootstrap loader",
          "definition": "The routine that loads the system files from disk into memory and transfers control to them."
        },
        {
          "term": "PSP",
          "definition": "Program segment prefix: a 256-byte block the loader builds to store program state and the command line arguments."
        },
        {
          "term": "Stack frame",
          "definition": "The portion of the stack reserved for a particular routine."
        },
        {
          "term": "PUSH",
          "definition": "Decrement SP by 2 and store a word at the new offset."
        },
        {
          "term": "POP",
          "definition": "Copy a word from the stack and increment SP by 2."
        },
        {
          "term": "Operand",
          "definition": "The part of an instruction that references the data it works on."
        }
      ],
      "oral": [
        {
          "concept": "How does a segment and an offset make a 20-bit address?",
          "answer": "A segment begins on a paragraph boundary, so its start address always ends in a hex zero. The segment register stores the address without that zero, and the offset is added to the segment start to give the absolute address. For example DS = 038E with offset 0032 gives 038E0 plus 0032, which is 03912."
        },
        {
          "concept": "What is the difference between CS:IP and SS:SP?",
          "answer": "Both are a segment and an offset pair, and the processor adds the two parts to get an absolute address. CS:IP names the next instruction to execute, because IP holds the offset of that instruction in the code segment. SS:SP names the top of the stack, because SP holds the offset of the last word pushed in the stack segment."
        },
        {
          "concept": "Explain how PUSH and POP work, with the stack pointer.",
          "answer": "The stack grows downward. PUSH decrements SP by two and stores the word at the new offset, low byte first. POP copies the word from the offset SP names and then increments SP by two. So pushing AX when SP is 36 stores 6B at offset 34 and 02 at 35 and leaves SP at 34, and popping AX restores 026B and returns SP to 36."
        },
        {
          "concept": "What does the BIOS do between power-on and the loading of your program?",
          "answer": "At power-on the processor resets with CS = FFFF and IP = 0000, so the first instruction is at FFFF0H in ROM, which is the BIOS entry point. The BIOS clears memory and performs a parity check, checks ports to identify and initialise the devices, and sets up the interrupt vector table at location 0 and the BIOS data area at 40[0]. Then it checks the disk for the system files and accesses the bootstrap loader, which loads those files into memory and transfers control to them."
        },
        {
          "concept": "Why does an assembly program start by copying @data into DS?",
          "answer": "Because the program loader has just set DS and ES to the address of the 256-byte program segment prefix, not to the program's own data. The loader transfers control at the code segment with offset 0 and points DS at the PSP, so the program's first job is to move the start of its data segment into DS. Until it does, a data reference would read the PSP instead of the program's variables."
        }
      ],
      "professorQuestions": [
        {
          "question": "Consider DS= 038E(0)H, offset = 0032H What is the actual memory address used by the processor?",
          "answer": "03912H. The segment register holds 038E, and the zero digit it does not store is restored to give the segment start 038E0H. Adding the offset gives 038E0H + 0032H = 03912H."
        },
        {
          "question": "Give me one segment: offset value corresponding to this actual address 28F30H?",
          "answer": "28F3:0000. The segment part is the first four hex digits with the unstored zero restored, 28F3[0], and the remaining digit becomes the offset, 0000. The lecture's rule allows the address to be split in other ways as well, so long as segment plus offset equals 28F30H."
        },
        {
          "question": "What is meaning of SP=0?",
          "answer": "The lecture does not answer this question directly. From its own rule that the stack stores data at the highest location in the segment and grows downward, with PUSH decrementing SP by 2, SP=0 means the stack pointer has reached the bottom of the stack segment, so there is no room left to push another word without leaving the segment."
        },
        {
          "question": "What is the address of the next instruction to be executed? IP register will increment by .. 1. 05C06 2. 3",
          "answer": "05C06, and IP increments by 3. The instruction mov AL,[0016] is three bytes long, so IP advances by 3 from 05C03 to 05C06."
        }
      ],
      "professorNote": "The fourth question is written on the slide as a question with two numbered answers, 05C06 and 3; both are correct and answer two different parts of the same sentence.",
      "needsChecking": [
        {
          "text": "The slide asking What is meaning of SP=0? gives no answer, so the answer here is derived from the lecture's own PUSH and downward-growth rules rather than quoted.",
          "where": "Lecture 2, slide 28"
        },
        {
          "text": "The paragraph-boundary rule is written as divisible by decimal 16, or hex 10, which is the same thing said twice; the example 038E0H = 038EH = 038E[0]H is followed exactly.",
          "where": "Lecture 2, slide 7"
        },
        {
          "text": "The question on 28F30H asks for one segment:offset value; the lecture does not state which split it wants, so 28F3:0000 is given as the split that follows from the paragraph rule, with the alternatives noted.",
          "where": "Lecture 2, slide 9"
        }
      ],
      "recap": [
        "A segment starts on a paragraph boundary, so its address ends in a hex zero that is not stored in the segment register.",
        "Absolute address = segment start + offset, for example 038E0H + 0032H = 03912H.",
        "Register families: segment CS DS SS ES, pointer IP SP BP, general AX BX CX DX, index SI DI, plus the flag register.",
        "CS:IP names the next instruction; SS:SP (or SS:BP) names the stack.",
        "BX is the only general-purpose register usable for indirect addressing; CX counts loops and shifts; DX pairs with AX for MUL and DIV.",
        "Flag register 0F19H sets OF, DF, IF, TF, AF and CF to 1 and clears SF, ZF and PF.",
        "Power-on: CS = FFFF, IP = 0000, first instruction at FFFF0H in ROM; the BIOS clears and checks memory, sets up the IVT at 0 and the BIOS data area at 40[0], then loads the bootstrap loader.",
        ".COM is one segment for code, data and stack; .EXE has three; the loader builds a 256-byte PSP and puts its address in DS and ES.",
        "PUSH decrements SP by 2 and stores the word low byte first; POP restores the word and increments SP by 2; the stack grows downward.",
        "IP advances by the length of the instruction, and its length depends on the operands: 2 bytes in the loader example, 3 for mov AL,[0016]."
      ]
    },
    {
      "title": "The Debug Program",
      "summary": "DEBUG on DOSBox: the commands, the hexadecimal screen, and typing machine code by hand so you can watch each instruction change a register.",
      "bigPicture": "Lecture 2 described registers, segments and the fetch-decode-execute cycle. This lecture puts you in front of the machine that shows all of it: DEBUG, the program that lets you look at memory, type machine code straight into it, and step one instruction at a time. Everything here is typed at the DEBUG prompt, so the lecture is really a guided tour of the tool you will use in every lab, from the mount command that starts DOSBox to the PTR operator that fixes an ambiguous instruction.",
      "sections": [
        {
          "heading": "What the Debug program is",
          "define": "**DEBUG** is a program that **allows you to view memory, to enter programs in memory, and to trace their execution**. It **is used for testing and debugging executable programs**, it **displays all program code and data in hexadecimal format**, and it **has a single-step mode, which allows you to execute a program one instruction at a time**.",
          "explain": "Three abilities in one tool. You can look at any byte in memory, you can write bytes into memory yourself instead of compiling a program, and you can run those bytes one instruction at a time and read the registers after each one. Because DEBUG is a DOS program, it shows everything in hexadecimal: an address is four hex digits, a value is hex, and there is no decimal anywhere on the screen unless you ask for it.",
          "example": "The first screen you see after starting DEBUG looks like this: `AX=0000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000`, then `DS=073F  ES=073F  SS=073F  CS=073F  IP=0100`, then the instruction at `073F:0100`. Every value on it is hexadecimal, and the four segment registers all hold 073F because a DEBUG session puts code, data and stack in one segment.",
          "connect": "Lecture 2 said the processor executes whatever CS:IP points at, and that IP advances by the length of the instruction. DEBUG is the tool that makes both statements visible: the R command prints CS and IP, and the T command shows IP move from 0100 to 0103 after one 3-byte instruction.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "What DEBUG does",
                "The words on the slide"
              ],
              "rows": [
                [
                  "Looks at memory, enters programs, traces them",
                  "DEBUG program allows you to view memory, to enter programs in memory, and to trace their execution."
                ],
                [
                  "Tests and debugs programs",
                  "DEBUG program is used for testing and debugging executable programs."
                ],
                [
                  "Shows everything in hex",
                  "DEBUG displays all program code and data in hexadecimal format."
                ],
                [
                  "Runs one instruction at a time",
                  "DEBUG has a single-step mode, which allows you to execute a program one instruction at a time."
                ]
              ],
              "caption": "The four statements that open the lecture, quoted from the slide.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Debug commands",
          "define": "DEBUG is driven by **single-letter commands typed at the `-` prompt**. The lecture lists ten of them: **A** (assemble symbolic instructions into machine code), **D** (display the contents of an area of memory in hex format), **E** (enter data into memory, beginning at a specific location), **G** (run the executable program in memory, G means Go), **H** (perform hexadecimal arithmetic), **N** (name a program), **P** (proceed, or execute a set of related instructions), **R** (display the contents of one or more registers in hex format), **T** (trace the execution of one instruction) and **U** (unassemble, or disassemble, machine code into symbolic code).",
          "explain": "Read the list as three pairs and a few singles. **E** and **D** write and read memory. **A** and **U** translate between the two languages, symbolic instructions and machine code, in opposite directions. **T** and **P** both run code, but T stops after one instruction while P runs a whole routine and stops after it. **R** shows the registers and lets you change them. **G** runs the program until it ends or until it reaches a breakpoint you name. **H** does arithmetic on two hex numbers, and **N** attaches a name to the program in memory.",
          "example": "`-R` alone prints every register and the instruction about to run. `-R IP` prints only IP and then waits for a new value, which is how the reset slide changes the starting point from 0100 to 0200. `-T` runs exactly one instruction and prints the registers again. `-P` runs the whole interrupt routine that an INT instruction calls and stops after it returns.",
          "connect": "The rest of the lecture is these commands in use, in this order: D on the BIOS data area, then E and R and T on a typed-in program, then A and G on an assembled one, then U to read it back, then the INT instruction with P, and finally PTR inside a program.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Command",
                "What it does"
              ],
              "rows": [
                [
                  "A",
                  "Assemble symbolic instructions into machine code."
                ],
                [
                  "D",
                  "Display the contents of an area of memory in hex format."
                ],
                [
                  "E",
                  "Enter data into memory, beginning at a specific location."
                ],
                [
                  "G",
                  "Run the executable program in memory (G means \"Go\")."
                ],
                [
                  "H",
                  "Perform hexadecimal arithmetic."
                ],
                [
                  "N",
                  "Name a program."
                ],
                [
                  "P",
                  "Proceed, or execute a set of related instructions."
                ],
                [
                  "R",
                  "Display the contents of one or more registers in hex format."
                ],
                [
                  "T",
                  "Trace the execution of one instruction."
                ],
                [
                  "U",
                  "Unassemble (or disassemble) machine code into symbolic code."
                ]
              ],
              "caption": "The ten commands, in the slide's order and the slide's wording.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Rules of Debug commands",
          "define": "Four rules govern everything you type: **lowercase and uppercase letters are the same to DEBUG**, **DEBUG assumes that all numbers are in hexadecimal format**, **spaces in commands are used only to separate parameters**, and **segments and offsets are specified with a colon, in the form segment:offset**.",
          "explain": "The second rule is the one that catches students. `MOV CL,42` in DEBUG puts 42H into CL, which is 66 decimal, not 42 decimal. If you meant forty-two you have to write `2A`, because 2A hex is 42. The colon rule is why an address is written `073F:0100` and never `073F 0100`: the part before the colon is the segment, the part after it is the offset.",
          "example": "On the assemble slide the line `ADD CL,DL` is typed after `MOV CL,42` and `MOV DL,2A`. When the program is run, CX ends up as `006C`: 42H + 2AH = 6CH, which is 108 decimal. Reading 42 and 2A as decimal would give 84 and a different answer, so the hex rule is doing real work here.",
          "connect": "The colon form is the same segment:offset pair from Lecture 2, where the absolute address was segment start plus offset. In DEBUG you never compute that sum; you type the pair and let the program do it, but the meaning is unchanged.",
          "blocks": [
            {
              "type": "list",
              "ordered": true,
              "items": [
                "Lowercase and uppercase letters are the same: `mov ax,0123` and `MOV AX,0123` are one command.",
                "All numbers are hexadecimal, so `25` means 25H = 37 decimal.",
                "Spaces only separate parameters, so they carry no other meaning.",
                "A segment and an offset are written with a colon: `segment:offset`, as in `073F:0100`."
              ],
              "caption": "The four rules, restated as a list.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Your working environment",
          "define": "The working environment is **DOSBox**, opened after installing it. Inside DOSBox you **mount a directory as a drive** with `mount <letter> <path>`, **change the path to the named directory** by typing the drive letter, and then **type `debug.exe` to start DEBUG**. In the slide's session the mount is `mount y D:\\College-Courses\\Assembly\\debug\\`, DOSBox answers `Drive Y is mounted as local directory D:\\College-Courses\\Assembly\\debug\\`, the path is changed with `y:`, and `debug.exe` is started from the new prompt.",
          "explain": "A mount is a rename, not a copy. DOSBox takes a directory on your real computer and makes it appear as a drive letter inside the emulated machine, so the files you already have become reachable to DOS programs. The slide also shows the general form of the command that DOSBox itself prints as help: `mount c c:\\dosprogs\\` creates a C drive whose contents are that directory, and `c:\\dosprogs\\` is only an example to be replaced with your own directory.",
          "example": "`Z:\\>mount y D:\\College-Courses\\Assembly\\debug\\` is typed at the DOSBox prompt. The answer confirms the mount. `Z:\\>y:` moves to the new drive, so the prompt becomes `Y:\\>`. `Y:\\>debug.exe` starts DEBUG, and the prompt becomes the DEBUG hyphen, `-`. Typing `-a100` there puts DEBUG at offset 0100 of the current code segment and prints `073F:0100`, ready to accept an instruction.",
          "connect": "The 073F in every screen of this lecture comes from here: it is the segment DEBUG chose for this session, and every address you see is an offset inside it. That is the same one-segment layout Lecture 2 described for a .COM program.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "Mounting a directory in DOSBox and starting DEBUG",
              "code": "Z:\\>mount y D:\\College-Courses\\Assembly\\debug\\\nDrive Y is mounted as local directory D:\\College-Courses\\Assembly\\debug\\\nZ:\\>y:\nY:\\>debug.exe\n-a100\n073F:0100 _",
              "purpose": "Turn a directory on the real computer into drive Y inside DOSBox, go there, and start DEBUG.",
              "keyPoints": [
                {
                  "code": "mount y D:\\College-Courses\\Assembly\\debug\\",
                  "text": "The name is y, the location is the directory that holds debug.exe."
                },
                {
                  "code": "y:",
                  "text": "Changes the path to the new drive name."
                },
                {
                  "code": "debug.exe",
                  "text": "Executes the program found in that directory."
                },
                {
                  "code": "-a100",
                  "text": "The A command, told to start assembling at offset 100. DEBUG answers with the address it is now at."
                }
              ],
              "trace": [
                {
                  "step": "DOSBox prints its own help screen about mounting when it starts.",
                  "vars": "Z:\\>"
                },
                {
                  "step": "The mount command is typed with a drive letter and a directory.",
                  "vars": "Drive Y is mounted"
                },
                {
                  "step": "The new drive letter is typed to change the path.",
                  "vars": "Y:\\>"
                },
                {
                  "step": "debug.exe starts and the prompt becomes a hyphen.",
                  "vars": "-"
                },
                {
                  "step": "The A command is given offset 100.",
                  "vars": "073F:0100"
                }
              ],
              "output": "073F:0100 _",
              "why": "The underscore is DEBUG's cursor, waiting for an instruction. Nothing has been assembled yet; this is only the address it will assemble at.",
              "caption": "Transcribed from the DOSBox screens on the working-environment slides.",
              "source": "lecture"
            },
            {
              "type": "note",
              "title": "The directory in the example is the professor's",
              "text": "`D:\\College-Courses\\Assembly\\debug\\` is the folder on her computer. On yours the path is wherever you unpacked DEBUG, so the mount line is the one thing you must retype. The DOSBox help text on the same slide says the same thing: `c:\\dosprogs\\` is an example, replace it with your own games directory.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "The Display command: D",
          "define": "**D** displays **the contents of an area of memory in hex format**. A dump line has three parts: **the address of the left-most displayed byte, written as segment:offset**, **the hex representation of the displayed area**, and **the ASCII representation of the displayed area**. `D DS:200` starts at offset 200 of the data segment; `D 40:00` starts at offset 0 of segment 40; `D FE00:0000` and `D FFFF:0005` read the ROM BIOS.",
          "explain": "One line of a dump covers 16 bytes. The address on the left belongs to the first of those 16 bytes only, so the next line is 16 higher. The middle block prints the 16 bytes as hex pairs, with a hyphen in the middle to help you count eight and eight. The right block prints the same 16 bytes as characters, and a byte that has no printable character appears as a dot. That right-hand column is the useful part when the bytes are text, and the useless part when they are numbers.",
          "example": "`D 40:00` prints `0040:0000  F8 03 F8 02 00 00 00 00-78 03 00 00 00 00 00 00   ........x.......`. The first four words are the addresses of the serial ports COM1 to COM4: `03F8` and `02F8` stored low byte first, then two words of zero for the ports that are not installed. The next four words are the parallel ports LPT1 to LPT4, and the first of them is `0378`, stored as `78 03`.",
          "connect": "Lecture 2 said x86 is little-endian, so the low byte of a word goes to the lower address. This dump is the proof on screen: 03F8 appears as F8 03, and 0378 appears as 78 03. Nothing in DEBUG prints a word as one number; you are reading bytes and putting them back together yourself.",
          "blocks": [
            {
              "type": "figure",
              "html": "<img src=\"assets/assembly/lecture-03/fig-01.png\" alt=\"The anatomy of one dump line: memory addresses and hex bytes beside their ASCII characters, with arrows to the four words that hold the serial and parallel port addresses\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The anatomy of one dump line, reconstructed from the D DS:200 slide.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "D DS:200 — the data segment, from offset 200",
              "code": "-D DS:200\n073F:0200  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0210  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0220  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0230  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0240  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0250  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0260  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n073F:0270  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................",
              "purpose": "Show the first 128 bytes of the data segment, from offset 200 to 27F.",
              "keyPoints": [
                {
                  "code": "DS:200",
                  "text": "The segment is named by a register, the offset is given as a number."
                },
                {
                  "code": "073F:0200 ... 073F:0270",
                  "text": "Eight lines of 16 bytes, so 8 x 16 = 128 bytes in all."
                },
                {
                  "code": "00",
                  "text": "Every byte is zero because nothing has been stored there yet."
                }
              ],
              "output": "Eight lines of 00 and dots.",
              "why": "A fresh DEBUG session leaves most of memory untouched, and untouched memory in this area reads as zero. The slide's own annotation asks why: the box marked ?why sits on the 0210 line, next to the all-zero bytes. The slide does not answer the question.",
              "caption": "The dump as it appears on the slide, with its ?why annotation noted.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "D 40:00 — the BIOS data area",
              "code": "-D 40:00\n0040:0000  F8 03 F8 02 00 00 00 00-78 03 00 00 00 00 00 00   ........x.......\n0040:0010  26 D4 00 80 02 00 00 40-00 00 22 00 22 00 30 0B   &......@..\".\".0.\n0040:0020  0D 1C 34 05 30 0B 3A 27-30 0B 30 0B 0D 1C 44 20   ..4.0.:'0.0...D \n0040:0030  20 39 31 02 08 0E 34 05-30 0B 3A 27 31 02 00 00    91...4.0.:'1...\n0040:0040  00 00 00 00 00 00 00 00-03 50 00 00 10 00 00 00   .........P......\n0040:0050  00 10 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n0040:0060  07 06 00 D4 03 29 30 00-00 00 00 00 6F 1A 14 00   .....)0.....o...\n0040:0070  00 00 00 00 00 02 00 00-01 01 01 00 01 01 01 01   ................",
              "purpose": "Read the table the BIOS keeps at the start of segment 40.",
              "keyPoints": [
                {
                  "code": "F8 03 F8 02 00 00 00 00",
                  "text": "Four words: the addresses of the serial ports COM1 through COM4."
                },
                {
                  "code": "78 03 00 00 00 00 00 00",
                  "text": "Four words: the addresses of the parallel ports LPT1 through LPT4."
                },
                {
                  "code": "26 D4",
                  "text": "The equipment status word at offset 10, stored low byte first, so the word is D426."
                }
              ],
              "output": "Eight lines of hex and ASCII.",
              "why": "The first 16 bytes are the eight port addresses; the next word is the equipment status word. Everything after that is timing and keyboard state that the lecture does not name.",
              "caption": "The BIOS data area dump, transcribed from the slide.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Offset in 40[0]H",
                "What the slide labels it"
              ],
              "rows": [
                [
                  "0000 to 0007",
                  "4 words: addresses of serial ports COM1 through COM4."
                ],
                [
                  "0008 to 000F",
                  "4 words: addresses of parallel ports LPT1 through LPT4."
                ],
                [
                  "0010",
                  "Equipment status word (indication of installed devices), value D426."
                ]
              ],
              "caption": "The fields the slides point at in the BIOS data area.",
              "source": "lecture"
            },
            {
              "type": "figure",
              "html": "<img src=\"assets/assembly/lecture-03/fig-02.png\" alt=\"The equipment status word D426 with its 16 bits numbered 15 to 0, each field labelled for parallel printer ports, serial ports, diskette drives, initial video mode and numeric coprocessor\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The equipment status word at offset 10 of the BIOS data area, with the slide's field layout and the bits this dump actually holds.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Field",
                "The slide's meaning",
                "Value in D426"
              ],
              "rows": [
                [
                  "bit 0",
                  "Diskette drive is present = 1",
                  "0"
                ],
                [
                  "bit 1",
                  "Numeric coprocessor is present = 1",
                  "1, so present"
                ],
                [
                  "bits 2-3",
                  "Number of diskette devices attached: 00=1, 01=2, 10=3, 11=4",
                  "01, so two"
                ],
                [
                  "bits 4-5",
                  "Initial video mode: 01=40x25 color, 10=80x25 color, 11=80x25 monochrome",
                  "10, so 80x25 color"
                ],
                [
                  "bits 6-7",
                  "Number of parallel printer ports attached",
                  "00, so none"
                ],
                [
                  "bits 9-11",
                  "Number of serial ports attached",
                  "010, so two"
                ],
                [
                  "bits 12-15",
                  "Not labelled on the slide",
                  "1101"
                ]
              ],
              "caption": "One row per field the slide labels, with the value this particular word holds.",
              "source": "interpretation",
              "sourceNote": "The field layout and the meanings are the slide's. Reading each field out of D426 is the reading of the printed bit table."
            }
          ]
        },
        {
          "heading": "Reading the ROM BIOS with D",
          "define": "The same D command reads the ROM. **`D FE00:0000`** displays the ROM BIOS, and its ASCII column spells out the copyright notice **IBM COMPATIBLE 486 BIOS COPYRIGHT The DOSBox Team.** followed by **DOSBox FakeBIOS v1.0.** **`D FFFF:0005`** displays the ROM BIOS date, and its ASCII column shows **01/01/92**.",
          "explain": "These two dumps answer a question you cannot answer from the outside: which BIOS is running. The copyright string sits near the start of the ROM at segment FE00, and the date sits at offset 5 of the last segment, FFFF. In this DOSBox session the string says FakeBIOS, which is DOSBox being honest: there is no real 486 ROM underneath, an emulated one is standing in for it.",
          "example": "In the FFFF:0005 dump the first line is `FFFF:0000  ... 30 31 2F 30 31 2F 39 32 00 FC 55   01/01/92..U`. Read the ASCII column instead of the hex: 30 is the character 0, 31 is 1, 2F is the slash, and the string ends with a 00 terminator. The date the BIOS reports is therefore the eighth of the bytes from offset 5 onwards, printed as 01/01/92.",
          "connect": "This is the ASCII column of the D command earning its place. The same bytes could be read as hex and would mean nothing; the right-hand column turns them back into text, which is how you identify a ROM, a prompt or a message inside a program.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "D FE00:0000 — the ROM BIOS copyright",
              "code": "-D FE00:0000\nFE00:0000  00 00 00 00 00 00 00 00-00 00 00 00 00 00 49 42   ..............IB\nFE00:0010  4D 20 43 4F 4D 50 41 54-49 42 4C 45 20 34 38 36   M COMPATIBLE 486\nFE00:0020  20 42 49 4F 53 20 43 4F-50 59 52 49 47 48 54 20    BIOS COPYRIGHT \nFE00:0030  54 68 65 20 44 4F 53 42-6F 78 20 54 65 61 6D 2E   The DOSBox Team.\nFE00:0040  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\nFE00:0050  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\nFE00:0060  00 44 4F 53 42 6F 78 20-46 61 6B 65 42 49 4F 53   .DOSBox FakeBIOS\nFE00:0070  20 76 31 2E 30 00 00 00-00 00 00 00 00 00 00 00    v1.0...........",
              "purpose": "Identify which BIOS is running by reading the copyright text inside it.",
              "keyPoints": [
                {
                  "code": "D FE00:0000",
                  "text": "Start at offset 0 of segment FE00, which is where this ROM begins."
                },
                {
                  "code": "49 42 ... 4D",
                  "text": "The ASCII column turns these bytes into IB and M, the start of IBM COMPATIBLE."
                },
                {
                  "code": "2E 00",
                  "text": "The full stop after Team, then a zero byte that ends the string."
                }
              ],
              "output": "IBM COMPATIBLE 486 BIOS COPYRIGHT The DOSBox Team.  ...  DOSBox FakeBIOS v1.0.",
              "why": "The bytes are ASCII character codes, so the right-hand column prints them as text. The zeros around the strings are unused space between them.",
              "caption": "Transcribed from the ROM BIOS copyright screen.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "D FFFF:0005 — the ROM BIOS date",
              "code": "-D FFFF:0005\nFFFF:0000                             30 31 2F-30 31 2F 39 32 00 FC 55             01/01/92..U\nFFFF:0010  60 10 00 F0 08 00 70 00-08 00 70 00 08 00 70 00   `.....p...p...p.\nFFFF:0020  08 00 70 00 60 10 00 F0-60 10 00 F0 60 10 00 F0   ..p.`...`...`...\nFFFF:0030  A5 FE 00 F0 87 E9 00 F0-55 FF 00 F0 60 10 00 F0   ........U...`...",
              "purpose": "Read the date the BIOS reports, and see that the dump starts part way along the line.",
              "keyPoints": [
                {
                  "code": "D FFFF:0005",
                  "text": "The offset is not a multiple of 16, so the first line begins in the middle of the 16-byte row."
                },
                {
                  "code": "30 31 2F 30 31 2F 39 32",
                  "text": "The characters 0 1 / 0 1 / 9 2, which is the date 01/01/92."
                },
                {
                  "code": "00 FC 55",
                  "text": "The terminator and the two bytes that follow the string."
                }
              ],
              "output": "01/01/92",
              "why": "The dump always labels its rows at multiples of 16, so a request for offset 0005 is printed inside the row that starts at 0000. The bytes before offset 5 are simply left blank on that first line.",
              "caption": "Transcribed from the ROM BIOS date screen.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Typing machine code with E, reading registers with R, and tracing with T",
          "define": "**E** enters data into memory beginning at a specific location: `E CS:100 B8 23 01 05 25 00` writes six bytes starting at offset 100 of the code segment. **R** displays the contents of the registers, and **T** traces the execution of one instruction. The program typed into memory is eight instructions: `MOV AX,0123`, `ADD AX,0025`, `MOV BX,AX`, `ADD BX,AX`, `MOV CX,BX`, `SUB CX,AX`, `SUB AX,AX`, `JMP 100`, which are the bytes `B82301`, `052500`, `8BD8`, `03D8`, `8BCB`, `2BC8`, `2BC0`, `EBEE`.",
          "explain": "This is the heart of the lecture. You are not writing assembly and assembling it; you are typing the machine code itself, byte by byte, into memory, and then watching the processor do exactly what those bytes say. The R screen before you start is the baseline: every register zero, IP at 0100, and the first instruction disassembled for you on the bottom line. Each T then runs one instruction, prints the registers, and shows the next instruction. Reading the trace downwards is reading the program.",
          "example": "The first T runs `MOV AX,0123`, and the screen shows `AX=0123` with `IP=0103`: three bytes were consumed, so the next instruction starts at 103. The second T runs `ADD AX,0025` and shows `AX=0148`, because 0123H + 0025H = 0148H, and IP is now 0106. The third runs `MOV BX,AX` and both registers read 0148. The fourth runs `ADD BX,AX` and BX becomes 0290H, which is 0148H doubled.",
          "connect": "Lecture 2 said IP advances by the length of the instruction, and that the length depends on the operands. Here the arithmetic is on screen: 0100 to 0103 for a three-byte move with an immediate, 0106 to 0108 for a two-byte register move. Every offset in the trace is that rule being applied.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Machine instruction",
                "Symbolic code",
                "Bytes"
              ],
              "rows": [
                [
                  "B82301",
                  "MOV AX,0123",
                  "3"
                ],
                [
                  "052500",
                  "ADD AX,0025",
                  "3"
                ],
                [
                  "8BD8",
                  "MOV BX,AX",
                  "2"
                ],
                [
                  "03D8",
                  "ADD BX,AX",
                  "2"
                ],
                [
                  "8BCB",
                  "MOV CX,BX",
                  "2"
                ],
                [
                  "2BC8",
                  "SUB CX,AX",
                  "2"
                ],
                [
                  "2BC0",
                  "SUB AX,AX",
                  "2"
                ],
                [
                  "EBEE",
                  "JMP 100",
                  "2"
                ]
              ],
              "caption": "The listing as it appears on the slide: machine instruction on the left, symbolic code on the right.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "E writes the bytes, in three lines",
              "code": "-E CS:100 B8 23 01 05 25 00\n-E CS:106 8B D8 03 D8 8B CB\n-E CS:10C 2B C8 2B C0 EB EE\n-",
              "purpose": "Put the eight instructions into memory at 100, six bytes at a time.",
              "keyPoints": [
                {
                  "code": "E CS:100 B8 23 01 05 25 00",
                  "text": "Six bytes at 100, which is 100 to 105: the first six bytes of the program."
                },
                {
                  "code": "E CS:106 8B D8 03 D8 8B CB",
                  "text": "The next six bytes, from 106 to 10B."
                },
                {
                  "code": "E CS:10C 2B C8 2B C0 EB EE",
                  "text": "The last six bytes, from 10C to 111, so the program is 18 bytes long."
                }
              ],
              "output": "Three silent prompts. E prints nothing when it succeeds.",
              "why": "The slide notes that the first E line covers the first six bytes of machine code, starting from 100 and ending with 105. The addresses in the next two lines are simply the previous one plus six.",
              "caption": "The three E lines, with the byte ranges the slides mark.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "R shows the registers before the program runs",
              "code": "-R\nAX=0000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0100  NV UP EI PL NZ NA PO NC\n073F:0100 B82301            MOV     AX,0123",
              "purpose": "Show every register, the flags, and the instruction IP points at.",
              "keyPoints": [
                {
                  "code": "IP=0100",
                  "text": "The address of the next instruction to be executed."
                },
                {
                  "code": "073F:0100 B82301",
                  "text": "The address, the bytes, and the symbolic form of the instruction waiting there."
                },
                {
                  "code": "NV UP EI PL NZ NA PO NC",
                  "text": "Eight flags, each shown as a pair of letters: overflow, direction, interrupt, sign, zero, auxiliary, parity, carry."
                }
              ],
              "output": "The register screen as printed.",
              "why": "Nothing has run yet, so every general register is zero. SP is 00FD because DEBUG itself has been using the stack. The flags read NV UP EI PL NZ NA PO NC, which the slide labels one by one.",
              "caption": "The starting screen, with the flag annotations from the slide.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Flag shown",
                "The slide's label"
              ],
              "rows": [
                [
                  "NV",
                  "No overflow"
                ],
                [
                  "UP",
                  "Up (right) direction"
                ],
                [
                  "EI",
                  "Enable interrupt"
                ],
                [
                  "PL",
                  "Plus sign"
                ],
                [
                  "NZ",
                  "Non zero"
                ],
                [
                  "NA",
                  "No auxiliary"
                ],
                [
                  "PO",
                  "Parity odd"
                ],
                [
                  "NC",
                  "No carry"
                ]
              ],
              "caption": "The eight flag positions in the order DEBUG prints them.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "T traces the program one instruction at a time",
              "code": "-T\nAX=0123  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0103  NV UP EI PL NZ NA PO NC\n073F:0103 052500            ADD     AX,0025\n-T\nAX=0148  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0106  NV UP EI PL NZ NA PE NC\n073F:0106 8BD8              MOV     BX,AX\n-T\nAX=0148  BX=0148  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0108  NV UP EI PL NZ NA PE NC\n073F:0108 03D8              ADD     BX,AX\n-T\nAX=0148  BX=0290  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=010A  NV UP EI PL NZ AC PE NC\n073F:010A 8BCB              MOV     CX,BX\n-T\nAX=0148  BX=0290  CX=0290  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=010C  NV UP EI PL NZ AC PE NC\n073F:010C 2BC8              SUB     CX,AX",
              "purpose": "Run each instruction in turn and read the register changes.",
              "keyPoints": [
                {
                  "code": "AX=0123",
                  "text": "The immediate 0123 is moved into AX. IP moves from 0100 to 0103."
                },
                {
                  "code": "AX=0148",
                  "text": "0123H + 0025H = 0148H. The parity flag flips from PO to PE."
                },
                {
                  "code": "BX=0290",
                  "text": "0148H + 0148H = 0290H, and the auxiliary flag turns on: AC."
                },
                {
                  "code": "CX=0290",
                  "text": "CX copies BX, so both registers hold the same value."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AX,0123.",
                  "vars": "AX = 0123, IP = 0103"
                },
                {
                  "step": "T runs ADD AX,0025.",
                  "vars": "AX = 0148, IP = 0106, flags ...PE NC"
                },
                {
                  "step": "T runs MOV BX,AX.",
                  "vars": "BX = 0148, IP = 0108"
                },
                {
                  "step": "T runs ADD BX,AX.",
                  "vars": "BX = 0290, IP = 010A, flags ...AC PE NC"
                },
                {
                  "step": "T runs MOV CX,BX.",
                  "vars": "CX = 0290, IP = 010C"
                }
              ],
              "output": "AX=0148  BX=0290  CX=0290  at the last screen shown.",
              "why": "Each T consumes exactly the bytes of one instruction, which is why IP jumps by 3, then 3, then 2, then 2, then 2. The flags change only when the result changes them: the parity of 0148H is even, and the addition 0148H + 0148H carries out of the low nibble, which is what AC records.",
              "caption": "Five traces, transcribed from the three trace slides.",
              "source": "lecture"
            },
            {
              "type": "note",
              "title": "What the slides do not show",
              "text": "The trace screens stop at `SUB CX,AX`. From the bytes, the remaining steps are `SUB CX,AX` leaving CX = 0148H, `SUB AX,AX` leaving AX = 0000 and setting the zero flag, and `JMP 100` returning IP to 0100, which starts the program again. That is a reading of the program, not a screen printed on the slide.",
              "source": "interpretation"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "Resetting IP with R IP",
              "code": "Y:\\>DEBUG.EXE\n-R IP\nIP 0100\n:0200\n-R\nAX=0000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0200  NV UP EI PL NZ NA PO NC",
              "purpose": "Move the execution point without touching anything else.",
              "keyPoints": [
                {
                  "code": "R IP",
                  "text": "Names one register, so DEBUG shows only that register."
                },
                {
                  "code": "IP 0100",
                  "text": "The old value, printed for you to replace."
                },
                {
                  "code": ":0200",
                  "text": "The new value, typed after the colon."
                },
                {
                  "code": "R",
                  "text": "The full register screen now shows IP=0200."
                }
              ],
              "trace": [
                {
                  "step": "R IP prints the register and waits.",
                  "vars": "IP 0100"
                },
                {
                  "step": "The new value is typed after the colon prompt.",
                  "vars": ":0200"
                },
                {
                  "step": "R confirms it.",
                  "vars": "IP = 0200"
                }
              ],
              "output": "IP=0200 on the register line.",
              "why": "IP is a register like any other as far as R is concerned, so naming it in the command edits only that register. The other seven registers keep their zeros.",
              "caption": "The reset slide, transcribed.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "The A command: assembling symbolic instructions",
          "define": "**A** tells DEBUG **to begin accepting symbolic assembly instructions and to convert them into machine code**. You give it a start offset, `A 100` or `A 200`, DEBUG prints the address it is at, you type one instruction per line, and a blank line ends the assembly. **G** then runs the program in memory: `G=200 206` runs from offset 200 and stops at offset 206, which is called a breakpoint.",
          "explain": "E makes you the assembler: you supply the bytes. A does the translation for you, so you type `MOV CL,42` and DEBUG works out the bytes. The addresses it prints after each line are the addresses of the next instruction, so you can see the size of what you just typed by watching the numbers grow. G is the opposite of T in scale: T runs one instruction, G runs everything until it reaches the breakpoint you name or the program ends.",
          "example": "The program assembled at 200 is `MOV CL,42`, `MOV DL,2A`, `ADD CL,DL`, `JMP 100`. The addresses printed are 0200, 0202, 0204, 0206, then a blank line and the prompt, so the three first instructions are two bytes each. `G=200 206` runs the three of them and stops before the jump: `CX=006C` and `DX=002A` on the register line, and `IP=0206` with `073F:0206 E9F7FE JMP 0100` underneath.",
          "connect": "The arithmetic here is the hex rule from the start of the lecture. CL receives 42H, DL receives 2AH, and the sum is 6CH, which is the 006C printed in CX. Read as decimal, 42 plus 2A would not give 6C, and the rule that all numbers are hex is what makes the screen consistent.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "Assembling a four-instruction program at 200 and running it to a breakpoint",
              "code": "-A 200\n073F:0200 MOV CL,42\n073F:0202 MOV DL,2A\n073F:0204 ADD CL,DL\n073F:0206 JMP 100\n073F:0208\n-G=200 206\nAX=0000  BX=0000  CX=006C  DX=002A  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0206  NV UP EI PL NZ NA PE NC\n073F:0206 E9F7FE            JMP     0100",
              "purpose": "Assemble symbolic instructions into machine code, then run them and stop before the jump.",
              "keyPoints": [
                {
                  "code": "A 200",
                  "text": "Start assembling at offset 200 of the code segment."
                },
                {
                  "code": "073F:0200 MOV CL,42",
                  "text": "One instruction per line; DEBUG prints the address it will use next."
                },
                {
                  "code": "073F:0208",
                  "text": "The blank line ends assembly: this is the address after the last instruction."
                },
                {
                  "code": "G=200 206",
                  "text": "Start at 200, stop at 206."
                }
              ],
              "trace": [
                {
                  "step": "MOV CL,42 assembles to two bytes.",
                  "vars": "next address 0202"
                },
                {
                  "step": "MOV DL,2A assembles to two bytes.",
                  "vars": "next address 0204"
                },
                {
                  "step": "ADD CL,DL assembles to two bytes.",
                  "vars": "next address 0206"
                },
                {
                  "step": "JMP 100 assembles to three bytes.",
                  "vars": "next address 0209, but the blank line at 0206 ends it"
                },
                {
                  "step": "G runs from 200 and stops at the breakpoint 206.",
                  "vars": "CX = 006C, DX = 002A, IP = 0206"
                }
              ],
              "output": "CX=006C  DX=002A  IP=0206, with JMP 0100 as the next instruction.",
              "why": "The run stopped before the instruction at 206, which is why IP points at 206 and the jump has not happened. CX holds 6CH because 42H + 2AH = 6CH.",
              "caption": "Transcribed from the assemble slide.",
              "source": "lecture"
            },
            {
              "type": "note",
              "title": "The same JMP, two different lengths",
              "text": "The hand-typed program in the earlier example used `EBEE` for `JMP 100`, two bytes. Here the assembler chooses `E9F7FE` for the same source line, three bytes. Both reach 0100; they differ because a jump can be encoded as a short jump with a one-byte displacement or as a near jump with a two-byte one. The slides show both encodings without commenting on the difference.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "The U command: unassembling",
          "define": "**U** unassembles, or disassembles, **machine code into symbolic code**. `U 100,102` takes the three bytes from 100 to 102 and prints the instruction they encode: the line typed as `MOV AL,[0016]` comes back as `073F:0100 A01600    MOV     AL,[0016]`.",
          "explain": "U is A backwards, and it is what DEBUG uses on its own bottom line every time it shows you the next instruction. You give it a range, first and last offset separated by a comma, and it prints each instruction in the range with its address and its bytes. Because it works from the bytes alone, it is also the tool that tells you what an unknown program in memory does.",
          "example": "`-U 100,102` prints one line: `073F:0100 A01600 MOV AL,[0016]`. The three bytes A0 16 00 are the whole instruction: A0 is the opcode for moving a byte from a direct address into AL, and 16 00 is the address 0016 stored low byte first.",
          "connect": "The three bytes are the same length rule from Lecture 2, where `mov AL,[0016]` was the example of an instruction longer than a register move. Here you see the length in the address range you had to give U: to cover one instruction you had to say 100,102.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "A then U on the same instruction",
              "code": "-A 100\n073F:0100 MOV AL,[0016]\n073F:0103\n-U 100,102\n073F:0100 A01600            MOV     AL,[0016]",
              "purpose": "Assemble one instruction, then read it back from its bytes.",
              "keyPoints": [
                {
                  "code": "MOV AL,[0016]",
                  "text": "What you type at the assembler."
                },
                {
                  "code": "A01600",
                  "text": "What DEBUG stored: opcode A0, then the address 0016 as 16 00."
                },
                {
                  "code": "U 100,102",
                  "text": "The range covers exactly those three bytes, so exactly one instruction comes back."
                }
              ],
              "output": "073F:0100 A01600 MOV AL,[0016]",
              "why": "The disassembly matches the source line because the encoding is reversible: the address in the instruction is written low byte first, and U puts it back as 0016.",
              "caption": "Transcribed from the unassemble slide.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Using the INT instruction",
          "define": "**INT** is **an assembly language instruction for x86 processors that generates a software interrupt**. It is written **INT X**, where **X is the software interrupt that should be generated**, and there are **256 of them, numbered 0 to 255**. **There are different types of INT operations, some of which require a function code in the AH register to request a specific action**, and the lecture uses **the P command to execute through the whole interrupt routine**.",
          "explain": "A software interrupt is a call for help from the operating system or the BIOS, made from inside your program. The number X chooses which service, and for many services a second number in AH chooses which function of that service. The processor saves where it was, looks up the address of the routine that handles interrupt X in a table at the bottom of memory, jumps there, and returns when the routine is done. In DEBUG you do not step through that routine instruction by instruction; you press P and let it finish.",
          "example": "`MOV AH,2A` then `INT 21` asks DOS for the date. The T runs the move and shows `AX=2A00`; the P runs the interrupt and shows `AX=2A04`, `CX=07E3`, `DX=081B`. Read against the slide's labels: AL = 04 is the day of the week with 0 = Sunday, so the fourth day counting from Sunday, which is Thursday; CX = 07E3 is the year, and the slide's converter shows 07E3 is 2019 decimal; DH = 08 is the month and DL = 1B is the day, which is 27.",
          "connect": "The table the processor looks in is the interrupt vector table, and Lecture 2 placed it at the bottom of RAM at segment 0. That is why the INT figure shows entry 0 holding 0A2D:0010 and entry 1 holding 0A2D:0230: each four-byte entry is an offset and a segment, pointing at the routine that handles that interrupt.",
          "blocks": [
            {
              "type": "figure",
              "html": "<img src=\"assets/assembly/lecture-03/fig-03.png\" alt=\"The interrupt vector table at the bottom of memory, entries 0 to 255, with three entries filled in and pointing to 0FFE:1210, 0A2D:0230 and 0A2D:0010\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">",
              "caption": "The interrupt vector table at the bottom of memory, with three of its entries filled in, as the slide draws it.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "The current date: INT 21, AH=2A",
              "code": "-A 100\n073F:0100 MOV AH,2A\n073F:0102 INT 21\n073F:0104 JMP 100\n073F:0106\n-T\nAX=2A00  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0102  NV UP EI PL NZ NA PO NC\n073F:0102 CD21              INT     21\n-P\nAX=2A04  BX=0000  CX=07E3  DX=081B  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0104  NV UP EI PL NZ NA PE NC\n073F:0104 EBFA              JMP     0100",
              "purpose": "Ask DOS for the date and read the four values it returns.",
              "keyPoints": [
                {
                  "code": "MOV AH,2A",
                  "text": "The function code 2A in AH asks for the date."
                },
                {
                  "code": "INT 21",
                  "text": "Interrupt 21 is the DOS service interrupt."
                },
                {
                  "code": "AX=2A04",
                  "text": "AL comes back holding the day of the week, 4, where 0 = Sunday."
                },
                {
                  "code": "CX=07E3",
                  "text": "The year in hex; the slide's converter shows 07E3 = 2019."
                },
                {
                  "code": "DX=081B",
                  "text": "DH = 08 is the month, DL = 1B is the day, so 27."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AH,2A.",
                  "vars": "AX = 2A00, IP = 0102"
                },
                {
                  "step": "P runs the whole INT 21 routine.",
                  "vars": "AX = 2A04, CX = 07E3, DX = 081B, IP = 0104"
                }
              ],
              "output": "AX=2A04  CX=07E3  DX=081B",
              "why": "The routine writes its answers into the registers before returning: AL gets the weekday, CX the year, DH the month and DL the day. AX still shows 2A in its high byte because AH was never changed by the routine.",
              "caption": "Transcribed from the date slide, including the converter the slide uses to check 07E3.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "The current time: INT 21, AH=2C",
              "code": "-A 100\n073F:0100 MOV AH,2C\n073F:0102 INT 21\n073F:0104 JMP 100\n073F:0106\n-T\nAX=2C00  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0102  NV UP EI PL NZ NA PO NC\n073F:0102 CD21              INT     21\n-P\nAX=2C00  BX=0000  CX=0736  DX=1F29  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0104  NV UP EI PL NZ NA PO NC\n073F:0104 EBFA              JMP     0100",
              "purpose": "Ask DOS for the time and read the four values it returns.",
              "keyPoints": [
                {
                  "code": "MOV AH,2C",
                  "text": "The function code 2C asks for the time."
                },
                {
                  "code": "CX=0736",
                  "text": "CH = 07 is the hour in 24-hour format, CL = 36 is the minute."
                },
                {
                  "code": "DX=1F29",
                  "text": "DH = 1F is the second (31), DL = 29 is the hundredth of a second (41)."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AH,2C.",
                  "vars": "AX = 2C00, IP = 0102"
                },
                {
                  "step": "P runs the interrupt.",
                  "vars": "CX = 0736, DX = 1F29, IP = 0104"
                }
              ],
              "output": "CX=0736  DX=1F29, which is 07:36:31.41",
              "why": "The routine fills the two halves of CX and DX: hours and minutes in CX, seconds and hundredths in DX. Nothing is returned in AX, which still reads 2C00.",
              "caption": "Transcribed from the time slide.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "Displaying a string: INT 21, AH=09, starting address in DX",
              "code": "-A 100\n073F:0100 MOV AH,09\n073F:0102 MOV DX,109\n073F:0105 INT 21\n073F:0107 JMP 100\n073F:0109 DB 'SARA ELMETWALLY','$'\n073F:0119\n-R\nAX=0000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0100  NV UP EI PL NZ NA PO NC\n073F:0100 B409              MOV     AH,09\n-T\nAX=0900  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0102  NV UP EI PL NZ NA PO NC\n073F:0102 BA0901            MOV     DX,0109\n-T\nAX=0900  BX=0000  CX=0000  DX=0109  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0105  NV UP EI PL NZ NA PO NC\n073F:0105 CD21              INT     21\n-P\nSARA ELMETWALLY\nAX=0900  BX=0000  CX=0000  DX=0109  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0107  NV UP EI PL NZ NA PO NC\n073F:0107 EBF7              JMP     0100",
              "purpose": "Print a string that is stored inside the program, using DX to say where it starts.",
              "keyPoints": [
                {
                  "code": "MOV AH,09",
                  "text": "Function 09 is display a string."
                },
                {
                  "code": "MOV DX,109",
                  "text": "DX holds the offset where the text begins."
                },
                {
                  "code": "DB 'SARA ELMETWALLY','$'",
                  "text": "The text itself, assembled into memory at 0109, ending with the $ that marks the end of the string."
                },
                {
                  "code": "073F:0119",
                  "text": "The address after the last byte, printed when the blank line ends the assembly."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AH,09.",
                  "vars": "AX = 0900, IP = 0102"
                },
                {
                  "step": "T runs MOV DX,109.",
                  "vars": "DX = 0109, IP = 0105"
                },
                {
                  "step": "P runs INT 21.",
                  "vars": "SARA ELMETWALLY printed, IP = 0107"
                }
              ],
              "output": "SARA ELMETWALLY",
              "why": "Function 09 prints characters starting at the address in DX and stops at the $. The 16 characters of the name plus the $ occupy offsets 0109 to 0118, which is why the next free address is 0119.",
              "caption": "Transcribed from the two display slides.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "Accepting a character from the keyboard: INT 16, AH=10",
              "code": "-A 100\n073F:0100 MOV AH,10\n073F:0102 INT 16\n073F:0104 JMP 100\n073F:0106\n-T\nAX=1000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0102  NV UP EI PL NZ NA PO NC\n073F:0102 CD16              INT     16\n-P\nAX=1E41  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0104  NV UP EI PL NZ NA PO NC\n073F:0104 EBFA              JMP     0100",
              "purpose": "Read one key press and look at what comes back in AL.",
              "keyPoints": [
                {
                  "code": "MOV AH,10",
                  "text": "Function 10 of interrupt 16 reads a key."
                },
                {
                  "code": "AX=1E41",
                  "text": "AL = 41 is the character; the slide shows the same key as 65 decimal, and 41H = 65."
                },
                {
                  "code": "(INT 21H, AH=01H, AL=result)",
                  "text": "The slide names the DOS alternative: interrupt 21 with function 01 also returns the character in AL."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AH,10.",
                  "vars": "AX = 1000, IP = 0102"
                },
                {
                  "step": "The key is pressed.",
                  "vars": "the letter A"
                },
                {
                  "step": "P runs the interrupt and returns.",
                  "vars": "AX = 1E41, IP = 0104"
                }
              ],
              "output": "AX=1E41, with 41 in AL",
              "why": "The routine waits for a key, then puts the character's code in AL and the key's scan code in AH. 41H is the ASCII code for A, and the slide's small converter shows the same key as 65 in decimal.",
              "caption": "Transcribed from the keyboard slide.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Using the PTR operator",
          "define": "**PTR** tells the assembler what size an operand is. `MOV WORD PTR [120],25` stores a **word**, two bytes, at offset 120; `MOV BYTE PTR [122],30` stores a **byte**, one byte, at offset 122. The program on the slide mixes both with ordinary moves: `MOV AX,[11A]`, `ADD AX,[11C]`, `ADD AX,25`, `MOV [11E],AX`, then the two PTR instructions, then `JMP 100`, with the data defined underneath as `DB 14 23`, `DB 05 00`, `DB 00 00` and `DB 00 00 00`.",
          "explain": "When both operands are registers, the size is obvious. When one operand is a number in brackets, it is not: `MOV [120],25` could mean store a byte or store a word, and the assembler refuses to guess. PTR is how you answer the question. In this program the data is laid out as bytes, so `DB 14 23` at 11A is the word 2314 stored low byte first, and the code adds the word at 11C, which is 0005, then adds the immediate 25H, and stores the result back at 11E.",
          "example": "Tracing the program: `MOV AX,[11A]` gives `AX=2314`; `ADD AX,[11C]` gives `AX=2319`; `ADD AX,25` gives `AX=233E`; `MOV [11E],AX` puts 3E 23 at 11E. Later, `MOV WORD PTR [120],25` leaves `25 00` at 120 and 121, and `MOV BYTE PTR [122],30` leaves `30` at 122 only, which is why the dump of that area reads `25 00 30`.",
          "connect": "This closes the loop with the D command from the start of the lecture. The dumps after the PTR instructions are D output, read the same way as the BIOS data area: bytes in hex, low byte first, and you are the one who decides where one value ends and the next begins. PTR is the same decision made in advance, in the source, so the assembler knows the width.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "The PTR program as assembled at 100",
              "code": "-A 100\n073F:0100 MOV AX, [11A]\n073F:0103 ADD AX, [11C]\n073F:0107 ADD AX, 25\n073F:010A MOV[11E],AX\n073F:010D MOV WORD PTR [120], 25\n073F:0113 MOV BYTE PTR [122], 30\n073F:0118 JMP 100\n073F:011A DB 14 23\n073F:011C DB 05 00\n073F:011E DB 00 00\n073F:0120 DB 00 00 00\n073F:0123",
              "purpose": "Add two words from memory to an immediate value, store the result, and then store a word and a byte with their sizes stated.",
              "keyPoints": [
                {
                  "code": "MOV AX,[11A]",
                  "text": "Load the word stored at 11A. No PTR is needed because AX fixes the size at two bytes."
                },
                {
                  "code": "ADD AX,[11C]",
                  "text": "Add the word at 11C, again two bytes because AX is the other operand."
                },
                {
                  "code": "ADD AX,25",
                  "text": "Add the immediate 25H."
                },
                {
                  "code": "MOV [11E],AX",
                  "text": "Store the two-byte result at 11E."
                },
                {
                  "code": "MOV WORD PTR [120],25",
                  "text": "Store two bytes: PTR supplies the size the immediate cannot."
                },
                {
                  "code": "MOV BYTE PTR [122],30",
                  "text": "Store one byte, in the third byte of the DB 00 00 00 at 120."
                },
                {
                  "code": "DB 14 23",
                  "text": "The data, as bytes: the word 2314 stored low byte first."
                }
              ],
              "trace": [
                {
                  "step": "The program is typed with A from 100.",
                  "vars": "the last address printed is 0123"
                },
                {
                  "step": "The data definitions are typed in the same A session.",
                  "vars": "11A: 14 23, 11C: 05 00, 11E: 00 00, 120: 00 00 00"
                }
              ],
              "output": "Nothing yet; this is the listing.",
              "why": "The addresses tell you the sizes: MOV AX,[11A] is three bytes (0100 to 0102), ADD AX,25 is three bytes (0107 to 0109), MOV WORD PTR [120],25 is six bytes (010D to 0112) because the word and the immediate both take two.",
              "caption": "The listing as it appears on the PTR slide, with the addresses it prints.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "Tracing the first three instructions",
              "code": "-R\nAX=0000  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0100  NV UP EI PL NZ NA PO NC\n073F:0100 A11A01            MOV     AX,[011A]        DS:011A=2314\n-T\nAX=2314  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0103  NV UP EI PL NZ NA PO NC\n073F:0103 03061C01          ADD     AX,[011C]        DS:011C=0005\n-T\nAX=2319  BX=0000  CX=0000  DX=0000  SP=00FD  BP=0000  SI=0000  DI=0000\nDS=073F  ES=073F  SS=073F  CS=073F  IP=0107  NV UP EI PL NZ NA PO NC\n073F:0107 052500            ADD     AX,0025",
              "purpose": "Show what the two memory operands actually hold, which DEBUG prints beside the instruction.",
              "keyPoints": [
                {
                  "code": "DS:011A=2314",
                  "text": "DEBUG shows the contents of the address the instruction will read, so you can see the value before it runs."
                },
                {
                  "code": "AX=2314",
                  "text": "The word at 11A is loaded: 14 23 read low byte first."
                },
                {
                  "code": "AX=2319",
                  "text": "2314H + 0005H = 2319H."
                },
                {
                  "code": "ADD AX,0025",
                  "text": "The immediate 25 is disassembled as 0025, because it is a word-sized immediate."
                }
              ],
              "trace": [
                {
                  "step": "T runs MOV AX,[11A].",
                  "vars": "AX = 2314, IP = 0103"
                },
                {
                  "step": "T runs ADD AX,[11C].",
                  "vars": "AX = 2319, IP = 0107"
                },
                {
                  "step": "The next instruction is ADD AX,0025.",
                  "vars": "IP = 0107"
                }
              ],
              "output": "AX=2319 at the last screen shown.",
              "why": "The values on the right of the disassembly are DEBUG being helpful: it looks up the effective address and prints the word found there, so you do not have to dump memory yourself.",
              "caption": "Transcribed from the trace slide.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "text",
              "title": "The two PTR instructions and the dumps that prove what they did",
              "code": "-D 073F:0120\n073F:0120  25 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   %...............\n073F:0130  00 00 00 00 00 00 00 00-00 00 00 00 00 00 00 00   ................\n-D 073F:0122\n073F:0120           30 00 00 00 00-00 00 00 00 00 00 00 00   ..............\n-D 073F:011E\n073F:0110                                      3E 23",
              "purpose": "Read back the three stores: the result word at 11E, the word at 120 and the byte at 122.",
              "keyPoints": [
                {
                  "code": "25 00",
                  "text": "MOV WORD PTR [120],25 wrote two bytes: 25H and then a zero."
                },
                {
                  "code": "30",
                  "text": "MOV BYTE PTR [122],30 wrote one byte at 122, which is the third byte of the DB 00 00 00."
                },
                {
                  "code": "3E 23",
                  "text": "MOV [11E],AX wrote 233E low byte first, so 3E at 11E and 23 at 11F."
                },
                {
                  "code": "ADD AX,0025  AX=233E",
                  "text": "The slide also notes the value AX reached, which is what got stored."
                }
              ],
              "trace": [
                {
                  "step": "MOV AX,[11A] loads the first word.",
                  "vars": "AX = 2314"
                },
                {
                  "step": "ADD AX,[11C] adds the second.",
                  "vars": "AX = 2319"
                },
                {
                  "step": "ADD AX,25 adds the immediate.",
                  "vars": "AX = 233E"
                },
                {
                  "step": "MOV [11E],AX stores it.",
                  "vars": "11E = 3E, 11F = 23"
                },
                {
                  "step": "MOV WORD PTR [120],25 stores a word.",
                  "vars": "120 = 25, 121 = 00"
                },
                {
                  "step": "MOV BYTE PTR [122],30 stores a byte.",
                  "vars": "122 = 30"
                }
              ],
              "output": "25 00 30 in the bytes from 120, and 3E 23 at 11E.",
              "why": "The three dumps show the three stores. The line labels are always multiples of 16, so the dump asked for at 0122 is printed inside the row labelled 0120, which is why the 30 appears in the third byte position.",
              "caption": "The three dumps from the last two PTR slides, with the addresses the slides point at.",
              "source": "lecture"
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "DEBUG",
          "definition": "A program that lets you view memory, enter programs in memory, and trace their execution, showing all code and data in hexadecimal."
        },
        {
          "term": "Single-step mode",
          "definition": "The mode in which a program is executed one instruction at a time, with the registers displayed after each instruction."
        },
        {
          "term": "Hex rule",
          "definition": "DEBUG assumes every number you type is hexadecimal, so 25 means 25H, which is 37 decimal."
        },
        {
          "term": "segment:offset",
          "definition": "The form in which DEBUG writes an address: the segment before the colon, the offset after it, as in 073F:0100."
        },
        {
          "term": "Breakpoint",
          "definition": "An address given to the G command where execution stops, as in G=200 206."
        },
        {
          "term": "Assemble (A)",
          "definition": "Accepting symbolic assembly instructions and converting them into machine code."
        },
        {
          "term": "Unassemble (U)",
          "definition": "Converting machine code back into symbolic code, showing the address and the bytes of each instruction."
        },
        {
          "term": "Software interrupt",
          "definition": "A call generated by the INT instruction, written INT X, that transfers control to a routine chosen by the number X."
        },
        {
          "term": "Interrupt vector table",
          "definition": "The table at the bottom of memory holding, for each interrupt number from 0 to 255, the offset and segment of the routine that handles it."
        },
        {
          "term": "Function code",
          "definition": "A number placed in AH before an INT to request a specific action from the interrupt service, such as 2A for the date."
        },
        {
          "term": "PTR operator",
          "definition": "The operator that states the size of an operand, as in WORD PTR or BYTE PTR, when the instruction does not make it clear."
        }
      ],
      "oral": [
        {
          "concept": "What is DEBUG and what can you do with it?",
          "answer": "DEBUG is a program that allows you to view memory, to enter programs in memory, and to trace their execution, and it is used for testing and debugging executable programs. It displays all program code and data in hexadecimal format, and it has a single-step mode that lets you execute a program one instruction at a time. In practice you use it to type machine code straight into memory with the E command, look at it with D, run it with T or G, and see the registers change after every instruction."
        },
        {
          "concept": "What are the rules of DEBUG commands?",
          "answer": "There are four rules. Lowercase and uppercase letters are the same to DEBUG. DEBUG assumes that all numbers are in hexadecimal format, so forty-two decimal has to be typed as 2A. Spaces in commands are used only to separate parameters, and segments and offsets are specified with a colon in the form segment:offset, for example 073F:0100."
        },
        {
          "concept": "Explain the D command and the three parts of its output.",
          "answer": "The D command displays the contents of an area of memory in hex format. Each line shows the address of the left-most displayed byte as segment:offset, then the hex representation of the sixteen bytes in that line, then the ASCII representation of the same bytes, where a byte that is not printable appears as a dot. I can read the BIOS data area with D 40:00, where the first four words are the addresses of the serial ports and the equipment status word at offset 10 tells me which devices are installed."
        },
        {
          "concept": "What is the difference between T and P?",
          "answer": "T traces the execution of one instruction, so it stops after every single instruction and prints the registers again. P proceeds, which means it executes a set of related instructions as one step; in this lecture we use P to execute through a whole interrupt routine, so that INT 21 returns with its results in the registers instead of taking us inside the DOS code."
        },
        {
          "concept": "What does the INT instruction do?",
          "answer": "INT is an assembly language instruction for x86 processors that generates a software interrupt. It is written INT X, where X is the software interrupt that should be generated, and there are 256 of them numbered from 0 to 255. Different types of INT operations exist, and some of them require a function code in the AH register to request a specific action, for example INT 21 with AH equal to 2A returns the current date in CX and DX."
        },
        {
          "concept": "Why do we need the PTR operator?",
          "answer": "Because the size of a memory operand is not always clear. When one operand is a register the size follows from the register, but in an instruction like MOV WORD PTR [120],25 the source is an immediate and nothing says whether one byte or two should be stored. WORD PTR tells the assembler to store a word, two bytes, and BYTE PTR tells it to store a single byte, so the program does exactly what we intend."
        }
      ],
      "professorQuestions": [
        {
          "question": "How many?",
          "answer": "The question is written next to INT X, asking how many software interrupts there are. The interrupt vector table on the same lecture is drawn with entries numbered from 0 up to 255, so the number of interrupts X can name is 256, numbered 0 to 255."
        },
        {
          "question": "?why",
          "answer": null
        }
      ],
      "professorNote": "The first question is written on the INT definition slide, next to the explanation of INT X. The second is an annotation the professor wrote on the D DS:200 screen, where every byte reads 00; the slide does not give an answer.",
      "needsChecking": [
        {
          "text": "The equipment status word D426 is printed with a bit table and a set of labels, and the two do not agree on bit 0. The table shows bit 0 as 0, while the label says diskette drive is present = 1, and bits 2-3 read 01, which the same slide says means two diskette devices. The table here reproduces the printed bits and marks the disagreement rather than picking one reading.",
          "where": "Lecture 3, slides 12, 13 and 14 (BIOS data area, 40[0]H)"
        },
        {
          "text": "The D DS:200 screen carries a handwritten box reading ?why beside the line at 073F:0210, and the lecture never returns to it. The all-zero bytes are explained here as untouched memory, which is a reading, not something the slide states.",
          "where": "Lecture 3, slide 11 (Debug Display Command, D DS:200)"
        },
        {
          "text": "The slide titled Your Working environment, the one that begins Type:, is a title with no text of its own, and the command it refers to is only legible inside the screenshot on the next slide. The annotations could be any chars and Location of debug.exe point at parts of that command line, but the general form of the mount command is only written out in the DOSBox help text on the following slide.",
          "where": "Lecture 3, slides 6, 8 and 9"
        },
        {
          "text": "The slide with the sentence There are different types of INT operations appears twice in a row with identical text, and one trace screen is repeated as well. Nothing is missing; the duplication is in the file.",
          "where": "Lecture 3, slides 27 and 28, and slides 20 and 21"
        },
        {
          "text": "On the keyboard slide the returned value is AX=1E41 and only AL is labelled. The slide names INT 21H with AH=01H as an alternative that also returns the result in AL, but never demonstrates it, and it does not say what the 1E in AH is. The small screenshot of a converter beside the result is partly garbled and was not used.",
          "where": "Lecture 3, slide 34 (Accept chars from keyboard)"
        },
        {
          "text": "The same source line JMP 100 is encoded as EBEE in the hand-typed program and as E9F7FE when the assembler produces it at 200. Both reach offset 100, but the lecture does not explain why the length differs, and the breakpoint form G=200 206 is used without being defined.",
          "where": "Lecture 3, slides 16 to 22 and slide 24"
        }
      ],
      "recap": [
        "DEBUG views memory, enters programs in memory and traces their execution, all in hexadecimal, one instruction at a time.",
        "Ten commands (A assemble, D display, E enter, G go, H hex arithmetic, N name, P proceed, R registers, T trace, U unassemble) under four rules: case does not matter, every number is hex, spaces only separate parameters, addresses are segment:offset.",
        "A dump line has three parts: the address of its first byte, sixteen bytes in hex, and the same sixteen bytes as ASCII.",
        "40:00 holds the BIOS data area: four words of serial port addresses, four words of parallel port addresses, then the equipment status word D426 at offset 10.",
        "E writes bytes, R shows and edits registers, T runs one instruction and shows IP advance by that instruction's length.",
        "A assembles symbolic code and G runs to a breakpoint; U turns the bytes back into symbolic code.",
        "INT X generates a software interrupt chosen from 256 vectors, with a function code in AH when the service needs one, and P runs the whole routine.",
        "PTR states the size of an operand, WORD PTR for two bytes and BYTE PTR for one, when the instruction itself does not say."
      ]
    },
    {
      "title": "Requirements for Coding in Assembly Language",
      "summary": "The assembler's own syntax: comments, reserved words, identifiers, the four fields of a statement, and the directives that describe segments, procedures and data.",
      "bigPicture": "Lecture 3 typed machine code straight into memory with DEBUG, one byte at a time. Real programs are written in assembly language and handed to a program called the assembler, and this lecture is the set of requirements that source has to meet: how to write a comment, which words the assembler has already claimed, how to name things, how a statement line is divided, and then every directive used to declare segments, procedures, the entry point, the memory model and data. By the end of it you can write the whole skeleton of a program, from `page 60,132` down to `END MAIN`.",
      "sections": [
        {
          "heading": "What the assembler is",
          "define": "An **assembler** is the program that translates a program written in assembly language into machine code. The cover slide draws it as three boxes in a row: a source file holding `MOV AL,A`, `MOV BL,B` and `ADD B,A`; the assembler in the middle; and a file of machine code on the right, `01100110 11001100 00111001`. The lecture itself is titled **Requirements for Coding in Assembly Language**: it is the list of requirements that the left-hand box has to satisfy.",
          "explain": "Nothing in this lecture is about what an instruction does. It is about how a source line is written so that the assembler can read it: where a comment goes, which words are reserved, how a name may be spelled, how the fields of a line are separated, and which directives declare the segments and the data. The professor's order is comments, reserved words, identifiers, statements, directives, and then data types, and that is the order here.",
          "example": "The assembler the slides use is shown in the Assembler IDE slide: a window titled `GUI Turbo Assembler x64 Version 3.0.1`, with an empty file `Untitled.asm` open and its Tools menu pulled down. The menu holds `Assemble [Alt+A]`, `Build [Alt+B]`, `Run [Alt+R]`, `Assemble & Build [F5]` and `Assemble, Build & Run [F9]`, and the status line underneath reads `>>> Welcome to GUI Turbo Assembler Version 3.0.1`. The bottom right corner tracks the cursor, `Line: 1  Character: 0`.",
          "connect": "Lecture 3 wrote machine code into memory byte by byte with DEBUG's E command, and every instruction cost you a hand-assembled encoding. The assembler is the program that does that translation for you, so the rest of this lecture is the syntax it insists on before it will translate anything.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The cover slide's picture of an assembler: assembly source on the left, the assembler in the middle, machine code on the right.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-04/fig-01.png\" alt=\"The cover slide's picture of an assembler: assembly source MOV AL,A, MOV BL,B and MOV CL,C on the left, the assembler in the middle, and the bytes it emits on the right\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Tools menu entry",
                "Shortcut"
              ],
              "rows": [
                [
                  "Assemble",
                  "Alt+A"
                ],
                [
                  "Build",
                  "Alt+B"
                ],
                [
                  "Run",
                  "Alt+R"
                ],
                [
                  "Assemble & Build",
                  "F5"
                ],
                [
                  "Assemble, Build & Run",
                  "F9"
                ]
              ],
              "caption": "The Tools menu of the Assembler IDE on slide 2, in its own order.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Comments",
          "define": "A **comment** is text the assembler ignores: it begins with a semicolon `;` and **no machine code is generated for comments**. The slide shows a comment on a line of its own, `; calculate ratio`, above the listing line `100  MOV AX, [11A]`, then shows the comment again on its own and states: *No machine codes generated for comments.*",
          "explain": "The semicolon means \"the rest of this line is for the reader, not for the assembler\". A comment can take a whole line, or it can sit after a statement on the same line, which is why the statement format in the next section ends with `[; comment]` in square brackets: it is optional. Because nothing is generated for it, a comment can never change the program's behaviour, its size or its timing.",
          "example": "Here is the slide's listing, with the comment in both of the places it can go. The number 100 on the left is the listing's own line number, printed by the assembler, not part of the instruction.",
          "connect": "Comments are the only part of a line that costs nothing and does nothing, which is why the lecture puts them first: the next section is about the words that cost everything, the reserved ones.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": "; calculate ratio\n100  MOV AX, [11A]      ; calculate ratio",
              "source": "lecture",
              "sourceNote": "Slide 3. The slide prints the comment once on its own line and once after the instruction; the listing line number 100 is the assembler's, not the programmer's."
            },
            {
              "type": "note",
              "title": "What the assembler does with it",
              "text": "It reads the line up to the semicolon, assembles that part, and drops the rest. The two lines above produce exactly one instruction, and the comment produces zero bytes.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "Reserved words",
          "define": "**Reserved words** are the words the assembler has already claimed for itself, in four groups: **instructions**, such as `MOV` and `ADD`; **directives**, such as `END` and `SEGMENT`, used to provide information for an assembler; **operators**, such as `FAR` and `SIZE`, used in expressions; and **predefined symbols**, such as `@data` and `@model`, which return information to your program during the assembly.",
          "explain": "Each group is reserved for a different job. An instruction is a word the processor executes. A directive is a word the assembler obeys while it assembles, and it produces no machine code. An operator is a word that modifies or measures something inside an operand. A predefined symbol is a value the assembler fills in for you while it works, which is how `@data` can stand for the segment address of your data segment before that address is known.",
          "example": "`FAR` is a reserved operator and it appears in `MAIN PROC FAR`; `@data` is a reserved predefined symbol and it appears in `MOV AX, @data`. Because both are reserved, neither can be used as the name of one of your own variables.",
          "connect": "The identifiers in the next section are exactly the words that are *not* reserved: whatever name you invent has to stay out of these four lists.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Group of reserved words",
                "Examples on the slide",
                "What the group does"
              ],
              "rows": [
                [
                  "Instructions",
                  "MOV, ADD",
                  "The processor executes them; they become machine code."
                ],
                [
                  "Directives",
                  "END, SEGMENT",
                  "Provide information for the assembler; they generate no machine code."
                ],
                [
                  "Operators",
                  "FAR, SIZE",
                  "Used inside expressions."
                ],
                [
                  "Predefined symbols",
                  "@data, @model",
                  "Return information to your program during the assembly."
                ]
              ],
              "caption": "The four groups of reserved words, quoted from slide 4.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Identifiers: names and labels",
          "define": "An **identifier** or **symbol** is a name that you apply to an item in your program that you expect to reference. The slide names two kinds: a **name** refers to the address of a data item, as in `COUNTER DB 0`, and a **label** refers to the address of an instruction, procedure or segment, as in `MAIN PROC FAR` or `B30: ADD BL,25`.",
          "explain": "Both kinds are addresses, and the difference is what sits at that address. A name marks a place in the data segment where a value is stored, so `COUNTER` is the address of one byte. A label marks a place in the code segment where an instruction or a procedure begins, so `B30` is the address of the `ADD BL,25` instruction and `MAIN` is the address of the procedure. That is why a label can be the target of a jump and a name cannot.",
          "example": "In `COUNTER DB 0` the identifier `COUNTER` is a name, and it is followed by the data directive `DB` and the value. In `L30: MOV AX,0` the identifier `L30` is a label, it is followed by a colon, and the statement after it is an instruction. The colon is the visible difference between the two on a code line.",
          "connect": "The identifier is the first field of the statement format that comes next, and it is optional: a line with no name and no label simply starts with the operation.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Slide line",
                "Identifier",
                "Kind",
                "What it addresses"
              ],
              "rows": [
                [
                  "COUNTER DB 0",
                  "COUNTER",
                  "Name",
                  "The address of a data item, one byte here"
                ],
                [
                  "MAIN PROC FAR",
                  "MAIN",
                  "Label",
                  "The address of a procedure"
                ],
                [
                  "B30: ADD BL,25",
                  "B30",
                  "Label",
                  "The address of an instruction"
                ]
              ],
              "caption": "The three examples on slide 5, sorted into the two kinds the slide defines.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Which characters an identifier may use",
          "define": "An identifier may use **alphabetic letters (A-Z, a-z)**, **digits (0-9, not the first character)**, and the special characters **`?`**, **`_`**, **`$`**, **`@` (avoided)** and **`.` (not the first character)**.",
          "explain": "Read the two restrictions carefully, because they are the ones that break code. A digit may appear in a name but may never be the first character, so `2ND` is illegal while `SECOND2` is fine; the assembler would read a leading digit as the start of a number. The full stop may also appear but not first. The slide marks `@` as avoided: it is legal, but the assembler's own predefined symbols already start with it, so using it invites a clash.",
          "example": "`COUNTER`, `VAR_1`, `SUM$`, `NEXT?` and `.DATA` are all legal by these rules. `1ST`, `A B` (with a space) and `@DATA` are not: the first begins with a digit, the second contains a space, and the third collides with a reserved predefined symbol.",
          "connect": "These characters are the whole vocabulary of names and labels, so the next question is where in the line the name goes and what may follow it.",
          "blocks": [
            {
              "type": "list",
              "items": [
                "Alphabetic letters: A-Z and a-z.",
                "Digits: 0-9, but never the first character.",
                "Special characters: ? and _ and $.",
                "@ is allowed but avoided.",
                ". is allowed but not as the first character."
              ],
              "caption": "The permitted characters, in the slide's order.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "The statement line and its four fields",
          "define": "Assembly language has two kinds of statement. An **instruction statement** starts with an operation and the assembler translates it to the machine code. A **directive statement** tells the assembler to perform a specific action, such as define a data item, and it generates no machine code. Both are written in the same four fields: `[identifier] Operation [operand(s)] [; comment]`, where the square brackets mean the field is optional.",
          "explain": "The line is read from left to right in a fixed order. Field one is the identifier, the name or label from the previous section, and it may be empty. Field two is the operation, which is the one field that is never empty: it is either an instruction or a directive. Field three holds the operands, and how many there are depends on the operation. Field four is the comment, and everything from the semicolon on is ignored.",
          "example": "The slide gives two lines. `COUNTER DB 1 ; Define byte counter` has all four fields: the identifier `COUNTER`, the directive `DB`, the operand `1` and a comment. `L30: MOV AX,0 ; Moving operation` also has four: the label `L30`, the instruction `MOV`, the operands `AX,0` and a comment. The lines that follow in the same slide, `RET`, `INC BX` and `ADD CX, 25`, have no identifier at all and begin directly with the operation.",
          "connect": "This is the shape that every line in the rest of the lecture takes, so from here on the lecture only fills in the second field: first the directives that describe the whole program, then the directives that define data.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The four fields of a statement, as the slide draws them, with the slide's own example underneath.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-04/fig-02.png\" alt=\"The four fields of a statement: optional identifier, operation, operands and comment, with a COUTER DB 1 example and a short code sample underneath\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "COUNTER DB   1 ; Define byte counter\nL30:    MOV  AX,0 ; Moving operation\n        RET\n        INC BX\n        ADD CX, 25",
              "source": "lecture",
              "sourceNote": "Slide 8. The first two lines carry all four fields; the last three begin with the operation because they have no identifier."
            }
          ]
        },
        {
          "heading": "Directives: PAGE and TITLE",
          "define": "A **directive** acts only during the assembly of a program and generates no machine-executable code. Two of them control the printed listing rather than the program: `PAGE [length] [,width]`, where length is the number of lines per page and width is the number of characters per line, with a default of `PAGE 50,80`; and `TITLE text`, which prints a title on line 2 of each page of the program listing.",
          "explain": "These are housekeeping directives. They change nothing about the program that ends up in memory; they only change how the assembler's report is printed, and that report is where you read your errors. `PAGE` sets the page size of that report and `TITLE` writes a heading across the top of it. Both appear at the very top of the source, which is why the complete program at the end of the lecture opens with `page 60,132` and `title Hellow World from assembly`.",
          "example": "`page 60,132` on the first line of the slide's program asks for 60 lines per page and 132 characters per line, which is the wide-printer setting; `title Hellow World from assembly` puts that text on line 2 of every page of the listing. Neither line becomes part of the program.",
          "connect": "The statement format said the operation field is either an instruction or a directive, and `PAGE` and `TITLE` are the smallest directives in the lecture. The next section is the largest pair of all: the directives that declare a segment.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Directive",
                "Form on the slide",
                "What it does"
              ],
              "rows": [
                [
                  "PAGE",
                  "PAGE [length] [,width]",
                  "Sets the number of lines per page and the number of characters per line of the listing. Default: PAGE 50,80."
                ],
                [
                  "TITLE",
                  "TITLE text",
                  "Prints a title on line 2 of each page of the program listing."
                ]
              ],
              "caption": "The two listing directives, quoted from slides 9 and 10.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "SEGMENT and ENDS: align, combine and class",
          "define": "A segment is declared with `segment-name SEGMENT [align] [combine] ['class']`, its contents follow, and it is closed with `segment-name ENDS`. The three optional parameters mean: **align** is the boundary on which the segment is to begin, where the typical requirement is **PARA**, which causes the segment to align on a paragraph boundary; **combine** tells the assembler to combine this segment with other segments when they are linking after assembly, and the values are **PUBLIC**, **COMMON** and **STACK**, or NONE which is omitted; and **'class'** groups related segments when linking, with the values `'code'`, `'stack'` and `'data'`.",
          "explain": "Think of the three parameters as three separate decisions about the segment. Align answers \"where may this segment start?\" and PARA means it starts on a boundary divisible by 16, which is the only kind of address a segment register can hold. Combine answers \"may this segment be merged with a segment of the same name in another file?\" Class answers \"which other segments is it related to, so the linker can put the code together and the data together?\" A segment with none of the three is written simply `name SEGMENT`.",
          "example": "The slide's own example is `CodeSeg SEGMENT PARA 'Code'` … `CodeSeg ENDS`: the name is `CodeSeg`, it must start on a paragraph boundary, it takes no combine value, and its class is `'Code'`. The quotation marks belong to the class name; the align and combine values are written without them.",
          "connect": "This is the directive that makes the memory picture from Lecture 2 real: a segment in the source becomes a segment in memory, and the class is what lets the linker place the code segments together and the data segments together.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The block structure of a segment: the SEGMENT line with its three optional parameters, the contents, and the matching ENDS line.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-04/fig-03.png\" alt=\"The SEGMENT and ENDS syntax: segment-name SEGMENT with its optional align, combine and class parameters, a dashed line under them, and segment-name ENDS\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "table",
              "head": [
                "Parameter",
                "Values",
                "What it means"
              ],
              "rows": [
                [
                  "align",
                  "PARA (typical)",
                  "The boundary on which the segment is to begin. PARA causes the segment to align on a paragraph boundary."
                ],
                [
                  "combine",
                  "PUBLIC, COMMON, STACK; NONE omitted",
                  "Combine this segment with other segments when they are linking after assembly."
                ],
                [
                  "'class'",
                  "'code', 'stack', 'data'",
                  "Group related segments when linking."
                ]
              ],
              "caption": "The three parameters, from slides 11, 12 and 17.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "CodeSeg SEGMENT PARA 'Code'\n        ----\n        ----\nCodeSeg ENDS",
              "source": "lecture",
              "sourceNote": "Slide 18, the slide's own worked example of a segment declaration."
            }
          ]
        },
        {
          "heading": "PUBLIC combining",
          "define": "With **PUBLIC** combining, segments that have the same name and are declared PUBLIC in separately assembled modules are **concatenated end to end**: the linker joins them into one contiguous segment and adjusts the offsets, so the second module's data begins where the first module's data ends.",
          "explain": "Each file is assembled on its own and does not know about the other. When the linker sees two segments with the same name and PUBLIC on both, it treats them as one segment: it lays the first one down, then lays the second one directly after it, and rewrites every reference so that the names still point at the right bytes. The programmer writes two small data segments; the program gets one.",
          "example": "The slide's example is `FILE1.ASM`, which declares `DATA_SEG SEGMENT PUBLIC 'DATA'` and puts `var1 DW 100h` inside it, and `FILE2.ASM`, which declares the same segment name and puts `var2 DW 200h` inside it. After linking, `var1` and `var2` sit in one continuous data segment, `var1` first at offset 0 and `var2` after it at offset 2.",
          "connect": "PUBLIC answers the combine question for data that must simply be added together. The next combining value, COMMON, is for the opposite situation: data that must share one address rather than follow one another.",
          "blocks": [
            {
              "type": "figure",
              "caption": "PUBLIC combining: two separately assembled segments with the same name become one contiguous segment, and the second one's offsets move up.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 640 220' role='img' aria-label='PUBLIC combining'><rect x='10' y='20' width='190' height='74' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='40' font-size='11' fill='var(--ink)' opacity='0.75'>FILE1.ASM</text><text x='20' y='58' font-size='11' font-family='monospace' fill='var(--ink)'>DATA_SEG SEGMENT PUBLIC</text><text x='20' y='76' font-size='11' font-family='monospace' fill='var(--ink)'>var1 DW 100h</text><rect x='10' y='110' width='190' height='74' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='130' font-size='11' fill='var(--ink)' opacity='0.75'>FILE2.ASM</text><text x='20' y='148' font-size='11' font-family='monospace' fill='var(--ink)'>DATA_SEG SEGMENT PUBLIC</text><text x='20' y='166' font-size='11' font-family='monospace' fill='var(--ink)'>var2 DW 200h</text><line x1='208' y1='102' x2='268' y2='102' stroke='var(--accent)' stroke-width='1.5' marker-end='url(#ar4b)'/><text x='212' y='94' font-size='11' fill='var(--ink)' opacity='0.75'>link</text><rect x='280' y='34' width='330' height='150' rx='5' fill='none' stroke='var(--accent)' stroke-dasharray='5 5'/><text x='292' y='26' font-size='11' fill='var(--ink)' opacity='0.75'>one contiguous data segment</text><rect x='292' y='44' width='306' height='40' fill='var(--surface-2)' stroke='var(--accent)'/><text x='302' y='69' font-size='12' font-family='monospace' fill='var(--ink)'>var1 = 100h   offset 0</text><rect x='292' y='84' width='306' height='40' fill='var(--surface-2)' stroke='var(--accent)'/><text x='302' y='109' font-size='12' font-family='monospace' fill='var(--ink)'>var2 = 200h   offset 2</text><text x='292' y='150' font-size='11' fill='var(--ink)' opacity='0.75'>offsets adjusted by the linker</text><defs><marker id='ar4b' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0,0 L6,3 L0,6 z' fill='var(--accent)'/></marker></defs></svg>"
            }
          ]
        },
        {
          "heading": "COMMON combining",
          "define": "With **COMMON** combining, segments that have the same name are **overlaid at the same start address** instead of being placed one after the other: they share memory, their contents overlap, and the total size of the combined segment is the size of the **largest** of them.",
          "explain": "COMMON is for memory that several modules need but not at the same time, or for a buffer that two modules want to share. Each module declares its own version of the segment and its own buffer, and the linker makes all of them begin at the same offset. The result is not the sum of the parts but the largest part: whoever uses the buffer last leaves its data there for the next user.",
          "example": "The slide declares `BUFFER SEGMENT COMMON 'DATA'` in one place with `buf1 DB 100 DUP(?)` and in another with `buf2 DB 200 DUP(?)`. After linking, `buf1` and `buf2` start at the same address and the combined segment is 200 bytes, not 300: the 100-byte buffer sits inside the 200-byte one.",
          "connect": "Compare the two figures: PUBLIC adds lengths together, COMMON takes the longest. Both are chosen by the same combine parameter, so the decision is made in the SEGMENT line and not in the code.",
          "blocks": [
            {
              "type": "figure",
              "caption": "COMMON combining: both buffers start at the same address and the combined segment is as long as the longest one.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 640 230' role='img' aria-label='COMMON combining'><rect x='10' y='26' width='180' height='66' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='46' font-size='11' fill='var(--ink)' opacity='0.75'>module A</text><text x='20' y='64' font-size='11' font-family='monospace' fill='var(--ink)'>BUFFER SEGMENT COMMON</text><text x='20' y='82' font-size='11' font-family='monospace' fill='var(--ink)'>buf1 DB 100 DUP(?)</text><rect x='10' y='110' width='180' height='66' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='130' font-size='11' fill='var(--ink)' opacity='0.75'>module B</text><text x='20' y='148' font-size='11' font-family='monospace' fill='var(--ink)'>BUFFER SEGMENT COMMON</text><text x='20' y='166' font-size='11' font-family='monospace' fill='var(--ink)'>buf2 DB 200 DUP(?)</text><line x1='198' y1='100' x2='256' y2='100' stroke='var(--accent)' stroke-width='1.5' marker-end='url(#ar4c)'/><rect x='268' y='20' width='120' height='176' rx='5' fill='none' stroke='var(--accent)'/><line x1='268' y1='44' x2='388' y2='44' stroke='var(--accent)'/><text x='398' y='48' font-size='11' fill='var(--ink)' opacity='0.75'>offset 0</text><rect x='276' y='52' width='104' height='60' fill='var(--surface-2)' stroke='var(--accent)'/><text x='286' y='86' font-size='11' font-family='monospace' fill='var(--ink)'>buf1 (100)</text><rect x='276' y='52' width='104' height='136' fill='none' stroke='var(--accent)' stroke-dasharray='4 4'/><text x='398' y='126' font-size='11' font-family='monospace' fill='var(--ink)'>buf2 (200)</text><text x='398' y='146' font-size='11' fill='var(--ink)' opacity='0.75'>same start address,</text><text x='398' y='162' font-size='11' fill='var(--ink)' opacity='0.75'>contents overlap</text><text x='276' y='214' font-size='11' fill='var(--ink)' opacity='0.75'>combined size = 200 bytes, the largest, not 300</text><defs><marker id='ar4c' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0,0 L6,3 L0,6 z' fill='var(--accent)'/></marker></defs></svg>"
            }
          ]
        },
        {
          "heading": "STACK combining",
          "define": "With **STACK** combining, stack segments that have the same name in separately assembled modules are joined into one stack area: the sizes are added, and `SS:SP` points to the end of the combined area.",
          "explain": "Every program needs a stack, and a program split over several modules would otherwise have one stack per module. The STACK combine value says that these segments are all the same stack, so the linker puts them together and adds up their sizes. Because the stack grows downward from the end of the area, the stack pointer is set to the top of the combined block.",
          "example": "The slide shows `STACK_SEG SEGMENT STACK 'STACK'` with `DB 100 DUP(?)` in `MAIN.ASM` and the same segment name with `DB 50 DUP(?)` in `SUB.ASM`. The combined stack is 150 bytes, and `SS:SP` points to the end of those 150 bytes.",
          "connect": "That completes the three combine values: PUBLIC adds segments end to end, COMMON overlays them, and STACK adds them into the one stack the program uses. All three are settled in the SEGMENT line before a single instruction is written.",
          "blocks": [
            {
              "type": "figure",
              "caption": "STACK combining: 100 bytes from MAIN.ASM and 50 from SUB.ASM become one 150-byte stack, with SS:SP at its end.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 640 220' role='img' aria-label='STACK combining'><rect x='10' y='26' width='180' height='60' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='46' font-size='11' fill='var(--ink)' opacity='0.75'>MAIN.ASM</text><text x='20' y='64' font-size='11' font-family='monospace' fill='var(--ink)'>STACK_SEG SEGMENT STACK</text><text x='20' y='80' font-size='11' font-family='monospace' fill='var(--ink)'>DB 100 DUP(?)</text><rect x='10' y='100' width='180' height='60' rx='5' fill='var(--surface-2)' stroke='var(--accent)'/><text x='20' y='120' font-size='11' fill='var(--ink)' opacity='0.75'>SUB.ASM</text><text x='20' y='138' font-size='11' font-family='monospace' fill='var(--ink)'>STACK_SEG SEGMENT STACK</text><text x='20' y='154' font-size='11' font-family='monospace' fill='var(--ink)'>DB 50 DUP(?)</text><line x1='198' y1='94' x2='256' y2='94' stroke='var(--accent)' stroke-width='1.5' marker-end='url(#ar4d)'/><rect x='272' y='26' width='130' height='134' rx='5' fill='none' stroke='var(--accent)'/><rect x='280' y='34' width='114' height='74' fill='var(--surface-2)' stroke='var(--accent)'/><text x='290' y='76' font-size='11' font-family='monospace' fill='var(--ink)'>100 bytes</text><rect x='280' y='108' width='114' height='44' fill='var(--surface-2)' stroke='var(--accent)'/><text x='290' y='135' font-size='11' font-family='monospace' fill='var(--ink)'>50 bytes</text><line x1='418' y1='34' x2='470' y2='34' stroke='var(--accent)'/><text x='478' y='38' font-size='11' font-family='monospace' fill='var(--ink)'>SS:SP (end of stack)</text><line x1='418' y1='160' x2='470' y2='160' stroke='var(--accent)'/><text x='478' y='164' font-size='11' fill='var(--ink)' opacity='0.75'>150 bytes combined</text><defs><marker id='ar4d' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0,0 L6,3 L0,6 z' fill='var(--accent)'/></marker></defs></svg>"
            }
          ]
        },
        {
          "heading": "PROC and ENDP, ENDS, and END",
          "define": "A procedure is declared with `Procedure-name PROC FAR` and closed with `Procedure-name ENDP`; the **program loader uses this procedure as the entry point for the first execution to execute**. A code segment could contain many procedures, each with its own PROC and ENDP, and **FAR will be changed to NEAR**. Three directives close things: **ENDS** ends a segment, **ENDP** ends a procedure, and **END** ends the program. `END [procedure-name]` takes the name of the procedure designated as FAR, or is left blank when the file is not an executed program, such as a file of data definitions or data linkage.",
          "explain": "PROC and ENDP are a pair of brackets around one procedure, exactly as SEGMENT and ENDS bracket one segment, and they can be nested: a segment may hold several procedures, each with its own pair. `END` is different from both, because it marks the end of the whole source file and it also tells the loader where to start. That is why the name after `END` matters: it names the FAR procedure the loader jumps to first. Leave it out and the file is treated as a library of definitions with no starting point.",
          "example": "In the complete program later in this lecture the code segment opens with `CodeSegm SEGMENT PARA 'Code'`, then `MAIN PROC FAR`, the body, then `MAIN ENDP`, then `CodeSegm ENDS`, and the file finishes with `END MAIN`. Read the four closers in order: ENDP closes the procedure, ENDS closes the segment, and END with the name MAIN tells the loader to start at MAIN.",
          "connect": "The segment pair gave you a place for the code; the PROC pair gives you a named entry inside it, and END gives the loader the name to jump to. With those three pairs you can write a program the assembler will accept, but it still will not know which segment register goes with which segment, and that is what ASSUME is for.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Directive",
                "Closes",
                "Note on the slide"
              ],
              "rows": [
                [
                  "ENDS",
                  "End segment",
                  "Closes the segment opened by segment-name SEGMENT."
                ],
                [
                  "ENDP",
                  "End procedure",
                  "Closes the procedure opened by Procedure-name PROC FAR."
                ],
                [
                  "END",
                  "End program",
                  "END [procedure-name]: blank when the file is not an executed program (data definitions, data linkage); a name when it is the procedure designated as FAR."
                ]
              ],
              "caption": "The three closing directives, quoted from slide 20.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "Procedure-name PROC FAR\n        ----\n        ----\nProcedure-name ENDP",
              "source": "lecture",
              "sourceNote": "Slide 19. The slide adds that a code segment could contain many procedures, each with its own PROC, ENDP."
            }
          ]
        },
        {
          "heading": "ASSUME",
          "define": "`ASSUME` **tells the assembler the purpose of each segment in the program**, in the form `ASSUME SS: stackname, DS: datasegname, CS: codesegname`.",
          "explain": "The assembler needs to know which segment each segment register is meant to point at before it can check an operand. When you write `MOV AX, [11A]` the assembler has to decide which segment the offset 11A belongs to; ASSUME is where you say that DS is the data segment, so the default segment for a data reference is the right one. It is a statement to the assembler only: it generates no machine code and it does not load any register. Loading DS is a separate job, done with `MOV AX, DataSeq` and `MOV DS, AX`.",
          "example": "`ASSUME DS:DataSeq, CS:CodeSegm` in the complete program tells the assembler that the data segment register DS will hold the segment named DataSeq and that the code segment register CS will hold CodeSegm. The two `MOV` instructions that follow make DS actually hold it.",
          "connect": "This is the join between the declarations and the code: the SEGMENT lines created the segments, ASSUME named which register belongs to which, and the MOV instructions carry the address into the register at run time. The simplified directives later in the lecture generate this ASSUME statement for you.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": "ASSUME SS: stackname, DS: datasegname, CS: codesegname",
              "source": "lecture",
              "sourceNote": "Slide 21, the only form of ASSUME the lecture gives."
            },
            {
              "type": "note",
              "title": "What ASSUME does not do",
              "text": "It does not load DS, ES or SS. It only tells the assembler which segment each register is intended to point at. The address still has to be moved into the register with instructions.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "Processor directives: .286, .386 and .486",
          "define": "`.286`, `.386` and `.486` are directives placed **before the code segment or at the start of the program** that let the assembler accept the instructions of a later processor. `.286` adds **POPA** and **PUSHA**; `.386` adds **MOVSX**, **MOVZX**, **SHLD** and **SHRD**; `.486` adds **CMPXCHG** and **XADD**.",
          "explain": "The assembler defaults to the 8086 instruction set, which is the processor the rest of the course uses. If you want an instruction that a later chip introduced, you have to say so at the top of the file, and then the assembler will accept that instruction and emit its encoding. The three directives are cumulative in the sense that each names the instructions it brings in, which is how the slide presents them: one column per processor, one short list per column.",
          "example": "`PUSHA` pushes all the general registers in one instruction, and it needs `.286` at the top of the file. Without that directive the assembler rejects the line, even though the machine running the program may well be a 486.",
          "connect": "These are the last of the whole-program directives before the lecture puts everything together: PAGE and TITLE for the listing, SEGMENT and ENDS for the segments, PROC and ENDP for the procedure, ASSUME for the registers, END for the loader, and these three for the instruction set.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Directive",
                "Instructions it adds"
              ],
              "rows": [
                [
                  ".286",
                  "POPA, PUSHA"
                ],
                [
                  ".386",
                  "MOVSX / MOVZX, SHLD / SHRD"
                ],
                [
                  ".486",
                  "CMPXCHG, XADD"
                ]
              ],
              "caption": "Slide 22, exactly as the three columns are printed.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Put all together: one complete program",
          "define": "The lecture's complete program is a full-segment program that does nothing but start and stop: it declares an empty data segment, declares a code segment, opens a FAR procedure called MAIN, tells the assembler which segment registers hold which segments, loads DS with the address of the data segment, terminates through DOS, and ends with `END MAIN`. It is written as `page 60,132`, `title Hellow World from assembly`, then the two segment blocks.",
          "explain": "Read it as five jobs done in order. Lines 1 and 2 are listing housekeeping. Lines 4 to 6 declare the data segment and leave it empty. Lines 7 and 19 wrap the code segment, and lines 9 and 18 wrap the procedure inside it. Lines 11 to 13 are the setup: the ASSUME for the assembler, then the two instructions that put the data segment's address into DS. Lines 15 and 16 are the exit: DOS function 4Ch ends the program. Line 20 hands the loader the entry point.",
          "example": "The two setup lines are the ones to memorise, because every program in the rest of the course opens with them: `MOV AX, DataSeq` puts the segment address into AX, then `MOV DS, AX` copies it into DS. The segment address cannot be moved into DS directly, so it goes through a general register first.",
          "connect": "This is the slide that the simplified directives are about to compress. Every red box on it corresponds to something the next section can generate in one line, and the side-by-side slide after that shows the two versions next to each other.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": " 1  page 60,132\n 2  title Hellow World from assembly\n 3  ;---------------------------------------------\n 4  DataSeq SEGMENT PARA 'Data'\n 5\n 6  DataSeq ENDS\n 7  CodeSegm SEGMENT PARA 'Code'\n 8\n 9      MAIN PROC FAR\n10\n11        ASSUME DS:DataSeq, CS:CodeSegm\n12        MOV AX, DataSeq\n13        MOV DS, AX\n14\n15        MOV AX, 4C00H\n16        INT 21H\n17\n18      MAIN ENDP\n19  CodeSegm ENDS\n20        END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 23, the listing as printed, including the slide's own spelling Hellow and the segment name DataSeq.",
              "trace": [
                {
                  "step": "The assembler reads the two SEGMENT declarations and opens one segment for data and one for code.",
                  "vars": "DataSeq PARA 'Data'  ·  CodeSegm PARA 'Code'"
                },
                {
                  "step": "ASSUME tells the assembler which segment register belongs to which segment; it generates nothing.",
                  "vars": "DS:DataSeq  ·  CS:CodeSegm"
                },
                {
                  "step": "MAIN is declared FAR, so the loader can use it as the program entry point.",
                  "vars": "MAIN PROC FAR"
                },
                {
                  "step": "At run time the loader has already set CS:IP to MAIN; the first instruction copies the data segment start into DS.",
                  "vars": "MOV AX,DataSeq → DS = start of DataSeq"
                },
                {
                  "step": "The exit function goes into AH with 00 in AL.",
                  "vars": "AX = 4C00H  ·  AH = 4CH"
                },
                {
                  "step": "INT 21H with AH = 4CH returns control to DOS. The program prints nothing: the title says Hello World but no output instruction is present.",
                  "vars": "program ends"
                }
              ]
            },
            {
              "type": "table",
              "head": [
                "Line(s)",
                "What it is",
                "What the slide's arrow says"
              ],
              "rows": [
                [
                  "1-2",
                  "page 60,132 and title Hellow World from assembly",
                  "Listing housekeeping only."
                ],
                [
                  "4-6",
                  "DataSeq SEGMENT PARA 'Data' … DataSeq ENDS",
                  "The data segment, declared empty."
                ],
                [
                  "7, 19",
                  "CodeSegm SEGMENT PARA 'Code' … CodeSegm ENDS",
                  "The code segment."
                ],
                [
                  "9",
                  "MAIN PROC FAR",
                  "main entry point"
                ],
                [
                  "11",
                  "ASSUME DS:DataSeq, CS:CodeSegm",
                  "Tell assembler which segments to associate with segment registers"
                ],
                [
                  "12-13",
                  "MOV AX, DataSeq / MOV DS, AX",
                  "Load DS with the address of data segment."
                ],
                [
                  "15-16",
                  "MOV AX, 4C00H / INT 21H",
                  "terminate program execution"
                ],
                [
                  "20",
                  "END MAIN",
                  "End program"
                ]
              ],
              "caption": "The slide's five red annotations, matched to the lines they point at.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Step",
                "Instruction",
                "What changes",
                "Why"
              ],
              "rows": [
                [
                  "1",
                  "MOV AX, DataSeq",
                  "AX = the segment address the loader gave DataSeq, say 076A",
                  "The address of a segment can only be moved through a general register, so AX takes it first."
                ],
                [
                  "2",
                  "MOV DS, AX",
                  "DS = 076A",
                  "DS now points at the data segment, so every data reference is resolved from it."
                ],
                [
                  "3",
                  "MOV AX, 4C00H",
                  "AX = 4C00",
                  "AH = 4Ch is the DOS function number for terminate, and AL = 00 is the return code."
                ],
                [
                  "4",
                  "INT 21H",
                  "The program ends; control returns to DOS",
                  "DOS reads AH = 4Ch from the interrupt call and terminates the process with AL as its exit code."
                ]
              ],
              "caption": "Step-by-step trace of the two setup instructions and the two exit instructions.",
              "source": "interpretation",
              "sourceNote": "The lecture shows this program but does not run it, so there is no DEBUG screen for it in the slides. The trace follows the instruction meanings demonstrated in Lecture 3 and the DOS function number printed on the slide (4C00H in AX, then INT 21H). The segment address in AX is whatever the loader assigns, which is why 076A is written as an example and not as a value from the lecture."
            },
            {
              "type": "note",
              "title": "There is no output",
              "text": "The program prints nothing. It is a skeleton: it sets up DS, asks DOS to terminate, and stops. The title says Hellow World from assembly, but no instruction in the listing writes a character, so the only thing you would see on screen is the DOS prompt returning.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "Simplified segment directives: .MODEL",
          "define": "**Simplified segment directives** are shortcuts to define segments, in place of `SEGMENT` and `ENDS`. The memory model has to be initialised before any segment is defined, with `.MODEL memory-model`; it **tells the assembler how to use segments, to provide enough space for the object code, and to ensure the optimum execution speed**. The models on the slide are **Small** (1 code segment up to 64K, 1 data segment up to 64K), **Medium** (any number of code segments, any size; 1 data segment up to 64K), **Compact** (1 code segment up to 64K; any number of data segments, any size), **Large** (any number, any size, both) and **Huge** (any number, any size, both).",
          "explain": "The memory model is a promise about how many code segments and how many data segments the program will need, and it is made once, at the top of the file, before anything else. The assembler uses the promise to decide how big a pointer has to be: with one code segment a call can be a near call and needs only an offset, while with many code segments a call has to carry a segment as well. That is why the model is chosen before the code, and why the choice affects both the space the object code takes and how fast it runs.",
          "example": "`.MODEL SMALL` is the model in the side-by-side listing later in this lecture, and it is the right one for a single-segment program: one code segment of at most 64K and one data segment of at most 64K, so every address fits in one 16-bit offset. `Medium` and `Compact` each relax one of those limits; `Large` and `Huge` relax both, and the slide prints `.MODEL Tiny` underneath the table as a further example.",
          "connect": "In the full-segment version you said all of this by hand, segment by segment. The model says it in one line, and the three directives that follow use it to generate the SEGMENT and ENDS lines you used to write yourself.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "MODEL",
                "Number of code segments",
                "Number of data segments"
              ],
              "rows": [
                [
                  "Small",
                  "1 <= 64K",
                  "1 <= 64K"
                ],
                [
                  "Medium",
                  "Any number, any size",
                  "1 <= 64K"
                ],
                [
                  "Compact",
                  "1 <= 64K",
                  "Any number, any size"
                ],
                [
                  "Large",
                  "Any number, any size",
                  "Any number, any size"
                ],
                [
                  "Huge",
                  "Any number, any size",
                  "Any number, any size"
                ],
                [
                  "Tiny",
                  "printed under the table as .MODEL Tiny, no row of its own",
                  ""
                ]
              ],
              "caption": "The model table from slide 25, with the .MODEL Tiny line the slide prints underneath it.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": ".STACK, .DATA and .CODE, and the default names",
          "define": "The **MODEL directive automatically generates the required ASSUME statement for all models**, and three directives generate the segments themselves: `.STACK [size]`, `.DATA` and `.CODE [segment-name]`, each of which **causes the assembler to generate the required SEGMENT and ENDS statement**. The default segment names, which you do not have to define, are `STACK`, `_DATA` and `_TEXT`; the default stack size is **1024 bytes** and you can override it; you can override the name of the code segment too. The instructions used to initialize the address of the data segment in DS are `MOV AX, @data` and then `MOV DS, AX`.",
          "explain": "Each of the three directives is a whole segment in one line. `.STACK` makes the stack segment, and if you give it a number that number is its size in bytes, replacing the 1024-byte default. `.DATA` makes the data segment, whose default name is `_DATA`. `.CODE` makes the code segment, whose default name is `_TEXT`, and you may pass it a different name in brackets. Because the assembler now knows the model, it can also write the ASSUME statement for you, so the only setup left for you to write is putting the data segment's address into DS.",
          "example": "`.STACK 100H` in the next slide's listing overrides the default and asks for a 256-byte stack, because 100H is 256. The two lines `MOV AX, @data` and `MOV DS, AX` do the same job as `MOV AX, DataSeq` and `MOV DS, AX` in the full version: `@data` is the predefined symbol, from the reserved-word list, that stands for the address of the data segment.",
          "connect": "The reserved predefined symbol `@data` from the start of the lecture appears here for the first time in real code, and it exists precisely because with simplified directives you never write the data segment's name yourself.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Directive",
                "What it generates",
                "Default name",
                "Overridable"
              ],
              "rows": [
                [
                  ".STACK [size]",
                  "The stack segment (SEGMENT and ENDS)",
                  "STACK",
                  "The size, default 1024 bytes"
                ],
                [
                  ".DATA",
                  "The data segment",
                  "_DATA",
                  "Not stated on the slide"
                ],
                [
                  ".CODE [segment-name]",
                  "The code segment",
                  "_TEXT",
                  "The segment name, given in brackets"
                ]
              ],
              "caption": "Slides 26 and 27: the three directives, their generated segments and their default names.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "MOV AX, @data\nMOV DS, AX",
              "source": "lecture",
              "sourceNote": "Slide 28. The same two instructions as MOV AX, DataSeq / MOV DS, AX, with the predefined symbol in place of the segment name."
            }
          ]
        },
        {
          "heading": ".STARTUP and .EXIT",
          "define": "Two further simplified directives replace the boilerplate: `.STARTUP` generates the program's entry code, the part the full version writes as `MAIN PROC FAR`, `ASSUME DS:DataSeq, CS:CodeSegm`, `MOV AX, DataSeq` and `MOV DS, AX`; and `.EXIT` generates the exit, the part the full version writes as `MOV AX, 4C00H` and `INT 21H`. The slide shows the two versions side by side, with each generated block boxed and labelled.",
          "explain": "Both directives exist to remove lines you would otherwise copy into every program. `.STARTUP` writes the entry point and the DS setup for you, using the model and the segment names you already declared, so the ASSUME and the two MOV instructions disappear from your source. `.EXIT` writes the DOS terminate call. What is left in your file is only what your program actually does, which in this example is nothing at all.",
          "example": "On the right of the slide the same program is rewritten in the simplified form: `page 60,132`, `title Hellow World from assembly`, `.MODEL SMALL`, `.STACK 100H`, `.DATA`, `.CODE`, then the startup block, then the exit block, then `MAIN ENDP` and `END MAIN`. The `MAIN PROC FAR` line is struck through on the slide, because `.STARTUP` now supplies the entry code, and the two MOV instructions are boxed inside the same green block as the startup.",
          "connect": "Put the two listings side by side and count: the full version declares two segments by hand, writes the ASSUME, and writes the DS setup and the exit. The simplified version declares the model, the stack, the data and the code in four one-line directives and lets `.STARTUP` and `.EXIT` write the rest. That is the whole point of the simplified directives, and it is the form the rest of the course uses.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": " 1  page 60,132\n 2  title Hellow World from assembly\n 3  ;---------------------------------------------\n 4  .MODEL SMALL\n 5  .STACK 100H\n 6  .DATA\n 7  .CODE\n 8\n 9      MAIN PROC FAR        <- struck through on the slide\n10\n11        MOV AX, @data       <- inside the .STARTUP block\n12        MOV DS, AX          <- inside the .STARTUP block\n13\n14\n15        MOV AX, 4C00H       <- inside the .EXIT block\n16        INT 21H             <- inside the .EXIT block\n17\n18      MAIN ENDP\n19\n20        END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 29, right-hand listing. The arrows and boxes are shown here as comments: the green .STARTUP box covers lines 9 to 13 and the purple .EXIT box covers lines 15 and 16, and the slide draws a line through MAIN PROC FAR.",
              "trace": [
                {
                  "step": "The assembler reads .MODEL SMALL, which fixes one code segment and one data segment, then .STACK 100H for the stack.",
                  "vars": ".MODEL SMALL  ·  .STACK 100H"
                },
                {
                  "step": "The .STARTUP block is expanded by the assembler into the two instructions that set DS from @data.",
                  "vars": "MOV AX,@data  ·  MOV DS,AX"
                },
                {
                  "step": "The .EXIT block is expanded into the DOS exit.",
                  "vars": "MOV AX,4C00H  ·  INT 21H"
                },
                {
                  "step": "The slide strikes MAIN PROC FAR through: in the simplified model the startup code already supplies the entry, so the FAR declaration is not written by hand.",
                  "vars": "MAIN PROC FAR (struck through)"
                },
                {
                  "step": "Assembled and run, the program ends immediately after setting DS, exactly as the SEGMENT version does.",
                  "vars": "program ends"
                }
              ]
            },
            {
              "type": "table",
              "head": [
                "What the full version writes",
                "What replaces it"
              ],
              "rows": [
                [
                  "DataSeq SEGMENT PARA 'Data' … DataSeq ENDS",
                  ".MODEL SMALL and .DATA"
                ],
                [
                  "CodeSegm SEGMENT PARA 'Code' … CodeSegm ENDS",
                  ".CODE"
                ],
                [
                  "ASSUME DS:DataSeq, CS:CodeSegm",
                  "Generated automatically by .MODEL"
                ],
                [
                  "MOV AX, DataSeq / MOV DS, AX",
                  ".STARTUP"
                ],
                [
                  "MOV AX, 4C00H / INT 21H",
                  ".EXIT"
                ]
              ],
              "caption": "The two halves of slide 29, matched line for line.",
              "source": "interpretation",
              "sourceNote": "The slide draws the two listings side by side with boxes and arrows; the matching is read off those boxes, and the .MODEL-generated ASSUME comes from slide 26."
            }
          ]
        },
        {
          "heading": "Defining data types: DB, DW, DD, DQ and DT",
          "define": "A data item is defined with `[name] Dn expression`, where the name is optional, **Dn** is one of the five data directives **DB, DW, DD, DQ, DT**, and the expression is either an **unutilized value** or a **constant value**. `?` is the unutilized value: the space is reserved and no value is stored.",
          "explain": "The letter after D says how much room each item takes, and the expression says what goes in it. `?` means \"reserve the room and leave it as it is\", which is how you declare a variable whose value the program will fill in later. A number means \"reserve the room and store this value in it\". The same directive can be followed by several values separated by commas, and then the items are laid out one after another in memory.",
          "example": "`DATAX DB ?` reserves one byte and stores nothing. `DATAX DB 25` reserves one byte and stores 25 decimal in it. `DATAX DB 21, 22, 23, 24, 25, 26` reserves six bytes and stores the six values in order, so `DATAX` is the address of the first and the next five follow it.",
          "connect": "This is the directive statement from the statement format, doing its real work: `DATAX DB 25` has an identifier, a directive, an operand and no instruction. It generates no machine code at all, which is exactly what the lecture said a directive does.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Directive",
                "Size of each item",
                "Where the size comes from"
              ],
              "rows": [
                [
                  "DB",
                  "1 byte",
                  "Byte, from Lecture 2's byte and word."
                ],
                [
                  "DW",
                  "1 word = 2 bytes",
                  "Word, from Lecture 2."
                ],
                [
                  "DD",
                  "Double word, 4 bytes",
                  "The D of double; not stated on this slide."
                ],
                [
                  "DQ",
                  "Quad word, 8 bytes",
                  "The Q of quad; not stated on this slide."
                ],
                [
                  "DT",
                  "10 bytes",
                  "The Midterm slide at the end of this lecture answers DT as Tenbytes."
                ]
              ],
              "caption": "The five data directives and the room each one reserves.",
              "source": "interpretation",
              "sourceNote": "The slide prints only the five letters. The sizes are read from the words the letters stand for, the byte and word sizes already used in Lectures 1 and 2, and the Midterm slide's own answer that DT defines a data type for tenbytes."
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "DATAX DB ?\nDATAX DB 25\nDATAX DB 21, 22, 23, 24, 25, 26\nDW 10 DUP(?)\nDB 5   DUP(12)      0C0C0C0C0C\nDB 3   DUP(5 DUP (4))",
              "source": "lecture",
              "sourceNote": "Slide 31, including the 0C0C0C0C0C the slide prints beside the fifth line."
            }
          ]
        },
        {
          "heading": "DUP: repeating a definition",
          "define": "`DUP` repeats a definition a given number of times: `count DUP(value)`. The slide uses it three ways: `DW 10 DUP(?)` reserves ten words with no value, `DB 5 DUP(12)` stores twelve five times and the slide writes the result as `0C0C0C0C0C`, and `DB 3 DUP(5 DUP(4))` nests one DUP inside another.",
          "explain": "Read `n DUP(x)` as \"n copies of x\". The number in front is how many copies, and what is inside the brackets is what is copied. When the value is `?` the copies are reserved but empty, which is the usual way to declare an array. When the value is a number, the number is converted to the directive's size first, so 12 decimal becomes the byte 0C and five copies become 0C0C0C0C0C, which is exactly what the slide prints beside the line.",
          "example": "`DB 5 DUP(12)` is five bytes of 12 decimal, and the slide writes the bytes as `0C0C0C0C0C` because 12 decimal is 0C hexadecimal. `DB 3 DUP(5 DUP(4))` is three copies of five 4s, which is fifteen bytes each holding 04. Nesting works outward: the inner DUP makes five bytes, and the outer DUP repeats that block three times.",
          "connect": "DUP is how a data definition becomes an array. It is also the reason the EQUATE directive at the end of the lecture is useful: a symbol can stand for the count, so `TABLE DB Val DUP(?)` reserves as many bytes as `Val` says.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Line on the slide",
                "What it reserves",
                "What is stored"
              ],
              "rows": [
                [
                  "DW 10 DUP(?)",
                  "10 words = 20 bytes",
                  "Nothing; the space is reserved."
                ],
                [
                  "DB 5 DUP(12)",
                  "5 bytes",
                  "12 decimal in each, which is 0C, so 0C0C0C0C0C."
                ],
                [
                  "DB 3 DUP(5 DUP(4))",
                  "15 bytes",
                  "4 in each byte: three blocks of five."
                ]
              ],
              "caption": "The three DUP lines from slide 31, with what each one produces.",
              "source": "interpretation",
              "sourceNote": "The slide prints the lines and the result 0C0C0C0C0C for the second one; the byte counts and the fifteen bytes of the third are counted from the nesting, not printed on the slide."
            }
          ]
        },
        {
          "heading": "Character strings",
          "define": "A character string is defined by putting the text in quotes: `DB 'Computer Science'`, `DB \"Computer Science\"`, `DB \"Sara's Computer\"` and `DB 'Sara\"s Computer'` all define the same kind of byte string. Single quotes and double quotes both work, and each pair can contain the other character.",
          "explain": "The quotes are delimiters: everything between them is stored as bytes, one character per byte, and no machine code is generated. The four lines on the slide make one point about quoting. When the text contains an apostrophe, wrap it in double quotes; when it contains a double quote, wrap it in single quotes. That way the string's own punctuation is not mistaken for the end of the string.",
          "example": "`DB 'Computer Science'` stores sixteen bytes, C-o-m-p-u-t-e-r, a space, S-c-i-e-n-c-e. `DB \"Sara's Computer\"` stores the apostrophe in Sara's as an ordinary byte, because the string was opened with a double quote. `DB 'Sara\"s Computer'` does the same for a double quote inside single quotes.",
          "connect": "This is the form that INT 21H with AH = 09H printed in Lecture 3, where the string ended with `'$'` so that DOS would know where to stop. Here the lecture only covers how the bytes are defined, not how they are printed.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": "DB 'Computer Science'\nDB \"Computer Science\"\nDB \" Sara's Computer\"\nDB ' Sara\"s Computer'",
              "source": "lecture",
              "sourceNote": "Slide 32, as printed, including the space after each opening quote in the last two lines."
            }
          ]
        },
        {
          "heading": "Numeric constants",
          "define": "A numeric constant carries its radix in its last letter: **`1B`** is binary, **`12D`** is decimal and is the default, **`12H`** is hexadecimal, and **`12.4R`** is a real value. A hexadecimal constant's first digit must be 0 to 9.",
          "explain": "The assembler cannot tell 12 from 12 unless you tell it which base you mean, so the suffix does that job. Leave the suffix off and the number is decimal. Write H and it is hexadecimal, but then it must not begin with a letter, because A through F are also legal identifier characters; that is why hex constants are written 0FFH and not FFH. The R suffix marks a real number, which is the only one on the slide with a decimal point.",
          "example": "`12D` and `12` are both twelve. `12H` is eighteen. `1B` is one. `12.4R` is a real value of twelve point four. `0FFH` is 255, and `FFH` would be rejected because it starts with a letter.",
          "connect": "This is the same rule DEBUG enforced in Lecture 3 from the other side: there, every number you typed was hex whether you meant it or not, and here the suffix is how you say which base you mean.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Constant",
                "Radix",
                "Note on the slide"
              ],
              "rows": [
                [
                  "1B",
                  "Binary",
                  ""
                ],
                [
                  "12D",
                  "Decimal",
                  "Decimal is the default."
                ],
                [
                  "12H",
                  "Hexadecimal",
                  "The first digit of a hex constant must be 0 to 9."
                ],
                [
                  "12.4R",
                  "Real value",
                  ""
                ]
              ],
              "caption": "The four numeric constants from slide 33.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "EQUATE directives",
          "define": "An **EQUATE** gives a name to a value: `Val=5` and `Val EQU 5` do the same thing, and after either of them `MOV AX, Val` means `MOV AX, 5`. An equate can also be used as a count, as in `TABLE DB Val DUP(?)`.",
          "explain": "An equate is not a variable and it is not storage: it is a name the assembler replaces with a number while it assembles, so no byte of memory is reserved for it and nothing is loaded at run time. That is why the same name can be used as the repetition count in a DUP, where a variable could not be used. The two forms on the slide, with `=` and with `EQU`, are the same instruction to the assembler.",
          "example": "`Val EQU 5` followed by `MOV AX, Val` assembles to `MOV AX, 5`. `Val EQU 5` followed by `TABLE DB Val DUP(?)` reserves five bytes and names the first one TABLE.",
          "connect": "Equates close the lecture's treatment of names: an identifier may name a data item, label an instruction, or, with EQU, stand for a constant that the assembler substitutes before the program ever runs.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": "Val=5            Val EQU 5\nMOV AX, Val      MOV AX, Val\n\nVal EQU 5\nTABLE DB Val DUP(?)",
              "source": "lecture",
              "sourceNote": "Slide 34. The two columns are the two ways of writing the same equate; the third line pair shows the equate used as a repetition count."
            },
            {
              "type": "table",
              "head": [
                "Source line",
                "What the assembler sees",
                "Bytes in the program"
              ],
              "rows": [
                [
                  "Val EQU 5",
                  "Val is 5 from here on",
                  "None"
                ],
                [
                  "MOV AX, Val",
                  "MOV AX, 5",
                  "The encoding of MOV AX, 5"
                ],
                [
                  "TABLE DB Val DUP(?)",
                  "TABLE DB 5 DUP(?)",
                  "Five reserved bytes, no value"
                ]
              ],
              "caption": "What the equate is replaced with, line by line.",
              "source": "interpretation"
            }
          ]
        },
        {
          "heading": "The exam program on the Q slide",
          "define": "The slide titled **Q** holds a complete program in a file called `exam.asm`, headed `TITLE Assembly Mid-term exam 2017`: a `.MODEL SMALL` program with a 64-byte stack, three data items (`DATA1 DB 25`, `DATA2 DB 280`, `DATA3 DW ?`), and a procedure that loads DS, adds the first two items and stores the sum in the third before terminating. The slide gives the program and no question with it.",
          "explain": "Read it as the shape of a full program written with simplified directives, which is what the lecture has just taught: title, model, stack, data, code, procedure, DS setup, work, exit, ENDP, END. That shape is correct. What the program contains is a different matter: it is an exam program, and several of its lines would be rejected by the assembler exactly as they are printed.",
          "example": "The work of the program is three lines: `MOV AX, DATA1` puts 25 in AX, `ADD AX, DATA2` adds the second item, and `MOV DATA3, AX` stores the result in the word reserved for it. Everything else is setup and exit.",
          "connect": "This program uses every directive the lecture has covered, from `.MODEL SMALL` to `END MAIN`, which is why it sits at the end: it is the lecture's syntax in one page. The lines that would not assemble are listed in Needs Checking rather than corrected here, as the spec requires.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": " 1  TITLE Assembly Mid-term exam 2017\n 2  .MODEL SMALL\n 3  .STACK 64\n 4  .DATA\n 5  DATA1 DB 25\n 6  DATA2 DB 280\n 7  DATA3 DW ?\n 8  .CODE\n 9  MAIN PROC\n10      MOV AX, data\n11      MOV DS, AX\n12      MOV AX, DATA1\n13      ADD AX, DATA2\n14      MOV DATA3, AX\n15      MOV FX, 4C00H\n16      INT 21H\n17  MAIN ENDP\n18      END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 35, transcribed exactly as printed, including `MOV AX, data` without the @ and `MOV FX, 4C00H`.",
              "trace": [
                {
                  "step": "DATA1 DB 25 reserves one byte and stores the decimal value 25.",
                  "vars": "DATA1 = 19H"
                },
                {
                  "step": "DATA2 DB 280 asks for a byte, but 280 is larger than the largest byte value 255, so the assembler reports the value as out of range.",
                  "vars": "DATA2 = error: value out of range"
                },
                {
                  "step": "The data segment in this listing has no name, so the MOV AX, data line refers to a symbol that was never declared.",
                  "vars": "MOV AX,data → unresolved symbol"
                },
                {
                  "step": "ADD AX, DATA2 adds a byte operand to a word register, which the size rule refuses.",
                  "vars": "AX is a word  ·  DATA2 is a byte"
                },
                {
                  "step": "FX is neither a register nor a declared name, so this line is another error.",
                  "vars": "MOV FX,4C00H → error"
                },
                {
                  "step": "The listing therefore never assembles; the slide keeps it as the exercise in spotting the defects.",
                  "vars": "0 object bytes produced"
                }
              ]
            },
            {
              "type": "table",
              "head": [
                "Line(s)",
                "What it does",
                "Result if the line were as intended"
              ],
              "rows": [
                [
                  "2-4",
                  ".MODEL SMALL, .STACK 64, .DATA",
                  "A small-model program with a 64-byte stack and one data segment."
                ],
                [
                  "5-7",
                  "DATA1 DB 25, DATA2 DB 280, DATA3 DW ?",
                  "One byte holding 25, one byte holding the second value, one word reserved."
                ],
                [
                  "9-11",
                  "MAIN PROC, MOV AX, data, MOV DS, AX",
                  "DS points at the data segment."
                ],
                [
                  "12-14",
                  "MOV AX, DATA1, ADD AX, DATA2, MOV DATA3, AX",
                  "AX = 25 + the second value, and that sum is stored in DATA3."
                ],
                [
                  "15-16",
                  "MOV FX, 4C00H, INT 21H",
                  "The program terminates through DOS function 4Ch."
                ],
                [
                  "17-18",
                  "MAIN ENDP, END MAIN",
                  "The procedure closes and MAIN is named as the entry point."
                ]
              ],
              "caption": "The exam program line by line, described rather than corrected.",
              "source": "interpretation",
              "sourceNote": "The listing itself is the lecture's. This table describes what each line is meant to do; the defects are in Needs Checking."
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Assembler",
          "definition": "The program that translates a program written in assembly language into machine code."
        },
        {
          "term": "Comment",
          "definition": "Text after a semicolon on a source line. The assembler generates no machine code for it."
        },
        {
          "term": "Reserved word",
          "definition": "A word the assembler has already claimed: an instruction, a directive, an operator or a predefined symbol such as @data."
        },
        {
          "term": "Identifier (symbol)",
          "definition": "A name you apply to an item in your program that you expect to reference."
        },
        {
          "term": "Name",
          "definition": "An identifier that refers to the address of a data item, as in COUNTER DB 0."
        },
        {
          "term": "Label",
          "definition": "An identifier that refers to the address of an instruction, procedure or segment, as in B30: ADD BL,25."
        },
        {
          "term": "Instruction statement",
          "definition": "A statement that starts with an operation which the assembler translates to machine code."
        },
        {
          "term": "Directive statement",
          "definition": "A statement that tells the assembler to perform a specific action, such as define a data item, and generates no machine code."
        },
        {
          "term": "Segment directive",
          "definition": "segment-name SEGMENT [align] [combine] ['class'] … segment-name ENDS, the declaration that creates a segment in the source."
        },
        {
          "term": "PARA alignment",
          "definition": "The align value that causes a segment to begin on a paragraph boundary."
        },
        {
          "term": "Combining (PUBLIC, COMMON, STACK)",
          "definition": "The combine parameter that decides how segments with the same name are joined at link time: PUBLIC end to end, COMMON overlaid at the same address, STACK added into one stack."
        },
        {
          "term": "ASSUME",
          "definition": "The directive that tells the assembler the purpose of each segment, in the form ASSUME SS: stackname, DS: datasegname, CS: codesegname. It generates no code and loads no register."
        },
        {
          "term": "Memory model",
          "definition": ".MODEL memory-model: the statement, made before any segment, of how many code segments and how many data segments the program will use. Small, Medium, Compact, Large and Huge are on the slide."
        },
        {
          "term": "DUP",
          "definition": "A repetition in a data definition: n DUP(value) makes n copies of value."
        },
        {
          "term": "EQUATE",
          "definition": "A directive that gives a name to a value, as in Val EQU 5 or Val=5, so the assembler substitutes the value wherever the name appears."
        }
      ],
      "oral": [
        {
          "concept": "What is an assembler, and what does it produce?",
          "answer": "An assembler is the program that translates a program written in assembly language into machine code. The source file holds symbolic instructions such as MOV AL,A and ADD B,A, and the assembler turns them into the bytes the processor executes, such as 01100110, 11001100 and 00111001. The lecture calls this set of rules the requirements for coding in assembly language, and they cover comments, reserved words, identifiers, statements, directives and data definitions."
        },
        {
          "concept": "What are the four fields of an assembly statement?",
          "answer": "A statement is written as an optional identifier, then the operation, then the optional operands, then an optional comment: [identifier] Operation [operand(s)] [; comment]. The operation is the only field that is always present, and it is either an instruction, which the assembler translates to machine code, or a directive, which tells the assembler to do something and generates no machine code. For example, in COUNTER DB 1 ; Define byte counter, COUNTER is the identifier, DB is the directive, 1 is the operand and the rest is the comment."
        },
        {
          "concept": "What is the difference between a name and a label?",
          "answer": "Both are identifiers, which means both are names you apply to an item in your program that you expect to reference. A name refers to the address of a data item, as in COUNTER DB 0, and a label refers to the address of an instruction, a procedure or a segment, as in MAIN PROC FAR or B30: ADD BL,25. In practice a label appears at the start of a code line and is followed by a colon, while a name appears at the start of a data line."
        },
        {
          "concept": "Explain the three parameters of the SEGMENT directive.",
          "answer": "A segment is declared as segment-name SEGMENT [align] [combine] ['class'] and closed with segment-name ENDS. The align parameter is the boundary on which the segment is to begin, and the typical value is PARA, which aligns the segment on a paragraph boundary. The combine parameter says whether the segment is combined with other segments when they are linked, with the values PUBLIC, COMMON and STACK, or NONE which is omitted. The class parameter groups related segments when linking, with the values code, stack and data."
        },
        {
          "concept": "What is the difference between PUBLIC and COMMON combining?",
          "answer": "Both join segments that have the same name in separately assembled modules, but they join them differently. PUBLIC concatenates them end to end, so the second module's data begins where the first one's ends and the offsets are adjusted; the combined length is the sum. COMMON overlays them at the same starting address, so their contents share memory and the combined segment is only as long as the largest of them. STACK combining, the third value, adds the stack segments into the one stack the program uses."
        },
        {
          "concept": "What do the simplified segment directives do, and what does .STARTUP replace?",
          "answer": "The simplified segment directives are shortcuts that replace SEGMENT and ENDS. You begin with .MODEL memory-model, which has to be initialised before any segment is defined, and it tells the assembler how many code and data segments to expect and generates the required ASSUME statement. Then .STACK [size], .DATA and .CODE [segment-name] each generate their own SEGMENT and ENDS lines, with the default names STACK, _DATA and _TEXT and a default stack of 1024 bytes. .STARTUP generates the entry code, which in the full version is written as MAIN PROC FAR, ASSUME, MOV AX, DataSeq and MOV DS, AX, and .EXIT generates the exit, MOV AX, 4C00H followed by INT 21H."
        },
        {
          "concept": "How does DUP work, and how do you define a string?",
          "answer": "DUP repeats a definition: n DUP(value) makes n copies of value. So DW 10 DUP(?) reserves ten uninitialized words, DB 5 DUP(12) stores twelve five times, which the slide writes as 0C0C0C0C0C, and DB 3 DUP(5 DUP(4)) nests one repetition inside another. A character string is written by putting the text in quotes, as in DB 'Computer Science', and single or double quotes may be used, each kind able to contain the other character. Numeric constants carry their radix in the last letter: 1B is binary, 12D is decimal and is the default, 12H is hexadecimal, and 12.4R is a real value."
        }
      ],
      "professorQuestions": [
        {
          "question": "Translator which is used to convert codes of assembly language into machine language is termed as ........",
          "answer": "Marked on the slide: **A) Assembler**. The lecture's cover slide shows exactly that: assembly source in the left box, the assembler in the middle, machine code on the right."
        },
        {
          "question": "........ is the optional file used by assembler to see which instructions reference which data items.",
          "answer": "Marked on the slide: **C) PROG.CRP**. The file named is the cross-reference listing. The slide marks it without explanation, and its spelling is discussed in Needs Checking."
        },
        {
          "question": "........ and ........ are invalid items defined in a data segment.",
          "answer": "Marked on the slide: **A) $50 and D) 23AC**. By the identifier rules on slide 6 a digit may not be the first character, which rules out 23AC; the marking of $50 is discussed in Needs Checking."
        },
        {
          "question": "If X is defined in a data segment with X DB 82 and the following instruction is executed MOV AL,X then the value in AL will be ........",
          "answer": "Marked on the slide: **B) 52**. 82 written without a suffix is a decimal constant, so the byte holds 82 decimal, which is 52 in hexadecimal. MOV AL,X copies that byte into AL, so AL shows 52."
        },
        {
          "question": "If X is defined in a data segment with X DB '82' and the following instruction is executed MOV AL,X then the value in AL will be........",
          "answer": "Marked on the slide: **B) 38**. In quotes the text is a character string, so X holds the character 8, not the number 82. The ASCII code of 8 is 38 hexadecimal, and MOV AL,X loads the first byte of the string, so AL = 38."
        },
        {
          "question": "If X is defined in a data segment with X DB 5 DUP(15) and the following instruction is executed MOV AL,X then the value in AL will be.........",
          "answer": "Marked on the slide: **C) 0F**. 5 DUP(15) stores 15 decimal five times, and 15 decimal is 0F hexadecimal. MOV AL,X loads the first of those bytes, so AL = 0F."
        },
        {
          "question": "DT define a data type for .....",
          "answer": "Marked on the slide: **B) Tenbytes**. DT is one of the five data directives DB, DW, DD, DQ and DT on the Defining Data Types slide."
        },
        {
          "question": "If X is defined in a data segment with X DB 3 DUP ( 2 DUP ( 2 DUP ( '5'))) and the following instruction is executed MOV AL,X then the value in AL will be ........",
          "answer": "Marked on the slide: **C) 35**. The nested DUPs repeat the character 5 twelve times, and the character 5 is 35 hexadecimal in ASCII. MOV AL,X loads the first byte of that string, so AL = 35."
        },
        {
          "question": "If the segment size is 256K, then the segment offsets will be in ........ bits.",
          "answer": "Marked on the slide: **A) 18**. An offset has to be able to reach every byte of the segment, and 2 to the power 18 is 256K, so eighteen bits are needed."
        },
        {
          "question": "A Computer uses a memory unit with 256K words of 32 bits each. A binary instruction code is stored in one word of memory. The instruction has three parts: indirect bit, operation code and address. The number of bits used for the operation code is ........",
          "answer": "Marked on the slide: **C) 13**. The word is 32 bits. The address has to reach 256K words, which takes 18 bits, and the indirect bit takes one more. That leaves 32 - 18 - 1 = 13 bits for the operation code."
        },
        {
          "question": "If a microprocessor uses a 6 bits for operation code, then the maximum number of operations supported in this system is .........",
          "answer": "Marked on the slide: **C) 64**. Six bits give 2 to the power 6 different codes, which is 64 operations."
        },
        {
          "question": "If CS=1000H, IP=2000H, the address of next instruction executed by the microprocessor is ...........",
          "answer": "Marked on the slide: **C) 12000H**. The physical address is CS shifted one hex digit, that is 10000H, plus IP, that is 2000H, which gives 12000H."
        },
        {
          "question": "In the following data definition, assume that Std begins at offset 2002H. The offset of the second value (6) is: Std DD 1,6,5,8,9",
          "answer": "Marked on the slide: **B) 2006H**. Each DD is four bytes, so the first value occupies 2002H to 2005H and the second value starts at 2002H + 4 = 2006H."
        },
        {
          "question": "Assume that the AX register contains the value 6521H. The content of AX after execution the following instruction is: SUB AL, AH",
          "answer": "Marked on the slide: **A) 65BCH**. AH is 65 and AL is 21. SUB AL, AH subtracts 65 from 21, which borrows and leaves BC in AL, and AH is untouched, so AX becomes 65BCH."
        },
        {
          "question": "Let W be an array of Words, one of the following is a correct code to set the fifth element in W to 100.",
          "answer": "Marked on the slide: **B) MOV [W+2*4], 100**. W is an array of words, so each element is two bytes, and the fifth element is the first one plus four elements of two bytes: W + 2*4 = W + 8."
        },
        {
          "question": "If SS = 90A3H, then the range of physical addresses for the stack segment is:",
          "answer": "Marked on the slide: **D) 90A30H – A0A2FH**. The segment starts at 90A3H shifted one hex digit, which is 90A30H, and a segment is 64K long, so its last byte is 90A30H + FFFFH = A0A2FH."
        },
        {
          "question": "To accept the characters from the keyboard, the interrupt ........ with function code ..... will used.",
          "answer": "Marked on the slide: **A) INT 16/AH=10**. This is the keyboard service demonstrated in Lecture 3, where INT 16H with AH = 10H returned the character A as AX = 1E41."
        },
        {
          "question": "In the debug program, we will use the ........ command to execute the interrupt.",
          "answer": "Marked on the slide: **B) P**. P means proceed, and Lecture 3 used it to run the whole interrupt routine and stop after it, instead of stepping into it with T."
        },
        {
          "question": "The register that holds a count for some instructions is:",
          "answer": "Marked on the slide: **A) CX**. CX is the count register, which the counting instructions of the processor use."
        },
        {
          "question": "The size of RAX register is:",
          "answer": "Marked on the slide: **A) 64-bit**. RAX is the 64-bit form of the accumulator, while AX is the 16-bit form the rest of the course works with."
        }
      ],
      "professorNote": "The last three slides of the file are the only questions the lecture provides: a slide titled Q that holds the program exam.asm with no question written on it, and two slides titled Midterm holding the twenty questions above, with the chosen answers circled in red on the slides.",
      "needsChecking": [
        {
          "text": "The slide titled Q holds a complete program, exam.asm, and no question at all. It is not clear what the professor asked about it; the only questions in the file are on the two Midterm slides that follow.",
          "where": "Lecture 4, slide 35"
        },
        {
          "text": "The exam.asm program on the Q slide would not assemble as printed. Line 6, DATA2 DB 280, puts 280 in a byte, which holds at most 255. Line 10, MOV AX, data, writes data without the @ of the predefined symbol @data. Line 15, MOV FX, 4C00H, names a register FX that does not exist. Line 9, MAIN PROC, has no FAR, although END MAIN on line 18 names the procedure designated as FAR. The lines are transcribed as printed and not corrected, as the spec requires.",
          "where": "Lecture 4, slide 35"
        },
        {
          "text": "On the Put all together slide the segment is named DataSeq, where every other slide and the usual spelling is DataSeg, and the data segment is opened and closed with nothing inside it. The ASSUME names only DS and CS, although the ASSUME slide gives the form ASSUME SS: stackname, DS: datasegname, CS: codesegname, and no stack segment is declared anywhere in the program. The word Hellow in the title is kept as printed.",
          "where": "Lecture 4, slide 23"
        },
        {
          "text": "The PROC slide says FAR will be changed to NEAR without saying when, why or by what.",
          "where": "Lecture 4, slide 19"
        },
        {
          "text": "On the side-by-side slide, the simplified listing strikes through MAIN PROC FAR but keeps MAIN ENDP and END MAIN, and .STARTUP is drawn as a box rather than written out. The slide does not show what .STARTUP literally generates, so the matching of .STARTUP to the ASSUME and the two MOV instructions is read from the boxes.",
          "where": "Lecture 4, slide 29"
        },
        {
          "text": "The model table lists five models, and the slide then prints .MODEL Tiny underneath it without a row of its own and without its limits.",
          "where": "Lecture 4, slide 25"
        },
        {
          "text": "The SEGMENT template slide is repeated five times, with one parameter explained on each copy, and the two bullets about the 1024-byte default stack and overriding the code segment name appear on two slides in a row. Nothing is missing; the repetition is in the file.",
          "where": "Lecture 4, slides 11 to 17 and slides 26 and 27"
        },
        {
          "text": "The last two string examples print a space after the opening quote, \" Sara's Computer\" and ' Sara\"s Computer', and the space would become part of the string if the line were assembled as printed.",
          "where": "Lecture 4, slide 32"
        },
        {
          "text": "On the comments slide the second ; calculate ratio is printed on a line of its own below the instruction rather than at the end of it, so it is not clear whether the slide means a full-line comment twice or a trailing comment on line 100.",
          "where": "Lecture 4, slide 3"
        },
        {
          "text": "The midterm answer to question 2 is printed as PROG.CRP, which looks like a mistyped PROG.CRF, the cross-reference file; the spelling is kept as printed. Question 3 circles both A) $50 and D) 23AC as invalid data items, but the identifier rules on slide 6 allow $ as a character and only forbid a digit as the first character, so the marking of $50 is not explained anywhere in the lecture. Question 12 asks for the address of the next instruction while the computation it marks is the address CS:IP points at.",
          "where": "Lecture 4, slides 36 and 37"
        }
      ],
      "recap": [
        "An assembler translates assembly language into machine code; this lecture is the syntax it requires: comments, reserved words, identifiers, statements, directives and data.",
        "A statement has four fields: [identifier] Operation [operand(s)] [; comment]. The operation is either an instruction, which becomes machine code, or a directive, which generates none.",
        "A comment starts with a semicolon and generates no machine code; reserved words are the instructions, directives, operators and predefined symbols such as @data that you may not reuse as names.",
        "An identifier may use letters, digits (not first), ? _ $, @ (avoided) and . (not first). A name addresses a data item; a label addresses an instruction, procedure or segment.",
        "segment-name SEGMENT [align] [combine] ['class'] … ENDS: PARA aligns on a paragraph boundary, and the combine values are PUBLIC (end to end), COMMON (same start address, largest size) and STACK (sizes added).",
        "PROC FAR … ENDP wraps a procedure, the loader uses it as the entry point, ENDS ends the segment, ENDP the procedure, END [procedure-name] the program; ASSUME tells the assembler which segment register belongs to which segment.",
        "Simplified directives: .MODEL memory-model first (Small, Medium, Compact, Large, Huge), then .STACK [size], .DATA and .CODE, with defaults STACK, _DATA, _TEXT and a 1024-byte stack; .STARTUP and .EXIT generate the entry and the exit.",
        "Data is defined as [name] Dn expression with DB, DW, DD, DQ, DT, where ? reserves without a value and n DUP(x) repeats; strings go in quotes, constants carry their radix (1B, 12D, 12H, 12.4R), and EQU names a value the assembler substitutes."
      ]
    },
    {
      "title": "Assembling, Linking, and Executing Programs",
      "summary": "What happens between your .asm file and a running program: the assembler's two passes, the symbol table, the .OBJ, .LIST and .CRF files, the linker and its .map, and the loader that builds the PSP.",
      "bigPicture": "Lectures 3 and 4 showed how to write a program and what its source looks like. This lecture follows that source out of the editor: the assembler turns it into an object file in two passes, the linker turns the object file into an executable, and the loader puts the executable in memory and starts it. Every number on the slides is an offset inside a segment, so the lecture is also the first place where the segment picture from Lecture 2 is filled in with real addresses.",
      "sections": [
        {
          "heading": "Six phases, and where the assembler sits",
          "define": "The lecture's first figure lays the software build out as six phases: **Editor**, where the programmer creates the program in the editor and stores it on disk; **Preprocessor**, which processes the code; **Compiler**, which creates object code and stores it on disk; **Linker**, which links the object code with the libraries, creates an executable file and stores it on disk; **Loader**, which puts the program in memory; and the **CPU**, which takes each instruction and executes it, possibly storing new data values as the program executes. A red arrow labelled **Assembler** is drawn against this figure.",
          "explain": "Each phase is one program doing one job, and each hands a file to the next. Read it as a chain of files rather than a chain of ideas: source on disk, object on disk, executable on disk, then memory, then execution. In this course the translation phase is done by the assembler rather than by a compiler, which is why the figure, borrowed from a compiler textbook, has the word Assembler written over it.",
          "example": "The chain in the figure is: editor writes source → preprocessor → compiler → object code → linker → executable → loader → primary memory → CPU executes each instruction. The two disks on the right of the figure are where the files sit between phases, and primary memory is where the program sits while it runs.",
          "connect": "Lecture 4 ended with a program written as a source file. This figure is what happens to that file after you press Assemble, and the rest of the lecture takes the chain one box at a time.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The six phases of the lecture's opening figure, with the phase each one hands its file to.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-05/fig-01.png\" alt=\"The six phases of assembling, linking and executing: editor, preprocessor, compiler, assembler, linker and CPU, each handing its file to the next, with the files listed on the right\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The file flow: from prog.asm to prog.exe",
          "define": "The lecture's own flow diagram names the files: the **Editor** produces `Editor.Prog.asm`, which is saved as `Prog.asm`; **Assembling** turns it into `Prog.obj`, optionally writing `Prog.lst` and `prog.crf`; **Linking** turns `Prog.obj` into `Prog.exe`, optionally using `prog.lib` and writing `prog.map`; and **Load/Execute** runs it.",
          "explain": "The diagram is drawn in two columns: the programs on the left (Editor, Assembler, Linker) and the files on the right. Every arrow that crosses from left to right is a program writing a file, and every arrow from right to left is a program reading one. The two optional side outputs are worth noticing: the assembler can also write a listing and a cross-reference file, and the linker can also write a map, and none of those three is needed to run the program.",
          "example": "Follow one pass through the diagram: `Editor` writes `Editor.Prog.asm`; the file is stored as `Prog.asm`; the `Assembler` reads `Prog.asm` and writes `Prog.obj` plus, optionally, `Prog.lst` and `prog.crf`; the `Linker` reads `Prog.obj` and, optionally, `prog.lib`, and writes `Prog.exe` plus, optionally, `prog.map`; `Load/Execute` takes `Prog.exe`.",
          "connect": "The six phases of the first figure become named files here, and the rest of the lecture walks the same diagram from top to bottom, one box per slide.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The file flow of the lecture's diagram: programs on the left, files on the right.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-05/fig-02.png\" alt=\"The file flow: editor, assembler and linker on the left, their files on the right, joined at Editor.Prog.asm, Assembling, Prog.obj, Linking and Load/Execute\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The assembler's first pass: the symbol table",
          "define": "In its **first pass** the assembler reads the source code and constructs a **symbol table** of the names and labels used in the program and their relative location within the segment, and it determines the amount of code to be generated for each instruction.",
          "explain": "The first pass does not produce machine code yet. It produces addresses. As the assembler reads the source top to bottom it keeps a running offset in each segment, and every time it meets a name or a label it writes that name into the symbol table with the offset it has reached. To know how far to advance, it must also know how many bytes each instruction will take, which is why the slide pairs the two jobs: build the table, and measure each instruction.",
          "example": "The slide's program declares `.STACK 64`, `.DATA` with `X DW 215`, `Y DW 125` and `Z DW ?`, and `.CODE` with `MAIN PROC FAR` and `L8: MOV AX,0123H`. The first pass records X at 00040, Y at 00042, Z at 00044 and the label L8 at 00050, because each DW takes two bytes and the stack took the first 64.",
          "connect": "This is the same offset arithmetic you did by hand in Lecture 3 when you worked out that a three-byte instruction moves IP from 0100 to 0103. The assembler is doing it for every line at once, and writing the results into a table instead of a register.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "code": " 1\n 2  .MODEL SMALL\n 3  .STACK 64          --> 00000 - 0003F\n 4  .DATA              --> 00040 - 00045\n 5  X DW 215\n 6  Y DW 125\n 7  Z DW ?\n 8\n 9  .CODE              --> 00050 - 00052\n10\n11  MAIN PROC FAR\n12  L8: MOV AX,0123H   ; B82301\n13  MAIN ENDP\n14\n15  END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 5, with the offset ranges the slide writes in red at the right of lines 3, 4 and 9, and the machine code B82301 it writes beside line 12."
            },
            {
              "type": "table",
              "head": [
                "Symbol",
                "# Bytes",
                "Start",
                "Stop"
              ],
              "rows": [
                [
                  "X",
                  "2",
                  "00040",
                  "00041"
                ],
                [
                  "Y",
                  "2",
                  "00042",
                  "00043"
                ],
                [
                  "Z",
                  "2",
                  "00044",
                  "00045"
                ],
                [
                  "L8",
                  "3",
                  "00050",
                  "00052"
                ]
              ],
              "caption": "The symbol table from slide 6, exactly as the slide prints it.",
              "source": "lecture"
            },
            {
              "type": "table",
              "head": [
                "Directive or item",
                "Offset range",
                "Why"
              ],
              "rows": [
                [
                  ".STACK 64",
                  "00000 - 0003F",
                  "64 decimal is 40H bytes, so the stack occupies offsets 00000 to 0003F."
                ],
                [
                  ".DATA with X, Y, Z",
                  "00040 - 00045",
                  "Three DW items of two bytes each: 6 bytes, starting where the stack ended."
                ],
                [
                  ".CODE with MOV AX,0123H",
                  "00050 - 00052",
                  "The instruction assembles to B8 23 01, three bytes, which is why L8's size is 3."
                ]
              ],
              "caption": "The three offset ranges on the slide, worked out.",
              "source": "interpretation",
              "sourceNote": "The ranges are printed on the slide; the arithmetic that explains them is worked out here. 64 decimal = 40H and 0003F is the last byte of a 40H-byte block."
            }
          ]
        },
        {
          "heading": "The assembler's second pass: object code and three files",
          "define": "In the **second pass** the assembler **uses the symbol table to generate the complete object code for each instruction** and produces the **.OBJ**, **.LIST** and **.CRF** files: **.OBJ** is required for linking a program into EXE, **.LIST** is for knowing the generated machine code for each instruction and for error diagnostics, and **.CRF** is for which instructions reference which data items. Summed up on the next slide, the assembling step is: translate source code into object code, calculate offsets for data and instructions, and create a header for unresolved offsets.",
          "explain": "The two passes split the work because an instruction can refer to a label that appears later in the file. On the first pass the assembler cannot yet fill in such a reference, so it records the name and leaves the field empty; on the second pass the symbol table is complete and every reference can be filled in. What is still missing after both passes are the references that point outside the module, and those go into the object file's header for the linker to complete.",
          "example": "`L8: MOV AX,0123H` becomes `B8 23 01`: B8 is the opcode for moving a 16-bit constant into AX, and the constant follows low byte first, so 0123H is stored as 23 01. The three bytes occupy 00050, 00051 and 00052, which is exactly the row for L8 in the symbol table.",
          "connect": "The symbol table from the first pass is the input to the second, and the header it creates for unresolved offsets is the input to the linker, which is the next box in the diagram.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "File",
                "Written by",
                "What it is for, in the slide's words"
              ],
              "rows": [
                [
                  ".OBJ",
                  "the assembler",
                  "Required for linking a program into EXE."
                ],
                [
                  ".LIST",
                  "the assembler",
                  "For knowing the generated machine code for each instruction, and error diagnostic."
                ],
                [
                  ".CRF",
                  "the assembler",
                  "For which instructions reference which data items."
                ]
              ],
              "caption": "The three files of the second pass, from slide 6.",
              "source": "lecture"
            },
            {
              "type": "list",
              "items": [
                "Translate source code into object code.",
                "Calculate offsets for data, instruction.",
                "Create Header for unresolved offsets."
              ],
              "caption": "What the Assembling box does, from slide 7.",
              "source": "lecture"
            },
            {
              "type": "code",
              "lang": "asm",
              "code": "MOV AX,0123H    ; B8 23 01     offsets 00050 00051 00052",
              "source": "interpretation",
              "sourceNote": "The slide prints B82301 beside line 12. The split into three bytes, with the constant stored low byte first, is the reading of that hex string."
            }
          ]
        },
        {
          "heading": "Linking, and the .map file",
          "define": "The **linker** converts **.OBJ** into **.EXE**, initialises the .EXE module with specialized instructions for loading and execution, completes any unresolved offsets for data and instructions, and combines separately assembled programs into one executable module. The result is described in the **Prog.map** table: for each segment, its START, STOP and LENGTH, its NAME and its CLASS, plus the program entry point.",
          "explain": "Linking is the step that knows where everything finally goes. The assembler worked in offsets inside each segment; the linker decides the order of the segments, gives each one a start and a stop, and fills in the references that the assembler had to leave open. It also writes the specialized instructions that set the machine up before your code runs, which is why a .EXE is bigger than the sum of your instructions.",
          "example": "The slide's Prog.map lists `_TEXT` at 00050 to 00052 with length 0003H and class CODE, `_DATA` at 00040 to 00045 with length 0006H and class DATA, and `STACK` at 00000 to 0003F with length 0040H and class STACK, with the program entry point at 0005:0000. Note that the class column is exactly the `'code'`, `'data'` and `'stack'` class from Lecture 4, and the segment names are the defaults `_TEXT`, `_DATA` and `STACK`.",
          "connect": "The lengths in this table are the same numbers the first pass computed, and the classes are the ones the SEGMENT directive declared in Lecture 4. Linking is where those two facts meet.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "START",
                "STOP",
                "LENGTH",
                "NAME",
                "CLASS"
              ],
              "rows": [
                [
                  "00050",
                  "00052",
                  "0003H",
                  "_TEXT",
                  "CODE"
                ],
                [
                  "00040",
                  "00045",
                  "0006H",
                  "_DATA",
                  "DATA"
                ],
                [
                  "00000",
                  "0003F",
                  "0040H",
                  "STACK",
                  "STACK"
                ]
              ],
              "caption": "The Prog.map from slide 9, in its own order, with the program entry point 0005:0000 underneath it.",
              "source": "lecture"
            },
            {
              "type": "list",
              "items": [
                "Convert .OBJ into .EXE.",
                "Initialize .EXE module with specialized instructions for loading and execution.",
                "Complete any unresolved offsets for data, instruction.",
                "Combine a separately assembled programs into one executable module."
              ],
              "caption": "What the Linking box does, from slide 8.",
              "source": "lecture"
            }
          ]
        },
        {
          "heading": "Loading and executing: the PSP",
          "define": "The **loader** loads a program for execution in memory: it resolves any incomplete offsets, drops the header created in the .OBJ file, constructs a **256-byte PSP** on the available segment and stores the .EXE after it, loads the address of the PSP in **DS** and **ES**, loads the address of the code segment in **CS** and the offset in **IP**, and initialises **SS**, **SP** and the rest.",
          "explain": "The PSP is the program segment prefix: 256 bytes that DOS builds in front of your program, holding the information the program needs about how it was started. Because it sits first, DS and ES both point at it when your program begins, which is why every program you write has to load DS with its own data segment before touching a variable. CS and IP are set to the entry point the linker recorded, and SS and SP are set to the stack.",
          "example": "The Prog.map's entry point 0005:0000 is what the loader puts into CS:IP. If the program were loaded at segment 1000H, the PSP would occupy 1000:0000 to 1000:00FF, the program would follow it, and DS and ES would both hold 1000 while CS held the segment of the code.",
          "connect": "This closes the chain that opened with the editor: the source became an object, the object became an executable, and the executable became CS:IP and DS and SS and SP. It also explains the two instructions from Lecture 4 that every program opens with: `MOV AX, @data` and `MOV DS, AX` exist because the loader gives DS to the PSP, not to your data.",
          "blocks": [
            {
              "type": "figure",
              "caption": "What the loader builds in memory: the 256-byte PSP first, the .EXE after it, and the registers set to point at them.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-05/fig-03.png\" alt=\"The same flow with the loader's work marked: the .EXE loaded into memory after a 256-byte PSP, with the registers it sets and Load/Execute boxed in red\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            },
            {
              "type": "list",
              "items": [
                "Load a program for execution in memory.",
                "Resolve any incomplete offsets.",
                "Drops the header created in .OBJ file.",
                "Construct 256-byte PSP on the available segment and store .EXE after it.",
                "Loads address of PSP in DS, ES.",
                "Loads address of Code segment in CS and offset in IP.",
                "Initializes SS, SP, etc."
              ],
              "caption": "What the Load/Execute box does, from slide 10, in the slide's own order.",
              "source": "lecture"
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Assembler",
          "definition": "The program that translates assembly source into object code, in two passes."
        },
        {
          "term": "First pass",
          "definition": "The assembler's first reading of the source, in which it builds the symbol table of names and labels with their relative locations within the segment, and determines the amount of code to be generated for each instruction."
        },
        {
          "term": "Symbol table",
          "definition": "The table of the names and labels used in the program, with the number of bytes each occupies and its start and stop offsets in the segment."
        },
        {
          "term": "Second pass",
          "definition": "The assembler's second reading, in which it uses the symbol table to generate the complete object code for each instruction and writes the .OBJ, .LIST and .CRF files."
        },
        {
          "term": "Object file (.OBJ)",
          "definition": "The assembler's output, required for linking a program into an EXE. It holds the object code and a header for unresolved offsets."
        },
        {
          "term": "Listing file (.LIST)",
          "definition": "The file for knowing the generated machine code for each instruction, and for error diagnostics."
        },
        {
          "term": "Cross-reference file (.CRF)",
          "definition": "The file for knowing which instructions reference which data items."
        },
        {
          "term": "Linker",
          "definition": "The program that converts .OBJ into .EXE, initialises the module with specialized instructions for loading and execution, completes unresolved offsets, and combines separately assembled programs into one executable module."
        },
        {
          "term": "Map file (Prog.map)",
          "definition": "The linker's table of each segment's START, STOP and LENGTH with its NAME and CLASS, plus the program entry point."
        },
        {
          "term": "Loader",
          "definition": "The program that loads an executable for execution in memory: it resolves incomplete offsets, drops the header, builds the PSP, and sets DS, ES, CS, IP, SS and SP."
        },
        {
          "term": "PSP",
          "definition": "The 256-byte program segment prefix that the loader constructs on the available segment, with the .EXE stored after it. DS and ES are loaded with its address."
        },
        {
          "term": "Program entry point",
          "definition": "The segment and offset the loader puts into CS:IP, printed on the slide's Prog.map as 0005:0000."
        }
      ],
      "oral": [
        {
          "concept": "What does the assembler do in its first pass?",
          "answer": "In the first pass the assembler reads the source code and constructs a symbol table of the names and labels used in the program and their relative location within the segment. It also determines the amount of code to be generated for each instruction, because it has to know how many bytes each instruction takes in order to advance the offset. In the slide's example it records X at offset 00040 with two bytes, Y at 00042, Z at 00044, and the label L8 at 00050 with three bytes."
        },
        {
          "concept": "What does the assembler do in its second pass, and what files does it produce?",
          "answer": "In the second pass the assembler uses the symbol table to generate the complete object code for each instruction. It produces three files: the .OBJ file, which is required for linking a program into an EXE; the .LIST file, which shows the generated machine code for each instruction and the error diagnostics; and the .CRF file, which shows which instructions reference which data items. The .OBJ also carries a header for the offsets that are still unresolved."
        },
        {
          "concept": "What does the linker do?",
          "answer": "The linker converts the .OBJ file into a .EXE file. It initialises the .EXE module with specialized instructions for loading and execution, it completes any unresolved offsets for data and instructions, and it combines separately assembled programs into one executable module. Its Prog.map lists each segment's start, stop and length with the segment's name and class, and gives the program entry point."
        },
        {
          "concept": "What does the loader do, and what is the PSP?",
          "answer": "The loader loads the program for execution in memory. It resolves any incomplete offsets, drops the header that was created in the .OBJ file, and constructs a 256-byte PSP on the available segment, storing the .EXE after it. It then loads the address of the PSP in DS and ES, loads the address of the code segment in CS and the offset in IP, and initialises SS, SP and the rest. The PSP is the program segment prefix, which is why a program has to load DS with its own data segment before it can use a variable."
        }
      ],
      "professorQuestions": [],
      "professorNote": "This lecture's slides carry no question from the professor; every slide is a figure or a bullet list.",
      "needsChecking": [
        {
          "text": "The figures on every slide are credited to IBM PC Assembly Language and Programming by Peter Abel and are pictures, not text. The flow diagram, the six-phase diagram and the tables were reconstructed from what the pictures show; the exact line weights and layout of the book's originals are not reproduced.",
          "where": "Lecture 5, slides 2 to 10"
        },
        {
          "text": "On the Compiler slide the red word Assembler is drawn beside the figure with its arrow pointing at the Linker row, although in the rest of the lecture the assembler is the phase that produces object code, which is the Compiler row of this figure. The slide does not say what the arrow is meant to mark.",
          "where": "Lecture 5, slide 2"
        },
        {
          "text": "The .STACK 64 directive is annotated with the offsets 00000 to 0003F, so the 64 is read as 64 decimal, which is 40H bytes. The lecture does not state whether the size is decimal or hexadecimal.",
          "where": "Lecture 5, slides 4 and 5"
        },
        {
          "text": "The cover slide's course header reads First Semester 2020-2021 although the file is the 2023 version of the lecture, and its email address differs from the one on the Lecture 4 cover. Nothing in the content depends on either.",
          "where": "Lecture 5, slide 1"
        }
      ],
      "recap": [
        "Six phases: editor, preprocessor, compiler (the assembler in this course), linker, loader, and the CPU executing each instruction.",
        "The files: prog.asm from the editor, prog.obj from the assembler with optional prog.lst and prog.crf, prog.exe from the linker with optional prog.lib and prog.map.",
        "First pass: build the symbol table of names and labels with their relative offsets in the segment, and determine how many bytes each instruction takes.",
        "Second pass: use the symbol table to generate the complete object code, and write .OBJ (for linking), .LIST (machine code and errors) and .CRF (which instructions reference which data).",
        "Assembling means: translate source into object code, calculate offsets for data and instructions, create a header for unresolved offsets.",
        "Linking means: convert .OBJ to .EXE, add the specialized loading instructions, complete unresolved offsets, and combine separately assembled programs. The map lists each segment's start, stop, length, name and class, plus the entry point.",
        "Loading means: resolve incomplete offsets, drop the header, build the 256-byte PSP, store the .EXE after it, set DS and ES to the PSP, CS:IP to the entry point, and SS:SP to the stack."
      ]
    },
    {
      "title": "Data Transfer Instructions and Addressing Modes",
      "summary": "MOV and the size rule, the six moves the assembler refuses, MOVSX and MOVZX, XCHG, LEA, INC and DEC, ADD and SUB, the seven addressing modes from register to base-index with displacement, the segment override prefix, NEAR and FAR, and three complete programs whose output you can read off the slides.",
      "bigPicture": "Lecture 4 gave you the assembler's vocabulary and Lecture 5 followed your source file out to a running .EXE. This lecture is about the instructions themselves. It starts with the one instruction every program leans on, MOV, and spends most of its slides on the question MOV raises: where does an operand come from? The answer is the addressing modes, and the last third of the lecture puts them to work in three programs that read a character from the keyboard and print it back in a different form.",
      "sections": [
        {
          "heading": "The MOV instruction and the size rule",
          "define": "**MOV** transfers data from the address of the second operand to the address of the first operand, and the two operands must agree in size. The slide writes the form as `[label: ] MOV R/M, R/M/I`.",
          "explain": "The destination is written first and the source second, which is the reverse of the sentence you would say out loud: `MOV CX,40H` puts 40H into CX, it does not put CX into 40H. The slashes in the form are a menu rather than a list. The first operand, the destination, may be a register or a memory location. The second operand, the source, may be a register, a memory location or an immediate value, which is what the I stands for. The size rule is the other half of the instruction: a byte moves into a byte and a word into a word, never across, so the assembler can read the size off the register name and check the memory operand against it.",
          "example": "`MOV CX,40H` copies the constant 40H into the 16-bit register CX, so two bytes move. `MOV BYTED,25` copies the constant 25 into the byte named BYTED, so one byte moves. `MOV AX,DS` copies the 16-bit segment register DS into AX. In each line the destination is first, and in each line both operands are the same size.",
          "connect": "Every program in Lectures 3 and 4 already used MOV, and Lecture 5's symbol table exists partly so the assembler can look up how many bytes BYTED takes when it meets it here. The next three sections are the slide's own catalogue of what MOV may and may not do.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The form on the slide, read as three fields: an optional label, the instruction, and the operands.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-06/fig-01.png\" alt=\"The MOV instruction form: an optional label, MOV, and R/M, R/M/I operands, with a registers-moves sample using BYTED, WORDD, MOV EDX,ECX and MOV BYTED,DH\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Four groups of moves from the slides",
          "define": "The lecture's first three slides print the same two data definitions, `BYTED DB ?` and `WORDD DW ?`, under four headings, and each line carries an arrow comment saying what moves where: **Register Moves** (`R--->R`, `R--->SR`, `R--->M Direct`, `R--->M Indirect`), **Immediate Moves** (`I--->R`, `I--->M Direct`, `I--->M Indirect`), **Direct Memory Moves** (`M--->R Direct`, `M--->R Indirect`) and **Segment Register Moves** (`SR--->R`, `SR--->M`).",
          "explain": "The headings are organised by where the source comes from, and the arrow comments name both ends. R is a general register, SR a segment register, M memory, I an immediate value. The word **Direct** on an arrow means the memory operand is written as a name, so the assembler knows the address; **Indirect** means the address is held in a register, written in brackets, and is only known when the instruction runs. Reading the eleven arrows together gives you the whole map of legal moves on these slides, and it also shows the one combination that never appears: memory to memory.",
          "example": "`MOV EDX,ECX` is register to register. `MOV ES,AX` is a general register into a segment register. `MOV BYTED,DH` is a register into a named memory byte, and `MOV [DI],BX` is a register into memory whose address is in DI. `MOV CX,40H` is an immediate into a register, `MOV BYTED,25` an immediate into a named byte, and `MOV WORDD[BX],16H` an immediate into memory at BX plus the offset of WORDD. `MOV CH,BYTED` reads a named byte into a register, `MOV CX,WORDD[BX]` reads through BX, `MOV AX,DS` copies a segment register into a general register, and `MOV WORDD,DS` copies a segment register into memory.",
          "connect": "This is the slide that makes the addressing-mode half of the lecture concrete: the seven modes later in the lecture are just the ways of filling in the M in these arrows. The next slide takes the six lines that do not fit any arrow.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The four groups of moves, as the slides print them",
              "code": "; Registers Moves\n\nBYTED DB ?\nWORDD DW ?\n\nMOV EDX, ECX    ;R--->R\nMOV ES,AX       ;R--->SR\nMOV BYTED, DH   ;R--->M Direct\nMOV [DI], BX    ;R--->M Indirect\n\n; Immediate Moves\n\nBYTED DB ?\nWORDD DW ?\n\nMOV CX, 40H         ;I--->R\nMOV BYTED, 25       ;I--->M Direct\nMOV WORDD[BX], 16H  ;I--->M Indirect\n\n; Direct Memory Moves\n\nBYTED DB ?\nWORDD DW ?\n\nMOV CH, BYTED   ;M--->R Direct\nMOV CX, WORDD[BX] ;M--->R Indirect\n\n; Segment Register Moves\n\nBYTED DB ?\nWORDD DW ?\n\nMOV AX, DS      ;SR--->R\nMOV WORDD, DS   ;SR--->M",
              "source": "lecture",
              "sourceNote": "Slides 3, 4 and 5, with the comment arrows exactly as the slides print them and the same two definitions repeated under each heading as they are on the slides.",
              "keyPoints": [
                {
                  "code": "MOV ES,AX",
                  "text": "A general register into a segment register. The reverse, SR into SR, is one of the six errors on the next slide."
                },
                {
                  "code": "MOV [DI],BX",
                  "text": "Brackets mean the address is in the register, so this is the indirect form and DI must already hold an address."
                },
                {
                  "code": "MOV WORDD[BX],16H",
                  "text": "Immediate into memory at BX plus WORDD's offset. The size comes from WORDD being a DW."
                },
                {
                  "code": "MOV CH,BYTED",
                  "text": "A named memory byte into the high half of CX. The name is the address, which is why the slide calls it direct."
                }
              ]
            },
            {
              "type": "table",
              "head": [
                "Line",
                "Source",
                "Destination",
                "How the address is known"
              ],
              "rows": [
                [
                  "MOV EDX,ECX",
                  "register",
                  "register",
                  "neither operand touches memory"
                ],
                [
                  "MOV ES,AX",
                  "register",
                  "segment register",
                  "neither operand touches memory"
                ],
                [
                  "MOV BYTED,DH",
                  "register",
                  "memory",
                  "BYTED's address is fixed by the assembler"
                ],
                [
                  "MOV [DI],BX",
                  "register",
                  "memory",
                  "the address is whatever DI holds at run time"
                ],
                [
                  "MOV CX,40H",
                  "immediate",
                  "register",
                  "the value is in the instruction itself"
                ],
                [
                  "MOV BYTED,25",
                  "immediate",
                  "memory",
                  "BYTED's address is fixed by the assembler"
                ],
                [
                  "MOV WORDD[BX],16H",
                  "immediate",
                  "memory",
                  "WORDD's offset plus whatever BX holds"
                ],
                [
                  "MOV CH,BYTED",
                  "memory",
                  "register",
                  "BYTED's address is fixed by the assembler"
                ],
                [
                  "MOV CX,WORDD[BX]",
                  "memory",
                  "register",
                  "WORDD's offset plus whatever BX holds"
                ],
                [
                  "MOV AX,DS",
                  "segment register",
                  "register",
                  "neither operand touches memory"
                ],
                [
                  "MOV WORDD,DS",
                  "segment register",
                  "memory",
                  "WORDD's address is fixed by the assembler"
                ]
              ],
              "caption": "Every arrow from the four slides, with the ends it joins and how the address is worked out.",
              "source": "interpretation",
              "sourceNote": "The arrows are printed on the slides; the two address columns are read off the bracket syntax the slides use."
            }
          ]
        },
        {
          "heading": "The six moves the assembler refuses",
          "define": "One slide prints six MOV lines with no explanation and marks them wrong: `MOV DL,WORD_VAL`, `MOV CX,BYTE_VAL`, `MOV WORD_VAL,EBX`, `MOV BYTE_VAL2,BYTE_VAL1`, `MOV ES,225` and `MOV ES,DS`.",
          "explain": "Each line breaks one of the rules from the first slide. The first two break the size rule in both directions: a byte register cannot take a word and a word register cannot take a byte. The third mixes sizes again, a 32-bit register into a 16-bit word of memory. The fourth puts memory on both sides, and MOV has no memory-to-memory form, which is why the four groups of moves never show one. The last two break the rule about segment registers: an immediate value cannot be loaded into a segment register, and one segment register cannot be copied into another. A segment register can only be loaded from a general register or from memory.",
          "example": "`MOV DL,WORD_VAL` would drop half of WORD_VAL, so the assembler refuses it rather than choosing which half. `MOV BYTE_VAL2,BYTE_VAL1` would need two memory addresses in one instruction and the 8086 encoding has room for one. `MOV ES,225` fails because a segment register can only be loaded from a register or memory, so the usual way to do it is `MOV AX,225` and then `MOV ES,AX`, which is exactly the pair the ODD/EVEN program later in this lecture uses.",
          "connect": "These six lines are the negative image of the previous section's eleven arrows: the arrows are what the hardware allows, and this slide is what it does not. Both come up in the professor's questions at the end of the course, so it is worth being able to say which rule each line breaks.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Line on the slide",
                "The rule it breaks"
              ],
              "rows": [
                [
                  "MOV DL, WORD_VAL",
                  "Size: DL is one byte, WORD_VAL is a word."
                ],
                [
                  "MOV CX, BYTE_VAL",
                  "Size: CX is one word, BYTE_VAL is a byte."
                ],
                [
                  "MOV WORD_VAL, EBX",
                  "Size: EBX is 32 bits, WORD_VAL is 16."
                ],
                [
                  "MOV BYTE_VAL2, BYTE_VAL1",
                  "Both operands are memory; MOV cannot go memory to memory."
                ],
                [
                  "MOV ES, 225",
                  "An immediate cannot be loaded into a segment register."
                ],
                [
                  "MOV ES, DS",
                  "One segment register cannot be moved into another."
                ]
              ],
              "caption": "The six rejected lines, with the rule each one breaks.",
              "source": "interpretation",
              "sourceNote": "The slide prints the six lines and marks them wrong; it does not print the reason for any of them, so the right-hand column is worked out from the rules on the first three slides of the lecture."
            }
          ]
        },
        {
          "heading": "MOVSX and MOVZX: moving across sizes",
          "define": "**MOVSX** and **MOVZX** are the move-and-fill instructions. On the 80386 and later they fix the problem that the destination must be the same length as the source, by transferring data from a byte or word source to a word or double-word destination. The slide gives the form as `[label: ] MOVSX / MOVZX R/M, R/M/I`.",
          "explain": "The size rule is not suspended, it is completed. The source is shorter than the destination, so the extra bits at the top of the destination have to be filled with something, and the two instructions differ only in what they fill with. MOVSX copies the source's sign bit into all the new bits, which is sign extension and keeps a negative number negative. MOVZX puts zeros in all the new bits, which is zero extension and treats the source as an unsigned number. The slide's example sits under a `.386` directive, which is the same one Lecture 4 used to unlock the 386 instructions.",
          "example": "The slide's two lines use the same eight bits, 10110000B, and produce different answers. `MOVSX CX,10110000B` gives CX = 11111111 10110000, because the top bit of the source is 1 and it is copied into the whole of CH. `MOVZX CX,10110000B` gives CX = 00000000 10110000, because the top of the destination is cleared. The same byte becomes FFB0H or 00B0H depending on which instruction you pick.",
          "connect": "This is the answer to the first two errors on the previous slide: if you really do want to move a byte into a word, this is the instruction that does it, and it makes you say which meaning you intend. Lecture 8 will show the machine-code side of the same idea when the operand-size prefix changes how the processor reads the instruction.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's two examples, side by side",
              "code": ".386\n\nMOVSX CX, 10110000B   ; CX = 11111111 10110000\nMOVZX CX, 10110000B   ; CX = 00000000 10110000",
              "source": "lecture",
              "sourceNote": "Slide 6, including the .386 line above the two instructions and the two results the slide writes in its comments.",
              "keyPoints": [
                {
                  "code": "10110000B",
                  "text": "The source is eight bits, so it fits in a byte; the destination CX is sixteen bits, so eight bits have to be filled."
                },
                {
                  "code": "MOVSX",
                  "text": "Sign extend: the leading 1 is repeated, so the value stays negative as a signed byte."
                },
                {
                  "code": "MOVZX",
                  "text": "Zero extend: the top byte is cleared, so the value is read as unsigned."
                }
              ],
              "trace": [
                {
                  "step": "The source byte is 10110000.",
                  "vars": "source = B0H"
                },
                {
                  "step": "MOVSX copies the top bit of the source into every new bit.",
                  "vars": "CX = FFB0H"
                },
                {
                  "step": "MOVZX sets every new bit to zero instead.",
                  "vars": "CX = 00B0H"
                }
              ]
            }
          ]
        },
        {
          "heading": "XCHG: swapping two operands",
          "define": "**XCHG** swaps data items. The slide gives the form as `[label: ] XCHG R/M, R/M`, and its example declares `wordd1 DW 1512`, `wordd2 DW 2030` and then prints three lines: `XCHG CL,BH`, `XCHG CX,wordd1` and `XCHG wordd2,wordd1`, the last one drawn inside a red box.",
          "explain": "Both operands are written, but neither is a destination in the way MOV uses the word: the instruction exchanges them, so each one ends up holding what the other held. That means no temporary is needed and nothing is lost, which is the whole reason the instruction exists. The form allows a register or a memory location in either position, but only one of the two may be memory, for the same reason MOV refuses memory to memory: the encoding has room for one address.",
          "example": "Take CX = 1234H, BH = 56H and CL = 78H, and wordd1 = 1512 decimal = 05E8H. After `XCHG CL,BH`, CL holds 56H and BH holds 78H, and CX is now 1256H. After `XCHG CX,wordd1`, CX holds 05E8H and wordd1 holds 1256H. The third line, `XCHG wordd2,wordd1`, is boxed because both operands are memory locations, so the assembler has no register to swap with.",
          "connect": "This is the first instruction in the lecture that changes two places at once, and the boxed line is the same rule as the fourth of the six rejected MOVs. It is also a useful reminder that the red box on a slide is not decoration: in this lecture a box means look at this line.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's three XCHG lines",
              "code": "wordd1 DW 1512\nwordd2 DW 2030\nXCHG CL, BH\nXCHG CX, wordd1\nXCHG wordd2, wordd1",
              "source": "lecture",
              "sourceNote": "Slide 7, with the third instruction inside the red box the slide draws around it.",
              "keyPoints": [
                {
                  "code": "XCHG CL,BH",
                  "text": "Two 8-bit registers inside CX, so the two halves of CX trade places."
                },
                {
                  "code": "XCHG CX,wordd1",
                  "text": "A 16-bit register and a 16-bit word of memory: one register, one memory operand, so it is legal."
                },
                {
                  "code": "XCHG wordd2,wordd1",
                  "text": "Boxed on the slide: memory to memory, which XCHG cannot do."
                }
              ],
              "trace": [
                {
                  "step": "Before the first line, with CX = 1234H, BH = 56H, CL = 78H.",
                  "vars": "CX=1234H  BH=56H  CL=78H"
                },
                {
                  "step": "XCHG CL,BH exchanges the two bytes.",
                  "vars": "CX=1256H  BH=78H  CL=56H"
                },
                {
                  "step": "XCHG CX,wordd1 exchanges the register with the word in memory.",
                  "vars": "CX=05E8H  wordd1=1256H"
                }
              ]
            }
          ]
        },
        {
          "heading": "LEA: loading an offset address",
          "define": "**LEA** initialises a register with an offset address. The slide adds that the registers it is used with are **BX, DI and SI**, and gives the form `[label: ] LEA R,M`.",
          "explain": "LEA works out an address and puts it in a register; it does not read the data at that address. This is the difference between the address of a variable and the value stored in it, and it is the instruction that makes indirect addressing possible. The slide prints two ways of doing the same job and labels both of them 'load offset address': `LEA BX,DATA` is an instruction the processor executes, while `MOV BX,OFFSET DATA` uses OFFSET, which is the assembler's own operator, so the assembler substitutes the number and the processor only sees a MOV of a constant.",
          "example": "With `DATA DB 25 DUP(?)` and `DBYTE DB ?`, the line `LEA BX,DATA` puts the offset of the first of those 25 bytes into BX. The next line, `MOV DBYTE,[BX]`, then reads the byte at that address, which is the first byte of DATA, into DBYTE. Written the other way, `MOV BX,OFFSET DATA` leaves BX holding the same number, and from there `MOV DBYTE,[BX]` behaves identically.",
          "connect": "Every one of the three programs later in this lecture begins by loading SI or DI with the offset of a message, and all of them use LEA to do it. The two-digit program goes further and shows why LEA matters: without a register holding an address, a procedure could not be handed a string to print.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's LEA example, with both ways of loading the offset",
              "code": "DATA  DB 25 DUP (?)\nDBYTE DB ?\nLEA BX, DATA           ; load offset address\nMOV DBYTE, [BX]\n\nMOV BX, OFFSET DATA    ; load offset address",
              "source": "lecture",
              "sourceNote": "Slide 8, with the two comments exactly as printed.",
              "keyPoints": [
                {
                  "code": "LEA BX,DATA",
                  "text": "The processor computes DATA's offset and puts it in BX. No byte of DATA is read."
                },
                {
                  "code": "MOV DBYTE,[BX]",
                  "text": "Now the brackets mean something: BX holds an address, so this copies the byte at that address."
                },
                {
                  "code": "MOV BX,OFFSET DATA",
                  "text": "The assembler replaces OFFSET DATA with the number, so this is a MOV of a constant, not an address calculation at run time."
                }
              ],
              "trace": [
                {
                  "step": "DATA is 25 bytes reserved in the data segment, DBYTE is one byte after them.",
                  "vars": "DATA at offset 0000, DBYTE at 0019H"
                },
                {
                  "step": "LEA BX,DATA loads the offset, not the contents.",
                  "vars": "BX = 0000"
                },
                {
                  "step": "MOV DBYTE,[BX] reads the byte at DS:BX.",
                  "vars": "DBYTE = the first byte of DATA"
                }
              ]
            }
          ]
        },
        {
          "heading": "INC and DEC: adding and subtracting one",
          "define": "**INC** and **DEC** increment or decrement the contents of a register or a memory location by 1. They require only one operand, OF, SF and ZF are affected by them, and conditional jump instructions may test those conditions. The form is `[label: ] INC/DEC R/M`, and the slide closes with two questions: `INC FFH?` and `DEC 00H?`",
          "explain": "One operand is enough because the amount is fixed at 1, so the instruction only has to say what to change. The three flags it sets are the three a loop needs: ZF comes on when the result is zero, SF when the top bit of the result is set, and OF when the step crossed the signed boundary. That is why `DEC CX` followed by `JNZ` is the standard countdown: DEC sets ZF on the step that reaches zero and the jump reads it. The two questions at the bottom of the slide are asking what happens at the ends of the range, where the answer wraps.",
          "example": "`INC FFH` adds one to the largest byte, so the byte becomes 00 and ZF is set; there is nowhere for the carry to go in a byte, and INC does not record it in CF. `DEC 00H` subtracts one from the smallest byte, so it wraps to FFH and SF is set. In both cases the value wraps around and the flags are the only warning you get.",
          "connect": "The countdown loop in the program two sections from here is exactly this instruction plus JNZ, and the same pair appears again in the program that prints 1 to 100, where the counter is a word in memory rather than a register.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Instruction",
                "Result",
                "Flags",
                "What it means in a loop"
              ],
              "rows": [
                [
                  "INC FFH",
                  "00H",
                  "ZF set, SF clear",
                  "the byte wrapped from the top to zero"
                ],
                [
                  "DEC 00H",
                  "FFH",
                  "SF set, ZF clear",
                  "the byte wrapped from zero to the top"
                ],
                [
                  "DEC 01H",
                  "00H",
                  "ZF set",
                  "the count reached zero, so a following JNZ falls through"
                ]
              ],
              "caption": "The slide's two questions answered, with the flags each answer sets.",
              "source": "interpretation",
              "sourceNote": "The slide prints INC FFH? and DEC 00H? as questions and names OF, SF and ZF as the affected flags; the results and the flag states are worked out from the definition."
            }
          ]
        },
        {
          "heading": "ADD and SUB: the arithmetic pair",
          "define": "**ADD** and **SUB** add or subtract the second operand to or from the first, and **AF, CF, PF, OF, SF and ZF** are affected. The form is `[label: ] ADD/SUB R/M, R/M/I`, and the slide's three examples are `ADD AX,CX`, `ADD EBX,WORDD` and `SUB BL,10`.",
          "explain": "Six flags is the full set that matters for arithmetic: CF for the unsigned overflow, OF for the signed one, SF and ZF for the sign and zero of the result, PF for the parity of its low byte, and AF for the carry out of the low nibble, which is the flag BCD arithmetic uses. The operands follow the same size rule as MOV and the result replaces the destination, so `ADD AX,CX` leaves the sum in AX and CX unchanged.",
          "example": "With AX = 0005H and CX = 0003H, `ADD AX,CX` leaves AX = 0008H. `ADD EBX,WORDD` adds the word in memory to the 32-bit register. `SUB BL,10` subtracts the constant 10 decimal from BL, so with BL = 20H the result is 16H and no borrow is needed.",
          "connect": "Lecture 8 will come back to these two instructions from below, at the level of the opcodes and the flag bits they set. For now the useful thing to notice is that ADD and SUB report their result twice over, once as a signed number in OF and once as an unsigned one in CF, and later instructions can look at either.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's three arithmetic lines",
              "code": "ADD AX, CX\nADD EBX, WORDD\nSUB BL, 10",
              "source": "lecture",
              "sourceNote": "Slide 10, as printed. WORDD is the DW declared on the MOV slides."
            }
          ]
        },
        {
          "heading": "The repetitive MOV program, Sara2.asm",
          "define": "The slide prints a complete program under the heading **Repetitive MOV operations**: `Sara2.asm`, which copies a twelve-character string into a second area of memory one byte at a time, then prints the copy. The slide boxes the three parts of the code in red: the setup lines 14 to 16, the loop lines 17 to 23, and the printing lines 25 to 27.",
          "explain": "The program shows why the instructions of this lecture are needed. MOV cannot copy memory to memory, so copying a string takes a register in the middle: load a byte from the source through SI, store it through DI, then step both pointers and count down. `DATA1` holds twelve characters and `DATA2` is declared as `12 DUP('*'),'$'`, which is thirteen bytes, so the loop overwrites the twelve stars and leaves the '$' where it is. That last byte matters: the print call, INT 21H with AH = 09H, prints from the address in DX up to the first '$' and stops, which is why the program can print the copy without ever telling the system how long it is.",
          "example": "The first pass through the loop loads the 'H' of 'Hellow World' into AL, stores it into the first byte of DATA2, adds one to SI and DI, and decrements CX from 12 to 11. `JNZ A20` looks at ZF, which DEC CX has just set or cleared, and jumps back while the count is not zero. After twelve passes CX is 0, the jump falls through, and DX is loaded with the address of DATA2 and printed. The window on the slide shows the single line `Hellow World`, followed by the assembler's `Program successfully executed ! Press any key to continue.`",
          "connect": "This is the same copy loop that Lecture 3 wrote in machine code by hand, now in the assembler's language, and it is the pattern the two remaining programs in this lecture reuse: load an address with LEA, walk it with INC or DEC, and end the walk on ZF.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "Sara2.asm, as the slide prints it",
              "code": " 1  page 60,132\n 2  title Hellow World from assembly\n 3  ;---------------------------------------------\n 4  .MODEL SMALL\n 5  .STACK 64\n 6  .DATA\n 7  DATA1 DB 'Hellow World'\n 8  DATA2 DB 12 DUP('*'),'$'\n 9  .CODE\n10    MAIN PROC FAR\n11      MOV AX, @data\n12      MOV DS, AX\n13\n14      MOV CX, 12\n15      LEA SI, DATA1\n16      LEA DI, DATA2\n17  A20:\n18      MOV AL, [SI]\n19      MOV [DI], AL\n20      INC SI\n21      INC DI\n22      DEC CX\n23      JNZ A20\n24\n25      MOV AH, 09H\n26      LEA DX, DATA2\n27      INT 21H\n28\n29      MOV AX, 4C00H\n30      INT 21H\n31\n32    MAIN ENDP\n33      END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 11, line for line, with the editor's own line numbers. The red boxes the slide draws are around lines 14 to 16, 17 to 23 and 25 to 27.",
              "purpose": "Copy the twelve characters of DATA1 into DATA2 and print the copy, using MOV, LEA, INC, DEC and a conditional jump.",
              "keyPoints": [
                {
                  "code": "DATA2 DB 12 DUP('*'),'$'",
                  "text": "Thirteen bytes: twelve to overwrite plus the terminator the print call needs."
                },
                {
                  "code": "LEA SI,DATA1 / LEA DI,DATA2",
                  "text": "Two offsets loaded into the two index registers, which is what makes the indirect MOVs below possible."
                },
                {
                  "code": "MOV AL,[SI] / MOV [DI],AL",
                  "text": "The memory-to-memory copy split into two halves through AL, because MOV cannot do it in one instruction."
                },
                {
                  "code": "DEC CX / JNZ A20",
                  "text": "The countdown: DEC sets ZF when CX reaches zero, and JNZ jumps while it is not set."
                },
                {
                  "code": "MOV AH,09H / LEA DX,DATA2 / INT 21H",
                  "text": "Print the string at DS:DX up to the '$'."
                }
              ],
              "trace": [
                {
                  "step": "Start: DS is loaded with the data segment, CX with the count, SI and DI with the two addresses.",
                  "vars": "CX=000C  SI=&DATA1  DI=&DATA2"
                },
                {
                  "step": "Pass 1: the first character is copied and both pointers move on.",
                  "vars": "AL='H'(48H)  DATA2[0]='H'  CX=000B"
                },
                {
                  "step": "Pass 2: the second character follows.",
                  "vars": "AL='e'(65H)  DATA2[1]='e'  CX=000A"
                },
                {
                  "step": "Pass 12: the last character, the 'd' of World, is copied and the count reaches zero.",
                  "vars": "AL='d'(64H)  DATA2[11]='d'  CX=0000"
                },
                {
                  "step": "JNZ A20 is not taken because ZF is set, so the loop ends with DATA2 holding 'Hellow World' followed by '$'.",
                  "vars": "DATA2='Hellow World$'"
                },
                {
                  "step": "AH=09H, DX=offset DATA2, INT 21H prints up to the '$'.",
                  "vars": "screen: Hellow World"
                },
                {
                  "step": "AX=4C00H and INT 21H return to DOS; the assembler window reports the run finished.",
                  "vars": "Program successfully executed !"
                }
              ]
            }
          ]
        },
        {
          "heading": "The INT instruction",
          "define": "**INT** enables a program interrupt. The slide sets out what happens in order: INT pushes the contents of the flag register onto the stack, clears the interrupt and trap flags, pushes CS onto the stack, pushes IP onto the stack, performs the required operation, and to return the operation issues an **IRET**, which pops the registers off the stack. The restored CS:IP causes a return to the instruction immediately following the INT.",
          "explain": "An INT is a call that saves more than a call: it saves the flags as well as the return address, and it clears the interrupt and trap flags so the code that runs on the other side is not itself interrupted in the middle of a job that must finish. The order of the pushes is the order the pops need, because a stack gives back what it was given in reverse. CS goes on before IP so that IRET, reading upwards, gets IP first and CS second, and the flags are restored last of all.",
          "example": "The print in Sara2.asm is one of these: `MOV AH,09H`, `LEA DX,DATA2`, `INT 21H`. The three pushes save the machine, the operation prints the string up to the '$', and the IRET inside DOS restores the flags and the address, so execution continues at the instruction after `INT 21H`, which is `MOV AX,4C00H`. The same pattern ends every program in this lecture, where `MOV AX,4C00H` and `INT 21H` ask DOS to terminate the program.",
          "connect": "This is the instruction that makes the three programs of this lecture able to talk to the screen and the keyboard at all. It also previews the stack discipline that Lecture 7 uses for procedures: push what you need to keep, and pop it back in the reverse order.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The order the slide gives for an INT and for the IRET that returns from it.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 640 260' role='img' aria-label='INT and IRET sequence'><text x='20' y='26' font-size='12' fill='var(--accent)'>INT</text><rect x='20' y='38' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='30' y='56' font-size='11' fill='var(--ink)'>1 push the flag register</text><rect x='20' y='70' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='30' y='88' font-size='11' fill='var(--ink)'>2 clear interrupt and trap flags</text><rect x='20' y='102' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='30' y='120' font-size='11' fill='var(--ink)'>3 push CS</text><rect x='20' y='134' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='30' y='152' font-size='11' fill='var(--ink)'>4 push IP</text><rect x='20' y='166' width='200' height='26' fill='none' stroke='var(--accent)'/><text x='30' y='184' font-size='11' fill='var(--ink)'>5 perform the operation</text><text x='250' y='26' font-size='12' fill='var(--accent)'>IRET</text><rect x='250' y='38' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='260' y='56' font-size='11' fill='var(--ink)'>pop IP</text><rect x='250' y='70' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='260' y='88' font-size='11' fill='var(--ink)'>pop CS</text><rect x='250' y='102' width='200' height='26' fill='var(--surface-2)' stroke='var(--accent)'/><text x='260' y='120' font-size='11' fill='var(--ink)'>pop the flags</text><text x='250' y='150' font-size='11' fill='var(--ink)'>the restored CS:IP resumes at the</text><text x='250' y='166' font-size='11' fill='var(--ink)'>instruction after the INT</text><text x='20' y='216' font-size='11' fill='var(--ink)' opacity='0.8'>the flags go on first and come back last,</text><text x='20' y='232' font-size='11' fill='var(--ink)' opacity='0.8'>which is what a stack gives you for free</text><line x1='228' y1='51' x2='244' y2='51' stroke='var(--accent)'/></svg>"
            }
          ]
        },
        {
          "heading": "Register addressing",
          "define": "**Register addressing** is the fastest type of operation because there is no reference to memory: both operands are registers, which the slide writes as **(R,R)**. Its example box prints three lines: `MOV DX,WORD_MEM`, `MOV WORD_MEM,CX` and `MOV AX,DX`.",
          "explain": "The point of the mode is speed. A register lives inside the processor, so an operation on two registers needs no address calculation and no bus cycle to memory, which is why the slide calls it the fastest. The name of the mode describes the operand, not the instruction: the same MOV can use any of the modes depending on how its operands are written.",
          "example": "`MOV AX,DX` is the register mode: both operands are registers, so the whole operation happens inside the processor. In the same box, `MOV DX,WORD_MEM` and `MOV WORD_MEM,CX` both reach memory, so they are not examples of this mode at all; they are there to show the same instruction in its other forms.",
          "connect": "Every mode in the rest of the lecture is a way of filling in the M of the MOV form from the first slides, and this one is the case where there is no M. When you read a program, the register-only lines are the ones that cannot be slowed down by memory.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's example box",
              "code": "MOV DX, WORD_MEM\nMOV WORD_MEM, CX\nMOV AX, DX",
              "source": "lecture",
              "sourceNote": "Slide 12, as printed. Only the third line uses register addressing for both operands."
            }
          ]
        },
        {
          "heading": "Immediate addressing",
          "define": "In **immediate addressing** the constant value is the second operand, and the destination field, which is the first operand, defines the length of the data. The slide's example declares `Byte_VAL DB 150` and `WORD_VAL DW 300`, then prints `SUB Byte_VAL, 50`, `MOV WORD_VAL, 40H` and `MOV AX, 0245H`; the next slide adds `MOV AL,0245H` marked with a red X and `ADD AX,48H`.",
          "explain": "An immediate operand is inside the instruction itself, so nothing is fetched from memory to get it. That is also why the destination decides the size: the constant is just a number, and it is the register or the variable receiving it that says whether the number is being stored as a byte or as a word. When the number does not fit in the size the destination allows, the line is wrong, which is what the red X on the second slide is marking.",
          "example": "`SUB Byte_VAL,50` is legal because Byte_VAL is a byte and 50 fits in a byte. `MOV WORD_VAL,40H` stores 0040H in a word, with the top byte zero. `MOV AX,0245H` stores 0245H in a 16-bit register. `MOV AL,0245H` is marked wrong because AL is eight bits and 0245H needs sixteen, so the value would not fit; `ADD AX,48H` is the corrected kind of line, with a word destination.",
          "connect": "This is the same size rule as the first section of the lecture, seen from the immediate side. The two rejected lines `MOV DL,WORD_VAL` and `MOV CX,BYTE_VAL` are the memory versions of the same mistake.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The immediate examples from both slides",
              "code": "Byte_VAL DB 150\nWORD_VAL DW 300\n\nSUB Byte_VAL, 50\nMOV WORD_VAL, 40H\nMOV AX, 0245H\nMOV AL, 0245H      ; marked wrong on the slide\nADD AX, 48H",
              "source": "lecture",
              "sourceNote": "Slides 13 and 14. The red X on the slide sits beside the MOV AL line, and the ADD AX line is printed under it on the second slide."
            }
          ]
        },
        {
          "heading": "Direct memory addressing",
          "define": "In **direct memory addressing** one of the operands is a register and the other is a memory location, and the slide adds that **MOVS** and **CMPS** are the only two instructions that allow both operands to address memory directly. Its example is `SUB Byte_VAL,DL` and `MOV BX,WORD_VAL`.",
          "explain": "The word direct refers to how the address is written: the variable's name appears in the instruction, so the assembler puts its offset into the instruction and the processor needs no register to find it. The segment comes from DS, which is why every program in this lecture loads DS first. The note about MOVS and CMPS is the exception that proves the rule: those two string instructions are built to move and compare from memory to memory, and nothing else is.",
          "example": "`SUB Byte_VAL,DL` subtracts the register DL from the byte named Byte_VAL. `MOV BX,WORD_VAL` copies the word named WORD_VAL into BX. In both lines one end is a name and the other is a register, so the address is fixed at assembly time and the data is fetched at run time.",
          "connect": "This is the mode behind every `MOV AX,@data` and every reference to a named variable in the programs of this lecture. The next section adds a constant to the name and gets the offset mode.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's two direct memory lines",
              "code": "SUB Byte_VAL, DL\nMOV BX, WORD_VAL",
              "source": "lecture",
              "sourceNote": "Slide 15, as printed."
            }
          ]
        },
        {
          "heading": "Direct-offset addressing",
          "define": "**Direct-offset addressing** adds a constant to a named address. The slide declares `Byte_TABEL DB 12, 15, 16, 22` and `WORD_TABEL DW 163, 227, 485`, then prints four lines: `MOV CL,Byte_TABEL[2]`, `MOV CL,Byte_TABEL+2`, `MOV CX,WORD_TABEL[4]` and `MOV CX,WORD_TABEL+4`.",
          "explain": "The name gives the base and the number gives how far past it to look, so this is how a table is read at a fixed position without a register. The slide prints each access twice, once with the number in brackets and once with a plus sign, because the assembler treats the two notations as the same expression: the offset of the name plus the constant. The unit of the offset is bytes, not entries, which is why the word accesses use 4 rather than 2 to reach the third word.",
          "example": "Byte_TABEL holds four bytes at offsets 0, 1, 2 and 3, so `Byte_TABEL[2]` and `Byte_TABEL+2` both read the third byte, which is 16, into CL. WORD_TABEL holds three words at offsets 0, 2 and 4, so `WORD_TABEL[4]` and `WORD_TABEL+4` both read the third word, which is 485, into CX.",
          "connect": "The next two sections replace the constant with a register, which is what turns a fixed position in a table into a moving one. That step is what a loop needs, and it is what the copy loop in Sara2.asm was already doing through SI and DI.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's four direct-offset lines",
              "code": "Byte_TABEL DB 12, 15, 16, 22\nWORD_TABEL DW 163, 227, 485\n\nMOV CL, Byte_TABEL[2]\nMOV CL, Byte_TABEL+2\n\nMOV CX, WORD_TABEL[4]\nMOV CX, WORD_TABEL+4",
              "source": "lecture",
              "sourceNote": "Slide 16, with the slide's own spelling of TABEL and its own spacing."
            },
            {
              "type": "table",
              "head": [
                "Operand",
                "Byte offset",
                "What is read",
                "Into"
              ],
              "rows": [
                [
                  "Byte_TABEL[2]",
                  "2",
                  "16, the third byte",
                  "CL"
                ],
                [
                  "Byte_TABEL+2",
                  "2",
                  "16, the third byte",
                  "CL"
                ],
                [
                  "WORD_TABEL[4]",
                  "4",
                  "485, the third word",
                  "CX"
                ],
                [
                  "WORD_TABEL+4",
                  "4",
                  "485, the third word",
                  "CX"
                ]
              ],
              "caption": "The four accesses worked out from the two definitions.",
              "source": "interpretation",
              "sourceNote": "The slide prints the definitions and the four lines but not the values read; those are counted from the offsets, one byte each for Byte_TABEL and two bytes each for WORD_TABEL."
            }
          ]
        },
        {
          "heading": "Indirect memory addressing",
          "define": "In **indirect memory addressing** the address is held in a register rather than written in the instruction. The slide names the registers that may hold it as **BX, BP, DI and SI**, and the segment pairs as **DS:BX, DS:SI, DS:DI and SS:BP**. It adds that when the first operand contains an indirect address, the second operand should be a register or an immediate value, and gives the example `Byte_Val DB 50`, `LEA BX,Byte_Val`, `MOV [BX],CL`, `ADD CL,[BX]`, `MOV BYTE PTR [DI],25`, `ADD [BP],CL` and `MOV CX,DS:[38B0H]`.",
          "explain": "The brackets are the whole notation: `BX` means the number in BX, `[BX]` means the memory at the address in BX. That is why this mode needs a LEA first, and why it is the mode a loop uses: change the register and the same instruction reaches a different byte. The pairing of registers with segments is fixed, not chosen by the programmer: BX, SI and DI address the data segment and BP addresses the stack segment, which is what the slide's four pairs record. The last line of the example is a different mode wearing the same brackets, since a number in brackets is an address, not a register holding one.",
          "example": "With `LEA BX,Byte_Val`, BX holds the offset of that one byte. `MOV [BX],CL` writes CL into it, and `ADD CL,[BX]` then adds it to CL, so CL ends up doubled. `MOV BYTE PTR [DI],25` writes the constant 25 at the address in DI; the size has to be stated because a constant has no size of its own, which is what BYTE PTR supplies. `ADD [BP],CL` reaches into the stack segment.",
          "connect": "This is the mode the copy loop in Sara2.asm lives on. It is also where the six rejected moves from the start of the lecture pay off: a memory destination with a register source is legal, a memory destination with a memory source is not.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's indirect examples",
              "code": "Byte_Val DB 50\nLEA BX, Byte_Val\nMOV [BX], CL\nADD CL, [BX]\nMOV BYTE PTR [DI], 25\nADD [BP], CL\nMOV CX, DS:[38B0H]",
              "source": "lecture",
              "sourceNote": "Slide 17, as printed, with the segment pair table beside it: DS:BX, DS:SI, DS:DI and SS:BP."
            }
          ]
        },
        {
          "heading": "Base displacement addressing",
          "define": "In **base displacement addressing** a base register, one of **BX, BP, DI or SI**, is added to a **displacement**, which is a number or an offset value, to form the effective address. The slide's example is `Byte_TBL DB 365 DUP(?)`, `LEA BX,Byte_TBL`, `MOV BYTE PTR [BX+2],0` with the comment `MOV 0 to Byte_TBL+2`, `ADD CL,[DI+12]`, `SUB Byte_TBL[SI],25` and `MOV Byte_TBL[DI],DL`.",
          "explain": "The displacement can be written in three places and means the same thing in all of them: inside the brackets, outside the brackets, or as part of the name. That is why the slide can write `[BX+2]` on one line and `Byte_TBL[SI]` on another: both are a register plus a constant. This mode is how a table is walked with a fixed step from a moving base, or a fixed position from a fixed base, without the constant having to be baked into the name.",
          "example": "`MOV BYTE PTR [BX+2],0` writes a zero byte at Byte_TBL+2, which the slide spells out in its comment. With DI pointing at some table and CL holding 5, `ADD CL,[DI+12]` adds the byte twelve past DI to CL. `SUB Byte_TBL[SI],25` subtracts 25 from the byte at Byte_TBL plus SI, and `MOV Byte_TBL[DI],DL` copies DL into the byte at Byte_TBL plus DI.",
          "connect": "The copy loop can now be written without incrementing SI and DI at all, by using the loop counter as a displacement instead. The version on the slide keeps the INC form, which is why the two ways are worth recognising as the same thing.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's base displacement examples",
              "code": "Byte_TBL DB 365 DUP(?)\nLEA BX, Byte_TBL\nMOV BYTE PTR [BX+2], 0      ; MOV 0 to Byte_TBL+2\nADD CL, [DI+12]\nSUB Byte_TBL[SI], 25\nMOV Byte_TBL[DI], DL",
              "source": "lecture",
              "sourceNote": "Slide 18, including the comment the slide prints on the third line."
            }
          ]
        },
        {
          "heading": "Base-index addressing and base-index with displacement",
          "define": "**Base-index addressing** adds two of the registers **BX, BP, DI and SI** to each other, as in the slide's `MOV AX,[BX+SI]` and `ADD [BX+DI],CL`. **Base-index with displacement** adds a constant as well, as in `MOV AX,[BX+SI+10]`, which the slide notes can also be written `10[BX+SI]`, and `MOV CL,DATA_TBL[BX+DI]`, which can also be written `[BX+DI+DATA_TBL]`.",
          "explain": "Two registers plus a constant is the general form of an effective address, and it is what a two-dimensional table needs: one register can be the row and the other the column, with the constant locating the table itself. The slide's alternatives are the assembler being relaxed about order, not different instructions: the same three numbers add up to the same address whichever way round they are written.",
          "example": "With BX = 0100H and SI = 0004H, `MOV AX,[BX+SI]` reads the word at DS:0104H. Adding the displacement, `MOV AX,[BX+SI+10]` reads the word at DS:010EH, ten bytes further on. `MOV CL,DATA_TBL[BX+DI]` reads a byte at the offset of DATA_TBL plus BX plus DI.",
          "connect": "These two modes are the last of the seven and they explain the addressing field of a machine instruction from Lecture 3, where a byte in the instruction selected which registers were added together. The seven modes are that field's options, given names.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's base-index lines, with both spellings",
              "code": "MOV AX, [BX+SI]\nADD [BX+DI], CL\n\nMOV AX, [BX+SI+10]        ; or 10[BX+SI]\nMOV CL, DATA_TBL[BX+DI]    ; or [BX+DI+DATA_TBL]",
              "source": "lecture",
              "sourceNote": "Slides 19 and 20, with the slide's own alternative spellings in the comments."
            },
            {
              "type": "table",
              "head": [
                "Mode",
                "How the address is formed",
                "Registers allowed",
                "The lecture's example"
              ],
              "rows": [
                [
                  "Register",
                  "no memory operand at all",
                  "any register",
                  "MOV AX,DX"
                ],
                [
                  "Immediate",
                  "the constant is in the instruction",
                  "any destination",
                  "MOV AX,0245H"
                ],
                [
                  "Direct memory",
                  "the variable's offset, in the instruction",
                  "none",
                  "MOV BX,WORD_VAL"
                ],
                [
                  "Direct-offset",
                  "name plus constant",
                  "none",
                  "MOV CL,Byte_TABEL[2]"
                ],
                [
                  "Indirect memory",
                  "the address is in a register",
                  "BX, BP, DI, SI",
                  "MOV [BX],CL"
                ],
                [
                  "Base displacement",
                  "register plus constant",
                  "BX, BP, DI, SI",
                  "ADD CL,[DI+12]"
                ],
                [
                  "Base-index",
                  "two registers added",
                  "BX, BP, DI, SI",
                  "MOV AX,[BX+SI]"
                ],
                [
                  "Base-index with displacement",
                  "two registers plus a constant",
                  "BX, BP, DI, SI",
                  "MOV AX,[BX+SI+10]"
                ]
              ],
              "caption": "The addressing modes of the lecture collected into one table.",
              "source": "interpretation",
              "sourceNote": "The slide set covers these one at a time across slides 12 to 20; the collection into a single table is mine, and the examples are the slides' own lines."
            }
          ]
        },
        {
          "heading": "The segment override prefix",
          "define": "A **segment override** tells one instruction to use a segment other than the one its addressing mode would normally use. The slide's examples are `MOV DX, ES: [BX]` and `MOV ES: [SI+36], CL`, and it explains that the assembler generates object code with the override operator inserted as a **1-byte prefix (26H)** immediately preceding the instruction. It then prints the same two lines with the prefix written in front instead: `ES: MOV DX, [BX]` and `ES: MOV [SI+36],CL`.",
          "explain": "Normally the segment is decided by the register: BX means DS, BP means SS. An override breaks that rule for one instruction only, and because the processor has to be told inside the instruction, the assembler puts a one-byte prefix in front of the opcode. 26H is the prefix for ES, and each segment has its own prefix value. The slide's second spelling, with ES: in front of the whole line, is the same request written at the instruction level rather than at the operand level, which is why the generated code is the same.",
          "example": "`MOV DX,ES:[BX]` reads the word at the address in BX, but from the extra segment instead of the data segment. `MOV ES:[SI+36],CL` writes CL thirty-six bytes past SI, also in the extra segment. Writing it as `ES: MOV DX,[BX]` says the same thing one step earlier in the line.",
          "connect": "The two-digit and one-to-one-hundred programs both load ES with the data segment at the start, `MOV ES,AX`, which is the cheap way to make ES and DS agree so that an override costs nothing in meaning. This is also the one place in the lecture where the object code of an instruction is described rather than just its source line.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The override operator as the slide describes it: one byte inserted in front of the instruction.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 620 200' role='img' aria-label='segment override prefix in the object code'><text x='20' y='26' font-size='12' fill='var(--accent)'>without the override</text><rect x='20' y='40' width='90' height='34' fill='var(--surface-2)' stroke='var(--accent)'/><text x='40' y='62' font-size='12' fill='var(--ink)'>opcode</text><rect x='112' y='40' width='150' height='34' fill='none' stroke='var(--accent)'/><text x='124' y='62' font-size='12' fill='var(--ink)'>operand</text><text x='20' y='96' font-size='11' fill='var(--ink)' opacity='0.8'>DS is used, because the address is in BX</text><text x='20' y='140' font-size='12' fill='var(--accent)'>with ES: in front</text><rect x='20' y='154' width='60' height='34' fill='var(--surface-2)' stroke='var(--accent)'/><text x='34' y='176' font-size='12' fill='var(--ink)'>26H</text><rect x='82' y='154' width='90' height='34' fill='var(--surface-2)' stroke='var(--accent)'/><text x='102' y='176' font-size='12' fill='var(--ink)'>opcode</text><rect x='174' y='154' width='150' height='34' fill='none' stroke='var(--accent)'/><text x='186' y='176' font-size='12' fill='var(--ink)'>operand</text><text x='360' y='176' font-size='11' fill='var(--ink)'>one extra byte, 26H</text></svg>"
            }
          ]
        },
        {
          "heading": "NEAR and FAR addresses",
          "define": "The slide closes the addressing material with two kinds of address. A **NEAR address** is only the 16-bit offset portion of an address, and an instruction that references a near address assumes the current segments are **DS** for data and **CS** for instructions. A **FAR address** is written **segment:offset**, and an instruction can reference the far address from the current segment or in another segment.",
          "explain": "The difference is how much of the address the instruction carries. A near reference needs sixteen bits, because the segment is already known, so it is shorter and faster. A far reference carries both halves, thirty-two bits, which is what makes it possible to reach data or code outside the current segments. Every program in this lecture is a single small model program, so its code and its data are each inside one segment and its jumps are near.",
          "example": "`MOV AX,[BX]` is a near reference to data: the offset is in BX and the segment is DS. `MOV CX,DS:[38B0H]` from the indirect slide is also near, with a segment override written out. A far reference would name both halves, as in a `JMP FAR PTR` to a label in another code segment, where the assembler has to supply the segment as well as the offset.",
          "connect": "Lecture 7 uses this distinction again for procedures, where a NEAR procedure can be called from its own segment and a FAR one from another. The two words mean the same thing here as they will there: how much of the address travels with the reference.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "",
                "NEAR",
                "FAR"
              ],
              "rows": [
                [
                  "What it holds",
                  "the 16-bit offset only",
                  "segment and offset, 32 bits"
                ],
                [
                  "Segments assumed",
                  "DS for data, CS for instructions",
                  "none: both are stated"
                ],
                [
                  "Reaches",
                  "inside the current segment",
                  "the current segment or another one"
                ],
                [
                  "Written as",
                  "an offset or a register holding one",
                  "segment:offset"
                ]
              ],
              "caption": "The two address kinds from the last slide of the addressing material.",
              "source": "lecture",
              "sourceNote": "Slide 21, expanded from its three bullet points; the written forms are mine."
            }
          ]
        },
        {
          "heading": "The ODD_EVEN program",
          "define": "The next three slides print a complete program, `ODD_EVEN_PROGRAM`, across lines 1 to 62. It prints `Enter the number`, reads one character, divides it by 2, tests the remainder with `CMP AH,0` and `JNE ODD`, and prints either `Number is odd` or `Number is even`. Its output window on the slide shows `Enter the number`, then `6`, then `Number is even`, then the assembler's closing message.",
          "explain": "This is the first program in the lecture with a decision in it. DIV BL leaves the quotient in AL and the remainder in AH, so the remainder is the parity of the number and `CMP AH,0` followed by `JNE` is the whole test: if the remainder is not zero, jump to the odd branch. The two branches rejoin at `Bye`, which is where the program exits. The three procedures at the end do one job each: PRINT prints the string whose address is in SI, NEW_LINE prints the carriage return and line feed held in `nl`, and both are called with no arguments in registers, only through SI and the fixed data.",
          "example": "Typing 6 sends the character '6', which is 36H, into AL. `MOV BL,2` then `DIV BL` divides AX by 2: the quotient goes to AL as 1BH and the remainder to AH as 0. `CMP AH,0` clears ZF, so `JNE ODD` is not taken, and the program falls through to the even branch: a new line, then `MS3`, which is `Number is even`. Had the remainder been 1, the jump to `ODD` would have printed `MS2` instead.",
          "connect": "The structure here is the one every later program in the lecture uses: a message printed through a procedure, a read through a procedure, and the real work in the main procedure between them. It is also the lecture's only conditional branch, and it tests a flag rather than a value, which is the point of the flag material earlier on.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "ODD_EVEN_PROGRAM, lines 1 to 44",
              "code": " 1  page 60,132\n 2  title ODD_EVEN_PROGRAM\n 3  .MODEL SMALL\n 4  .STACK 64\n 5  .DATA\n 6  MS1 DB 'Enter the number', '$'\n 7  MS2 DB 'Number is odd', '$'\n 8  MS3 DB 'Number is even', '$'\n 9  nl  DB 0dh,0ah, '$'\n10  .CODE\n11    MAIN PROC FAR\n12      MOV AX, @data\n13      MOV DS, AX\n14      MOV ES, AX\n15      LEA SI, MS1\n16      CALL PRINT\n17      CALL NEW_LINE\n18      MOV AH, 01H\n19      INT 21H\n20      MOV BL, 2\n21      DIV BL\n22      CMP AH, 0\n23      JNE ODD\n24      CALL NEW_LINE\n25      LEA SI, MS3\n26      CALL PRINT\n27      JMP Bye\n28    ODD:\n29      CALL NEW_LINE\n30      LEA SI, MS2\n31      CALL PRINT\n32    Bye:\n33      MOV AX, 4C00H\n34      INT 21H\n35    MAIN ENDP\n36\n37    PRINT PROC NEAR\n38      MOV AH, 09H\n39      MOV DX, SI\n40      INT 21H\n41      RET\n42    PRINT ENDP\n43\n44    NEW_LINE PROC NEAR",
              "source": "lecture",
              "sourceNote": "Slides 22 and 23, joined where the second slide continues the listing. Line numbers are the editor's.",
              "purpose": "Read one digit and print whether it is odd or even, using DIV and a conditional jump.",
              "keyPoints": [
                {
                  "code": "MOV AH,01H / INT 21H",
                  "text": "Read one character from the keyboard with echo; the character arrives in AL."
                },
                {
                  "code": "MOV BL,2 / DIV BL",
                  "text": "Divide AX by the byte 2, leaving the quotient in AL and the remainder in AH."
                },
                {
                  "code": "CMP AH,0 / JNE ODD",
                  "text": "The whole parity test: a non-zero remainder means odd."
                },
                {
                  "code": "JMP Bye",
                  "text": "The even branch has to jump over the odd branch, or it would print both messages."
                }
              ],
              "trace": [
                {
                  "step": "DS and ES are loaded, and MS1 is printed through PRINT with a new line after it.",
                  "vars": "screen: Enter the number"
                },
                {
                  "step": "INT 21H with AH=01H reads the typed character into AL and echoes it.",
                  "vars": "AL=36H ('6')  BL=02"
                },
                {
                  "step": "DIV BL divides AX by 2.",
                  "vars": "AL=1BH (quotient)  AH=00H (remainder)"
                },
                {
                  "step": "CMP AH,0 sets ZF because the remainder is zero, so JNE ODD is not taken.",
                  "vars": "ZF=1"
                },
                {
                  "step": "The even branch prints a new line and MS3, then jumps to Bye.",
                  "vars": "screen: Number is even"
                },
                {
                  "step": "AX=4C00H and INT 21H end the program; the window reports the run finished.",
                  "vars": "Program successfully executed !"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "ODD_EVEN_PROGRAM, lines 44 to 62",
              "code": "44    NEW_LINE PROC NEAR\n45      LEA DX, nl\n46      MOV AH, 09H\n47      INT 21H\n48      RET\n49    NEW_LINE ENDP\n50\n51    END MAIN",
              "source": "lecture",
              "sourceNote": "Slide 24 closes the listing. The three procedures the program calls are PRINT on the first slide, NEW_LINE here, and the read is inline in the main procedure rather than a procedure.",
              "trace": [
                {
                  "step": "NEW_LINE is called with nothing to pass: the newline string nl is a fixed label in the data segment.",
                  "vars": "nl = 0Dh,0Ah,'$'"
                },
                {
                  "step": "LEA loads the offset of nl into DX, which is where function 09H expects the string.",
                  "vars": "DX = offset nl"
                },
                {
                  "step": "AH = 09H selects the DOS print-string function.",
                  "vars": "AH = 09H"
                },
                {
                  "step": "INT 21H prints the carriage return and line feed and stops at the '$'.",
                  "vars": "cursor to column 1 of the next line"
                },
                {
                  "step": "RET returns to the instruction after the CALL in MAIN.",
                  "vars": "IP restored"
                }
              ]
            }
          ]
        },
        {
          "heading": "The two-digit program: reading and printing a number",
          "define": "The next three slides print a program headed **Enter & Display a Number with Two Digits**. It prints a prompt, reads two characters, subtracts 48 from each to turn the ASCII code into a digit, combines them with `MUL Ten` and `ADD AL,N2`, then prints the result back as two characters. The slide prints a table beside the code giving the ASCII codes: decimal 48 to 57, hex 30 to 39, binary 00110000 to 00111001, for the digits 0 to 9. Its output window shows `Enter any Number with Two Digits`, then `98`, then `You have Entered`, then `98`.",
          "explain": "Two conversions make this program work. Going in, the keyboard gives a character, not a number, so the ASCII code has to have 48 subtracted: that is what turns '9' into 9. Coming out, the number has to be turned back into characters, which is what PRINT_C does by adding 48 before printing through INT 21H with AH = 02H. Between the two conversions the two digits are combined into one value the way the decimal system does it: the first digit times ten, plus the second. Then `MOV AH,00` clears the top half of AX so that `DIV Ten` divides the number alone, and the quotient and remainder are the two digits, printed high digit first.",
          "example": "Typing 98 gives READ the character '9', 39H, minus 48 is 09H, stored in N1. The second READ gives '8', 38H, minus 48 is 08H, stored in N2. `MOV AL,N1` puts 9 in AL, `MUL Ten` multiplies it by 10 to give 005AH in AX, and `ADD AL,N2` adds 8 to the low byte to give 62H, which is 98. After `MOV AH,00`, `DIV Ten` gives a quotient of 9 in AL and a remainder of 8 in AH. PRINT_C is called twice, first with DL = 9 and then with DL = 8, and each call adds 48 and prints, so the screen shows `98`.",
          "connect": "This is the program where the lecture's instructions all meet: LEA to load the prompt addresses, MOV and the addressing modes to move the characters, MUL and DIV for the arithmetic, and three procedures to keep the main line readable. The print of a single character also completes the picture the ODD_EVEN program started, since that one never printed a number at all.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "Enter & Display a Number with Two Digits, lines 1 to 24",
              "code": " 1  .MODEL SMALL\n 2  .STACK 64\n 3  .DATA\n 4  MS1 DB 'Enter any Number with Two Digits', '$'\n 5  MS2 DB 'You have Entered','$'\n 6  N1  DB 0\n 7  N2  DB 0\n 8  Ten DB 10\n 9  T1  DB 0\n10  nl  DB 0dh,0ah, '$'\n11  .CODE\n12    MAIN PROC FAR\n13      MOV AX, @data\n14      MOV DS, AX\n15      MOV ES, AX\n16      LEA SI, MS1\n17      CALL PRINT\n18      CALL NEW_LINE\n19      CALL READ\n20      SUB AL, 48\n21      MOV N1, AL\n22      CALL READ\n23      SUB AL, 48\n24      MOV N2, AL",
              "source": "lecture",
              "sourceNote": "Slide 25, with the ASCII table the slide prints beside it: 48 to 57 decimal, 30 to 39 hex, for the digits 0 to 9.",
              "purpose": "Read two digits, combine them into one number, and print the number back as two digits.",
              "keyPoints": [
                {
                  "code": "SUB AL,48",
                  "text": "Turns the ASCII code of a digit into the digit itself. 39H minus 30H is 9."
                },
                {
                  "code": "MOV N1,AL / MOV N2,AL",
                  "text": "The two digits are kept in memory because the next READ overwrites AL."
                },
                {
                  "code": "MOV AL,N1 / MUL Ten / ADD AL,N2",
                  "text": "First digit times ten, plus the second: 9*10+8 = 98."
                },
                {
                  "code": "MOV AH,00 before DIV Ten",
                  "text": "Clears the top half of AX so that DIV divides the number and not a leftover."
                }
              ],
              "trace": [
                {
                  "step": "The prompt is printed and the cursor moved to a new line.",
                  "vars": "screen: Enter any Number with Two Digits"
                },
                {
                  "step": "First READ: INT 21H with AH=01H returns the character in AL.",
                  "vars": "AL=39H ('9')"
                },
                {
                  "step": "SUB AL,48 makes it a digit and it is stored.",
                  "vars": "AL=09H  N1=09H"
                },
                {
                  "step": "Second READ and conversion.",
                  "vars": "AL=08H  N2=08H"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "Enter & Display a Number with Two Digits, lines 25 to 45",
              "code": "25      MOV AL, N1\n26      MUL Ten\n27      ADD AL, N2\n28      CALL NEW_LINE\n29      LEA SI, MS2\n30      CALL PRINT\n31      CALL NEW_LINE\n32      MOV AH, 00\n33      DIV Ten\n34      MOV T1, AH        ; remainder\n35      MOV DL, AL\n36      CALL PRINT_C\n37      MOV DL, T1\n38      CALL PRINT_C\n39    Bye:\n40      MOV AX, 4C00H\n41      INT 21H\n42    MAIN ENDP",
              "source": "lecture",
              "sourceNote": "Slide 26, with the slide's own comment on the MOV T1 line.",
              "trace": [
                {
                  "step": "The two digits have been read and stored; suppose the user typed 4 then 7, so N1 = 4 and N2 = 7.",
                  "vars": "N1 = 04H  ·  N2 = 07H  ·  Ten = 0AH"
                },
                {
                  "step": "MOV AL,N1 puts the first digit in AL, and MUL Ten multiplies it by ten.",
                  "vars": "AX = 4 × 10 = 40 = 0028H"
                },
                {
                  "step": "ADD AL,N2 adds the second digit to the product.",
                  "vars": "AL = 40 + 7 = 47 = 2FH"
                },
                {
                  "step": "The program prints a new line and the message 'You have Entered', then a new line.",
                  "vars": "MS2 printed"
                },
                {
                  "step": "MOV AH,00 clears the high byte so DIV Ten divides the whole of AX.",
                  "vars": "AX = 002FH"
                },
                {
                  "step": "DIV Ten leaves the quotient in AL and the remainder in AH, and the remainder is copied to T1.",
                  "vars": "AL = 4  ·  AH = 7  ·  T1 = 7"
                },
                {
                  "step": "PRINT_C is called twice: once with DL = 4 and once with DL = 7, and each call adds 48 and prints the character.",
                  "vars": "prints 4 then 7 → 47"
                },
                {
                  "step": "Bye runs the DOS exit.",
                  "vars": "MOV AX,4C00H  ·  INT 21H"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "The four procedures",
              "code": "43    PRINT_C PROC NEAR\n44      MOV AH, 02H\n45      ADD DL, 48\n46      INT 21H\n47      RET\n48    PRINT_C ENDP\n49\n50    PRINT PROC NEAR\n51      MOV AH, 09H\n52      MOV DX, SI\n53      INT 21H\n54      RET\n55    PRINT ENDP\n56\n57    NEW_LINE PROC NEAR\n58      LEA DX, nl\n59      MOV AH, 09H\n60      INT 21H\n61      RET\n62    NEW_LINE ENDP\n63\n64    READ PROC NEAR\n65      MOV AH, 01h\n66      INT 21h\n67      RET\n68    READ ENDP",
              "source": "lecture",
              "sourceNote": "Slide 27. The listing ends there, with END MAIN above these procedures on the slide.",
              "keyPoints": [
                {
                  "code": "PRINT_C",
                  "text": "Prints the single character in DL: adds 48 to turn a digit back into ASCII, then uses AH=02H."
                },
                {
                  "code": "PRINT",
                  "text": "Prints the '$'-terminated string at DS:DX, taking the address from SI."
                },
                {
                  "code": "NEW_LINE",
                  "text": "Prints the two-byte sequence 0DH,0AH held in nl."
                },
                {
                  "code": "READ",
                  "text": "One line of work: AH=01H and INT 21H, which leaves the character in AL."
                }
              ],
              "trace": [
                {
                  "step": "The number is built in AX.",
                  "vars": "AX=005AH after MUL, then AL=62H after ADD"
                },
                {
                  "step": "AH is cleared so DIV divides 0062H by 10.",
                  "vars": "AX=0062H  Ten=0AH"
                },
                {
                  "step": "DIV Ten gives the two digits.",
                  "vars": "AL=09H  AH=08H"
                },
                {
                  "step": "The remainder is saved, and the quotient is printed first.",
                  "vars": "T1=08H  DL=09H -> '9'"
                },
                {
                  "step": "The remainder is printed second.",
                  "vars": "DL=08H -> '8'"
                },
                {
                  "step": "The screen shows the number it was given.",
                  "vars": "screen: 98"
                }
              ]
            }
          ]
        },
        {
          "heading": "The program that prints 1 to 100",
          "define": "The last program of the lecture prints the numbers from 0 to 100, one per line. Its data holds `NUM DW ?`, a four-character buffer `N DB 4 DUP('*'),'$'` and a new-line sequence. The main procedure counts NUM from 0 with `CMP NUM,100` and `JBE Go`, and for each value calls **Get_Num** to write the digits into N and **Print_Num** to print them. The output window on the slide shows the end of the run, from `82**` through `100*`.",
          "explain": "The work is all in Get_Num, which turns a number into characters. It divides by 10 repeatedly, pushing each remainder onto the stack, until the quotient is zero; then it pops them off again, adding 48 to each and storing it in the buffer. The pushes come out in the reverse order, which is exactly what is wanted: the last remainder pushed is the most significant digit, so it is the first character written. The LOOP instruction at the bottom counts with CX, which was incremented once per digit, so it writes exactly as many characters as there were digits. The asterisks in the buffer are never overwritten when the number is short, and the '$' after them stops the print, which is why the window shows `82**` and `100*`.",
          "example": "For NUM = 98, Get_Num divides 98 by 10 to get 9 remainder 8, pushes 8, then divides 9 by 10 to get 0 remainder 9, pushes 9, and stops because the quotient is zero. The pop loop then writes '9' and '8' into the buffer, leaving the two asterisks and the '$' where they were, so Print_Num prints `98**`. For NUM = 100 the same routine pushes 0, then 0, then 1, and the pops write `100`, followed by the one asterisk left over, giving `100*`.",
          "connect": "This program is the one the whole lecture was building towards: it uses the addressing modes to walk the buffer, INC and CMP with a conditional jump to run the loop, DIV and the stack to split the number into digits, and the same three print procedures as the earlier programs. It also answers the question in the comment on `MOV SI,offset N`, since that line could be written `LEA SI,N`.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "Print 1 to 100, lines 1 to 32",
              "code": " 1  .MODEL SMALL\n 2  .STACK 100\n 3  .DATA\n 4  NUM DW ?\n 5  N   DB 4 DUP('*'),'$'\n 6  nl  DB 0dh,0ah, '$'\n 7  .CODE\n 8    MAIN PROC FAR\n 9      MOV AX, @data\n10      MOV DS, AX\n11      MOV ES, AX\n12      MOV NUM, 0\n13    Do:\n14      CMP NUM, 100\n15      JBE Go\n16      JMP Bye\n17    Go:\n18      MOV SI, offset N      ; What is another Way?\n19      MOV AX, NUM\n20      CALL Get_Num\n21      CALL Print_Num\n22      CALL NEW_LINE\n23      INC NUM\n24      JMP Do\n25    Bye:\n26      MOV AX, 4C00H\n27      INT 21H\n28    MAIN ENDP",
              "source": "lecture",
              "sourceNote": "Slide 28, including the comment the slide prints on line 18.",
              "keyPoints": [
                {
                  "code": "CMP NUM,100 / JBE Go",
                  "text": "JBE jumps while NUM is below or equal to 100, so the loop runs for 0 through 100."
                },
                {
                  "code": "MOV SI,offset N",
                  "text": "The buffer address is reloaded every pass, because Get_Num moves SI along it."
                },
                {
                  "code": "INC NUM",
                  "text": "NUM is a word in memory, so the counter is incremented in place."
                },
                {
                  "code": "JMP Do",
                  "text": "The loop has no counted register; it goes back and tests again."
                }
              ],
              "trace": [
                {
                  "step": "The data segment is loaded and the counter set to zero.",
                  "vars": "NUM=0000"
                },
                {
                  "step": "The test is made before the work, so the body runs only while NUM is within range.",
                  "vars": "CMP 0000,0064 -> below or equal"
                },
                {
                  "step": "SI is pointed at the buffer and the number is moved into AX for Get_Num.",
                  "vars": "SI=&N  AX=0000"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "Get_Num: number to digits, through the stack",
              "code": "29    Get_Num PROC NEAR\n30      MOV BX, 10\n31      MOV CX, 0\n32    extract_one_digit:\n33      MOV DX, 0\n34      DIV BX\n35      PUSH DX\n36      INC CX\n37      CMP AX, 0\n38      JNE extract_one_digit\n39    adjust_one_digit:\n40      POP DX\n41      ADD DL, 48\n42      MOV [SI], DL\n43      INC SI\n44      LOOP adjust_one_digit\n45      RET\n46    Get_Num ENDP",
              "source": "lecture",
              "sourceNote": "Slide 29, with the ASCII table printed beside it again.",
              "keyPoints": [
                {
                  "code": "MOV DX,0 before DIV BX",
                  "text": "DIV divides DX:AX by the operand, so DX has to be cleared to divide the number alone."
                },
                {
                  "code": "PUSH DX / INC CX",
                  "text": "Each remainder goes on the stack and the digit count is kept in CX."
                },
                {
                  "code": "CMP AX,0 / JNE extract_one_digit",
                  "text": "Stop when the quotient is zero, which is the same as having no more digits."
                },
                {
                  "code": "POP DX / ADD DL,48",
                  "text": "The remainders come back in reverse, which is the order the digits are printed in."
                },
                {
                  "code": "LOOP adjust_one_digit",
                  "text": "LOOP decrements CX and jumps while it is not zero, so it writes exactly the digits pushed."
                }
              ],
              "trace": [
                {
                  "step": "NUM = 98 is in AX, BX = 10, CX = 0.",
                  "vars": "AX=0062H  BX=000A  CX=0000"
                },
                {
                  "step": "First division: 98 by 10.",
                  "vars": "AX=0009H  DX=0008H"
                },
                {
                  "step": "The remainder is pushed and counted.",
                  "vars": "stack: 0008  CX=0001"
                },
                {
                  "step": "Second division: 9 by 10.",
                  "vars": "AX=0000H  DX=0009H"
                },
                {
                  "step": "The second remainder is pushed and counted; the quotient is now zero, so extraction ends.",
                  "vars": "stack: 0008, 0009  CX=0002"
                },
                {
                  "step": "First pop gives the last remainder, which is the high digit.",
                  "vars": "DX=0009 -> '9'  N[0]='9'"
                },
                {
                  "step": "Second pop gives the low digit.",
                  "vars": "DX=0008 -> '8'  N[1]='8'"
                },
                {
                  "step": "LOOP runs out of count and the routine returns with the buffer written.",
                  "vars": "N='98**$'"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "The printing procedures and the end of the listing",
              "code": "47    NEW_LINE PROC NEAR\n48      LEA DX, nl\n49      MOV AH, 09H\n50      INT 21H\n51      RET\n52    NEW_LINE ENDP\n53\n54    Print_Num PROC NEAR\n55      LEA DX, N\n56      MOV AH, 09H\n57      INT 21H\n58      RET\n59    Print_Num ENDP",
              "source": "lecture",
              "sourceNote": "Slide 30 closes the listing, with the output window beside it showing the tail of the run from 82** to 100*.",
              "trace": [
                {
                  "step": "Print_Num is called after Get_Num has filled the buffer N with the digits of the number.",
                  "vars": "N = '4','*','*','*','$' for the number 4"
                },
                {
                  "step": "LEA DX,N loads the buffer offset and AH = 09H prints it up to the '$'.",
                  "vars": "DX = offset N  ·  AH = 09H"
                },
                {
                  "step": "NEW_LINE is then called, which prints the two characters in nl.",
                  "vars": "nl = 0Dh,0Ah,'$'"
                },
                {
                  "step": "MAIN increments NUM and jumps back to Do, so the same three calls repeat for the next number.",
                  "vars": "NUM = NUM + 1"
                }
              ]
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "MOV",
          "definition": "The data transfer instruction: `[label: ] MOV R/M, R/M/I` moves data from the address of the second operand to the address of the first. The two operands must agree in size, and memory to memory is not allowed."
        },
        {
          "term": "MOVSX / MOVZX",
          "definition": "The two 80386 and later instructions that solve the size problem: MOVSX copies a smaller operand into a larger one and fills the new high bits with copies of the sign bit, while MOVZX fills them with zeros. Form: `[label: ] MOVSX/MOVZX R/M, R/M/I`."
        },
        {
          "term": "XCHG",
          "definition": "The swap instruction, `[label: ] XCHG R/M, R/M`: the two operands exchange contents. Only one of them may be memory."
        },
        {
          "term": "LEA",
          "definition": "Load effective address, `[label: ] LEA R, M`: puts the offset address of a memory operand into a register instead of the data at that address. Used with BX, DI and SI in this lecture's examples."
        },
        {
          "term": "OFFSET",
          "definition": "The assembler operator that returns the offset of a label, as in `MOV BX,OFFSET DATA`. The slide prints it as the alternative to LEA for loading an offset address; OFFSET is resolved by the assembler, LEA by the processor."
        },
        {
          "term": "INC / DEC",
          "definition": "The single-operand instructions that add or subtract 1, `[label: ] INC/DEC R/M`. OF, SF and ZF are affected, and conditional jumps may test them, which is what makes DEC CX with JNZ a countdown loop."
        },
        {
          "term": "ADD / SUB",
          "definition": "The two-operand arithmetic instructions, `[label: ] ADD/SUB R/M, R/M/I`. AF, CF, PF, OF, SF and ZF are affected, and the result replaces the destination."
        },
        {
          "term": "DIV",
          "definition": "Unsigned divide, written `DIV REG` or `DIV memory`. With a byte operand, AL gets AX divided by the operand and AH gets the remainder; with a word operand, AX gets DX:AX divided by the operand and DX gets the remainder."
        },
        {
          "term": "INT / IRET",
          "definition": "The program interrupt and its return. INT pushes the flags, clears the interrupt and trap flags, pushes CS and IP, and performs the operation; IRET pops the registers off the stack and returns to the instruction after the INT."
        },
        {
          "term": "Register addressing",
          "definition": "The (R,R) mode, where both operands are registers. The slide calls it the fastest type of operation because there is no reference to memory."
        },
        {
          "term": "Immediate addressing",
          "definition": "The mode where the second operand is a constant held in the instruction. The destination, the first operand, defines the length of the data."
        },
        {
          "term": "Direct memory addressing",
          "definition": "The mode where one operand is a register and the other is a memory location named in the instruction. MOVS and CMPS are the only two instructions that allow both operands to address memory directly."
        },
        {
          "term": "Direct-offset addressing",
          "definition": "A named address plus a constant, as in `Byte_TABEL[2]` or `Byte_TABEL+2`, which the assembler treats as the same expression. The offset counts bytes, not entries."
        },
        {
          "term": "Indirect memory addressing",
          "definition": "The mode where a register holds the address, written with brackets: `[BX]`. The registers allowed are BX, BP, DI and SI, and the segment pairs are DS:BX, DS:SI, DS:DI and SS:BP."
        },
        {
          "term": "Base displacement addressing",
          "definition": "A base register, one of BX, BP, DI or SI, added to a displacement that is a number or an offset value, to form the effective address: `[BX+2]`, `[DI+12]`, `Byte_TBL[SI]`."
        },
        {
          "term": "Base-index addressing",
          "definition": "Two of BX, BP, DI and SI added to each other, as in `[BX+SI]` or `[BX+DI]`. With a displacement as well, as in `[BX+SI+10]` or `10[BX+SI]`, it is base-index with displacement."
        },
        {
          "term": "Segment override prefix",
          "definition": "A one-byte prefix, 26H for ES, that the assembler inserts immediately before an instruction so that it uses a segment other than the default. Written as `ES: [BX]` in the operand or `ES: MOV ...` in front of the line."
        },
        {
          "term": "NEAR and FAR addresses",
          "definition": "A NEAR address is only the 16-bit offset, and the instruction assumes DS for data and CS for instructions. A FAR address is segment:offset and can reach the current segment or another one."
        },
        {
          "term": "Effective address",
          "definition": "The address the processor actually uses, formed from the addressing mode: a register, a constant, a name, or some combination of them added together."
        }
      ],
      "oral": [
        {
          "concept": "Why the operands of MOV must be the same size, and what the six rejected lines have in common.",
          "answer": "Because the instruction has no way to say how much to move if the two ends disagree: the size comes from the operands, so a byte destination and a word source leave the processor with two different answers. The six rejected lines fail for three reasons. `MOV DL,WORD_VAL` and `MOV CX,BYTE_VAL` break the size rule. `MOV WORD_VAL,EBX` breaks it in a second way, since EBX is a 32-bit register on a processor whose example is 16-bit. `MOV BYTE_VAL2,BYTE_VAL1` breaks the memory-to-memory rule, which the slide words as the destination and source both addressing memory. `MOV ES,225` and `MOV ES,DS` are about the segment registers, which cannot take a constant and cannot be copied one from another."
        },
        {
          "concept": "What LEA does that MOV cannot, and why a loop needs it.",
          "answer": "LEA puts an address in a register; MOV puts data in a register. `LEA BX,DATA` leaves BX holding the offset of DATA, while `MOV BX,DATA` would leave BX holding the first word stored there. A loop needs an address in a register because that is the only way one instruction can reach a different byte on each pass: with BX holding an address, `MOV AL,[BX]` reads whatever BX points at now, and INC BX moves to the next byte. The slide also shows `MOV BX,OFFSET DATA`, which produces the same number, but there the assembler does the work at assembly time rather than the processor at run time."
        },
        {
          "concept": "How DIV reports its answer, and how that is used to test a number for odd or even.",
          "answer": "DIV reports two results: the quotient and the remainder, in two registers. With a byte operand it divides AX and leaves the quotient in AL and the remainder in AH; with a word operand it divides DX:AX and leaves the quotient in AX and the remainder in DX. The slide's example divides 203 by 4 and gets AL = 50 and AH = 3, which is 203 = 4 times 50 plus 3. That remainder is why the ODD_EVEN program works: divide by 2 and the remainder in AH is the last bit of the number, so `CMP AH,0` followed by `JNE` tests parity with no other instruction."
        },
        {
          "concept": "Why the copy loop in Sara2.asm needs two pointers and a counter, and what ends the loop.",
          "answer": "It needs two pointers because MOV cannot copy memory to memory, so a byte has to travel through AL: SI holds the address it comes from and DI the address it goes to, and both are stepped with INC. It needs the counter because nothing in the data says where the string ends: the string is twelve characters with no terminator of its own, so CX holds 12 and `DEC CX` counts down. `JNZ A20` reads the ZF that DEC has just set, so the loop ends on the pass where CX reaches zero. The '$' in DATA2 is a different kind of ending: it is there for INT 21H with AH = 09H, which prints up to the first '$', not for the loop."
        },
        {
          "concept": "What happens on an INT, in the order the slide gives, and why the order matters.",
          "answer": "INT pushes the flag register, clears the interrupt and trap flags, pushes CS, pushes IP, and performs the required operation. IRET reverses it: it pops IP, then CS, then the flags, and the restored CS:IP returns to the instruction immediately following the INT. The order matters because a stack returns what it was given in reverse, so the flags go on first in order to come off last, after the address is back. Clearing the interrupt and trap flags is what keeps the operation from being interrupted in the middle of a job that has to finish."
        },
        {
          "concept": "The addressing modes of the lecture, and how the register is paired with a segment in each.",
          "answer": "Register addressing uses registers only. Immediate addressing puts the constant in the instruction. Direct memory addressing names the variable, and direct-offset adds a constant to the name. Indirect memory addressing puts the address in a register, written in brackets. Base displacement adds a constant to that register, base-index adds two registers, and base-index with displacement adds two registers and a constant. In the register-based modes the segment is decided by the register and not by the programmer: BX, SI and DI address the data segment and BP addresses the stack segment, which is the slide's four pairs DS:BX, DS:SI, DS:DI and SS:BP. A segment override prefix, 26H for ES, breaks that rule for one instruction."
        },
        {
          "concept": "How Get_Num turns a number into characters, and why the stack is the right place for the digits.",
          "answer": "It divides by 10 again and again. Each DIV gives a remainder, which is one decimal digit, and the remainders come out lowest digit first, so writing them as they arrive would print the number backwards. Pushing them onto the stack solves that: the last digit pushed is the highest, so popping gives the digits in the order they are printed. CX counts the pushes, and LOOP at the bottom runs exactly that many times, so the routine writes the right number of characters. The buffer is filled with asterisks and terminated with a '$', which is why a two-digit number prints as `98**` and 100 prints as `100*`."
        }
      ],
      "professorQuestions": [],
      "professorNote": "The slide set for this lecture ends with the program that prints 1 to 100 and has no question slide, so there is nothing here quoted from the professor. The two questions printed on the INC/DEC slide, `INC FFH?` and `DEC 00H?`, are answered in that section above.",
      "needsChecking": [
        {
          "text": "The slide headed 8086 Instruction Set is a screenshot of a web page (electronics.dit.ie, titled Complete 8086 instruction set) showing a list of instruction names as links. Nothing on it is readable as content beyond the names, and the lecture does not return to it, so it may be a reference for private study rather than something to learn from the slides.",
          "where": "Slide 12"
        },
        {
          "text": "The DIV example ends with `RET` although no procedure surrounds it, and the slide's flag box lists C Z S O P A as if DIV set them. The example reads as a fragment of a procedure rather than a complete program.",
          "where": "Slide 13"
        },
        {
          "text": "The six-error slide includes `MOV ES,225` and `MOV ES,DS` among the illegal moves, which is consistent with the slide's purpose, but the slide does not say what is wrong with each line, so the reasons given above are mine.",
          "where": "Slide 5"
        },
        {
          "text": "On the indirect addressing slide, `MOV BYTE PTR [DI],25` and `ADD [BP],CL` use DI and BP without any earlier line giving them an address, and the same is true of BX in `MOV [BX],CL` beyond the LEA on the line above. They are examples of form, not a runnable sequence.",
          "where": "Slide 17"
        },
        {
          "text": "The arithmetic slide prints `ADD EBX,WORDD`, which mixes a 32-bit register with a word declared as `DW`. By the same size rule the lecture applies to MOV, the assembler would reject that line or need an explicit size, and the slide does not comment on it.",
          "where": "Slide 10"
        },
        {
          "text": "The INC/DEC slide names OF, SF and ZF as the flags affected but says nothing about CF, PF or AF. The statement above that INC and DEC leave CF alone comes from the instruction's behaviour, not from the slide.",
          "where": "Slide 9"
        },
        {
          "text": "The slide headed Register Addressing prints three lines, two of which reach memory (`MOV DX,WORD_MEM` and `MOV WORD_MEM,CX`), so only `MOV AX,DX` actually demonstrates the mode being described.",
          "where": "Slide 12"
        },
        {
          "text": "The ODD_EVEN program prints the typed character because INT 21H with AH = 01H echoes it, then calls NEW_LINE, so the input appears on its own line in the output window. The program also never clears AH before `DIV BL`, so AX holds whatever the read left in its top half; dividing by 2 makes the remainder the last bit of the character either way, which is why the parity test still answers correctly.",
          "where": "Slides 22 to 24"
        },
        {
          "text": "The program that prints 1 to 100 is titled as printing from 1, but NUM starts at 0 and the test is `JBE 100`, so 0 is printed first. The asterisks left in the buffer are printed along with the digits, which the slide's own output window shows.",
          "where": "Slides 28 to 30"
        },
        {
          "text": "The lecture is filed as 2021 but its cover reads First Semester 2020-2021, the same year-label pattern as the other files in the folder. The lecture number in the filename is what fixes its place in the order.",
          "where": "Cover slide"
        },
        {
          "text": "Two spellings on the slides are kept as printed: `Hellow World` in the first program's data and title, and `TABEL` with one L in the direct-offset declarations.",
          "where": "Slides 11 and 16"
        }
      ],
      "recap": [
        "MOV moves data from the second operand's address to the first's, both operands must agree in size, and memory to memory is not allowed; MOVSX and MOVZX exist from the 80386 on to solve the size problem.",
        "XCHG swaps two operands and allows only one of them to be memory; LEA loads an offset address rather than the data at it, which is what makes indirect addressing and loops possible.",
        "INC and DEC change an operand by 1 and affect OF, SF and ZF, which is why DEC with JNZ is the countdown loop; ADD and SUB affect six flags, covering both the signed and the unsigned view of the result.",
        "DIV is unsigned and reports two answers, a quotient and a remainder, in two registers: AL and AH for a byte operand, AX and DX for a word operand.",
        "INT saves the flags, CS and IP, performs the operation and returns through IRET to the instruction after the INT; the three programs in this lecture use it to print, to read and to exit.",
        "There are seven addressing modes to recognise in code: register, immediate, direct memory, direct-offset, indirect, base displacement, base index, and base index with displacement.",
        "In the register-based modes the segment is fixed by the register, BX, SI and DI using DS and BP using SS, and the segment override prefix 26H changes it for one instruction.",
        "A NEAR address is an offset alone and assumes DS and CS; a FAR address is segment:offset and can reach another segment."
      ]
    },
    {
      "title": "Short, Near and Far Jumps, Loops and Procedures",
      "summary": "How far a jump can reach: short, near and far addresses and which instructions may use them. Then LOOP and its LOOPE and LOOPNE variants, CMP and the conditional jumps with the flags each one tests, CALL and RET with the stack it uses, and the two ways of passing parameters to a procedure, by value and by reference.",
      "bigPicture": "Lecture 6 gave you the instructions that move and change data. This lecture is about the instructions that change where the program is running: jumps, loops, calls and returns. Its first half is about distance, because a jump that is a byte long cannot reach as far as one that is two bytes long, and the slides work through what each instruction may reach. Its second half is about procedures, and the interesting part is the stack: a call puts a return address there, a procedure with parameters finds them at fixed offsets from BP, and the same stack carries the saved registers a procedure is expected to leave alone.",
      "sections": [
        {
          "heading": "Short, near and far addresses",
          "define": "The slide gives three address sizes. A **short address** is limited to a distance of -128 (80H) to 127 (7FH), is **1 byte long**, and stays in the same segment. A **NEAR address** is limited to -32768 (8000H) to 32767 (7FFFH), is **2 bytes long**, and also stays in the same segment. A **FAR address** is **4 bytes long** and reaches another segment.",
          "explain": "The size of the address is the whole subject. A jump instruction carries the distance to jump as a number in the instruction, so the number of bytes the instruction spends on that number decides how far it can go: one byte holds 256 values, which covers -128 to +127, and two bytes hold 65536 values, which covers -32768 to +32767. Both of those are distances inside the current segment, so the jump does not need to say which segment; a far jump has to say both where and in which segment, which is why it takes four bytes.",
          "example": "The two example slides list the encodings. For a short address, 7FH is 127, 00H is 0, FFH is the two's complement of -1, FEH is -2, and 80H is -128, so the one byte covers the range from 127 down to -128. For a near address the same pattern runs over two bytes: 7FFFH is 32767, 0000H is 0, FFFFH is -1, and 8000H is -32768. The top bit is the sign, so the range is split evenly either side of zero.",
          "connect": "This is the same arithmetic as the signed and unsigned ranges from Lecture 1, now with a consequence: the assembler has to know which size of jump you mean, and if the target is too far away for the size you chose it reports an error rather than silently jumping to the wrong place.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Kind",
                "Distance",
                "Bytes",
                "Segment"
              ],
              "rows": [
                [
                  "SHORT",
                  "-128 (80H) to 127 (7FH)",
                  "1",
                  "same segment"
                ],
                [
                  "NEAR",
                  "-32768 (8000H) to 32767 (7FFFH)",
                  "2",
                  "same segment"
                ],
                [
                  "FAR",
                  "anywhere in another segment",
                  "4",
                  "another segment"
                ]
              ],
              "caption": "The three address sizes as the slide states them.",
              "source": "lecture",
              "sourceNote": "Slide 2."
            },
            {
              "type": "figure",
              "caption": "The two signed ranges, drawn around zero, and the far address that has to name its segment.",
              "source": "lecture",
              "svg": "<svg viewBox='0 0 640 220' role='img' aria-label='short, near and far address ranges'><text x='20' y='26' font-size='12' fill='var(--accent)'>SHORT, 1 byte</text><line x1='20' y1='52' x2='300' y2='52' stroke='var(--ink)'/><line x1='160' y1='44' x2='160' y2='60' stroke='var(--ink)'/><text x='160' y='40' font-size='10' text-anchor='middle' fill='var(--ink)'>0</text><text x='28' y='72' font-size='11' fill='var(--ink)'>-128 (80H)</text><text x='240' y='72' font-size='11' fill='var(--ink)'>127 (7FH)</text><text x='20' y='106' font-size='12' fill='var(--accent)'>NEAR, 2 bytes</text><line x1='20' y1='132' x2='440' y2='132' stroke='var(--ink)'/><line x1='230' y1='124' x2='230' y2='140' stroke='var(--ink)'/><text x='230' y='120' font-size='10' text-anchor='middle' fill='var(--ink)'>0</text><text x='28' y='152' font-size='11' fill='var(--ink)'>-32768 (8000H)</text><text x='370' y='152' font-size='11' fill='var(--ink)'>32767 (7FFFH)</text><text x='20' y='186' font-size='12' fill='var(--accent)'>FAR, 4 bytes</text><rect x='20' y='194' width='90' height='22' fill='var(--surface-2)' stroke='var(--accent)'/><text x='65' y='209' font-size='11' text-anchor='middle' fill='var(--ink)'>segment</text><rect x='112' y='194' width='90' height='22' fill='none' stroke='var(--accent)'/><text x='157' y='209' font-size='11' text-anchor='middle' fill='var(--ink)'>offset</text><text x='220' y='209' font-size='11' fill='var(--ink)'>both halves, so it can leave the segment</text></svg>"
            }
          ]
        },
        {
          "heading": "Which instruction can reach how far",
          "define": "The next slide puts four instructions against the three address sizes. **JMP** can be short, near or far. **Jnnn**, the conditional jump, can be short or near, with the near form marked **( .386+ )**, and cannot be far. **LOOP** can be short and nothing else. **CALL** cannot be short at all, marked **N/A**, and can be near or far.",
          "explain": "Read the table as a list of what each instruction has room for. A conditional jump needs to carry both the condition and the distance, and on the 8086 that leaves only a byte for the distance; from the 386 on there is a near form as well. LOOP has no near form on any of these processors, so a loop body that is longer than a short jump can reach has to be written as a jump to a jump. CALL is never short because a call has to be able to reach a procedure anywhere in the segment or outside it.",
          "example": "A loop whose body runs past 127 bytes cannot be closed with `LOOP label` on the 8086: the assembler will reject the jump as out of range. The usual fix is to put the backward jump to a nearby label and have that label jump the rest of the way, which is why the table's LOOP row has a single yes.",
          "connect": "The next section shows the two directions a jump can go, and the LOOP and conditional-jump sections that follow are all short jumps, which is why they are the ones you meet inside small loop bodies.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Instruction",
                "SHORT",
                "NEAR",
                "FAR"
              ],
              "rows": [
                [
                  "JMP",
                  "yes",
                  "yes",
                  "yes"
                ],
                [
                  "Jnnn",
                  "yes",
                  "yes (.386+)",
                  "no"
                ],
                [
                  "LOOP",
                  "yes",
                  "no",
                  "no"
                ],
                [
                  "CALL",
                  "N/A",
                  "yes",
                  "yes"
                ]
              ],
              "caption": "The reach of each control instruction, from the slide.",
              "source": "lecture",
              "sourceNote": "Slide 6, with the table's own capitalisation tidied."
            }
          ]
        },
        {
          "heading": "Backward and forward jumps",
          "define": "The slide shows the same jump in two positions. When the label is above the jump, as in `L10:` followed by `JMP L10`, the jump goes backwards. When the label is below it, as in `JMP L10` followed by `L10:`, the jump goes forwards.",
          "explain": "The direction matters to the assembler, not to the processor. A backward jump to a label it has already seen can be encoded on the first pass, because the distance is known. A forward jump refers to a label the assembler has not reached yet, so it has to leave the distance to be filled in on the second pass, which is exactly the symbol table and two-pass machinery from Lecture 5. In the source, the only difference is whether the label comes before or after the jump.",
          "example": "A loop is a backward jump: the label is at the top of the body and the jump at the bottom goes back to it. An if-then-else is a forward jump: the jump skips over the branch that is not taken, and the label it jumps to sits after that branch, which is the shape of the ODD_EVEN program in Lecture 6.",
          "connect": "The next three sections are all backward jumps in loops, and the conditional-jump tables after them are the forward ones that make decisions.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The slide's two panels: the label above the jump, and the label below it.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-07/fig-02.png\" alt=\"Two jump panels: a label L10 above a JMP L10 marked as a backward jump, and a label L10 below a JMP L10 marked as a forward jump\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "LOOP and its two conditional variants",
          "define": "**LOOPE/LOOPZ** (loop while equal, or loop while zero) continues looping as long as CX is not zero **and** the zero condition is set, and it implicitly decrements CX by 1. The slide restates it as **LOOPZ/LOOPE Loop While CX > 0 and ZF = 1**. **LOOPNE/LOOPNZ** (loop while not equal, or not zero) continues as long as CX is not zero and the zero condition is not set: **LOOPNZ/LOOPNE Loop While CX > 0 and ZF = 0**.",
          "explain": "All three of these instructions do two things per execution: they decrement CX, and then they test. Plain LOOP tests only CX, so it runs a fixed number of times. LOOPE adds a second test on ZF, so it runs until either the count runs out or a comparison stops matching, which is what you want when searching a table for a value that may not be there. LOOPNE is the same with the test inverted, which is the shape of a search that keeps going while the bytes differ. Both variants leave the loop on the first execution where either condition fails, so the count running out is not the only way out.",
          "example": "Comparing two strings byte by byte: `CMP [SI],[DI]` sets ZF when the bytes are equal, and `LOOPE next` keeps going while they are equal and CX is not zero, so the loop stops at the first difference. `LOOPNE next` does the opposite and stops at the first match. In both cases CX is decremented before the test, so a count of 10 means at most 10 iterations.",
          "connect": "Lecture 6's programs used plain LOOP to write as many digits as there were pushes, and the same instruction appears here with a flag test added. The CMP that supplies that flag is the next section.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Instruction",
                "Decrements CX",
                "Continues while",
                "Use"
              ],
              "rows": [
                [
                  "LOOP",
                  "yes",
                  "CX is not zero",
                  "a count of known length"
                ],
                [
                  "LOOPE / LOOPZ",
                  "yes",
                  "CX is not zero and ZF = 1",
                  "keep going while the bytes match"
                ],
                [
                  "LOOPNE / LOOPNZ",
                  "yes",
                  "CX is not zero and ZF = 0",
                  "keep going while the bytes differ"
                ]
              ],
              "caption": "The three loop instructions side by side.",
              "source": "interpretation",
              "sourceNote": "The slide defines LOOPE/LOOPZ and LOOPNE/LOOPNZ; plain LOOP is added for comparison from the countdown loop in Lecture 6."
            }
          ]
        },
        {
          "heading": "CMP: the comparison that stores nothing",
          "define": "**CMP** compares two operands. The slide gives the form `[label: ] CMP R/M, R/M/I`, says that only numeric data should be compared, that **CMPS** is the instruction for comparing strings, and that the result affects **AF, CF, OF, PF, SF and ZF**. Its example is `CMP DX,00` followed by `JE L10`.",
          "explain": "CMP works by subtraction and then throws the answer away. It performs the first operand minus the second, sets the flags exactly as SUB would, and leaves both operands as they were. That is why the slide spends its second page on the flags rather than on the result: ZF comes on when the two operands are equal, because their difference is zero; SF comes on when the difference is negative; and CF comes on when a borrow was needed, which is the unsigned way of saying the first operand is smaller than the second. A conditional jump then reads whichever of those flags answers the question you asked.",
          "example": "`CMP DX,00` subtracts zero from DX. If DX holds zero the result is zero, ZF is set, and `JE L10` jumps. If DX holds anything else, ZF is clear and the jump is not taken. Nothing is stored, so DX is unchanged either way, which is what lets the same value be compared several times in a row.",
          "connect": "CMP is the partner of every conditional jump in the next three sections. The ODD_EVEN program from Lecture 6 used CMP on AH for the same reason: the flags are the answer, and the value stays where it was.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's CMP example",
              "code": "CMP DX, 00\nJE L10\n\nL10:",
              "source": "lecture",
              "sourceNote": "Slide 9, with the editor's line numbers 2 to 6 around it.",
              "trace": [
                {
                  "step": "CMP DX,00 subtracts 0 from DX and stores nothing; only the flags change.",
                  "vars": "DX unchanged"
                },
                {
                  "step": "If DX was 0 the difference is 0, so ZF = 1.",
                  "vars": "ZF = 1"
                },
                {
                  "step": "JE L10 tests ZF and jumps when it is set, so the jump is taken.",
                  "vars": "IP = address of L10"
                },
                {
                  "step": "If DX was not 0 the difference is not 0, so ZF = 0 and JE falls through to the next instruction.",
                  "vars": "ZF = 0  ·  no jump"
                }
              ]
            },
            {
              "type": "table",
              "head": [
                "Flag",
                "Set when",
                "In words"
              ],
              "rows": [
                [
                  "ZF",
                  "the difference is zero",
                  "the two operands are equal"
                ],
                [
                  "SF",
                  "the difference is negative",
                  "the first operand is the smaller, signed"
                ],
                [
                  "CF",
                  "a borrow was needed",
                  "the first operand is smaller, unsigned"
                ]
              ],
              "caption": "The three flags the slide's second CMP page explains, which the conditional jumps read.",
              "source": "lecture",
              "sourceNote": "Slide 10, which lists ZF, SF and CF; the slide's first page adds AF, OF and PF to the affected set."
            }
          ]
        },
        {
          "heading": "Conditional jumps on unsigned data",
          "define": "The slide gives six jumps for unsigned comparisons, each with the flags it tests: **JE/JZ** (jump equal or jump zero) tests **ZF**; **JNE/JNZ** (jump not equal or not zero) tests **ZF**; **JA/JNBE** (jump above, or not below or equal) tests **CF and ZF**; **JAE/JNB** (jump above or equal, or not below) tests **CF**; **JB/JNAE** (jump below, or not above or equal) tests **CF**; and **JBE/JNA** (jump below or equal, or not above) tests **CF and ZF**.",
          "explain": "Above and below are the words for unsigned comparison, and the flags they use are the ones an unsigned subtraction produces: CF for a borrow and ZF for equality. Two names for each jump is not a choice, it is the same instruction described from both sides, so JA and JNBE are one opcode. The pairs are worth reading as sentences: above means not below and not equal, which is why JA tests CF and ZF together.",
          "example": "`CMP AL,100` then `JA big` jumps when AL is strictly greater than 100 as an unsigned number. The same comparison with `JB small` jumps when AL is less than 100, and `JBE small_or_equal` adds the equality case. If AL held 200, JB would jump because 200 as an unsigned byte is above 100 and no borrow was needed; a signed comparison of the same byte would say the opposite, which is the point of the next table.",
          "connect": "The program that printed 1 to 100 in Lecture 6 used `CMP NUM,100` and `JBE Go`, which is this table's last row. The next section is the same six questions asked about signed data.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Symbol",
                "Description",
                "Flags tested"
              ],
              "rows": [
                [
                  "JE / JZ",
                  "Jump Equal or Jump Zero",
                  "ZF"
                ],
                [
                  "JNE / JNZ",
                  "Jump Not Equal or Jump Not Zero",
                  "ZF"
                ],
                [
                  "JA / JNBE",
                  "Jump Above or Jump Not Below/Equal",
                  "CF, ZF"
                ],
                [
                  "JAE / JNB",
                  "Jump Above/Equal or Jump Not Below",
                  "CF"
                ],
                [
                  "JB / JNAE",
                  "Jump Below or Jump Not Above/Equal",
                  "CF"
                ],
                [
                  "JBE / JNA",
                  "Jump Below/Equal or Jump Not Above",
                  "CF, ZF"
                ]
              ],
              "caption": "Jumps based on unsigned data, as the slide lists them.",
              "source": "lecture",
              "sourceNote": "Slide 11. The slide's JBE row lists AF, CF; CF and ZF is the correct pair for JBE and is flagged in Needs Checking."
            }
          ]
        },
        {
          "heading": "Conditional jumps on signed data",
          "define": "The slide gives the signed set with the same two equality jumps and four ordering jumps: **JE/JZ** tests **ZF**; **JNE/JNZ** tests **ZF**; **JG/JNLE** (jump greater, or not less or equal) tests **OF, SF and ZF**; **JGE/JNL** (jump greater or equal, or not less) tests **OF and SF**; **JL/JNGE** (jump less, or not greater or equal) tests **OF and SF**; and **JLE/JNG** (jump less or equal, or not greater) tests **OF, SF and ZF**.",
          "explain": "Signed comparison needs the overflow flag as well, and that is the only real difference from the previous table. SF on its own would be wrong whenever the subtraction overflowed: subtracting a large negative number from a positive one can give a result whose sign bit says negative while the true answer is positive, and OF is the flag that says the sign bit cannot be trusted. The rule the slides of this kind always come to is that JL tests SF and OF for being different, and JG tests them for being the same, which is why both flags appear in the table.",
          "example": "With AL = 200 and the comparison `CMP AL,100`, the signed reading says 200 is -56, which is less than 100, so `JL` would jump where `JB` would not. The two tables are not in conflict; they answer two different questions about the same bits, and the programmer picks the one that matches how the data is meant to be read.",
          "connect": "Lecture 6's DIV and the two's complement arithmetic of Lecture 1 are the background here: the same byte can be above or below depending on which table you use, and the lecture's point is that the choice belongs to the programmer, not to the processor.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Symbol",
                "Description",
                "Flags tested"
              ],
              "rows": [
                [
                  "JE / JZ",
                  "Jump Equal or Jump Zero",
                  "ZF"
                ],
                [
                  "JNE / JNZ",
                  "Jump Not Equal or Jump Not Zero",
                  "ZF"
                ],
                [
                  "JG / JNLE",
                  "Jump Greater or Jump Not Less/Equal",
                  "OF, SF, ZF"
                ],
                [
                  "JGE / JNL",
                  "Jump Greater/Equal or Jump Not Less",
                  "OF, SF"
                ],
                [
                  "JL / JNGE",
                  "Jump Less or Jump Not Greater/Equal",
                  "OF, SF"
                ],
                [
                  "JLE / JNG",
                  "Jump Less/Equal or Jump Not Greater",
                  "OF, SF, ZF"
                ]
              ],
              "caption": "Jumps based on signed data, as the slide lists them.",
              "source": "lecture",
              "sourceNote": "Slide 12."
            }
          ]
        },
        {
          "heading": "The special arithmetic tests",
          "define": "The last two conditional-jump slides collect the jumps that test one flag on its own. **JCXZ** (jump if CX is zero) tests **no flag at all**. **JC** (jump carry, the same as JB) and **JNC** (jump no carry) test **CF**. **JO** (jump overflow) and **JNO** test **OF**. **JP/JPE** (jump parity, or parity even) and **JNP/JPO** (jump no parity, or parity odd) test **PF**. **JS** (jump sign, negative) and **JNS** (jump no sign, positive) test **SF**.",
          "explain": "These are the instructions for asking a single question rather than a comparison. JCXZ is the odd one out because it reads a register and no flag: it is the test for an empty count, and it has to be used before LOOP, since LOOP decrements CX before testing it and would turn a zero count into 65535. The rest are direct readings of one flag, which is why they carry no second name from the comparison tables except JC, which the slide itself identifies as the same as JB.",
          "example": "`JCXZ done` jumps straight out when CX is zero, which is the guard a loop needs if the count can legitimately be zero. `JC carry` after an ADD jumps when the addition carried out of the top bit, which is how a 32-bit addition is built from 16-bit ones. `JS negative` reads the sign of the last result directly.",
          "connect": "These nine jumps and the twelve before them are the whole conditional set for this course, and every decision in the programs of Lecture 6 was one of them. The rest of the lecture leaves flags behind and turns to procedures.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Symbol",
                "Description",
                "Flags tested"
              ],
              "rows": [
                [
                  "JCXZ",
                  "Jump if CX is Zero",
                  "none"
                ],
                [
                  "JC",
                  "Jump Carry (same as JB)",
                  "CF"
                ],
                [
                  "JNC",
                  "Jump No Carry",
                  "CF"
                ],
                [
                  "JO",
                  "Jump Overflow",
                  "OF"
                ],
                [
                  "JNO",
                  "Jump No Overflow",
                  "OF"
                ],
                [
                  "JP / JPE",
                  "Jump Parity or Jump Parity Even",
                  "PF"
                ],
                [
                  "JNP / JPO",
                  "Jump No Parity or Jump Parity Odd",
                  "PF"
                ],
                [
                  "JS",
                  "Jump Sign (negative)",
                  "SF"
                ],
                [
                  "JNS",
                  "Jump No Sign (positive)",
                  "SF"
                ]
              ],
              "caption": "The special arithmetic tests, from the slide's last two conditional-jump pages.",
              "source": "lecture",
              "sourceNote": "Slides 13 and 14, joined into one table."
            }
          ]
        },
        {
          "heading": "CALL and RET",
          "define": "**CALL** transfers control to a called procedure. The slide writes the two forms as `[label: ] CALL Proc-name` and `[label: ] RET[n] [immediate]`, and explains that **RET** returns from the called procedure, that **RETN** is the return for a near procedure and **RETF** the return for a far one.",
          "explain": "A call is a jump that remembers where it came from. The processor saves the address of the instruction after the CALL and then jumps, so the procedure does not need to know who called it or where to go back to. RET is the other half: it takes that address off the stack and jumps to it. RETN and RETF say how much of an address to expect, which is the NEAR and FAR distinction from the last lecture carried over to procedures: a near procedure returns with an offset, a far one with a segment as well.",
          "example": "In the program on the next slide, `CALL B10` sits at offset 0000 and the next instruction, `MOV AH,4CH`, is at 0003. The call pushes 0003 and jumps to B10 at 0008. Inside B10, `CALL C10` pushes 000B, which is the address of B10's own `RET`, and jumps to C10 at 000C. C10's `RET` goes back to 000B, B10's `RET` goes back to 0003, and the main program continues from there. Two calls, two returns, and the addresses come back in the reverse order they went on.",
          "connect": "This is the stack discipline the INT instruction used in Lecture 6, without the flags. The rest of this lecture is about what else goes on the stack around a call, because that is where parameters and saved registers live.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The two forms on the slide",
              "code": "[label: ] CALL  Proc-name\n[label: ] RET[n]  [immediate]",
              "source": "lecture",
              "sourceNote": "Slide 15, with the slide's bullets: CALL transfers control to the called procedure, RET returns, RETN for near, RETF for far."
            }
          ]
        },
        {
          "heading": "The nested-call program, with its offsets",
          "define": "The next slide prints a complete program with the offset of every instruction beside it. `Main PROC FAR` is at **0000** and its `CALL B10` is at **0000**; `MOV AH,4CH` is at **0003** and `INT21H` at **0006**; `B10 PROC NEAR` is at **0008** and its `CALL C10` is also at **0008**; B10's `RET` is at **000B**; `C10 PROC NEAR` is at **000C** and its `RET` at **000D**. Beside the listing the slide puts a short C# program that prints `I am being Called from Program.cs`.",
          "explain": "The offsets are the point of the slide. Every instruction's size is visible in them: `CALL B10` takes three bytes, because the next instruction starts at 0003; `MOV AH,4CH` takes two bytes, taking the address from 0003 to 0005; `INT21H` takes two, reaching 0007, and B10's `PROC NEAR` line costs nothing because it is a directive rather than an instruction. Reading the numbers down the left is the same exercise as the machine-code lecture that follows, done backwards.",
          "example": "Follow one call. `CALL B10` at 0000 pushes the address of the next instruction, 0003, and jumps to 0008. B10 runs its `CALL C10` at 0008, which pushes 000B and jumps to 000C. C10's `RET` at 000D pops 000B and returns there, B10's `RET` at 000B pops 0003 and returns there, and `MOV AH,4CH` runs, followed by the DOS call that ends the program.",
          "connect": "The C# panel is the same idea in a language the class already knows: a method calls another method and the runtime remembers where to come back to. The assembly version makes that remembering visible, which is what the stack slides that follow are about.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's nested-call program, with the offsets printed beside it",
              "code": ";off  source\n0000  .CODE\n0000  Main  PROC FAR\n0000        CALL B10\n0003\n0003        MOV AH, 4CH\n0006        INT21H\n      Main  ENDP\n0008\n0008  B10   PROC NEAR\n0008        CALL C10\n000B\n000B        RET\n      B10   ENDP\n000C\n000C  C10   PROC NEAR\n000D        RET\n      C10   ENDP\n      END Main",
              "source": "lecture",
              "sourceNote": "Slide 16, with the offsets moved into a column of their own. The slide prints INT21H without a space.",
              "keyPoints": [
                {
                  "code": "CALL B10 at 0000",
                  "text": "Three bytes long, because the next instruction is at 0003."
                },
                {
                  "code": "MOV AH,4CH at 0003",
                  "text": "Two bytes, and the address after it is 0006, which the call will return to."
                },
                {
                  "code": "CALL C10 at 0008",
                  "text": "The second call, three bytes, returning to 000B."
                },
                {
                  "code": "RET at 000B and at 000D",
                  "text": "Two returns, one per call, in the reverse order of the calls."
                }
              ],
              "trace": [
                {
                  "step": "Main starts at 0000 and the first call is the first instruction.",
                  "vars": "IP=0000"
                },
                {
                  "step": "CALL B10 pushes the return address and jumps.",
                  "vars": "stack: 0003  IP=0008"
                },
                {
                  "step": "B10's first instruction is another call.",
                  "vars": "stack: 0003, 000B  IP=000C"
                },
                {
                  "step": "C10's RET pops the top address and returns.",
                  "vars": "IP=000B  stack: 0003"
                },
                {
                  "step": "B10's RET pops the remaining address and returns to Main.",
                  "vars": "IP=0003  stack: empty"
                },
                {
                  "step": "Main continues with the DOS exit.",
                  "vars": "AH=4CH, then INT 21H"
                }
              ]
            }
          ]
        },
        {
          "heading": "What a CALL does to the stack",
          "define": "The next five slides trace the same program through the stack. The program begins with `.STACK 64`, so the stack pointer starts at **SP = 64 = 0040H**, and each call decrements SP by 2. The slide works the first one out on screen: `0040 - 0002 = 3E`, so SP becomes **003EH** and the return address is stored at 003E. The stack picture then shows **003E holding 0003** and **003C holding 000B**.",
          "explain": "This is the mechanism behind the previous section. A call pushes a word, so the stack pointer moves down by two bytes and the return address sits at the new address. A second call pushes another word at the next address down, which is why the second return address is at 003C and why the returns come back in the opposite order. The slide's arrows do the rest: they point from each CALL into the procedure, from each procedure to the stack entry that will bring it home, and from each RET to the entry it pops.",
          "example": "Start with SP = 0040H. `CALL B10` stores 0003 at 003E and leaves SP = 003EH. `CALL C10` stores 000B at 003C and would leave SP = 003CH. C10's `RET` pops 000B, so SP returns to 003EH; B10's `RET` pops 0003, so SP returns to 0040H, which is where it started. The stack is empty again at the end because the calls and the returns balance.",
          "connect": "The next section puts something else on the stack beside the return address, and the offsets from BP only make sense once this picture is clear: BP will point at the saved BP value, the return address sits at BP+2, and the first parameter at BP+4.",
          "blocks": [
            {
              "type": "figure",
              "caption": "The stack as the slide draws it: the two return addresses, SP after the first push, and the arithmetic on the slide.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-07/fig-03.png\" alt=\"The stack as the slide draws it: code at 0000 to 000D with Main PROC FAR, CALL B10 and CALL C10, SP=003EH, the stack at 003E and 003C, and the return addresses 0008, 000B, 000C and 000D\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "Passing parameters by value",
          "define": "**Passing by value** gives the procedure the data itself. The slide shows it twice. In the first version the values travel in registers: `MOV AX,MULTIPLICAND`, `MOV BX,MULTIPLIER`, `CALL M3MULT`, and the procedure is `MUL BX` followed by `RET`. In the second version they travel on the stack: `PUSH MULTIPLICAND`, `PUSH MULTIPLIER`, `CALL M3MULT`, and the procedure reads them back with `MOV AX,[BP+6]` and `MUL WORD PTR [BP+4]`, having first done `PUSH BP` and `MOV BP,SP`, and returning with `POP BP` and `RET 4`.",
          "explain": "The register version is the shortest and the one to write when there are one or two values. Its weakness is that registers are scarce and a procedure that uses them has to save what it borrows. The stack version costs more instructions but scales: the caller pushes the arguments in order, the call adds the return address on top, and the procedure then finds everything at a fixed distance from BP. `MOV BP,SP` after `PUSH BP` is the trick that makes those distances stable: BP now points at the saved BP value, the return address is at BP+2, the last argument pushed is at BP+4 and the first at BP+6. `RET 4` throws away the two argument words as it returns, which is why the caller does not have to add them back to SP itself.",
          "example": "Follow the stack in the second version. The caller pushes MULTIPLICAND, then MULTIPLIER, then calls, so from BP the order going up is saved BP at BP, return address at BP+2, MULTIPLIER at BP+4, MULTIPLICAND at BP+6. `MOV AX,[BP+6]` loads the multiplicand, `MUL WORD PTR [BP+4]` multiplies it by the multiplier, and the product ends up in DX:AX. Then `POP BP` restores the caller's frame pointer and `RET 4` returns and discards the two arguments.",
          "connect": "The offsets are the same numbers the slide draws beside the stack, and they only work because of the push order: the last thing pushed is the first thing above the return address. The next section keeps the same layout and pushes addresses instead of values.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "By value in registers",
              "code": " 1  MOV AX, MULTIPLICAND\n 2  MOV BX, MULTIPLIER\n 3  CALL M3MULT\n 4\n 5  M3MULT PROC NEAR\n 6        MUL BX\n 7        RET\n 8  M3MULT ENDP",
              "source": "lecture",
              "sourceNote": "Slide 22.",
              "trace": [
                {
                  "step": "The caller loads the two values themselves into registers; suppose MULTIPLICAND = 3 and MULTIPLIER = 4.",
                  "vars": "AX = 3  ·  BX = 4"
                },
                {
                  "step": "CALL M3MULT pushes the return address and jumps to the procedure.",
                  "vars": "stack: return address"
                },
                {
                  "step": "MUL BX multiplies AX by BX and puts the product in DX:AX.",
                  "vars": "DX = 0000H  ·  AX = 000CH (12)"
                },
                {
                  "step": "RET pops the return address and control goes back to the instruction after the CALL.",
                  "vars": "IP restored  ·  AX = 12"
                },
                {
                  "step": "The procedure worked on copies in registers, so the caller's own variables are untouched.",
                  "vars": "MULTIPLICAND = 3  ·  MULTIPLIER = 4"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "By value on the stack, with BP as the frame pointer",
              "code": " 1  PUSH MULTIPLICAND\n 2  PUSH MULTIPLIER\n 3  CALL M3MULT\n 4\n 5  M3MULT PROC NEAR\n 6        PUSH BP\n 7        MOV BP, SP\n 8        MOV AX, [BP+6]\n 9        MUL WORD PTR [BP+4]\n10        POP BP\n11        RET 4\n12  M3MULT ENDP",
              "source": "lecture",
              "sourceNote": "Slide 23, with the slide's stack diagram beside it: MULTIPLICAND at BP+6, MULTIPLIER at BP+4, the return address at BP+2, the BP value at BP.",
              "keyPoints": [
                {
                  "code": "PUSH BP / MOV BP,SP",
                  "text": "Saves the caller's frame pointer and points BP at it, so every argument has a fixed offset."
                },
                {
                  "code": "MOV AX,[BP+6]",
                  "text": "Reads the first argument pushed, which sits furthest up because it went on first."
                },
                {
                  "code": "MUL WORD PTR [BP+4]",
                  "text": "Multiplies AX by the second argument, straight out of the stack; the product lands in DX:AX."
                },
                {
                  "code": "RET 4",
                  "text": "Returns and adds 4 to SP, discarding the two argument words."
                }
              ],
              "trace": [
                {
                  "step": "The caller pushes the multiplicand, then the multiplier.",
                  "vars": "SP down by 2 twice"
                },
                {
                  "step": "CALL pushes the return address.",
                  "vars": "stack top: return address"
                },
                {
                  "step": "PUSH BP saves the old frame pointer and MOV BP,SP makes BP point at it.",
                  "vars": "BP = SP"
                },
                {
                  "step": "The arguments are read at fixed offsets from BP.",
                  "vars": "[BP+6] = multiplicand, [BP+4] = multiplier"
                },
                {
                  "step": "POP BP restores the caller's frame and RET 4 returns, dropping the arguments.",
                  "vars": "SP back to its value before the pushes"
                }
              ]
            }
          ]
        },
        {
          "heading": "Passing parameters by reference",
          "define": "**Passing by reference** gives the procedure the addresses of the data instead of the data. In the register version the caller does `LEA BX,MULTIPLICAND`, `LEA SI,MULTIPLIER`, `CALL M30MULT`, and the procedure does `MOV AX,[BX]` and `MUL WORD PTR [SI]`. In the stack version the caller does `PUSH OFFSET MULTIPLICAND`, `PUSH OFFSET MULTIPLIER`, `CALL M30MULT`, and the procedure reads the two addresses off the stack with `MOV BX,[BP+6]` and `MOV DI,[BP+4]`, then `MOV AX,[BX]` and `MUL WORD PTR [DI]`, returning with `POP BP` and `RET 4`.",
          "explain": "The stack layout is identical to the by-value version; the difference is what the words at BP+4 and BP+6 contain. By value they are the numbers themselves; by reference they are offsets, so the procedure needs a second step to reach the data, which is why the last two versions have one more MOV than the versions above them. The gain is that a reference costs the same two bytes however large the data is, and the procedure can change the caller's data if it wants to, because it is working on the original and not on a copy.",
          "example": "With MULTIPLICAND and MULTIPLIER as words in the data segment, the by-reference stack version pushes their two offsets. `MOV BX,[BP+6]` loads the offset of the multiplicand, `MOV DI,[BP+4]` the offset of the multiplier, and `MOV AX,[BX]` then reads the multiplicand through it. The multiplication itself is the same `MUL` as before, so the only new work is the extra hop through a register holding an address.",
          "connect": "This is the indirect addressing mode of Lecture 6 doing the job it was introduced for, and the same two-step pattern appears whenever a procedure has to work on a string or a table too large to copy onto the stack.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "By reference in registers",
              "code": " 1  LEA BX, MULTIPLICAND\n 2  LEA SI, MULTIPLIER\n 3  CALL M30MULT\n 4\n 5  M30MULT PROC NEAR\n 6        MOV AX, [BX]\n 7        MUL WORD PTR [SI]\n 8        RET\n 9  M30MULT ENDP",
              "source": "lecture",
              "sourceNote": "Slide 24.",
              "trace": [
                {
                  "step": "LEA loads the addresses, not the values; suppose MULTIPLICAND sits at 0100H and MULTIPLIER at 0102H.",
                  "vars": "BX = 0100H  ·  SI = 0102H"
                },
                {
                  "step": "CALL M30MULT pushes the return address and jumps.",
                  "vars": "stack: return address"
                },
                {
                  "step": "MOV AX,[BX] reads the word at the address in BX.",
                  "vars": "AX = 3"
                },
                {
                  "step": "MUL WORD PTR [SI] multiplies by the word at the address in SI.",
                  "vars": "DX = 0000H  ·  AX = 000CH (12)"
                },
                {
                  "step": "RET returns; because the procedure had the addresses, it could also have written back through them.",
                  "vars": "IP restored  ·  AX = 12"
                }
              ]
            },
            {
              "type": "code",
              "lang": "asm",
              "title": "By reference on the stack",
              "code": " 1  PUSH OFFSET MULTIPLICAND\n 2  PUSH OFFSET MULTIPLIER\n 3  CALL M30MULT\n 4  M30MULT PROC NEAR\n 5        PUSH BP\n 6        MOV BP, SP\n 7        MOV BX, [BP+6]\n 8        MOV DI, [BP+4]\n 9        MOV AX, [BX]\n10        MUL WORD PTR [DI]\n11        POP BP\n12        RET 4\n13  M30MULT ENDP",
              "source": "lecture",
              "sourceNote": "Slide 25, with the slide's diagram: Address MULTIPLICAND at BP+6, Address MULTIPLIER at BP+4, return address at BP+2, BP value at BP.",
              "keyPoints": [
                {
                  "code": "PUSH OFFSET MULTIPLICAND",
                  "text": "The assembler supplies the offset as a constant, so what goes on the stack is an address."
                },
                {
                  "code": "MOV BX,[BP+6] / MOV DI,[BP+4]",
                  "text": "The two arguments are read off the stack, and they turn out to be addresses."
                },
                {
                  "code": "MOV AX,[BX] / MUL WORD PTR [DI]",
                  "text": "The second hop: the data is reached through the addresses just loaded."
                }
              ],
              "trace": [
                {
                  "step": "The caller pushes two offsets and calls.",
                  "vars": "stack: offset MULTIPLICAND, offset MULTIPLIER, return address"
                },
                {
                  "step": "The frame is set up.",
                  "vars": "BP = SP"
                },
                {
                  "step": "The two addresses are loaded from the frame.",
                  "vars": "BX = offset MULTIPLICAND, DI = offset MULTIPLIER"
                },
                {
                  "step": "The operands are read through those addresses and multiplied.",
                  "vars": "AX = [BX], product in DX:AX"
                },
                {
                  "step": "The frame is dropped and the arguments discarded.",
                  "vars": "POP BP, RET 4"
                }
              ]
            }
          ]
        },
        {
          "heading": "A common practice for a called procedure",
          "define": "The slide gives a standard opening and closing for a procedure. The opening is `PUSH BP`, `MOV BP,SP`, `PUSHF`, `PUSHA`. The body follows, drawn as two rows of dots. The closing is `POPA`, `POPF`, `POP BP`.",
          "explain": "This is the frame from the previous sections with everything a procedure might disturb saved and restored around the body. PUSH BP and MOV BP,SP give the arguments their fixed offsets. PUSHF saves the flags, so whatever the body does to them does not leak back to the caller. PUSHA saves the eight general registers in one instruction, and POPA brings them back. The closing pops them in the reverse order, which is the rule the whole lecture has been building: whatever you push, you pop in the opposite order, or you return to the wrong address.",
          "example": "A procedure written this way can use AX, BX, CX, DX, SI, DI, BP and the flags without telling the caller, because every one of them is put back before the RET. The cost is nine pushes and pops for a procedure that may not need them, which is why the slide calls it a practice rather than a rule.",
          "connect": "PUSHA and POPA are the only new instructions here, and they are one instruction each for eight pushes. Everything else on the slide is the frame and the discipline from the two parameter sections.",
          "blocks": [
            {
              "type": "code",
              "lang": "asm",
              "title": "The slide's standard prologue and epilogue",
              "code": " 1  PUSH BP\n 2  MOV BP, SP\n 3  PUSHF\n 4  PUSHA\n 5\n 6  . . . . . .\n 7  . . . .\n 8\n 9  POPA\n10  POPF\n11  POP BP",
              "source": "lecture",
              "sourceNote": "Slide 26, with the body left as the slide's rows of dots.",
              "trace": [
                {
                  "step": "PUSH BP saves the caller's frame pointer and SP drops by two.",
                  "vars": "SP = SP − 2"
                },
                {
                  "step": "MOV BP,SP makes BP point at the saved value, which fixes where the arguments and the return address sit.",
                  "vars": "BP = SP  ·  [BP+2] = return address"
                },
                {
                  "step": "PUSHF saves the flags and PUSHA saves the eight general registers, sixteen more bytes.",
                  "vars": "SP = SP − 2 − 16"
                },
                {
                  "step": "The procedure body runs and may use any register and any flag freely.",
                  "vars": "registers and flags changed"
                },
                {
                  "step": "POPA and POPF restore the registers and flags exactly as they were.",
                  "vars": "SP back to its value after MOV BP,SP"
                },
                {
                  "step": "POP BP restores the caller's frame pointer and RET returns to the caller.",
                  "vars": "BP restored  ·  IP restored"
                }
              ]
            }
          ]
        },
        {
          "heading": "Boolean operations, left for self study",
          "define": "The last slide of the lecture is a title only: **BOOLEN OPERATIONS**, with the words **Self Study!!** across the middle. There is no content on it.",
          "explain": "The slide announces a topic and hands it to the reader, so the lecture itself does not cover the logical instructions. This is worth knowing for revision: the Boolean operations are named here but their slides are not in this file, and nothing in the lecture's programs uses them.",
          "example": "Nothing on the slides to work through. The section is here so that a reader going through the lecture in order does not think a slide is missing.",
          "connect": "The lecture before this one covered arithmetic instructions and this one covered control flow. The Boolean instructions are the third group and, on this slide set, they are left to the student.",
          "blocks": [
            {
              "type": "note",
              "text": "The slide says BOOLEN OPERATIONS and Self Study!! and nothing else. The spelling is the slide's.",
              "source": "lecture",
              "sourceNote": "Slide 27."
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Short address",
          "definition": "A one-byte address limited to a distance of -128 (80H) to 127 (7FH) inside the same segment."
        },
        {
          "term": "NEAR address",
          "definition": "A two-byte address limited to -32768 (8000H) to 32767 (7FFFH) inside the same segment. A near procedure returns with one of these."
        },
        {
          "term": "FAR address",
          "definition": "A four-byte segment:offset address that can reach another segment. A far procedure returns with one of these."
        },
        {
          "term": "JMP",
          "definition": "The unconditional jump. The slide's table allows it in all three sizes: short, near and far."
        },
        {
          "term": "Jnnn",
          "definition": "The conditional jump, where nnn is the condition. Short, or near from the 386 on, and never far."
        },
        {
          "term": "LOOP",
          "definition": "The counted loop instruction: it decrements CX and jumps back while CX is not zero. Short only, with no near or far form."
        },
        {
          "term": "LOOPE / LOOPZ",
          "definition": "Loop while equal, or while zero: continues while CX is not zero and ZF = 1, decrementing CX implicitly."
        },
        {
          "term": "LOOPNE / LOOPNZ",
          "definition": "Loop while not equal, or not zero: continues while CX is not zero and ZF = 0."
        },
        {
          "term": "CMP",
          "definition": "The comparison instruction, `[label: ] CMP R/M, R/M/I`. It subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing. CMPS is the string version."
        },
        {
          "term": "Conditional jump on unsigned data",
          "definition": "JE/JZ and JNE/JNZ on ZF, JA/JNBE on CF and ZF, JAE/JNB and JB/JNAE on CF, JBE/JNA on CF and ZF. Above and below are the unsigned words."
        },
        {
          "term": "Conditional jump on signed data",
          "definition": "JE/JZ and JNE/JNZ on ZF, JG/JNLE on OF, SF and ZF, JGE/JNL and JL/JNGE on OF and SF, JLE/JNG on OF, SF and ZF. Greater and less are the signed words."
        },
        {
          "term": "Special arithmetic tests",
          "definition": "The single-flag jumps: JCXZ on no flag at all, JC and JNC on CF, JO and JNO on OF, JP/JPE and JNP/JPO on PF, JS and JNS on SF."
        },
        {
          "term": "CALL",
          "definition": "The call instruction, `[label: ] CALL Proc-name`: it transfers control to a procedure and saves the address of the next instruction on the stack. Never short; near or far."
        },
        {
          "term": "RET, RETN and RETF",
          "definition": "The return, `[label: ] RET[n] [immediate]`. RET returns from the procedure, RETN is the near return and RETF the far one. The optional immediate is added to SP after the return address is popped."
        },
        {
          "term": "Frame pointer",
          "definition": "BP used as the fixed reference for a procedure's arguments. After PUSH BP and MOV BP,SP, the saved BP is at BP, the return address at BP+2, and the arguments at BP+4 and above."
        },
        {
          "term": "Passing by value",
          "definition": "Giving a procedure the data itself, in registers or on the stack, so the procedure works on a copy."
        },
        {
          "term": "Passing by reference",
          "definition": "Giving a procedure the addresses of the data, with LEA or PUSH OFFSET, so the procedure reads and can change the original through indirect addressing."
        },
        {
          "term": "PUSHF / POPF and PUSHA / POPA",
          "definition": "The instructions that save and restore the flags and the eight general registers around a procedure body."
        }
      ],
      "oral": [
        {
          "concept": "Why a jump has a size at all, and what decides how far each instruction can reach.",
          "answer": "A jump carries the distance it wants to travel inside the instruction itself, so the number of bytes spent on that distance sets the limit: one byte reaches -128 to 127, two bytes reach -32768 to 32767, and both of those are inside the current segment. A far jump has to name the segment as well as the offset, which is why it takes four bytes. The instruction decides how much room it has: JMP can use any of the three sizes, a conditional jump can be short or near but never far, LOOP has only the short form, and CALL is never short because a procedure may be anywhere."
        },
        {
          "concept": "What LOOPE and LOOPNE add to LOOP, and how you would use each.",
          "answer": "Plain LOOP decrements CX and jumps while CX is not zero, so it runs a fixed number of times. LOOPE also tests ZF and keeps going only while ZF is set, so it stops at the first comparison that does not match, or when the count runs out. LOOPNE tests the other way and keeps going while ZF is clear. LOOPE is the shape of a search for a match and LOOPNE the shape of a comparison that runs until two strings differ. All three decrement CX first and then test, so the count sets the maximum number of passes."
        },
        {
          "concept": "What CMP actually does, and why a program can compare the same value twice.",
          "answer": "CMP subtracts the second operand from the first, sets the flags exactly as SUB would, and throws the result away. Because nothing is stored, the operands keep their values, so the same number can be compared against several others in a row. The three flags that matter for a comparison are ZF for equality, SF for a negative signed difference, and CF for a borrow, which is the unsigned way of saying the first operand was smaller. A conditional jump then reads whichever flag answers the question."
        },
        {
          "concept": "Why signed and unsigned comparisons need different jumps.",
          "answer": "The bits are the same; the reading is not. A byte holding 200 is above 100 as an unsigned number and below it as a signed one, because signed it is -56. Unsigned comparisons use CF, which records a borrow, so JB and JA answer the unsigned question. Signed comparisons also need OF, because a subtraction can overflow and leave a sign bit that contradicts the true result, so JL tests SF and OF for being different and JG tests them for being the same. The programmer chooses the table that matches how the data is meant to be read."
        },
        {
          "concept": "What CALL puts on the stack, and why two nested calls return in the reverse order.",
          "answer": "CALL pushes the address of the instruction after the call, which is where the procedure has to return to, and then jumps. The stack is last-in first-out, so the second call's return address sits above the first one's, and the returns have to come in the reverse order: the inner procedure returns first, to the address its call pushed, and only then does the outer procedure return to the main program. In the slide's example SP starts at 0040H, the first call puts 0003 at 003E, the second puts 000B at 003C, and the two RETs take them back in that order."
        },
        {
          "concept": "How a procedure finds its arguments on the stack, and what RET 4 does about them.",
          "answer": "The caller pushes the arguments and then calls, so the stack holds the arguments first, the return address on top of them. The procedure pushes BP and copies SP into BP, which makes BP point at the saved BP value; from there the return address is at BP+2, the last argument pushed at BP+4 and the first at BP+6. That is why the slides read the multiplicand at BP+6 and the multiplier at BP+4. When the procedure finishes, POP BP restores the caller's frame pointer and RET 4 pops the return address and then adds 4 to SP, which discards the two argument words so the caller does not have to."
        },
        {
          "concept": "The difference between passing by value and passing by reference, in the code the slides show.",
          "answer": "By value the stack holds the numbers themselves, so the procedure reads its operand straight out of the frame with MOV AX,[BP+6] and multiplies it. By reference the stack holds the offsets, pushed with PUSH OFFSET or loaded with LEA, so the procedure has one more step: it loads the address from the frame into a register and then reads the data through that register with MOV AX,[BX]. The frame is identical in both versions, and the offsets are the same; only what the words at those offsets mean changes. By reference costs an extra MOV but the same two bytes however large the data is, and it lets the procedure change the caller's original."
        }
      ],
      "professorQuestions": [],
      "professorNote": "This lecture's slides contain no question slide, so there is nothing here quoted from the professor. The questions the slides do pose are the two worked examples of stack arithmetic: `0040 - 0002 = 3E` on the CALL slides, and the offsets BP+6 and BP+4 on the parameter slides.",
      "needsChecking": [
        {
          "text": "The unsigned conditional-jump table lists the flags tested by JBE/JNA as AF and CF. JBE tests CF and ZF; AF is not one of the flags it reads. The other five rows of that table are correct.",
          "where": "Slide 11"
        },
        {
          "text": "The CALL slides keep SP = 003EH on the pages where the stack picture already shows two words, at 003E and 003C. After the second call SP should be 003CH, since each call decrements it by two, and the slide's own arithmetic on the previous page works the first push out as 0040 - 0002 = 3E.",
          "where": "Slides 18 to 21"
        },
        {
          "text": "The listing prints `INT21H` without a space between the instruction and its operand, on the nested-call program slide.",
          "where": "Slide 16"
        },
        {
          "text": "The C# panel beside the assembly listing is an analogy for calling a procedure, not part of the assembly program and not explained on the slide.",
          "where": "Slide 16"
        },
        {
          "text": "The by-value and by-reference stack versions both use `RET 4` after pushing two word arguments, which is consistent, but no slide says what the 4 means. The explanation that it adds 4 to SP is mine.",
          "where": "Slides 23 and 25"
        },
        {
          "text": "The standard prologue and epilogue slide uses PUSHA and POPA, which were introduced with the 80186 and are not part of the 8086 instruction set the earlier lectures work with.",
          "where": "Slide 26"
        },
        {
          "text": "The parameter slides name MULTIPLICAND and MULTIPLIER without showing their declarations, so the size of the operands has to be inferred from the `MUL WORD PTR` in the by-value version.",
          "where": "Slides 22 to 25"
        },
        {
          "text": "The LOOP slide says the instruction implicitly decrements CX by 1 but does not say whether the decrement happens before or after the flag test. The order matters, since a count of zero would otherwise run 65536 times.",
          "where": "Slide 8"
        },
        {
          "text": "The final slide is the title BOOLEN OPERATIONS with Self Study!! across it and no content, so the Boolean instructions are named in this lecture but not taught in it.",
          "where": "Slide 27"
        },
        {
          "text": "The lecture is filed as 2025 but its cover reads First Semester 2020-2021, the same year label as the other files in the folder. The lecture number in the filename fixes its place in the order.",
          "where": "Cover slide"
        }
      ],
      "recap": [
        "An address inside an instruction has a size, and the size sets the reach: short is one byte and -128 to 127, near is two bytes and -32768 to 32767, and both stay in the segment; far is four bytes and names another segment.",
        "JMP can be any of the three sizes, a conditional jump short or near (.386+) but never far, LOOP short only, and CALL near or far but never short.",
        "A jump to a label above it goes backwards and can be encoded at once; a jump to a label below it goes forwards and needs the assembler's second pass to fill in the distance.",
        "LOOP decrements CX and jumps while it is not zero; LOOPE adds a test that ZF is set and LOOPNE a test that it is clear, so a loop can also end when a comparison stops matching.",
        "CMP subtracts and stores nothing, setting AF, CF, OF, PF, SF and ZF; ZF means equal, SF means a negative signed difference, CF means a borrow, and CMPS is the version for strings.",
        "Unsigned comparisons use JA, JAE, JB and JBE with CF and ZF; signed comparisons use JG, JGE, JL and JLE with OF, SF and ZF; JCXZ tests CX and no flag at all.",
        "CALL pushes the address of the next instruction and jumps, RET pops it, and nested calls therefore return in the reverse order they were made.",
        "A procedure with arguments sets up a frame with PUSH BP and MOV BP,SP, reads its arguments at BP+4 and above with the return address at BP+2, and can pass them by value or by reference.",
        "RET 4 discards the arguments as it returns, and the standard prologue PUSH BP, MOV BP,SP, PUSHF, PUSHA with POPA, POPF, POP BP leaves the caller's registers and flags exactly as they were."
      ]
    },
    {
      "title": "Machine Language: How Instructions Become Bytes",
      "summary": "The 16-bit instruction format and its four fields, the D and W bits, the MOD field, the REG and R/M codes, the segment-register codes, and then a worked encoding for each kind of MOV, for ADD and for INC, each one assembled into its real hex bytes and checked against the tables.",
      "bigPicture": "Every lecture before this one wrote instructions and trusted the assembler to turn them into bytes. This one opens the assembler up. The 8086's instructions have a shape, four fields in a fixed order, and once you know the tables that fill those fields you can take an instruction like `MOV BP,SP` apart into its bits and write the hex yourself, or go the other way and read a listing of hex bytes back into instructions. The lecture does exactly that, one MOV at a time, and then repeats it for ADD and INC.",
      "sections": [
        {
          "heading": "What machine language is",
          "define": "**Machine language** is the native binary code that the microprocessor understands and uses as its instructions to control its operation. The slide gives two facts about it: machine language instructions for the 8086 through the Core2 vary in length from **1 to as many as 13 bytes**, and there are well over **100,000** variations of machine language instructions, with no complete list of them.",
          "explain": "An instruction is not a fixed-size thing on this processor. It is a sequence of fields, and a field that is not needed is simply not there, which is why one instruction can be a single byte and another thirteen. That is also why the count of variations is so large and why no book lists them all: the same instruction has a different encoding for every combination of operands, so MOV alone accounts for dozens of byte patterns. The assembler's job, from Lecture 5, is to make exactly those choices.",
          "example": "`INC AL` is two bytes, `MOV AL,BL` is two, `MOV AX,F000H` is three, `MOV [1000H],DL` is four and `MOV WORD PTR [BX+1000H],1234H` is six. Every one of them is a MOV or an INC, and the length changes because the fields after the opcode change.",
          "connect": "This is the far end of the chain in Lecture 5: the assembler's first pass reads your source and its second pass emits these bytes. The rest of the lecture is the tables the assembler uses when it does it.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Instruction",
                "Bytes",
                "Where it appears"
              ],
              "rows": [
                [
                  "INC AL",
                  "2",
                  "the last slide of the lecture"
                ],
                [
                  "MOV AL,BL",
                  "2",
                  "a register-to-register move"
                ],
                [
                  "MOV BP,SP",
                  "2",
                  "a register-to-register move with a different REG field"
                ],
                [
                  "MOV AX,F000H",
                  "3",
                  "an immediate to a register"
                ],
                [
                  "MOV [1000H],DL",
                  "4",
                  "a register to a direct memory address"
                ],
                [
                  "MOV WORD PTR [BX+1000H],1234H",
                  "6",
                  "an immediate to a memory address with a displacement"
                ]
              ],
              "caption": "Six instructions from the lecture and the number of bytes each one takes.",
              "source": "interpretation",
              "sourceNote": "The byte counts are counted from the hex strings printed on the slides; the slide itself states only that instructions run from 1 to 13 bytes."
            }
          ]
        },
        {
          "heading": "The 16-bit instruction format",
          "define": "Instructions for the 8086 through the 80286 are 16-bit mode instructions that take the form found in **Figure 4-1(a)**, which the slide draws as four boxes in a row: **Opcode, 1-2 bytes**; **MOD-REG-R/M, 0-1 bytes**; **Displacement, 0-1 bytes**; **Immediate, 0-2 bytes**.",
          "explain": "The four boxes are the four questions an instruction has to answer, in the order it answers them. The opcode says what to do. The MOD-REG-R/M byte says which register and which form of memory operand, or that there is no memory operand at all. The displacement gives a constant to add to the address. The immediate gives a constant to use as data. A field whose answer is not needed is left out entirely, and the processor knows it is missing because the earlier fields said so, which is why the format is variable length and why the opcode has to be read first.",
          "example": "`MOV AL,BL` needs no displacement and no immediate, so it uses only the first two boxes and comes out as two bytes, 8A C3. `MOV WORD PTR [BX+1000H],1234H` needs all four: an opcode, the MOD-REG-R/M byte, a two-byte displacement of 1000H and a two-byte immediate of 1234H, which is why it is six bytes long.",
          "connect": "The four fields are the machine-code version of the source line's parts: the opcode is the instruction, the MOD-REG-R/M byte is the addressing mode, the displacement is the constant in `[BX+1000H]`, and the immediate is the constant in `MOV AX,F000H`.",
          "blocks": [
            {
              "type": "figure",
              "caption": "Figure 4-1(a) as the slide draws it: four fields, each with its own size in bytes.",
              "source": "lecture",
              "html": "<img src=\"assets/assembly/lecture-08/fig-01.png\" alt=\"Figure 4-1(a): the 16-bit instruction mode with opcode, MOD-REG-R/M, displacement and immediate fields and their sizes, plus the bit layout with the D and W bits\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
            }
          ]
        },
        {
          "heading": "The opcode, and the D and W bits",
          "define": "The opcode is one or two bytes and it is not always a plain number. For the MOV instructions in this lecture its top six bits are **1 0 0 0 1 0**, and the last two bits of the first byte are **D** and **W**. The slide explains both: **D** is the **direction of the data flow**, where D = 1 means the data flows **to REG from R/M** and D = 0 means it flows **from REG to R/M**. **W** is the **size of the data flow**, where W = 1 means a **word and above** data flow and W = 0 means a **byte** data flow.",
          "explain": "Six bits of opcode and two bits of detail is the pattern this lecture keeps meeting. The D bit exists because the same opcode has to serve both directions: `MOV AL,BL` and `MOV BL,AL` are different instructions with the same opcode, and D is what tells them apart. The W bit exists because the same opcode serves byte and word operations, and it is also the bit that decides how the REG field is read, since the same three bits mean AL for a byte and AX for a word. Reading an encoding backwards, the first thing to do is take the top six bits of the first byte for the instruction, then D and W for its direction and size.",
          "example": "`MOV AL,BL` is 8A C3. The first byte 8A is 1000 1010, which is the opcode 100010 followed by D = 0 and W = 0. D = 0 says the data flows from REG to R/M, so the destination is the R/M operand; W = 0 says a byte moves. `MOV BP,SP` is 8B EC: 8B is 1000 1011, the same six opcode bits with D = 1 and W = 1, so the data flows to REG from R/M and a word moves.",
          "connect": "The D and W bits are why Lecture 6's size rule could be enforced by the assembler: W is the field that records the size, and an instruction whose operands disagree has no consistent W to set.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Bit",
                "Value",
                "Meaning"
              ],
              "rows": [
                [
                  "D",
                  "1",
                  "data flow to REG from R/M"
                ],
                [
                  "D",
                  "0",
                  "data flow from REG to R/M"
                ],
                [
                  "W",
                  "1",
                  "word and above data flow"
                ],
                [
                  "W",
                  "0",
                  "byte data flow"
                ]
              ],
              "caption": "The two bits at the end of the MOV opcode byte, from the slide.",
              "source": "lecture",
              "sourceNote": "Slide 4."
            }
          ]
        },
        {
          "heading": "The MOD field",
          "define": "The first two bits of the MOD-REG-R/M byte are the **MOD** field, and **Table 4-1** gives its four values: **00** means **no displacement**, **01** means an **8-bit sign-extended displacement**, **10** means a **16-bit signed displacement**, and **11** means **R/M is a register**.",
          "explain": "MOD decides two things at once: whether there is a displacement at all, and whether the R/M field names a register or a memory operand. That is why the displacement box in the instruction format is 0 to 1 bytes: MOD 00 has none, MOD 01 has one byte, MOD 10 has two. The word signed matters: a one-byte displacement is extended to sixteen bits by copying its top bit, so a displacement of FFH means -1 and not +255.",
          "example": "`MOV DL,[DI]` is 8A 15, and the second byte 15H is 00 010 101: MOD = 00, so there is no displacement and the instruction is two bytes. `MOV DL,[DI+1]` is 8A 55 01, where 55H is 01 010 101: MOD = 01, so one displacement byte follows, and it is 01. `MOV DL,[DI+1000]` is 8A 95 00 10, where 95H is 10 010 101: MOD = 10, so a two-byte displacement follows.",
          "connect": "MOD is the machine-code form of the addressing modes from Lecture 6. The next two tables fill in the other two fields of the same byte, REG and R/M, and between the three of them the byte can describe any of those modes.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "MOD",
                "Function"
              ],
              "rows": [
                [
                  "00",
                  "No displacement"
                ],
                [
                  "01",
                  "8-bit sign-extended displacement"
                ],
                [
                  "10",
                  "16-bit signed displacement"
                ],
                [
                  "11",
                  "R/M is a register"
                ]
              ],
              "caption": "Table 4-1, the MOD field for the 16-bit instruction mode.",
              "source": "lecture",
              "sourceNote": "Slide 5."
            }
          ]
        },
        {
          "heading": "The REG and R/M codes",
          "define": "**Table 4-3** gives the three-bit codes for the registers, in two columns because the W bit changes what each code means: 000 is AL or AX, 001 is CL or CX, 010 is DL or DX, 011 is BL or BX, 100 is AH or SP, 101 is CH or BP, 110 is DH or SI, and 111 is BH or DI. The same table is used for the REG field and for the R/M field when MOD = 11. **Table 4-4** gives the R/M codes when MOD is not 11, which is to say when the operand is in memory: 000 is **DS:[BX+SI]**, 001 is **DS:[BX+DI]**, 010 is **SS:[BP+SI]**, 011 is **SS:[BP+DI]**, 100 is **DS:[SI]**, 101 is **DS:[DI]**, 110 is **SS:[BP]** with a note pointing to a special addressing mode, and 111 is **DS:[BX]**.",
          "explain": "One three-bit field, two meanings, and MOD is what tells you which meaning to use. With MOD = 11 the field is a register number and Table 4-3 applies. With MOD = 00, 01 or 10 the field is an addressing mode and Table 4-4 applies, which is why the same code 101 means DI in one case and DS:[DI] in the other. Table 4-4 is also where the segment pairing from Lecture 6 shows up in machine code: four of the eight rows use SS, and those are the four that involve BP.",
          "example": "In `MOV DL,[DI]` = 8A 15, the second byte is 00 010 101: REG = 010, which Table 4-3 reads as DL because W = 0, and R/M = 101, which Table 4-4 reads as DS:[DI] because MOD = 00. So the instruction is a byte move from the memory at DS:DI into DL. In `MOV BP,SP` = 8B EC, MOD = 11, so R/M = 100 is read from Table 4-3 as SP because W = 1, and REG = 101 is BP.",
          "connect": "The four SS rows are the machine-code reason for the segment pairs on Lecture 7's parameter slides: an argument read through BP is read from the stack segment by default, and no override prefix is needed.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Code",
                "W = 0 (Byte)",
                "W = 1 (Word)"
              ],
              "rows": [
                [
                  "000",
                  "AL",
                  "AX"
                ],
                [
                  "001",
                  "CL",
                  "CX"
                ],
                [
                  "010",
                  "DL",
                  "DX"
                ],
                [
                  "011",
                  "BL",
                  "BX"
                ],
                [
                  "100",
                  "AH",
                  "SP"
                ],
                [
                  "101",
                  "CH",
                  "BP"
                ],
                [
                  "110",
                  "DH",
                  "SI"
                ],
                [
                  "111",
                  "BH",
                  "DI"
                ]
              ],
              "caption": "Table 4-3, the REG and R/M (when MOD = 11) assignments.",
              "source": "lecture",
              "sourceNote": "Slide 6."
            },
            {
              "type": "table",
              "head": [
                "R/M code",
                "Addressing mode"
              ],
              "rows": [
                [
                  "000",
                  "DS:[BX+SI]"
                ],
                [
                  "001",
                  "DS:[BX+DI]"
                ],
                [
                  "010",
                  "SS:[BP+SI]"
                ],
                [
                  "011",
                  "SS:[BP+DI]"
                ],
                [
                  "100",
                  "DS:[SI]"
                ],
                [
                  "101",
                  "DS:[DI]"
                ],
                [
                  "110",
                  "SS:[BP] *"
                ],
                [
                  "111",
                  "DS:[BX]"
                ]
              ],
              "caption": "Table 4-4, the 16-bit R/M memory addressing modes, with the slide's note pointing to the special addressing mode.",
              "source": "lecture",
              "sourceNote": "Slide 7. The slide's asterisk note reads: See text section, Special Addressing Mode."
            }
          ]
        },
        {
          "heading": "Worked encoding: MOV BP,SP is 8BEC",
          "define": "The slide takes `MOV BP,SP` apart. The opcode is given as **1 0 0 0 1 0**, the result is **MOV BP,SP = 8BEC**, and the slide prints the sixteen bits as **1 0 0 0 1 0 1 1  1 1 1 0 1 1 0 0**, grouped into the four hex digits **8**, **B**, **E**, **C**.",
          "explain": "Both operands are registers, so this is the simplest shape: one opcode byte and one MOD-REG-R/M byte, with no displacement and no immediate. The opcode byte is the six bits 100010 followed by D and W. The data flows from SP into BP, which is to say to the REG operand from the R/M operand, so D = 1; both registers are words, so W = 1. That gives 10001011, which is 8BH. The second byte is MOD = 11 because both operands are registers, REG = 101 for BP, and R/M = 100 for SP, giving 11 101 100, which is ECH.",
          "example": "Reading it back: 8B is 1000 1011, so the top six bits are the MOV opcode and D = 1, W = 1. EC is 1110 1100, so MOD = 11, REG = 101 and R/M = 100. Table 4-3 with W = 1 gives BP for 101 and SP for 100, and D = 1 makes the REG operand the destination. That is `MOV BP,SP`, recovered from the bytes alone.",
          "connect": "This is the instruction Lecture 7 used to set up a stack frame, so the encoding here is the bytes behind that PUSH BP and MOV BP,SP pair.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "MOV BP,SP, field by field",
              "code": "MOV opcode        1 0 0 0 1 0\nD = 1             data flows to REG from R/M\nW = 1             word data flow\nopcode byte       1 0 0 0 1 0 1 1   =  8B\n\nMOD = 1 1         R/M is a register\nREG = 1 0 1       BP   (Table 4-3, W = 1)\nR/M = 1 0 0       SP   (Table 4-3, W = 1)\nsecond byte       1 1 1 0 1 1 0 0   =  EC\n\nMOV BP,SP = 8B EC",
              "source": "lecture",
              "sourceNote": "Slide 8, with the field values taken from the slide's own bit boxes and the two tables on the slides before it.",
              "keyPoints": [
                {
                  "code": "D = 1",
                  "text": "The destination is the REG operand, so BP is written to and SP is read."
                },
                {
                  "code": "W = 1",
                  "text": "A word moves, which is also what makes 101 mean BP rather than CH."
                },
                {
                  "code": "MOD = 11",
                  "text": "No memory operand, so no displacement and no R/M table."
                }
              ],
              "trace": [
                {
                  "step": "Six opcode bits, then D, then W.",
                  "vars": "100010 1 1"
                },
                {
                  "step": "The first byte is complete.",
                  "vars": "10001011 = 8B"
                },
                {
                  "step": "MOD, REG and R/M fill the second byte.",
                  "vars": "11 101 100 = EC"
                },
                {
                  "step": "The two bytes together are the instruction.",
                  "vars": "8B EC"
                }
              ]
            }
          ]
        },
        {
          "heading": "Worked encoding: MOV AL,BL is 8AC3",
          "define": "The next slide encodes `MOV AL,BL`. The opcode is the same **1 0 0 0 1 0**, the result is **MOV AL,BL = 8AC3**, and the bits are printed as **1 0 0 0 1 0 1 0  1 1 0 0 0 0 1 1**, giving the digits **8**, **A**, **C**, **3**.",
          "explain": "One bit differs from the previous slide and it changes the instruction completely. The data flows from BL into AL, so the destination is the R/M operand and D = 0. Both operands are bytes, so W = 0. The opcode byte becomes 10001010, which is 8AH. The second byte again has MOD = 11, but now REG = 011, which Table 4-3 reads as BL with W = 0, and R/M = 000, which is AL.",
          "example": "`MOV AL,BL` and `MOV BL,AL` share an opcode and differ only in how the second byte's REG and R/M fields are filled: 11 011 000 is C3 for the first, and 11 000 011 is C3's mirror, 83H, for the second. Comparing the two is the quickest way to see why D exists at all.",
          "connect": "The pair of slides is the lecture's demonstration that an opcode is not the whole instruction: the same six bits serve both directions, and the operand byte decides which one you get.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "MOV AL,BL, field by field",
              "code": "MOV opcode        1 0 0 0 1 0\nD = 0             data flows from REG to R/M\nW = 0             byte data flow\nopcode byte       1 0 0 0 1 0 1 0   =  8A\n\nMOD = 1 1         R/M is a register\nREG = 0 1 1       BL   (Table 4-3, W = 0)\nR/M = 0 0 0       AL   (Table 4-3, W = 0)\nsecond byte       1 1 0 0 0 0 1 1   =  C3\n\nMOV AL,BL = 8A C3",
              "source": "lecture",
              "sourceNote": "Slide 9, with the slide's own tables reproduced beside the bits."
            }
          ]
        },
        {
          "heading": "Reading through a register: the three DL slides",
          "define": "Three slides in a row encode `MOV DL,[DI]` = **8A15**, `MOV DL,[DI+1]` = **8A5501** and `MOV DL,[DI+1000]` = **8A950010**. All three have the same opcode byte and differ only in the MOD field and the displacement that follows it.",
          "explain": "This is the MOD table in use. The opcode byte 8A is the same as the previous slide: D = 0 and W = 0, so a byte moves from the REG operand into the R/M operand, and the R/M operand is the memory location. In the second byte, REG = 010 is DL, and R/M = 101 is the memory mode DS:[DI] from Table 4-4. The three slides then step MOD from 00 to 01 to 10: no displacement, then one byte, then two, with the displacement appended after the second byte.",
          "example": "`MOV DL,[DI]` is 8A 15: 15H is 00 010 101, so no displacement follows. `MOV DL,[DI+1]` is 8A 55 01: 55H is 01 010 101, so one displacement byte follows, and it is 01. `MOV DL,[DI+1000]` is 8A 95 00 10: 95H is 10 010 101, so a two-byte displacement follows, and 1000H is stored low byte first as 00 10.",
          "connect": "The low-byte-first order is the one from Lecture 1's memory picture, and it appears again on the immediate slides that follow: the processor stores and fetches a word least significant byte first, which is why 1000H appears in the bytes as 00 10.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "The three encodings, side by side",
              "code": "MOV DL, [DI]       8A 15\n  8A = 1000 1010   MOV, D = 0, W = 0\n  15 = 00 010 101  MOD = 00 (no displacement), REG = DL, R/M = DS:[DI]\n\nMOV DL, [DI+1]     8A 55 01\n  8A = 1000 1010   MOV, D = 0, W = 0\n  55 = 01 010 101  MOD = 01 (one displacement byte), REG = DL, R/M = DS:[DI]\n  01 = 0000 0001   the displacement, 1\n\nMOV DL, [DI+1000]  8A 95 00 10\n  8A = 1000 1010   MOV, D = 0, W = 0\n  95 = 10 010 101  MOD = 10 (two displacement bytes), REG = DL, R/M = DS:[DI]\n  00 10            the displacement, 1000H, low byte first",
              "source": "lecture",
              "sourceNote": "Slides 10, 11 and 12, with the bit boxes read out and the tables applied.",
              "keyPoints": [
                {
                  "code": "MOD = 00",
                  "text": "Nothing follows the second byte; the instruction is two bytes long."
                },
                {
                  "code": "MOD = 01",
                  "text": "One displacement byte follows, and it is sign-extended to sixteen bits."
                },
                {
                  "code": "MOD = 10",
                  "text": "Two displacement bytes follow, and the length goes up by two."
                },
                {
                  "code": "R/M = 101",
                  "text": "DS:[DI] from Table 4-4, which is why DI is the register in the brackets."
                }
              ],
              "trace": [
                {
                  "step": "Start from the operand written in the source line.",
                  "vars": "MOV DL,[DI+1000]"
                },
                {
                  "step": "The source is a memory operand, so D = 0 and the destination is the R/M side.",
                  "vars": "D=0"
                },
                {
                  "step": "DL is a byte register, so W = 0 and REG = 010.",
                  "vars": "W=0  REG=010"
                },
                {
                  "step": "The operand has a displacement too large for one byte, so MOD = 10 and R/M = 101.",
                  "vars": "MOD=10  R/M=101"
                },
                {
                  "step": "The displacement is appended low byte first.",
                  "vars": "00 10"
                },
                {
                  "step": "The bytes come out in order: opcode, operand byte, displacement.",
                  "vars": "8A 95 00 10"
                }
              ]
            }
          ]
        },
        {
          "heading": "Immediate to a register: MOV AX,F000H is B800F0",
          "define": "The next two slides cover the immediate-to-register form, which the slide writes as the bit pattern **1 0 1 1 w reg**, and then encode **MOV AX,F000H = B800F0**, printing the bits as **1 0 1 1 1 0 0 0  0 0 0 0 0 0 0 0** followed by **1 1 1 1 0 0 0 0**, giving **B**, **8**, **0**, **0**, then **F**, **0**.",
          "explain": "This form has no MOD field and no R/M field, because there is no second operand to describe: the data is in the instruction. The opcode is ten bits of pattern, 1011, followed by w and then the three bits of reg, and the register code is read from Table 4-3 using w as its column. What follows the opcode byte is the immediate itself, as many bytes as w says. That is why the instruction is three bytes: one opcode byte and a two-byte immediate.",
          "example": "For `MOV AX,F000H`, w = 1 because AX is a word, and reg = 000 because AX is code 000. The opcode byte is 1011 1000, which is B8H, and the immediate F000H is stored low byte first as 00 F0, so the whole instruction is B8 00 F0. With w = 0 and reg = 000 the same opcode byte would be B0H and the immediate would be one byte, which is the form `MOV AL,25` takes.",
          "connect": "This is the same opcode family as the MOVs above, but a different template: where the register-to-register form spent its second byte on MOD and R/M, this one spends its bytes on the data itself.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "MOV AX,F000H, field by field",
              "code": "form              1 0 1 1 w reg\nw = 1             a word moves, so AX rather than AL\nreg = 0 0 0       AX (Table 4-3, W = 1)\nopcode byte       1 0 1 1 1 0 0 0   =  B8\nimmediate         0 0 0 0 0 0 0 0   =  00   (low byte of F000H)\n                  1 1 1 1 0 0 0 0   =  F0   (high byte)\n\nMOV AX, F000H = B8 00 F0",
              "source": "lecture",
              "sourceNote": "Slides 13 and 14, with the slide's own bit rows and hex digits."
            }
          ]
        },
        {
          "heading": "Immediate to memory: MOV WORD PTR [BX+1000H],1234H",
          "define": "The immediate-to-R/M form is written as the bit pattern **1 1 0 0 0 1 1 W**, then **Mod 0 0 0 R/M**, then the data. The slide uses it on **MOV WORD PTR [BX+1000H],1234H**, which comes out as **C7870010 3412**, and prints the bits as **1 1 0 0 0 1 1 1**, **1 0 0 0 0 1 1 1**, **0 0 0 0 0 0 0 0**, **0 0 0 1 0 0 0 0**, then **0 0 1 1 0 1 0 0**, **0 0 0 1 0 0 1 0**.",
          "explain": "This is the longest shape in the lecture, because it needs all four fields at once. The destination is memory, so the R/M field carries an addressing mode, and the REG field is not a register at all here: it is fixed at 000, which is what marks this template as the immediate form. The MOD field then describes the address. MOD = 10 says a two-byte displacement follows, R/M = 111 says the base is BX, so the displacement 1000H is added to BX. The data goes last, as a two-byte immediate because W = 1.",
          "example": "Counting the bytes confirms the format: one opcode byte C7, one MOD-REG-R/M byte 87, two displacement bytes 00 10 for 1000H, and two immediate bytes 34 12 for 1234H. Six bytes, which is the largest of the lecture's examples and still inside the format's four boxes.",
          "connect": "`WORD PTR` is doing real work in the encoding: it is what tells the assembler to set W = 1 and to write two immediate bytes. Without it the assembler could not tell whether 1234H was one byte or two.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "MOV WORD PTR [BX+1000H],1234H, field by field",
              "code": "form              1 1 0 0 0 1 1 W\nW = 1             a word is written\nopcode byte       1 1 0 0 0 1 1 1   =  C7\n\nMOD = 1 0         two-byte displacement follows\nREG = 0 0 0       fixed, this is the immediate form\nR/M = 1 1 1       DS:[BX]   (Table 4-4)\nsecond byte       1 0 0 0 0 1 1 1   =  87\n\ndisplacement      0 0 0 0 0 0 0 0   =  00   (low byte of 1000H)\n                  0 0 0 1 0 0 0 0   =  10   (high byte)\nimmediate         0 0 1 1 0 1 0 0   =  34   (low byte of 1234H)\n                  0 0 0 1 0 0 1 0   =  12   (high byte)\n\nMOV WORD PTR [BX+1000H], 1234H = C7 87 00 10 34 12",
              "source": "lecture",
              "sourceNote": "Slide 15, with the slide's own bit rows and hex digits.",
              "keyPoints": [
                {
                  "code": "REG = 000",
                  "text": "In this template the REG field is not an operand; it marks the immediate form."
                },
                {
                  "code": "MOD = 10",
                  "text": "The address has a displacement too large for one byte, so two bytes follow."
                },
                {
                  "code": "two immediates",
                  "text": "The displacement and the immediate both appear, displacement first."
                }
              ]
            }
          ]
        },
        {
          "heading": "Direct addressing: MOV [1000H],DL is 88160010",
          "define": "The slide titled **MOV Num,DL** encodes a register store into a named memory location and gives **MOV [1000H],DL = 88160010**, printing the bits as **1 0 0 0 1 0 0 0**, **0 0 0 1 0 1 1 0**, **0 0 0 0 0 0 0 0**, **0 0 0 1 0 0 0 0**. The next slide does the same for **MOV [BP],DL = 885600**, printing **1 0 0 0 1 0 0 0**, **0 1 0 1 0 1 1 0**, **0 0 0 0 0 0 0 0**.",
          "explain": "The first of these is the special addressing mode that Table 4-4's note points to. With MOD = 00 and R/M = 110 the field does not mean SS:[BP] as the table's row would suggest; it means there is no base register at all and a two-byte direct address follows. That is how a plain `[1000H]` gets encoded, and it is why the instruction is four bytes. The second slide is the ordinary reading of the same R/M code: MOD = 01 puts one displacement byte after the operand byte, so R/M = 110 really is SS:[BP], and the displacement 00 says no offset from BP. The two slides together are the pair that shows why the note exists.",
          "example": "`MOV [1000H],DL` = 88 16 00 10: 88H is MOV with D = 0 and W = 0, 16H is 00 010 110, so MOD = 00, REG = DL and R/M = 110 read as a direct address, and the address 1000H follows low byte first. `MOV [BP],DL` = 88 56 00: 56H is 01 010 110, so MOD = 01, REG = DL, R/M = 110 read as SS:[BP], and the single displacement byte is 00.",
          "connect": "This is the machine-code form of the direct and based addressing modes from Lecture 6, and it is the reason a variable declared with a name assembles to a four-byte store rather than a register store.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "The same R/M code, two meanings",
              "code": "MOV [1000H], DL    88 16 00 10\n  88 = 1000 1000   MOV, D = 0, W = 0\n  16 = 00 010 110  MOD = 00, REG = DL, R/M = 110\n                   MOD = 00 with R/M = 110 is direct addressing, not SS:[BP]\n  00 10            the address 1000H, low byte first\n\nMOV [BP], DL       88 56 00\n  88 = 1000 1000   MOV, D = 0, W = 0\n  56 = 01 010 110  MOD = 01, REG = DL, R/M = 110\n                   here R/M = 110 really is SS:[BP]   (Table 4-4)\n  00               displacement 0, so the address is BP itself",
              "source": "lecture",
              "sourceNote": "Slides 19 and 20, with the special addressing mode note from slide 7 applied.",
              "keyPoints": [
                {
                  "code": "MOD = 00, R/M = 110",
                  "text": "Direct addressing: a two-byte address follows the operand byte."
                },
                {
                  "code": "MOD = 01, R/M = 110",
                  "text": "SS:[BP] with a one-byte displacement, which here is zero."
                },
                {
                  "code": "byte first",
                  "text": "The address 1000H is stored as 00 10, low byte first, exactly like the displacement."
                }
              ]
            }
          ]
        },
        {
          "heading": "Segment registers: Table 4-6 and MOV BX,CS is 8CCB",
          "define": "**Table 4-6** gives the three-bit codes for the segment registers: **000 ES**, **001 CS***, **010 SS**, **011 DS**, **100 FS**, **101 GS**, and the slide's asterisk note reads **MOV CS,R/M and POP CS are not allowed**. The slide encodes **MOV BX,CS = 8CCB** with the opcode **1 0 0 0 1 1 0 0** and the bits **1 0 0 0 1 1 0 0  1 1 0 0 1 0 1 1**.",
          "explain": "A move involving a segment register has its own opcode, 10001100, because the REG field now has to name a segment register rather than a general one, and Table 4-6 is the table for that. The second byte is MOD = 11, REG = 001 for CS, and R/M = 011 for BX. Note the direction: the general register is in the R/M field and the segment register is in the REG field, so a move into a segment register and a move out of one share this opcode and are separated by D, the same way the general MOVs were.",
          "example": "`MOV BX,CS` = 8C CB. 8CH is 1000 1100, the segment-register MOV opcode; CBH is 11 001 011, so MOD = 11, REG = 001 which Table 4-6 reads as CS, and R/M = 011 which Table 4-3 reads as BX with W = 1. The data flows out of CS into BX.",
          "connect": "The note explains a rule from Lecture 6: CS can be read but not loaded by a MOV, which is why the processor offers JMP FAR and RETF for changing it instead.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Code",
                "Segment register"
              ],
              "rows": [
                [
                  "000",
                  "ES"
                ],
                [
                  "001",
                  "CS *"
                ],
                [
                  "010",
                  "SS"
                ],
                [
                  "011",
                  "DS"
                ],
                [
                  "100",
                  "FS"
                ],
                [
                  "101",
                  "GS"
                ]
              ],
              "caption": "Table 4-6, segment register selection. The slide's note: MOV CS,R/M and POP CS are not allowed.",
              "source": "lecture",
              "sourceNote": "Slide 21."
            },
            {
              "type": "code",
              "lang": "text",
              "title": "MOV BX,CS, field by field",
              "code": "opcode byte       1 0 0 0 1 1 0 0   =  8C    (segment register MOV)\n\nMOD = 1 1         R/M is a register\nREG = 0 0 1       CS   (Table 4-6)\nR/M = 0 1 1       BX   (Table 4-3, W = 1)\nsecond byte       1 1 0 0 1 0 1 1   =  CB\n\nMOV BX, CS = 8C CB",
              "source": "lecture",
              "sourceNote": "Slide 22, with the slide's own bit rows and hex digits.",
              "keyPoints": [
                {
                  "code": "8C",
                  "text": "The opcode that carries a segment register in its REG field."
                },
                {
                  "code": "REG = 001",
                  "text": "CS, read from Table 4-6 rather than Table 4-3."
                },
                {
                  "code": "read only",
                  "text": "Reading CS is allowed; loading it with MOV is not."
                }
              ]
            }
          ]
        },
        {
          "heading": "ADD has three code forms",
          "define": "The slide **More Machine Language codes (ADD)** gives three templates for the same instruction. **R/M with R** is `0 0 0 0 0 0 d W` followed by `Mod reg R/M`. **Immediate to R/M** is `1 0 0 0 0 0 s W` followed by `Mod 0 0 0 R/M` and then `Data`. **Immediate to AC** is `0 0 0 0 0 1 0 W` followed by `Data`. The next slide, **ADD AX,4789H**, prints **058947** beside the immediate-to-AC template.",
          "explain": "ADD needs three templates because it has three kinds of operand pair and they cannot share one opcode. The first covers every register-to-register and register-to-memory addition, with d choosing the direction exactly as it did for MOV. The second covers a constant added to a register or a memory location, and here a new bit appears: **s** instead of **d**. Where d chose a direction, s chooses the size of the constant, so that a small constant can be encoded in one byte even when the destination is a word. The third is a special short form for adding a constant to the accumulator, which is why it needs no operand byte at all and is only one byte longer than the constant itself.",
          "example": "`ADD AX,4789H` uses the third template. AX is the accumulator, W = 1 because a word is added, so the opcode byte is 00000101, which is 05H, and the constant follows as two bytes low byte first: 89H then 47H. The instruction is 05 89 47, which is the hex the slide prints. The same addition written as `ADD WORD PTR [BX],4789H` would have to use the second template and would be longer, because the destination is not the accumulator.",
          "connect": "The three templates are why the assembler is not a simple lookup: it has to pick the shortest template that fits the operands, which is the same decision that made `ADD AX,1` and `INC AX` different instructions in Lecture 6.",
          "blocks": [
            {
              "type": "table",
              "head": [
                "Form",
                "Bits",
                "Followed by"
              ],
              "rows": [
                [
                  "R/M with R",
                  "0 0 0 0 0 0 d W",
                  "Mod reg R/M"
                ],
                [
                  "Immediate to R/M",
                  "1 0 0 0 0 0 s W",
                  "Mod 0 0 0 R/M, then Data"
                ],
                [
                  "Immediate to AC",
                  "0 0 0 0 1 0 W",
                  "Data"
                ]
              ],
              "caption": "The three ADD templates from the slide.",
              "source": "lecture",
              "sourceNote": "Slide 23. The slide's first row prints eight bits then the Mod reg R/M byte; the third row prints seven bits then W."
            },
            {
              "type": "code",
              "lang": "text",
              "title": "ADD AX,4789H, field by field",
              "code": "template          immediate to AC\nopcode            0 0 0 0 0 1 0 W\nW = 1             a word is added\nopcode byte       0 0 0 0 0 1 0 1   =  05\ndata              1 0 0 0 1 0 0 1   =  89   (low byte of 4789H)\n                  0 1 0 0 0 1 1 1   =  47   (high byte)\n\nADD AX, 4789H = 05 89 47",
              "source": "lecture",
              "sourceNote": "Slide 24, which prints 058947 beside the immediate-to-AC template.",
              "keyPoints": [
                {
                  "code": "s",
                  "text": "The size bit in the immediate-to-R/M form, where the R/M-with-R form has d for direction."
                },
                {
                  "code": "no operand byte",
                  "text": "The accumulator form needs none, because AX is implied."
                },
                {
                  "code": "low byte first",
                  "text": "4789H is written as 89 47, the same order as every other word in the lecture."
                }
              ]
            }
          ]
        },
        {
          "heading": "INC: one operand, one opcode, INC AL is FEC0",
          "define": "The last encoding slide is **More Machine Language codes (INC)**. Its template is **R/M**, written as **1 1 1 1 1 1 1 W** followed by **Mod 0 0 0 R/M**, and its worked example is **INC AL = FE C0**.",
          "explain": "INC has a single operand, so there is nothing for a d bit to choose between and nothing for a REG field to name; the template leaves the REG bits fixed at 000 the way the immediate form did. What is left is the W bit, for the size, and the R/M field with its MOD bits, for the operand. Compare it with the MOVs: the same second byte, read with the same two tables, but a different opcode byte because the operation is different.",
          "example": "`INC AL` = FE C0. FEH is 1111 1110, the INC opcode with W = 0 for a byte; C0H is 11 000 000, so MOD = 11, the REG bits are the fixed 000, and R/M = 000 which Table 4-3 reads as AL with W = 0. `INC AX` would be 40H, one byte, because the 8086 has the short single-byte forms for INC on a register from Lecture 6; the template on this slide is the general one that also reaches memory.",
          "connect": "That contrast is worth holding on to: the same operation can have a one-byte encoding for a register and a two-byte general encoding that also covers memory, and the assembler picks whichever fits the operand you wrote.",
          "blocks": [
            {
              "type": "code",
              "lang": "text",
              "title": "INC AL, field by field",
              "code": "template          1 1 1 1 1 1 1 W   Mod 0 0 0 R/M\nW = 0             a byte is incremented\nopcode byte       1 1 1 1 1 1 1 0   =  FE\n\nMOD = 1 1         R/M is a register\nREG = 0 0 0       fixed, INC names no second operand\nR/M = 0 0 0       AL   (Table 4-3, W = 0)\nsecond byte       1 1 0 0 0 0 0 0   =  C0\n\nINC AL = FE C0",
              "source": "lecture",
              "sourceNote": "Slide 25, with the slide's own bit rows and hex digits.",
              "keyPoints": [
                {
                  "code": "W",
                  "text": "The only bit of the opcode byte that changes with the operand size."
                },
                {
                  "code": "fixed REG",
                  "text": "000 in the second byte, as in the immediate forms."
                },
                {
                  "code": "two bytes",
                  "text": "The general form is longer than the one-byte register form of INC from Lecture 6."
                }
              ]
            }
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Machine language",
          "definition": "The native binary code that the microprocessor understands and uses as its instructions to control its operation."
        },
        {
          "term": "Opcode",
          "definition": "The first field of an instruction, one or two bytes, that says which operation to perform. For the MOV instructions in this lecture its top six bits are 1 0 0 0 1 0."
        },
        {
          "term": "D bit",
          "definition": "The direction bit at the end of an opcode byte: D = 1 means the data flows to REG from R/M, D = 0 means it flows from REG to R/M."
        },
        {
          "term": "W bit",
          "definition": "The size bit at the end of an opcode byte: W = 1 means a word and above data flow, W = 0 means a byte data flow."
        },
        {
          "term": "MOD field",
          "definition": "The first two bits of the MOD-REG-R/M byte. 00 = no displacement, 01 = 8-bit sign-extended displacement, 10 = 16-bit signed displacement, 11 = R/M is a register."
        },
        {
          "term": "REG field",
          "definition": "The three bits of the MOD-REG-R/M byte that name a register, read from Table 4-3 with the W bit choosing the byte or word column. In some templates it is fixed, as in the immediate forms where it is 000."
        },
        {
          "term": "R/M field",
          "definition": "The three bits of the MOD-REG-R/M byte that name either a register (when MOD = 11, from Table 4-3) or a memory addressing mode (from Table 4-4)."
        },
        {
          "term": "Displacement",
          "definition": "A constant added to the address in the operand, stored in the instruction after the MOD-REG-R/M byte as 0, 1 or 2 bytes depending on MOD."
        },
        {
          "term": "Immediate",
          "definition": "A constant used as data rather than as an address, stored in the instruction as 0, 1 or 2 bytes."
        },
        {
          "term": "Sign-extended displacement",
          "definition": "A one-byte displacement widened to sixteen bits by copying its top bit, so FFH means -1 and not +255."
        },
        {
          "term": "Direct addressing",
          "definition": "The special addressing mode: MOD = 00 with R/M = 110 means there is no base register and a two-byte address follows the operand byte."
        },
        {
          "term": "Accumulator form",
          "definition": "A short instruction template that names no operand because the accumulator is implied, such as ADD's 0000010 W + Data."
        },
        {
          "term": "Segment register code",
          "definition": "The three-bit code from Table 4-6 that names a segment register in the REG field of a segment-register MOV: 000 ES, 001 CS, 010 SS, 011 DS, 100 FS, 101 GS."
        },
        {
          "term": "s bit",
          "definition": "The bit in ADD's immediate-to-R/M template, 100000 s W, that chooses the size of the constant."
        }
      ],
      "oral": [
        {
          "concept": "Why an instruction on the 8086 can be one byte long or thirteen, and why no list of them all exists.",
          "answer": "An instruction is built from four fields, opcode, MOD-REG-R/M, displacement and immediate, and a field that is not needed is left out. A register-to-register instruction needs only the first two and comes out two bytes; an instruction with a two-byte displacement and a two-byte immediate needs all four and comes out longer. Because every operation has a different encoding for each combination of operands and sizes, the number of variations runs past 100,000 and no complete list is published."
        },
        {
          "concept": "What the D bit and the W bit each control, and where they sit.",
          "answer": "They are the last two bits of the opcode byte. D is the direction: D = 1 means the data flows to REG from R/M, D = 0 means from REG to R/M. W is the size: W = 1 is a word and above data flow, W = 0 is a byte data flow. W also decides which column of Table 4-3 is used to read a register code."
        },
        {
          "concept": "Explain the four values of the MOD field and what each one costs in bytes.",
          "answer": "00 means no displacement and the instruction stops after the operand byte. 01 means an 8-bit sign-extended displacement follows, one byte. 10 means a 16-bit signed displacement follows, two bytes. 11 means R/M is a register, so there is no displacement and Table 4-3 is used for the R/M field instead of Table 4-4."
        },
        {
          "concept": "Take MOV DL,[DI+1] apart into its bytes and say what each field does.",
          "answer": "It is 8A 55 01. 8AH is the opcode with the six MOV bits plus D = 0 and W = 0, so a byte flows from REG into R/M and the memory operand is the destination. 55H is 01 010 101: MOD = 01 so one displacement byte follows, REG = 010 is DL, R/M = 101 is DS:[DI] from Table 4-4. The last byte 01H is the displacement, sign-extended to sixteen bits."
        },
        {
          "concept": "Why MOV [1000H],DL is four bytes while MOV [BP],DL is three, even though the R/M field is 110 in both.",
          "answer": "Because MOD changes the meaning of that code. With MOD = 00, R/M = 110 is the special addressing mode, direct addressing, so no base register is used and a two-byte address follows, making the instruction four bytes. With MOD = 01, R/M = 110 is SS:[BP] as Table 4-4 says, and only a one-byte displacement follows, making it three bytes."
        },
        {
          "concept": "How do you know from the bytes alone that 8C CB is MOV BX,CS?",
          "answer": "8CH is the segment-register MOV opcode. CBH is 11 001 011: MOD = 11 so R/M is a register, REG = 001 which Table 4-6 reads as CS, R/M = 011 which Table 4-3 reads as BX with W = 1. The general register sits in the R/M field and the segment register in the REG field. CS can be read this way but not loaded, because MOV CS,R/M and POP CS are not allowed."
        },
        {
          "concept": "Why does ADD need three code templates, and which one does ADD AX,4789H use?",
          "answer": "Because its operand pairs differ too much for one opcode: R/M with R for register or memory destinations with a register source, immediate to R/M for a constant destination that is not the accumulator, and immediate to AC for a constant added to the accumulator. ADD AX,4789H uses the accumulator form, 0000010 W with W = 1 giving 05H, followed by the constant low byte first, 89 47, so the instruction is 05 89 47."
        }
      ],
      "professorQuestions": [],
      "professorNote": "This lecture's slide set ends with the INC encoding example and contains no questions slide, so there are no questions to reproduce verbatim.",
      "needsChecking": [
        {
          "text": "Table 4-4's row for R/M = 110 reads SS:[BP] with an asterisk note pointing to a special addressing mode in the text. On its own the table would mislead, because with MOD = 00 that code means direct addressing instead, and the lecture only shows that four slides later with MOV [1000H],DL.",
          "where": "Slide 7, Table 4-4; slide 19"
        },
        {
          "text": "The slides present Table 4-4 as the addressing modes for the R/M field without saying that the table only applies when MOD is not 11. The dependence is implied by Table 4-1 but never stated.",
          "where": "Slides 5 and 7"
        },
        {
          "text": "The ADD slide's immediate-to-R/M template, 100000 s W, uses an s bit that the slides never explain; the reader is left to infer that it chooses the size of the constant.",
          "where": "Slide 23"
        },
        {
          "text": "The ADD accumulator template is printed as seven bits plus W, which reads 0000010W, and the slides never say that AC means the accumulator.",
          "where": "Slides 23 and 24"
        },
        {
          "text": "The INC slide shows the general two-byte template and INC AL = FE C0, but Lecture 6 gave one-byte INC register forms such as 40H to 47H. The slides do not reconcile the two.",
          "where": "Slide 25"
        },
        {
          "text": "The slide labelled MOV Num,DL encodes MOV [1000H],DL, so the label and the example use different names for the same operand.",
          "where": "Slide 19"
        },
        {
          "text": "Table 4-6 lists FS and GS, which are not 8086 segment registers; the table is the one used for later processors as well.",
          "where": "Slide 21"
        },
        {
          "text": "The lecture states that instructions run from 1 to as many as 13 bytes and that there are over 100,000 variations with no complete list, but every worked example is between two and six bytes, so the long end of the range is never shown.",
          "where": "Slide 2"
        },
        {
          "text": "Figure 4-1(a) is referenced by number only; the figure itself is drawn on the slide without its textbook caption, so the exact wording of the original figure cannot be confirmed from the slides.",
          "where": "Slide 3"
        },
        {
          "text": "This lecture set carries no questions slide, unlike the earlier lectures, so the Professor's Questions section here is empty by necessity rather than by choice.",
          "where": "Whole slide set, 25 slides"
        }
      ],
      "recap": [
        "Machine language is the microprocessor's own binary code; on the 8086 through 80286 instructions take the 16-bit form of Figure 4-1(a) and run from 1 to 13 bytes, with over 100,000 variations and no complete list.",
        "The four fields are opcode (1-2 bytes), MOD-REG-R/M (0-1), displacement (0-1) and immediate (0-2); a field that is not needed is left out, which is why the length varies.",
        "D chooses the direction of the data flow (1 = to REG from R/M, 0 = from REG to R/M) and W chooses the size (1 = word and above, 0 = byte).",
        "MOD has four values: 00 no displacement, 01 one sign-extended byte, 10 two signed bytes, 11 R/M is a register.",
        "Table 4-3 gives the register codes in a byte column and a word column; Table 4-4 gives the memory addressing modes, with SS for the four modes that use BP.",
        "MOD = 00 with R/M = 110 is the special case: direct addressing, with a two-byte address following, not SS:[BP].",
        "Segment registers are named by Table 4-6 in the REG field of the 8C opcode, and CS can be read but not loaded.",
        "ADD has three templates (R/M with R, immediate to R/M with an s bit, immediate to AC), and INC uses one general template, 1111111 W plus Mod 000 R/M, so INC AL is FE C0."
      ]
    }
  ]
};
