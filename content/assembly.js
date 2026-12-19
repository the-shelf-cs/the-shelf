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
              "text": "The lecture carries two further **Why Assembly in 2026?** slides that are pictures only. Their content cannot be read from the file, so nothing is claimed about them here."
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
      "professorNote": "These three questions are the ones written on the slides, with the answers the slides give.",      "recap": [
        "Assembly is low-level and machine specific: one assembly instruction is one machine instruction, translated by the assembler.",
        "A compiler turns high-level language into assembly; the assembler turns assembly into machine language.",
        "The 8086 has 16-bit registers, a 16-bit data bus, 1MB of memory, and a word size of 1 byte on these slides.",
        "1MB at one byte per word gives 2^20 words, so the address bus is 20 bits and two words are fetched at a time.",
        "Memory map: RAM 640K at 00000h, video RAM 128K at A0000h, ROM 256K at C0000h, with the IVT and BIOS data area at the bottom of RAM.",
        "x86 is little-endian: the least significant byte goes to the lowest address, so 0529H is stored 29 then 05.",
        "An absolute address is 20 bits; a segment : offset pair adds to it, as in 04F00 + 0003 = 04F03.",
        "Fetch, decode, execute: the processor reads the instruction, decodes it, and carries it out, one instruction at a time."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة الأولى دي بتعمل شغلتين مع بعض. الشغلة الأولى إنها تعرّفك بالمادة نفسها: مواعيدها، وتقسيم الدرجات، والأدوات اللي هتشتغل بيها في السكاشن، والمكان اللي المادة واقفة فيه وسط مواد تانية. والشغلة التانية، وهي الأهم، إنها تبدأ الشغل التقني من أصله: قبل ما تكتب أول سطر assembly لازم تكون فاهم الحاسوب بيعمل إيه.",
          "الصورة اللي المحاضرة بتبنيها بسيطة. الـ memory صف طويل من الـ bytes، وكل byte له address، والـ processor بيجيب الأوامر من الـ memory وينفّذها، والـ buses هي اللي بتنقل العناوين والبيانات بين الاتنين. المحاضرات السبع الجاية كلها مبنيّة على الصورة دي، فأي جزء فيها مش راسخ في دماغك هتلمسه تاني في المحاضرة اللي بعدها.",
          "واللي المفروض تخرج بيه من المحاضرة: تعرف الفرق بين machine language و assembly language و high-level language، وتفهم fetch و decode و execute، وتعرف أرقام الـ 8086 الأساسية وخريطة الـ 1MB بتاعته، وتفهم ليه `0529H` بيتخزن `29` وبعدها `05`، وإزاي عنوان 20-bit بيتبني من segment و offset."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "المادة اسمها **CS214P Assembly Language**، ومحاضرتها يوم الأحد من 12.20 pm لـ 2:10 pm. والدرجة مقسومة على خمسة حاجات: practical exam بـ 10%، و midterm بـ 10%، و oral بـ 10%، و project بـ 10%، والـ final بـ 60%. والسكاشن عبارة عن assignments وتمارين محلولة، وبتشتغل فيها على أربع أدوات: **DOSBox**، و **Debug program**، و **emulator 8086**، و **AE-TASM**. والمعيدين على المادة Eng. Amira Sami و Eng. Ahmed Yousri و Eng. Ola Magdy و Eng. Amany Sherief.",
              "لو بصّيت على الأرقام هتلاقي إن أربع حاجات من الخمسة صغيرة ومستمرة، ومجموعها 40% قبل ما تدخل الـ final أصلاً. يعني اللي بيحافظ على الـ 10% بتوعه في السكشن والميدتيرم والشفوي والمشروع بيدخل الامتحان النهائي وهو ضامن 40، واللي بيأجّل كل حاجة للآخر بيبقى محتاج 60 من 60، وده مش بيحصل. والأدوات اللي في الجدول مش رفاهية: **DOSBox** بيشغّل جهاز DOS صغير جوّه الكمبيوتر بتاعك، و **Debug** بيخليك تكتب machine code بإيدك وتشوفه بيتنفّذ، والـ **emulator** بيوريك الـ 8086 نفسه وهو شغال، و **AE-TASM** هو الـ assembler اللي بيطلّع من ملف الـ source بتاعك برنامج executable.",
              "مثال بالأرقام: طالب خد الـ 10% كاملة في الأربع حاجات وجاب في الـ final نص الدرجة، يعني 30 من 60، بيقفل المادة بـ 70 من 100. فالدرجات المستمرة دي مش شكل، هي اللي بتفرق فعلاً.",
              "والصلة باللي جاي: المحاضرة الثالثة كلها **DEBUG**، والمحاضرة الرابعة هي الـ **assembler**، يعني الأداتين اللي في الجدول دول بيحملوا معظم الجانب العملي في المادة."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "أهداف المادة مكتوبة كقائمة، وأسهل طريقة تقراها إنك تقسّمها نصّين. النص الأول كله **فهم**: تفهم الـ **hardware** بتاع الكمبيوتر الشخصي، وتفهم **machine-language code** والـ **hexadecimal format**، وتفهم الخطوات اللي بتحصل عشان برنامج يتعمله **assemble** ويتعمله **link** ويتنفّذ. والنص التاني كله **تنفيذ**: تكتب برامج assembly تتعامل مع الكيبورد والشاشة، وتعمل عمليات حسابية، وتحوّل بين **ASCII** و **binary**، وتعمل **search** و **sort** في table، وتتعامل مع **disk I/O**، وكمان تتبع تنفيذ الـ machine كوسيلة debugging، وتكتب **macro instructions** بتاعتك، وتعمل link لبرامج معمولها assemble لوحدها وتطلّع منهم executable واحد.",
              "النص التاني هو اللي بيتقاس عليه فعلاً، لأن الـ project والـ practical exam بيقيسوا \"تعرف تعمل\" مش \"تعرف تقول\". والنص الأول هو الأرضية: من غيره التنفيذ بيبقى حفظ، ومعاه كل instruction بتفهمها ليه موجودة.",
              "مثال: هدف \"الكيبورد والشاشة\" بيتحقق بالظبط في المحاضرة السادسة، وبأصغر برنامج ممكن: تقرا character واحد بـ `INT 21H` والـ function `01H`، وتطبعه تاني بـ `02H`.",
              "والربط: الأهداف دي هي خريطة المادة كلها. فهم الـ hardware (المحاضرة 1 و2) بيجي قبل الـ machine code والـ hex (المحاضرة 3 و8)، وسلسلة assemble-link-execute هي المحاضرة 5."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "المادة دي واقفة في نص سلسلة، مش لوحدها. **Logic Design** مادة سنة أولى، و **Computers Architecture and Organization** سنة تانية، و **Assembly Language** سنة تالتة، وبعدها في سنة رابعة **Compilers** و **Microprocessors** و **Embedded Systems**.",
              "السلسلة ماشية في اتجاه واحد. الـ logic design بيديك الـ gates والـ registers، والـ architecture بيديك تنظيم الـ processor والـ memory بتاعته، والـ assembly هو المكان اللي بتبرمج فيه التنظيم ده بشكل مباشر، والمواد اللي في سنة رابعة إما بتحوّل لكده (الـ compilers بتترجم للـ assembly) أو بتمدّه على شرايح حقيقية (microprocessors و embedded systems). يعني إنت مش بتبدأ من الصفر، إنت بتستخدم حاجات اتعلمتها قبل كده بشكل أوضح وأقرب للجهاز.",
              "وليه ده مهم؟ عشان يفسّر لك ليه المحاضرة بتدخل بسرعة في تفاصيل الـ 8086 من غير مقدمة طويلة. مادة الـ memory والـ buses دي مش جديدة عليك، دي حاجة سنة تانية بتتستخدم هنا تاني، فالوقت بيتوفّر للتفاصيل الجديدة.",
              "مثال: لما المحاضرة الثامنة ترمز `MOV AX,F000H` إلى `B8 00 F0`، إنت في اللحظة دي بتستخدم logic من سنة أولى (الـ bit fields)، و architecture من سنة تانية (register file و opcode)، و الـ assembler من المادة دي، كله في سطر واحد."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "فايدة الـ assembly هنا مش \"اكتب برنامج\"، الفايدة إنك تشوف الطبقة اللي اللغة العالية بتخبيها. بالتحديد أربع حاجات: إنه يوريك إزاي البرنامج بيتعامل مع الـ **operating system** والـ **processor** والـ **BIOS**؛ وإزاي البيانات بتتمثّل وتتخزن في الـ memory وعلى الأجهزة الخارجية؛ وإزاي الـ processors بتوصل للـ instructions وتنفّذها، وإزاي الـ instructions نفسها بتوصل للبيانات وتعالجها؛ وإزاي البرنامج بيوصل للأجهزة الخارجية.",
              "الفرق إنك في لغة عالية حد بيقولك \"ده اللي بيحصل\"، أما في assembly إنت بتشوف اللي بيحصل بعينك: registers بتسميها بالاسم، وinstruction ورا instruction، والقيمة بتتغيّر قدامك.",
              "مثال تقدر تجربه بنفسك في DEBUG: النقطة التانية بتقول إن الـ word في الـ memory بيتخزن بايتين، والـ byte الأقل أهمية (least significant) بييجي الأول، فتقدر تعمل dump للـ memory وتشوف البايتين بنفسك بدل ما تاخدها على الثقة.",
              "والربط: دي الحُجّة اللي المادة كلها ماشية عليها. والسلايد اللي بعدها بتعمل نفس الحُجّة، بس بصيغة \"ليه لسه بنستخدمه في 2026\" بدل \"ليه هو مفيد كمعرفة\"."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "البرامج المكتوبة بـ assembly بتاخد **memory أقل ووقت تنفيذ أقل**، وبتدي المبرمج مرونة إنه يعمل **low-level machine operations** ومهام تقنية عالية. وفي نفس الوقت معظم البرامج دلوقتي مكتوبة بلغات عالية، فالعادة الشائعة إنك تعيد كتابة الأجزاء اللي وقتها حرج (**time-critical**) بـ assembly، والباقي تسيبه على اللغة العالية.",
              "النقطة التالتة دي هي الصادقة، وهي اللي بتخلي الـ assembly عايش. محدش بيكتب تطبيق كامل بـ assembly، بيكتب الجزء الصغير السخن بـ assembly لأنه الطريقة الوحيدة تقول للمعالج بالظبط يعمل إيه، من غير compiler يقرر عنك.",
              "مثال: برنامج الـ repetitive move في المحاضرة السادسة بينقل 12 character بـ loop من أربع instructions. الـ loop في لغة عالية بيعمل نفس الشغل، لكن نسخة الـ assembly بتقول لك بالظبط أنهي register فيه الـ count، وإمتى الـ count بيتنقص.",
              "والربط: دي نفس حُجّة سلايد الـ prerequisites بس من الناحية التانية. الـ compilers (سنة رابعة) هي اللي بتولّد الكود ده، فاللي عارف شكل الناتج عارف الـ compiler لازم يطلّع إيه."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "فيه تلات مستويات للبرمجة، والفرق بينهم في حاجة واحدة: السطر الواحد بيتحول لكام instruction. **Machine language** هي instructions متخزنة كسلسلة من واحد وصفر، والـ processor بينفّذها واحدة واحدة. **Low-level assembly language** هي نفس الـ instructions بس مكتوبة بصيغة رمزية (**symbolic**) معمولة لـ processor معين، وفيها مقابلة **one-to-one** مع الـ machine code. **High-level language** معمولة تشيل من طريقك تفاصيل الـ hardware، والسطر الواحد فيها بيولّد كتير من الـ low-level instructions.",
              "والترجمة كده: الـ **compiler** بيترجم من اللغة العالية للـ assembly، والـ **assembler** بيترجم من الـ assembly للـ machine language. يعني الاتنين مش نفس الحاجة، وكل واحد له مكانه في السلسلة، والـ compiler فوق والـ assembler تحت.",
              "مثال: `ADD AX,BX` في الـ assembly هي instruction واحدة في الـ machine زي `03 C3`. أما سطر زي `c = a + b;` في لغة عالية فبيتحول لكذا حاجة: حمّل `a`، حمّل `b`، اجمع، خزّن `c`، وكمان أي حاجة الـ compiler محتاجها حواليهم.",
              "والربط: السلايد دي هي تعريف المادة نفسها. الـ assembly هو المستوى اللي فيه المبرمج لسه بيكتب سطر لكل instruction، وعشان كده كل instruction في المحاضرات من 6 لـ 8 ينفع تترمّز بإيدك."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "التعريف محتاج تمسك فيه كلمتين. **Assembly language** هي low-level programming language للكمبيوتر أو لأي جهاز قابل للبرمجة، ومربوطة بـ **computer architecture** معينة بالتحديد. الكلمة الأولى **low-level** معناها إنك قريب من الـ machine: سطر لكل instruction، وإنت اللي بتقرر أنهي register فيه إيه. والكلمة التانية **specific to a particular architecture** معناها إن البرنامج مش portable: الـ instructions اللي موجودة على 8086 ممكن متكونش موجودة على processor family تانية، وحتى لو موجودة فالـ encodings مختلفة.",
              "وفي حاجة تانية في التعريف بتفسّر مصدر الاختلاف ده: كل personal computer فيه **microprocessor**، وهو اللي بيدير الأنشطة الحسابية والمنطقية والتحكمية، وكل family من الـ processors ليها **مجموعتها من الـ instructions** اللي بتعمل حاجات زي قراءة من الكيبورد أو عرض على الشاشة. فمادام الـ instruction set بيتغير من family لـ family، اللغة اللي بتكتب بيه بتتغير معاه.",
              "مثال: المادة دي بتكتب assembly للـ **8086**. أوامر زي `MOV AX,BX` و `INT 21H` ليها معنى لأن الـ 8086 و DOS بيوفروا الأوامر دي. لو نقلت نفس الـ source لـ processor family تانية، الـ instruction set كله بيتغير، والبرنامج مش هيتنفّذ.",
              "والربط: التعريف ده بيقفل الدايرة مع سلايد المستويات. الـ assembly واقف بين الـ machine code اللي الـ processor بينفّذه واللغات العالية اللي الـ compiler بيطلّعها، ومربوط بـ processor family واحدة بالتعريف."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "الـ memory في أبسط وصف: صف طويل من الـ **bytes**. كل byte له **address**، والـ **word** هو مجموعة البتّات اللي الـ processor بيتعامل معاها كوحدة واحدة، و **word size** هو حجم الـ word ده مقاس بالـ bits. صورة السلايد بتحط القيمة `0101 0000 0000` عند العنوان `500H`، و instruction اسمه `LOAD 361` عند `502H`، والبيانات `2` عند `361H`، والـ memory هنا **1MB**.",
              "الفكرة اللي لازم تثبت في دماغك: الـ processor مش بيقرا \"قيمة\"، هو بيقرا \"**القيمة اللي عند عنوان**\". عشان كده نفس الرقم ممكن يكون بيانات أو instruction، والفرق مش في الرقم نفسه، الفرق في مكانه وفي اللي الـ processor متقاله يعمله بيه.",
              "وليه ده مهم؟ لأن كل باقي المادة بتتكلم باللغة دي: addresses و words وأحجام memory. والسلايد اللي بعدها بتحوّل المفردات دي لمعادلة تحسب بيها.",
              "مثال: في صورة السلايد، الـ instruction اللي عند `502H` هو `LOAD 361`، والبيانات اللي بيحمّلها هي الـ `2` اللي متخزنة عند `361H`. عنوان فيه أمر، وعنوان تاني فيه رقم، والأمر هو اللي بيقول عنوان الرقم.",
              "والربط: دي المفردات اللي هتستخدمها في كل اللي جاي، والمعادلة اللي جاية (`memory size in words = memory size in bits / word size`) هي أول استخدام ليها."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "الـ processor بيكرر تلات خطوات على طول: **fetch** إنه يجيب الـ instruction الجاية من الـ memory، و **decode** إنه يعرف هي أنهي عملية، و **execute** إنه ينفّذها. في السلايد، البايت `01110011` بيتجاب من الـ memory، ويتفكّ لـ `ADD 5,2`، ويتنفّذ فيطلّع `00000111` اللي هو `7`.",
              "وإزاي بيعمل كده؟ الـ processor مش بيفهم البايت بالمعنى، هو بيدوّر عليه في جدول. خطوة الـ **decode** هي البحث ده بالظبط، واللي بيحوّل `01110011` لعملية add والـ operands بتاعتها `5` و `2`. وبعدها الـ **execute** بيطلّع الناتج `7`، واللي هو `00000111` في تمن بتّات.",
              "وليه ده مهم؟ لأن الدورة دي هي اللي كل برنامج في المادة بيمشي تحتها، بما فيها تتبّع DEBUG في المحاضرة الثالثة، حيث أمر `T` بيعمل fetch-decode-execute واحدة بالظبط وبعدها بيطبع الـ registers.",
              "مثال: `01110011` هو الـ machine code، و `ADD 5,2` هو نفس الـ instruction في الـ assembly، و `00000111` هو الناتج. تلات حاجات شكلها مختلف وعملية واحدة، وعشان كده بنقول إن الـ assembly والـ machine code بينهم مقابلة واحد لواحد.",
              "والربط: الدورة دي هي اللي بتستخدم اللي اتكلمنا عنه في السلايد اللي قبلها. الـ fetch محتاج **address** يجيب منه، والـ execute محتاج **word** يشتغل عليه، فمن غير الـ addresses والـ words الدورة دي مكنتش هتعرف تبدأ."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "جوّه الـ CPU تلات حاجات: الـ **ALU** (arithmetic and logic unit) اللي بيعمل الحساب والمنطق، والـ **CU** (control unit) اللي بيوجّه العملية، والـ **registers** اللي بتحمل القيم اللي بيتشغل عليها. والاتصال بين الـ CPU والـ memory والأجهزة بيتم على تلات **buses**: الـ **address bus** اللي بيحمل العنوان، والـ **data bus** اللي بيحمل البيانات، والـ **control bus** اللي بيحمل الإشارات اللي بتقول ده read ولا write.",
              "الـ bus أصلاً مجموعة أسلاك متوازية بيشترك فيها كذا جزء في الجهاز. والـ address bus **اتجاه واحد**: الـ processor بيقول \"فين\". والـ data bus **اتجاهين**: البيانات بتدخل في الـ read وتطلع في الـ write. والـ control bus بيحمل التوقيت وقرار الـ read/write، فالـ memory تعرف تطيع مين من الاتنين.",
              "وليه مهم؟ لأن الـ buses دي هي الأسلاك اللي بتخلّي الـ fetch و decode و execute ممكنين، وكمان هي اللي بتحط حدود الجهاز، وده موضوع السلايد الجاية: الـ address bus بـ 20 bit هو سبب إن الـ 8086 يوصل لـ 1MB.",
              "مثال: قراءة الـ instruction اللي عند `502H` هي **bus cycle** واحدة: الـ address bus بيحمل `502H`، والـ control bus بيحمل إشارة read، والـ data bus بيرجّع البايت اللي متخزن هناك.",
              "والربط: السلايد دي هي الحلقة اللي بتوصل الـ CPU بالـ memory اللي اتكلمنا عنها. من غير الـ buses دي الـ fetch مكنش عرف يجيب الـ instruction من الـ address."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "الأرقام اللي لازم تفضل في دماغك عن الـ 8086: **registers** بـ 16-bit، و **data bus** بـ 16-bit، و **internal memory** بـ 1MB، و **word size** بـ 1 byte. ومن الأرقام دي بيطلع سؤالين: كام bit للـ **address bus**؟ **20 bit**. وكام word ينفع يتجاب من الـ memory في المرة الواحدة؟ **2 words**.",
              "وإزاي طلعوا؟ الـ 20 bit جايين من حجم الـ memory: 1MB هو 2^20 byte، والـ word هنا = byte، فعشان تسمّي كل word محتاج 20 bit. والـ 2 words جايين من الـ data bus: عرضه 16 bit والـ word = 8 bit، فبيعدّي عليه اتنين في المرة.",
              "وليه ده مهم؟ لأن الأرقام دي بتتستخدم في كل محاضرة جاية: registers المحاضرة التانية 16 bit، وعناوينها 20 bit، وحقول الـ machine code في المحاضرة الثامنة مبنيّة على الـ word size ده.",
              "مثال: بـ registers 16-bit أكبر قيمة ينفع register يحملها هي `FFFFH` يعني 65535. وبـ address bus 20-bit أكبر عنوان هو `FFFFFH` يعني 1048575، وده آخر الـ 1MB.",
              "والربط: السؤالين اللي في السلايد مش أسئلة حفظ، هما نفس المعادلة اللي فاتت (`memory size in words = memory size in bits / word size`) مطبّقة على أرقام الـ 8086."
            ]
          },
          {
            "id": "s-12",
            "paragraphs": [
              "الـ 1MB مش سايبة كلها ليك، هي مقسومة تلات بلوكات. **ROM** بحجم 256K من `C0000h` لـ `FFFFFh`، وجوّاها **64K base system ROM** و **192K memory expansion area ROM**. و **Video display RAM** بحجم 128K من `A0000h` لـ `BFFFFh`. و **RAM** بحجم 640K من `00000h` لـ `9FFFFh`، وفي أقل عناوينها الـ **Interrupt Vector Table** والـ **BIOS data area**.",
              "إزاي تتأكد إن القسمة صح؟ اجمع البلوكات التلاتة: 640K + 128K + 256K = 1024K، والـ 1024K هو الـ 1MB. مفيش جزء سايب ومفيش جزء متكرر.",
              "وليه ده مهم؟ عشان تعرف إنت بتشتغل فين. البلوك اللي برنامجك بيستخدمه هو الـ 640K RAM، بس أقل عناوينه مش فاضية لبياناتك، لأن الـ interrupt vector table والـ BIOS data area قاعدين هناك، فأي كتابة عشوائية في أول الـ RAM بتضرب حاجة النظام محتاجها.",
              "مثال: متغيرات برنامجك بتقعد في بلوك الـ 640K. والـ BIOS data area جوّه البلوك ده هي اللي DEBUG بيعرضها في المحاضرة الثالثة، لما `40[0]H` بيوريك عناوين الـ serial والـ parallel ports و equipment status word.",
              "والربط: الخريطة دي بتفسّر ليه عناوين الـ segments في السلايد الجاية بتبدأ من الأماكن دي، وليه الـ interrupt vector table اللي المحاضرة الثالثة بتقراه من خلال `INT` له عنوان ثابت في أقل الـ RAM."
            ]
          },
          {
            "id": "s-13",
            "paragraphs": [
              "الـ Intel x86 بيستخدم **little-endian**، ودي قاعدة واحدة بس محتاج تفهمها: **البايت الأقل أهمية (least significant byte) هو اللي بيتخزن في العنوان الأقل**. عشان تخزّن `0529H` في الـ memory محتاج **2 words**، والبايتات بتمشي الأقل الأول: `29` عند `04A26` و `05` عند `04A27`. في الـ register القيمة بتتكتب `05 29`، لكن في الـ memory بتلاقيها `29` وبعدها `05`.",
              "وإزاي بترجع تقراها؟ الـ processor بيقرا البايتين بالترتيب من العنوان الأقل، وبعدين يركّب اللي جه التاني كـ **high byte** واللي جه الأول كـ **low byte**. يعني قراءة البايتين وتبديلهم بيرجّعلك الرقم الأصلي.",
              "وليه ده مهم؟ لأن كل **memory dump** في DEBUG ماشي على القاعدة دي، وعشان كده لما المحاضرة الثالثة تعمل `MOV [0016],AX` و `AX = 0248`، هتلاقي في الـ memory `48 02` مش `02 48`.",
              "مثال: خزّن `0529H` عند `04A26`: الـ memory بتوري `29` عند `04A26` و `05` عند `04A27`. ولو قرأت الـ word تاني من `04A26`، القيمة بترجع `0529H` زي ما كانت بالظبط.",
              "والربط: القاعدة دي بتكمّل فكرة العنوان اللي بدأت من السلايد الثامنة. الـ memory بتتقرا بالعنوان، والقيمة نفسها ليها اتجاه: الأقل أهمية الأول."
            ]
          },
          {
            "id": "s-14",
            "paragraphs": [
              "فيه نوعين عناوين. الـ **absolute address** قيمة 20-bit بتشاور على مكان معين في الـ memory مباشرة. والـ **segment : offset address** بتجمع بداية الـ segment مع قيمة الـ offset. مثال السلايد: `04F03 = 04F00 + 0003`، حيث `04F00` هو الـ segment و `0003` هو الـ offset.",
              "وليه محتاجين الاتنين أصلاً؟ لأن العنوان 20-bit مش بيدخل في register عرضه 16 bit. فالـ 8086 بيحفظه على قطعتين: الـ segment اللي بيقول البلوك بيبدأ فين، والـ offset اللي بيقول إنت جوه البلوك ده قد إيه. واجمع الاتنين تطلّع الـ absolute address اللي الـ memory بتشوفها.",
              "وليه مهم؟ لأن ده الميكانيزم اللي المحاضرة التانية كلها بتطوّره: إزاي `CS:IP` و `SS:SP` و `DS:BX` كل واحد فيهم بيعمل absolute address من زوج registers، كل واحد فيهم 16 bit.",
              "مثال: segment = `04F00` مع offset = `0003` بيدّي `04F03`. غيّر الـ offset لـ `0001` تبقى عند `04F01`؛ وغيّر الـ segment لـ `04C00`، نفس الـ offset `0003` بقى بيشاور على `04C03`.",
              "والربط: دي آخر قطعة في الصورة اللي بدأت من \"الـ memory صف bytes بعناوين\". إحنا كده عارفين إزاي الـ byte بيتخزن، وإزاي بيتقرا، وإزاي العنوان نفسه بيتبني من قطعتين."
            ],
            "extra": "السلايد بتكتب العنوان كده: `04F03 = 04F00 + 0003`. الطريقة الصح لقراءة السطر ده إن الـ segment `04F00` هو في الحقيقة `04F000`، لأن بداية أي segment لازم تكون على boundary والرقم السداسي عشر الأخير فيها دايماً صفر، فبيتكتب من غير الصفر (المحاضرة التانية بتشرح النقطة دي بالتفصيل وبمثال `038E0H = 038EH`). يعني الجمع الحقيقي هو `04F000 + 0003 = 04F003`، والسلايد بتحذف الصفر من الطرفين للاختصار. المحاضرة نفسها بتستخدم الاختصار ده على طول، فمش خطأ، بس لازم تكون واخد بالك منه عشان الأرقام تطلع مظبوطة معاك."
          }
        ]
      }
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
      "professorNote": "The fourth question is written on the slide as a question with two numbered answers, 05C06 and 3; both are correct and answer two different parts of the same sentence.",      "recap": [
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
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة اللي فاتت خلصت على سؤال معلّق: العنوان على الـ **8086** عرضه **20 bit**، والـ **register** عرضه **16 bit** بس، فإزاي عنوان زي ده يتحط في register؟ المحاضرة دي بتحل السؤال ده من أوله: كل عنوان في الـ 8086 هو **segment** + **offset**، والـ registers مقسومة حسب كل واحدة بتشيل أنهي جزء من العنوان.",
          "وبعد كده بنمشي مع البرنامج من الـ **disk** لحد الـ **memory**: الـ **BIOS** بيقوم الجهاز، وبعديه الـ **bootstrap loader** بيحمّل ملفات النظام، والـ **program loader** بيبني الـ **PSP** ويظبط الـ registers قبل ما يسلّم الـ control للبرنامج. وفي الآخر بنشوف الـ **stack** بيتحرك إزاي مع **PUSH** و **POP**.",
          "واللي المفروض تخرج بيه من المحاضرة: تاخد أي instruction على السلايدات وتقول بالظبط بتستخدم أنهي registers، وبتلمس أنهي عنوان في الـ memory، وتحسب العنوان ده بنفسك من segment و offset من غير ما تحتاج تشوفه مكتوب."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "البرنامج في الـ **8086** مش بيتحط في الـ memory كتلة واحدة كبيرة، بيتقسم لتلات **segments**: **code segment** فيه الـ instructions، و **data segment** فيه البيانات والمتغيرات، و **stack segment** بيتحط فيه الـ subroutines والـ calls بتاعتها.",
              "وكل segment ليه **segment register** بيشاور على أول عنوان فيه: **CS** للـ code، و **DS** للـ data، و **SS** للـ stack، و **ES** segment زيادة للاستخدام الحر. والقاعدة المهمة إن كل segment لازم يبدأ على **paragraph boundary**، يعني عنوانه يقبل القسمة على **16** بالعشري أو على **10** بالـ hex، والنتيجة العملية إن آخر رقم في عنوان البداية لازم يكون **صفر** دايمًا.",
              "وهنا الحلقة اللي بتخلي الـ 16 bit تكفي: الـ segment register بيشيل أول أربع أرقام hex بس، والصفر اللي في الآخر مفهوم ومش متخزن. عشان كده `038E0H` و `038EH` و `038E[0]H` كلهم نفس الحاجة، وده مش تسهيل في الكتابة، ده وصف للطريقة اللي الـ processor بيفكر بيها. والـ **offset** بيقول إنت داخل قد إيه جوه الـ segment، والـ processor بيجمع الاتنين ويطلّع الـ **absolute address**.",
              "مثال: لو `DS = 038E(0)H` والـ offset `0032H`، يبقى العنوان الحقيقي `038E0H + 0032H = 03912H`. ولو مشي في الاتجاه التاني، العنوان `28F30H` ينفع يتكتب `28F3:0000`، لأن أول أربع أرقام هي الـ segment وآخر رقم هو الصفر اللي مش متخزن. ولاحظ إن أي عنوان يقدر يتكتب بأكتر من طريقة، فمش لازم تشوف `28F30H` مكتوب بالشكل ده عشان تعرفه.",
              "والربط باللي فات: ده نفس جمع `04F03 = 04F00 + 0003` اللي شفناه في آخر المحاضرة الأولى، بس دلوقتي بقى لكل جزء اسم. الـ code segment بيتقرأ من **CS**، والـ data من **DS**، والـ stack من **SS**، وكل السكشن الجاي مبني على التقسيمة دي."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "الـ registers في الـ **8086** مش كومة أسماء لازم تحفظها، هي خمس عائلات ولكل عائلة شغلانة. **Segment registers** هي `CS, DS, SS, ES` وبتشيل بداية الـ segment. **Pointer registers** هي `IP, SP, BP` وبتشيل **offset** جوه الـ segment. **General purpose** هي `AX, BX, CX, DX` وبتشيل القيم اللي بتشتغل عليها. **Index registers** هي `SI, DI` وبتشيل مكان جوه array أو string. وأخيرًا الـ **flag register** وده بيتسجل فيه وضع آخر عملية.",
              "العائلة بتقولك الوظيفة على طول، من غير ما تفتكر الـ instruction. لما تشوف register في سطر، اسأل نفسك: ده بيشاور على block، ولا على مكان جوه الـ block، ولا هو قيمة بتتحسب؟ الإجابة هي اللي بتحدد إنت بتتعامل مع segment ولا offset ولا بيانات.",
              "مثال: instruction واحدة تقدر تستخدم تلات أنواع مع بعض. `MOV AX,[BX]` بتاخد الـ segment من **DS**، والـ offset من **BX**، والقيمة بتوصل في **AX**، وعشان كده السلايد كاتب جنبها `DS:BX`. لو غيّرت `DS` وحدها، نفس الـ instruction هتقرا من مكان تاني خالص من غير ما تلمس `BX`.",
              "والربط: الـ pointer registers ملهاش معنى لوحدها، معناها في الزوج بتاعها. عشان كده السكشن الجاي هو اللي بيوريك الأزواج دي: `CS:IP` و `SS:SP`، وهم الاتنين اللي بيشتغل عليهم الـ processor في كل instruction تقريبًا."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "**IP** هو الـ **offset address** بتاع الـ instruction الجاية اللي هتتنفذ، والـ processor بيلاقي الـ instruction من `CS:IP`. و **SP** هو الـ offset address بتاع الـ stack، والـ processor بيلاقي بيانات الـ stack من `SS:SP`، أو `SS:BP` لما **BP** يبقى الـ base.",
              "خد بالك من الفرق اللي بيلخبط كتير: `IP` و `SP` مش عناوين، دول **offsets**. بيتجمعوا مع الـ segment register بتاعهم ويكوّنوا العنوان الـ 20 bit. وعشان كده الـ register نفسه 16 bit ومافيش مشكلة، لأن الشغل الحقيقي بيحصل في الجمع مش في التخزين.",
              "وليه ده مهم؟ لأن `IP` دايمًا بيشاور على الـ instruction اللي هتشتغل، فلو غيّرت `IP` انت غيّرت أنهي instruction هيشتغل، وده بالظبط اللي الـ **jump** بيعمله. يعني كل الـ jumps والـ loops في المحاضرة السابعة ماهي إلا كتابة في `IP`.",
              "مثال بالأرقام: لو `CS = 05BE` و `IP = 0000`، الـ processor بيجيب الـ instruction من `05BE0H`. وبعد instruction طولها بايتين، `IP` يبقى `0002`، فالـ fetch الجاي من `05BE2H`. والربط: الـ loader بيظبط `CS:IP` عشان يبدأ البرنامج، و **CALL** و **RET** في المحاضرة السابعة بيعملوا push و pop لـ `IP`، و **PUSH** في السكشن الجاي هو اللي بيحرك `SP`."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "الأربعة `AX` و `BX` و `CX` و `DX` كلهم **general purpose**، بس لكل واحد شغلانة معروفة في السلايد. **AX** بيتستخدم في الـ **I/O** والحساب. **DX** بيتستخدم في الـ I/O وفي **MUL** و **DIV** للأرقام الكبيرة، ولما الناتج يزيد عن 16 bit بيتخزن في `DX:AX`. **CX** هو العداد اللي بيتحكم في عدد مرات الـ **loop**، وكمان القيمة اللي بتحدد كام بتة تتزحزح يمين أو شمال. أما **BX** فهو الوحيد من الـ general purpose اللي ينفع يتكتب بين قوسين في **indirect addressing** زي `MOV [BX],AX`، وكمان بيتستخدم في الحساب وفي string addressing.",
              "دي تخصصات مش قيود على الحساب. أي واحد فيهم ينفع في العمليات الحسابية، بس الـ processor نفسه بيعرف إن `CX` هو العداد، وإن `BX` هو اللي ينفع يبقى عنوان. الفرق ده هو اللي بيخلي الـ instruction الواحدة تبقى قانونية مع register وغير قانونية مع التاني.",
              "مثال من المحاضرات: في المحاضرة السادسة الـ loop اللي بينسخ 12 حرف بيحط `CX = 12` وينتهي بـ `DEC CX` و `JNZ`. وفي المحاضرة السابعة الـ `LOOP` بتعمل الـ decrement ده لوحدها، لأن الـ processor عارف إن `CX` هو العداد. لو حطيت العداد في `AX` الـ `LOOP` مش هتشتغل صح.",
              "والربط: التخصصات دي هي اللي تفسر ليه نفس الـ instruction شكلها مختلف حسب الـ register اللي جواها، وهي كمان اللي بتجهزنا للـ flag register: الحساب على `AX` هو اللي بيظبط الـ **flags** اللي الـ jumps في المحاضرة السابعة بتختبرها."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "الـ **flag register** عرضه **16 bit**، مرقّم من **15** لـ **0**، وفيه تسع بتات ليهم أسماء. **OF** في البت 11، **DF** في 10، **IF** في 9، **TF** في 8، **SF** في 7، **ZF** في 6، **AF** في 4، **PF** في 2، و **CF** في 0. والسلايد بيدي القيمة `0F19H` ويطلب منك تقرا منها حالة النظام.",
              "كل flag بتة واحدة بتحكي حاجة عن آخر نتيجة: `CF` إذا كان فيه **carry** خرج، و `ZF` إذا كانت النتيجة صفر، و `SF` إذا كانت سالبة، و `OF` إذا كان فيه **signed overflow**. يعني قراءة الـ register هي قراءة تقرير آخر عملية، مش حالة الجهاز كله.",
              "مثال: `0F19H` بالـ binary هي `0000 1111 0001 1001`. اقرا البتات المسماة واحدة واحدة: `OF = 1`، `DF = 1`، `IF = 1`، `TF = 1`، `SF = 0`، `ZF = 0`، `AF = 1`، `PF = 0`، `CF = 1`. يبقى آخر عملية عملت carry، والنتيجة مش صفر، والـ nibble الصغير محتاج تعديل.",
              "ولاحظ إن كتير من البتات دي مش هتستخدمها في الحساب اليومي، زي `DF` و `IF` و `TF`، بس بيسألوا عليها في الامتحان الشفوي. والربط: الـ **conditional jumps** في المحاضرة السابعة ماهي إلا اختبار للبتات دي. `JC` بيقرا `CF`، و `JZ` بيقرا `ZF`، و `JS` بيقرا `SF`، و `JO` بيقرا `OF`، وعشان كده لازم تفهم الـ flags قبل الـ jumps."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "السلايد بيعرّف وظايف نظام التشغيل: **file management**، و **input/output**، و **program loading**، و **memory management**، و **interrupt handling**. ولحظة ما الجهاز بيتفتح، الـ processor بيبقى في **reset state** بـ `CS = FFFF[0]H` و `IP = 0000`، يعني أول instruction بتتقرأ من `FFFF0H`، ودي نقطة دخول الـ **BIOS** في الـ **ROM**.",
              "الـ BIOS بيعمل شغل التنضيف قبل أي حاجة: بيصفّر مواقع الـ memory، وبيعمل **parity check** للذاكرة، وبعدين بيتعرف على الأجهزة ويجهزها من خلال الـ **ports** ويوفر خدمات الـ I/O. وفي نفس الوقت بيجهز الـ **Interrupt Vector Table** اللي بتبدأ من العنوان **0** وفيها **256** عنوان كل واحد **4 bytes** على شكل `segment:offset`، والـ **BIOS data area** اللي بتبدأ من `40[0]` وفيها حالة الأجهزة المتوصلة. وفي الآخر بيشوف الـ disk على ملفات النظام وينادي الـ bootstrap loader، واللي بيحمّل ملفات النظام للذاكرة ويسلّمه الـ control.",
              "مثال: لما برنامجك ينادي `INT 21H` عشان يطبع حرف، الطلب بينزل في السلم ده من فوق لتحت: خدمة نظام التشغيل بتشتغل، وتحتها routines الـ BIOS بتكلم كارت الشاشة. والترتيب ده مش تفصيلة، هو السبب إن برنامجك يقدر يشتغل على أجهزة مختلفة من غير ما يعرف حاجة عن الكارت.",
              "والربط: الـ interrupt vector table اللي اتكلمنا عنه هنا هو نفسه اللي **DEBUG** هيعرضه في المحاضرة الثالثة، حيث entry رقم 0 فيها `segment:offset` والـ **ISR** موجود على العنوان ده. يعني السكشن دي بتجهز لك المحاضرة اللي بعدها مباشرة."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "برنامج `.COM` بيتكون من **segment** واحد فيه الـ code والـ data والـ stack مع بعض، وبيستخدم عادة كـ **small utility** أو كـ **resident program** في الذاكرة. أما `.EXE` فبيتكون من segments منفصلة: واحد للـ code، وواحد للـ data، وواحد للـ stack.",
              "الـ **program loader** هو اللي بيستقبل البرنامج ويحطه في الـ memory. أول حاجة بيعملها إنه يبني **PSP** حجمها **256 bytes**، والـ PSP بتخزن حالة البرنامج والـ command line arguments، وبيحط عنوان الـ PSP في `DS` و `ES`. وبعد كده بيسلّم الـ control للبرنامج من أول instruction في الـ code segment عند **offset 0**، وبيكون ظابط `SS:SP` للـ stack.",
              "مثال عملي بيشرح حاجة هتشوفها كل محاضرة: عشان كده هيكل البرنامج القياسي في المحاضرة الرابعة بيبدأ بنقل `@data` إلى `DS`. الـ loader لسه محطّ `DS` على الـ PSP مش على بياناتك، فأول حاجة الكود بتاعك لازم يعملها هي إنه ينقله على الـ data segment بتاعه. من غير السطر ده، كل متغير تكتبه هيتقرأ من مكان غلط.",
              "والربط: ده نفس الـ loader اللي المحاضرة الخامسة هتشرحه بتفصيل أكتر، والـ 256 byte PSP هي السبب إن `DS` و `ES` مش بيشاوروا على متغيراتك في أول سطر في برنامجك، وسبب إن في `.COM` مفيش داعي لنقل `DS` أصلاً، لأن كله في segment واحد."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "الـ **stack** بيعمل تلات حاجات: بيحفظ الـ **return address** لما البرنامج ينادي subroutine، وبيحفظ البيانات اللي هتتبعت للـ subroutine، وبيحفظ حالة الـ system registers عشان تقدر تستخدمها في حسابات تانية. وعنوانه `SS:SP`.",
              "وإزاي بيشتغل؟ الـ stack بيبدأ من **أعلى** عنوان في الـ segment وبيتحرك **لتحت**، ناحية العناوين الأصغر. **PUSH** بتحط word على الـ stack، و **POP** بتشيل word منه. والجزء المحجوز لـ routine معينة اسمه **stack frame**. التحرك لتحت هو اللي بيخلي آخر حاجة دخلت تبقى أول حاجة تخرج، وده معنى **last-in first-out**.",
              "خد الـ trace اللي على السلايد: `AX = 026B` و `BX = 04E3` و `SP = 36`. `PUSH AX` تخلي `SP = 34` وتكتب `6B` في offset 34 و `02` في 35، يعني البايت الصغير الأول. `PUSH BX` تخلي `SP = 32` وتكتب `E3` في 32 و `04` في 33. وبعد كده `POP BX` ترجّع `BX = 04E3` و `SP = 34`، و `POP AX` ترجّع `AX = 026B` و `SP = 36`. لاحظ إن الترتيب في الـ pop مقلوب، ولو عكسته هتبدّل القيمتين.",
              "والربط: الـ trace دي هي كل ميكانيزم **CALL** و **RET** في المحاضرة السابعة: CALL بتعمل push للـ return address، و RET بتعمل pop ليه في `IP`، و `PUSH BP` و `POP BP` في أول procedure بيحفظوا frame pointer بتاع اللي نادى، بنفس الطريقة دي بالظبط."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "إنت بتكتب البرنامج بلغة رمزية، والـ **assembler** بيترجمه لـ **machine code** في صورة `.COM` أو `.EXE`، ولحظة التنفيذ النظام بيحمّل الـ machine code بس في الـ memory. وكل instruction فيها عملية واحدة على الأقل زي move أو add أو return، وحسب العملية ممكن يكون معاها operand واحد أو أكتر بيشاور على البيانات.",
              "خطوات الـ processor التلاتة هي **fetch** و **decode** و **execute**، والأهم إن الخطوات دي ممكن تتداخل مع بعض (**overlapped**). يعني وانت بتنفذ instruction، اللي بعدها بتتفك، واللي بعدها بيتجاب. عشان كده السلايد بيرسمهم تلات صفوف متزحزحة مش صف واحد، والتداخل ده هو أول فكرة عن إن الـ processor مش بيقف يستنى.",
              "مثال كامل بالأرقام: الـ loader حط `.EXE` على `05BE0H` وظبط `CS = 05BE` و `IP = 0000`. لما instruction طولها 2 بايت تتنفذ، `IP` بيزيد 2 فاللي بعدها على `05BE2`. ولما الـ instruction تبقى `mov AL,[0016]` و `DS = 05D1H`، عنوان البيانات يبقى `05D10H + 0016H = 05D26H`، والبايت اللي هناك `4A` يدخل `AL`. والـ instruction نفسها طولها 3 بايت، فـ `IP` بيتحرك 3 واللي بعدها على `05C06`.",
              "والربط: المثالين بيوروا نصّين لكل instruction. الـ operand اللي بيسمّي بيانات بيتحل من خلال `DS`، والـ instruction stream نفسه بيتحرك من خلال `IP`. والسكشن الجاي بيعدد أنواع الـ operands اللي ممكن تقع في النص الأول."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "الـ instruction ممكن يكون معاها **صفر** أو **واحد** أو **اتنين** أو **تلات operands**. وعلى السلايد، وبعد تعريف `WORDX DW 0`، الأربع أشكال هي: `MOV CX, WORDX` والـ operand هنا اسم عادي، و `MOV CX, 25` والـ operand رقم، و `MOV CX, BX` والـ operand register، و `MOV CX, [BX]` والـ operand مكان في الذاكرة على `DS:BX`.",
              "نفس البداية `MOV CX,` بتاخد أربع أنواع مختلفة من الـ operand: متغير ليه اسم، وثابت، وregister، وعنوان محفوظ في register. والأقواس هي اللي بتحول `BX` من قيمة لعنوان: من غير أقواس إنت بتنقل اللي `BX` شايله، وبأقواس إنت بتنقل اللي `BX` بيشاور عليه.",
              "مثال الفرق، وهو أشهر غلطة في أول أسبوع: `MOV CX,BX` بتنقل الرقم اللي في `BX` لـ `CX`، أما `MOV CX,[BX]` فبتنقل الـ word المخزنة على العنوان `DS:BX`. الاتنين شكلهم قريب جدًا وشغلهم مختلف تمامًا، والفرق كله في قوسين.",
              "والربط: الأشكال الأربعة دي هي أساس الـ **addressing modes** في المحاضرة السادسة، حيث نفس الأربعة يبقوا **register** و **immediate** و **direct memory** و **indirect memory** addressing. يعني اللي شفته هنا هو المقدمة اللي هناك هتتوسع فيها."
            ]
          }
        ]
      }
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
      "professorNote": "The first question is written on the INT definition slide, next to the explanation of INT X. The second is an annotation the professor wrote on the D DS:200 screen, where every byte reads 00; the slide does not give an answer.",      "recap": [
        "DEBUG views memory, enters programs in memory and traces their execution, all in hexadecimal, one instruction at a time.",
        "Ten commands (A assemble, D display, E enter, G go, H hex arithmetic, N name, P proceed, R registers, T trace, U unassemble) under four rules: case does not matter, every number is hex, spaces only separate parameters, addresses are segment:offset.",
        "A dump line has three parts: the address of its first byte, sixteen bytes in hex, and the same sixteen bytes as ASCII.",
        "40:00 holds the BIOS data area: four words of serial port addresses, four words of parallel port addresses, then the equipment status word D426 at offset 10.",
        "E writes bytes, R shows and edits registers, T runs one instruction and shows IP advance by that instruction's length.",
        "A assembles symbolic code and G runs to a breakpoint; U turns the bytes back into symbolic code.",
        "INT X generates a software interrupt chosen from 256 vectors, with a function code in AH when the service needs one, and P runs the whole routine.",
        "PTR states the size of an operand, WORD PTR for two bytes and BYTE PTR for one, when the instruction itself does not say."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة التانية وصفت لك الـ **registers** والـ **segments** ودورة **fetch-decode-execute**. المحاضرة دي بتحطك قصاد الجهاز اللي بيوريك كل ده بعينك: برنامج **DEBUG**، اللي بيخليك تبص على الـ **memory**، وتكتب **machine code** بإيدك جواها، وتمشي instruction ورا instruction.",
          "كل حاجة هنا بتتكتب على الـ **prompt** بتاع DEBUG، يعني المحاضرة عمليًا جولة جوّه الأداة اللي هتستخدمها في كل سكشن: من أمر **mount** اللي بيشغّل **DOSBox**، لحد الـ **PTR operator** اللي بيحل الـ instruction الغامضة.",
          "واللي المفروض تخرج بيه: تعرف العشرة أوامر بتوع DEBUG وتختار الأمر الصح لكل شغلانة، وتقرا **dump** من الـ memory صح، وتتبع برنامج صغير خطوة خطوة وتشوف الـ registers بتتغير، وتفهم ليه كل الأرقام على الشاشة **hexadecimal**."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "**DEBUG** برنامج بيعمل تلات حاجات: بيخليك **تبص على الـ memory**، وبتخليك **تدخل برامج في الـ memory**، وبتخليك **تتبع تنفيذها**. وبيستخدم في **اختبار وتصحيح** البرامج التنفيذية، وبيعرض كل الـ code والـ data بصيغة **hexadecimal**، وفيه **single-step mode** بيخليك تنفّذ البرنامج instruction واحدة في المرة.",
              "يعني إيه تلات قدرات في أداة واحدة؟ إنك تقدر تشوف أي byte في الـ memory، وتكتب bytes بإيدك بدل ما تجمّع برنامج، وتشغّل الـ bytes دي واحدة واحدة وتقرا الـ registers بعد كل واحدة. وكون DEBUG برنامج DOS هو السبب إن كل حاجة على الشاشة **hex**: العنوان أربع أرقام hex، والقيمة hex، ومفيش رقم عشري في أي مكان إلا لو إنت طلبته.",
              "مثال على أول شاشة بتشوفها: `AX=0000  BX=0000  CX=0000  DX=0000  SP=00FD` وبعدها `DS=073F  ES=073F  SS=073F  CS=073F  IP=0100`، وتحتها الـ instruction اللي على `073F:0100`. وكل الأربع segment registers فيهم `073F` لأن جلسة DEBUG بتحط الـ code والـ data والـ stack في segment واحد، وده بالظبط شكل `.COM` اللي اتكلمنا عنه في المحاضرة التانية.",
              "والربط: المحاضرة التانية قالت إن الـ processor بينفّذ اللي `CS:IP` بيشاور عليه، وإن `IP` بيزيد بطول الـ instruction. DEBUG هو الأداة اللي بتخلي الجملتين دول مرئيين: أمر **R** بيطبع `CS` و `IP`، وأمر **T** بيوريك `IP` بيتحرك من `0100` لـ `0103` بعد instruction طولها 3 بايت."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "DEBUG بيتشغّل بأوامر **حرف واحد** بتتكتب على الـ prompt اللي شكله `-`. والمحاضرة بتعد عشرة أوامر: **A** بيجمّع symbolic instructions لـ machine code، و **D** بيعرض محتوى منطقة من الـ memory بالـ hex، و **E** بيدخل بيانات في الـ memory من مكان معين، و **G** بيشغّل البرنامج (Go)، و **H** بيعمل حساب hex، و **N** بيسمّي البرنامج، و **P** بيكمّل أو ينفّذ مجموعة instructions مرتبطة، و **R** بيعرض الـ registers، و **T** بيتتبّع instruction واحدة، و **U** بيفك الـ machine code لـ symbolic code.",
              "اقرا القايمة كـ **تلات أزواج** وشوية أفراد. **E** و **D** بيكتبوا ويقروا الـ memory. **A** و **U** بيترجموا بين اللغتين في اتجاهين متعاكسين. **T** و **P** الاتنين بيشغّلوا كود، بس **T** بتقف بعد instruction واحدة و **P** بتنفّذ routine كاملة وتقف بعدها. **R** بتوريك الـ registers وتخليك تغيّرها. **G** بتشغّل البرنامج لحد ما يخلص أو لحد **breakpoint** تسميه. و **H** بتحسب على رقمين hex، و **N** بتربط اسم بالبرنامج اللي في الـ memory.",
              "مثال: `-R` لوحدها بتطبع كل الـ registers والـ instruction اللي هتشتغل. `-R IP` بتطبع `IP` بس وتستنى قيمة جديدة، ودي الطريقة اللي سلايد الـ reset بتغيّر بيها نقطة البداية من `0100` لـ `0200`. `-T` بتنفّذ instruction واحدة بالظبط وتطبع الـ registers تاني. و `-P` بتنفّذ **interrupt routine** كاملة اللي instruction الـ `INT` بتناديها وتقف بعد ما ترجع.",
              "والربط: باقي المحاضرة هو الأوامر دي وهي شغالة، وبنفس الترتيب ده: **D** على الـ BIOS data area، وبعدها **E** و **R** و **T** على برنامج مكتوب بالإيد، وبعدها **A** و **G** على برنامج متجمّع، وبعدها **U** تقرا بيه، وبعدها instruction الـ **INT** مع **P**، وأخيرًا **PTR** جوّه برنامج."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "فيه أربع قواعد بتحكم كل حاجة بتكتبها: **الحروف الكبيرة والصغيرة واحد** عند DEBUG، و **كل الأرقام hexadecimal**، و **المسافات بتفصل الـ parameters بس**، و **الـ segment والـ offset بيتكتبوا بنقطتين** على شكل `segment:offset`.",
              "القاعدة التانية هي اللي بتوقّع الطلبة. لما تكتب `MOV CL,42` في DEBUG إنت بتحط في `CL` القيمة `42H`، اللي هي **66** بالعشري مش **42**. لو إنت قاصد 42 بالعشري لازم تكتب `2A`، لأن `2A` بالـ hex هي 42. وقاعدة النقطتين هي السبب إن العنوان بيتكتب `073F:0100` ومش `073F 0100`: اللي قبل النقطتين segment واللي بعدهم offset.",
              "مثال من السلايد: `ADD CL,DL` بتتكتب بعد `MOV CL,42` و `MOV DL,2A`. ولما البرنامج يتشغّل، `CX` تطلع `006C`، لأن `42H + 2AH = 6CH` اللي هي **108** بالعشري. لو قريت 42 و 2A كأرقام عشرية كنت هتطلع 84 وإجابة مختلفة تمامًا، فقاعدة الـ hex هنا بتشتغل بجد مش مجرد شكل.",
              "والربط: شكل `segment:offset` هو نفسه زوج المحاضرة التانية، اللي كان العنوان فيه = بداية الـ segment + الـ offset. في DEBUG إنت مش بتحسب الجمع ده، إنت بتكتب الزوج وبتسيب البرنامج يحسبه، بس المعنى نفسه ما اتغيرش."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "بيئة الشغل هي **DOSBox**، بتفتحها بعد ما تنزّلها. جوّه DOSBox بتعمل **mount** لمجلد كـ drive بأمر `mount <letter> <path>`، وبعدين بتنقل للمجلد بكتابة حرف الـ drive، وبعدها بتكتب `debug.exe` عشان يبدأ DEBUG. في جلسة السلايد الـ mount هو `mount y D:\\College-Courses\\Assembly\\debug\\`، وDOSBox بيرد إن `Drive Y is mounted as local directory`، وبعدها `y:` وبعدها `debug.exe`.",
              "الـ **mount** عملية تسمية مش نسخ. DOSBox بياخد مجلد على الكمبيوتر الحقيقي بتاعك ويخليه يظهر كحرف drive جوّه الجهاز الوهمي، فالملفات اللي عندك أصلاً بقت متاحة لبرامج DOS. والسلايد كمان بتوضح الصيغة العامة اللي DOSBox نفسه بيطبعها كمساعدة: `mount c c:\\dosprogs\\` بتعمل drive اسمه C محتواه المجلد ده، و `c:\\dosprogs\\` مجرد مثال تحط مكانه مسارك.",
              "مثال كامل من السلايد: `Z:\\>mount y D:\\College-Courses\\Assembly\\debug\\` بيتكتب على prompt الـ DOSBox، والرد بيأكد الـ mount. بعدها `Z:\\>y:` بينقلك للـ drive الجديد فالـ prompt يبقى `Y:\\>`. بعدها `Y:\\>debug.exe` بيبدأ DEBUG فالـ prompt يبقى شرطة `-`. ولما تكتب `-a100`، DEBUG بيروح لـ offset `0100` في الـ code segment الحالي ويطبع `073F:0100` مستني instruction.",
              "والربط: الـ `073F` اللي في كل شاشة في المحاضرة دي جاية من هنا. هو الـ segment اللي DEBUG اختاره للجلسة دي، وكل عنوان بتشوفه هو offset جواه، وده نفس تخطيط الـ segment الواحد اللي المحاضرة التانية وصفته لبرنامج `.COM`."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "أمر **D** بيعرض **محتوى منطقة من الـ memory بصيغة hex**. وسطر الـ **dump** فيه تلات أجزاء: **عنوان أول byte على الشمال** مكتوب `segment:offset`، و **تمثيل الـ hex** للمنطقة، و **تمثيل الـ ASCII** لنفس المنطقة. و `D DS:200` بيبدأ من offset `200` في الـ data segment، و `D 40:00` بيبدأ من offset 0 في segment `40`، و `D FE00:0000` و `D FFFF:0005` بيقروا الـ ROM BIOS.",
              "السطر الواحد بيغطي **16 byte**. والعنوان اللي على الشمال بتاع أول byte في الـ 16 بس، فالسطر اللي بعده بيزيد 16. الجزء اللي في النص بيطبع الـ 16 bytes كأزواج hex، وفيه شرطة في النص تساعدك تعد تمنة وتمنة. والجزء اللي على اليمين بيطبع نفس الـ 16 bytes كحروف، وأي byte ملهوش حرف مطبوع بيظهر **نقطة**. العمود اليمين ده هو المفيد لما الـ bytes تبقى نص، وهو اللي ملهوش لازمة لما تبقى أرقام.",
              "مثال: `D 40:00` بيطبع `0040:0000  F8 03 F8 02 00 00 00 00-78 03 00 00`. أول أربع words هي عناوين الـ serial ports من COM1 لـ COM4: `03F8` و `02F8` متخزنين **low byte first**، وبعدهم wordين أصفار للبورتات اللي مش مركّبة. وبعدهم أربع words للـ parallel ports من LPT1 لـ LPT4، وأولهم `0378` متخزن `78 03`.",
              "وليه ده مهم؟ لأن المحاضرة التانية قالت إن الـ x86 **little-endian**، يعني البايت الصغير في الـ word بيروح للعنوان الأصغر. الـ dump دي هي الإثبات على الشاشة: `03F8` ظهرت `F8 03`، و `0378` ظهرت `78 03`. مفيش حاجة في DEBUG بتطبع word كرقم واحد، إنت اللي بتقرا bytes وترجع تجمّعهم بنفسك.",
              "والربط: الـ **equipment status word** على offset `10` من الـ BIOS data area بتتقرا بنفس الطريقة. قيمتها `D426`، وكل مجموعة بتات فيها ليها معنى: نوع الشاشة، وعدد الـ diskette drives، وعدد الـ serial ports. يعني نفس الـ dump بتخليك تقرا حالة الجهاز من غير ما تسأل حد."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "نفس أمر **D** بيقرا الـ ROM. `D FE00:0000` بيعرض الـ ROM BIOS، وعمود الـ ASCII فيه بيتهجّى رسالة حقوق النشر **IBM COMPATIBLE 486 BIOS COPYRIGHT The DOSBox Team.** وبعدها **DOSBox FakeBIOS v1.0.** و `D FFFF:0005` بيعرض تاريخ الـ ROM BIOS، وعمود الـ ASCII فيه بيبيّن **01/01/92**.",
              "الـ dumpين دول بيجاوبوا على سؤال مينفعش تجاوبه من برّه: **أنهي BIOS شغال**. نص حقوق النشر قاعد قريب من أول الـ ROM على segment `FE00`، والتاريخ قاعد على offset `5` من آخر segment `FFFF`. وفي الجلسة دي النص بيقول **FakeBIOS**، وده DOSBox وهو صادق معاك: مفيش ROM حقيقي لـ 486 تحت، فيه واحد وهمي شغال مكانه.",
              "مثال من الـ dump التاني: أول سطر فيه `30 31 2F 30 31 2F 39 32 00 FC 55` والـ ASCII بيقول `01/01/92..U`. اقرا عمود الـ ASCII مش الـ hex: `30` هو الحرف `0`، و `31` هو `1`، و `2F` هو الشرطة المايلة، والنص بيخلص بـ `00` terminator. يعني التاريخ اللي الـ BIOS بيبلّغ عنه هو 01/01/92.",
              "والربط: دي عمود الـ ASCII في أمر **D** وهو بيثبت فايدته. نفس الـ bytes ينفع تتقرا hex ومش هتفهم منها حاجة، لكن العمود اليمين بيرجّعها نص، وده اللي بتستخدمه عشان تعرف ROM أو prompt أو رسالة جوّه برنامج."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "**E** بتدخل بيانات في الـ memory من مكان معين: `E CS:100 B8 23 01 05 25 00` بتكتب **ستة bytes** بداية من offset `100` في الـ code segment. و **R** بتعرض الـ registers، و **T** بتتتبع تنفيذ instruction واحدة. والبرنامج اللي بيتكتب في الـ memory فيه **تمن instructions**: `MOV AX,0123`، `ADD AX,0025`، `MOV BX,AX`، `ADD BX,AX`، `MOV CX,BX`، `SUB CX,AX`، `SUB AX,AX`، `JMP 100`، والـ bytes بتاعتهم `B82301` و `052500` و `8BD8` و `03D8` و `8BCB` و `2BC8` و `2BC0` و `EBEE`.",
              "ده قلب المحاضرة. إنت مش بتكتب assembly وتجمّعه، إنت بتكتب الـ **machine code** نفسه byte ورا byte في الـ memory، وبعدين بتتفرّج على الـ processor وهو بيعمل بالظبط اللي الـ bytes بتقوله. شاشة **R** قبل ما تبدأ هي خط الأساس: كل الـ registers صفر، و `IP` على `0100`، وأول instruction مفكوكة لك في آخر سطر. وكل **T** بتنفّذ instruction، وتطبع الـ registers، وتوريك الـ instruction الجاية. قراءة الـ trace من فوق لتحت هي قراءة البرنامج.",
              "مثال بالأرقام: أول **T** بتنفّذ `MOV AX,0123` فالشاشة توريك `AX=0123` و `IP=0103`، يعني اتاكلوا 3 bytes فالـ instruction الجاية تبدأ من `103`. تاني **T** بتنفّذ `ADD AX,0025` وتوريك `AX=0148` لأن `0123H + 0025H = 0148H`، و `IP` بقى `0106`. تالت واحدة `MOV BX,AX` فالـ registerين بيبقوا `0148`. ورابع واحدة `ADD BX,AX` فـ `BX` يبقى `0290H`، وهو `0148H` مضروب في 2.",
              "ولاحظ حاجة على شاشة **R**: بعد `IP` بيطلع سطر زي `NV UP EI PL NZ NA PO NC`. دي **الـ flags** مكتوبة بحروف مختصرة: `NV` يعني no overflow، و `UP` يعني الاتجاه لفوق، و `EI` يعني interrupts مفتوحة، و `PL` يعني plus، و `NZ` يعني مش صفر. يعني الـ flag register اللي شفته في المحاضرة التانية بقى مكتوب قدامك بالاسم.",
              "والربط: المحاضرة التانية قالت إن `IP` بيزيد بطول الـ instruction، وإن الطول بيعتمد على الـ operands. وهنا الحساب على الشاشة: من `0100` لـ `0103` لـ move طولها 3 بايت ومعاها immediate، ومن `0106` لـ `0108` لـ move بين registerين طولها 2. وكل offset في الـ trace هو القاعدة دي وهي بتتطبق."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "أمر **A** بيقول لـ DEBUG **يبدأ يستقبل symbolic assembly instructions ويحوّلها لـ machine code**. إنت بتديه offset البداية، `A 100` أو `A 200`، وDEBUG بيطبع العنوان اللي هو عنده، وإنت بتكتب instruction واحدة في كل سطر، وسطر فاضي بينهي الـ assembly. وبعدها **G** بتشغّل البرنامج اللي في الـ memory: `G=200 206` بيشغّل من offset `200` ويقف عند offset `206`، والوقفة دي اسمها **breakpoint**.",
              "الفرق بين **E** و **A** إن **E** بتخليك إنت الـ assembler: إنت اللي بتجيب الـ bytes. أما **A** فبتعمل الترجمة بدالك، فإنت بتكتب `MOV CL,42` وDEBUG هو اللي يطلّع الـ bytes. والعناوين اللي بيطبعها بعد كل سطر هي عناوين الـ instruction الجاية، فتقدر تعرف حجم اللي كتبته من زيادة الأرقام. و **G** عكس **T** في المقياس: **T** بتنفّذ instruction، و **G** بتنفّذ كل حاجة لحد الـ breakpoint اللي تسميه أو لحد نهاية البرنامج.",
              "مثال: البرنامج اللي بيتجمّع على `200` هو `MOV CL,42`، `MOV DL,2A`، `ADD CL,DL`، `JMP 100`. العناوين المطبوعة `0200` و `0202` و `0204` و `0206`، يعني أول تلات instructions كل واحدة بايتين. و `G=200 206` بتنفّذ التلاتة وتقف قبل الـ jump: `CX=006C` و `DX=002A` على سطر الـ registers، و `IP=0206` وتحتها `073F:0206 E9F7FE JMP 0100`.",
              "والربط: الحساب هنا هو قاعدة الـ hex من أول المحاضرة. `CL` بتاخد `42H` و `DL` بتاخد `2AH` والمجموع `6CH`، وهو اللي ظاهر `006C` في `CX`. وقاعدة إن كل الأرقام hex هي اللي بتخلي الشاشة متسقة. وحاجة تانية تستاهل الانتباه: نفس السطر `JMP 100` طلع هنا `E9F7FE` بـ 3 بايت، وفي البرنامج المكتوب بالإيد كان `EBEE` بـ 2 بايت، لأن الـ assembler بيختار أقرب شكل ينفع."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "أمر **U** بيفك الـ **machine code** لـ **symbolic code**، يعني عكس **A**. و `U 100,102` بياخد الـ 3 bytes من `100` لـ `102` ويطبع الـ instruction اللي هما بيكوّنوها: السطر اللي اتكتب `MOV AL,[0016]` بيرجع `073F:0100 A01600    MOV     AL,[0016]`.",
              "وإزاي بيشتغل؟ إنت بتديه **range**، أول offset وآخر offset بينهم **فاصلة**، وهو بيطبع كل instruction في الـ range بعنوانها وبالـ bytes بتاعتها. ولأنه بيشتغل من الـ bytes لوحدها، فهو كمان الأداة اللي تقولك البرنامج المجهول اللي في الـ memory بيعمل إيه. وDEBUG نفسه بيستخدمه في آخر سطر كل مرة يوريك الـ instruction الجاية.",
              "مثال: `-U 100,102` بيطبع سطر واحد: `073F:0100 A01600 MOV AL,[0016]`. التلات bytes `A0 16 00` هما الـ instruction كلها: `A0` هو الـ **opcode** بتاع نقل byte من عنوان مباشر لـ `AL`، و `16 00` هو العنوان `0016` متخزن **low byte first**.",
              "والربط: التلات bytes دول هو نفس قاعدة الطول من المحاضرة التانية، حيث `mov AL,[0016]` كان مثال على instruction أطول من move بين registerين. وهنا الطول ظاهر في الـ range اللي اضطررت تديه لـ **U**: عشان تغطي instruction واحدة لازم تقول `100,102`، يعني 3 بايت."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "**INT** هي **assembly instruction** في معالجات x86 بتولّد **software interrupt**. بتتكتب `INT X`، حيث `X` هو الـ software interrupt المطلوب، وفيه **256** واحد منهم مرقّمين من **0** لـ **255**. وفيه أنواع مختلفة من عمليات الـ INT، بعضها بيطلب **function code** في الـ register **AH** عشان يحدد العملية المطلوبة، والمحاضرة بتستخدم أمر **P** عشان تنفّذ الـ **interrupt routine** كلها مرة واحدة.",
              "يعني إيه software interrupt؟ إنه طلب مساعدة من نظام التشغيل أو من الـ BIOS من جوّه برنامجك. الرقم `X` بيختار الخدمة، ولكتير من الخدمات رقم تاني في `AH` بيختار أنهي function جوه الخدمة دي. والـ processor بيحفظ هو كان فين، ويدوّر على عنوان الـ routine اللي بتخدم interrupt رقم `X` في **جدول** في أول الـ memory، وينط هناك، ويرجع لما تخلص. وفي DEBUG إنت مش بتعدّي على الـ routine دي instruction ورا instruction، إنت بتدوس **P** وتسيبه يخلص.",
              "مثال: `MOV AH,2A` وبعدها `INT 21` بيطلبوا من DOS التاريخ. الـ **T** بتنفّذ الـ move وتوريك `AX=2A00`، والـ **P** بتنفّذ الـ interrupt وتوريك `AX=2A04` و `CX=07E3` و `DX=081B`. اقرا على تسميات السلايد: `AL = 04` هو يوم الأسبوع و`0` يعني الأحد، فالرابع من الأحد هو **الخميس**؛ و `CX = 07E3` هي السنة، ومحوّل السلايد بيوريك إن `07E3` هي **2019** بالعشري؛ و `DH = 08` هو الشهر و `DL = 1B` هو اليوم، يعني **27**.",
              "والربط: الجدول اللي الـ processor بيدوّر فيه هو الـ **interrupt vector table**، والمحاضرة التانية حطته في أول الـ RAM على segment `0`. عشان كده رسمة الـ INT بتوريك entry رقم `0` فيها `0A2D:0010` و entry رقم `1` فيها `0A2D:0230`: كل entry أربع bytes، offset و segment، بيشاوروا على الـ routine اللي بتخدم الـ interrupt ده."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "**PTR** بيقول للـ assembler **حجم الـ operand** إيه. `MOV WORD PTR [120],25` بيخزن **word**، يعني بايتين، على offset `120`؛ و `MOV BYTE PTR [122],30` بيخزن **byte** واحد على offset `122`. والبرنامج على السلايد بيخلط الاتنين مع moves عادية: `MOV AX,[11A]`، `ADD AX,[11C]`، `ADD AX,25`، `MOV [11E],AX`، وبعدهم الـ PTR instructions، وبعدهم `JMP 100`، والبيانات معرّفة تحت كـ `DB 14 23` و `DB 05 00` و `DB 00 00` و `DB 00 00 00`.",
              "وإيه المشكلة اللي PTR بيحلها؟ لما الـ operandين يبقوا registers، الحجم واضح. لكن لما يبقى واحد منهم رقم بين قوسين، الحجم مش واضح: `MOV [120],25` ينفع تخزّن byte أو تخزّن word، والـ assembler بيرفض يخمّن. فـ **PTR** هو إجابتك على السؤال. وفي البرنامج ده البيانات متحطة bytes، فـ `DB 14 23` على `11A` هي الـ word `2314` متخزنة low byte first، والكود بيجمع الـ word اللي على `11C` وهي `0005`، وبيزود الـ immediate `25H`، وبيخزن الناتج في `11E`.",
              "مثال التتبع: `MOV AX,[11A]` بتدّي `AX=2314`؛ `ADD AX,[11C]` بتدّي `AX=2319`؛ `ADD AX,25` بتدّي `AX=233E`؛ `MOV [11E],AX` بتحط `3E 23` على `11E`. وبعدين `MOV WORD PTR [120],25` بتسيب `25 00` على `120` و `121`، و `MOV BYTE PTR [122],30` بتسيب `30` على `122` بس، وعشان كده الـ dump للمنطقة دي بيقرا `25 00 30`.",
              "والربط: ده بيقفل الدايرة مع أمر **D** من أول المحاضرة. الـ dumps اللي بعد الـ PTR instructions هي مخرجات **D**، وبتتقرا بنفس طريقة الـ BIOS data area: bytes بالـ hex، البايت الصغير الأول، وإنت اللي بتقرر قيمة واحدة تخلص فين واللي بعدها تبدأ فين. و**PTR** هو نفس القرار ده بس مأخوذ مقدّمًا في الكود، عشان الـ assembler يعرف العرض."
            ]
          }
        ]
      }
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
          "connect": "This program uses every directive the lecture has covered, from `.MODEL SMALL` to `END MAIN`, which is why it sits at the end: it is the lecture's syntax in one page. The lines that would not assemble are shown exactly as the lecture prints them and are not corrected here.",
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
              "sourceNote": "The listing itself is the lecture's. This table describes what each line is meant to do, including the lines the lecture prints with defects."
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
          "answer": "Marked on the slide: **C) PROG.CRP**. The file named is the cross-reference listing. The slide marks it without explanation; the file named looks like a mistyped PROG.CRF, the cross-reference file, and the spelling is kept as printed."
        },
        {
          "question": "........ and ........ are invalid items defined in a data segment.",
          "answer": "Marked on the slide: **A) $50 and D) 23AC**. By the identifier rules on slide 6 a digit may not be the first character, which rules out 23AC; the identifier rules on slide 6 allow $ as a character, so the marking of $50 is not explained anywhere in the lecture."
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
      "professorNote": "The last three slides of the file are the only questions the lecture provides: a slide titled Q that holds the program exam.asm with no question written on it, and two slides titled Midterm holding the twenty questions above, with the chosen answers circled in red on the slides.",      "recap": [
        "An assembler translates assembly language into machine code; this lecture is the syntax it requires: comments, reserved words, identifiers, statements, directives and data.",
        "A statement has four fields: [identifier] Operation [operand(s)] [; comment]. The operation is either an instruction, which becomes machine code, or a directive, which generates none.",
        "A comment starts with a semicolon and generates no machine code; reserved words are the instructions, directives, operators and predefined symbols such as @data that you may not reuse as names.",
        "An identifier may use letters, digits (not first), ? _ $, @ (avoided) and . (not first). A name addresses a data item; a label addresses an instruction, procedure or segment.",
        "segment-name SEGMENT [align] [combine] ['class'] … ENDS: PARA aligns on a paragraph boundary, and the combine values are PUBLIC (end to end), COMMON (same start address, largest size) and STACK (sizes added).",
        "PROC FAR … ENDP wraps a procedure, the loader uses it as the entry point, ENDS ends the segment, ENDP the procedure, END [procedure-name] the program; ASSUME tells the assembler which segment register belongs to which segment.",
        "Simplified directives: .MODEL memory-model first (Small, Medium, Compact, Large, Huge), then .STACK [size], .DATA and .CODE, with defaults STACK, _DATA, _TEXT and a 1024-byte stack; .STARTUP and .EXIT generate the entry and the exit.",
        "Data is defined as [name] Dn expression with DB, DW, DD, DQ, DT, where ? reserves without a value and n DUP(x) repeats; strings go in quotes, constants carry their radix (1B, 12D, 12H, 12.4R), and EQU names a value the assembler substitutes."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة التالتة كتبت **machine code** في الـ memory بالإيد بأمر **E** في DEBUG، byte ورا byte. البرامج الحقيقية بتتكتب بلغة **assembly** وبتتسلّم لبرنامج اسمه **assembler**، والمحاضرة دي هي **الاشتراطات** اللي السورس لازم يحققها عشان الـ assembler يقبله.",
          "الاشتراطات دي هي: إزاي تكتب **comment**، وأنهي كلمات الـ assembler حاجزها لنفسه (**reserved words**)، وإزاي تسمّي حاجة (**identifiers**)، وإزاي سطر الـ statement بيتقسم لمجالات، وبعدين كل **directives** إعلان الـ segments والـ procedures ونقطة البداية والـ **memory model** والبيانات.",
          "واللي المفروض تخرج بيه: تقدر تكتب **هيكل برنامج كامل** بنفسك، من `page 60,132` لحد `END MAIN`، وتعرف ليه `MOV DS, AX` بتتكتب في الأول، وليه `.MODEL SMALL` لازم تيجي قبل أي segment."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "الـ **assembler** هو البرنامج اللي بيترجم برنامج مكتوب بلغة assembly لـ **machine code**. وسلايد الغلاف بترسمه تلات صناديق في صف: ملف سورس فيه `MOV AL,A` و `MOV BL,B` و `ADD B,A`، والـ assembler في النص، وملف machine code على اليمين فيه `01100110 11001100 00111001`. والمحاضرة نفسها عنوانها **Requirements for Coding in Assembly Language**، يعني هي قايمة الاشتراطات اللي الصندوق الشمال لازم يحققها.",
              "مفيش حاجة في المحاضرة دي بتتكلم عن الـ instruction بتعمل إيه. الكلام كله عن **إزاي السطر بيتكتب** عشان الـ assembler يقدر يقراه: الـ comment بيروح فين، وأنهي كلمات محجوزة، وإزاي الاسم بيتكتب، وإزاي مجالات السطر بينفصلوا، وأنهي directives بتعلن الـ segments والبيانات. وترتيب الدكتورة هو: comments، وبعدها reserved words، وبعدها identifiers، وبعدها statements، وبعدها directives، وبعدها data types، ونفس الترتيب ده ماشي هنا.",
              "مثال على الأداة نفسها: سلايد الـ Assembler IDE بتوريك نافذة اسمها `GUI Turbo Assembler x64 Version 3.0.1` وفيها ملف فاضي `Untitled.asm`، وقايمة Tools مفتوحة فيها `Assemble [Alt+A]` و `Build [Alt+B]` و `Run [Alt+R]` و `Assemble & Build [F5]` و `Assemble, Build & Run [F9]`.",
              "والربط: المحاضرة التالتة كتبت الـ machine code في الـ memory بالإيد، وكل instruction كلفتك إنك تجهّز الـ encoding بنفسك. الـ assembler هو البرنامج اللي بيعمل الترجمة دي بدالك، وباقي المحاضرة هي الـ **syntax** اللي بيفرضها قبل ما يترجم أي حاجة."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "الـ **comment** نص الـ assembler بيتجاهله: بيبدأ بـ **semicolon** `;`، و**مافيش machine code بيتولّد للـ comments**. والسلايد بتوريك comment في سطر لوحده `; calculate ratio` فوق سطر `100  MOV AX, [11A]`، وبعدها تكتبها تاني لوحدها وتقول: **No machine codes generated for comments**.",
              "الـ semicolon معناها إن باقي السطر للقارئ مش للـ assembler. والـ comment ينفع ياخد السطر كله، وينفع يقعد **بعد الـ statement** في نفس السطر، وعشان كده شكل الـ statement في السكشن الجاي بينتهي بـ `[; comment]` بين قوسين مربعين، يعني اختياري. وطالما مفيش حاجة بتتولّد منه، فالـ comment مستحيل يغيّر سلوك البرنامج أو حجمه أو سرعته.",
              "مثال من السلايد: `; calculate ratio` في سطر لوحده، و `100  MOV AX, [11A]      ; calculate ratio` في سطر تاني. الرقم `100` اللي على الشمال هو **رقم السطر** في الـ listing اللي الـ assembler بيطبعه، مش جزء من الـ instruction. والسطرين دول بينتجوا **instruction واحدة** بس.",
              "والربط: الـ comment هو الجزء الوحيد في السطر اللي مش بيكلف حاجة ومش بيعمل حاجة، وعشان كده المحاضرة حطته الأول. والسكشن الجاي عن الكلمات اللي بتكلف كل حاجة: الـ **reserved words**."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "**Reserved words** هي الكلمات اللي الـ assembler حاجزها لنفسه، وأربع مجموعات: **instructions** زي `MOV` و `ADD`؛ و **directives** زي `END` و `SEGMENT` ودي بتوفر معلومات للـ assembler؛ و **operators** زي `FAR` و `SIZE` وبتستخدم في الـ expressions؛ و **predefined symbols** زي `@data` و `@model` ودي بترجّع معلومات لبرنامجك وقت الـ assembly.",
              "كل مجموعة محجوزة لشغلة مختلفة. الـ **instruction** كلمة الـ processor بينفّذها. والـ **directive** كلمة الـ assembler بيطيعها وهو بيجمّع، ومش بتطلّع machine code. والـ **operator** كلمة بتعدّل أو بتقيس حاجة جوه الـ operand. والـ **predefined symbol** قيمة الـ assembler بيحطها بدالك وهو شغال، وعشان كده `@data` يقدر يعبّر عن عنوان الـ data segment **قبل** ما العنوان ده يبقى معروف.",
              "مثال: `FAR` operator محجوز وبيظهر في `MAIN PROC FAR`، و `@data` predefined symbol محجوز وبيظهر في `MOV AX, @data`. وطالما الاتنين محجوزين، مفيش واحد فيهم ينفع يبقى اسم لمتغير من متغيراتك، والـ assembler هيرفض السطر لو حاولت.",
              "والربط: الـ **identifiers** في السكشن الجاي هي بالظبط الكلمات اللي **مش** محجوزة، يعني أي اسم تختاره لازم يفضل برّه الأربع قوايم دي."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "الـ **identifier** أو الـ **symbol** هو اسم بتديه لحاجة في برنامجك وانت متوقع إنك تشاور عليها بعدين. والسلايد بتسمّي نوعين: الـ **name** وده بيشاور على **عنوان** عنصر بيانات زي `COUNTER DB 0`، والـ **label** وده بيشاور على **عنوان** instruction أو procedure أو segment زي `MAIN PROC FAR` أو `B30: ADD BL,25`.",
              "الاتنين عناوين، والفرق بينهم في **إيه اللي قاعد على العنوان ده**. الـ name بيعلّم على مكان في الـ **data segment** متخزنة فيه قيمة، فـ `COUNTER` هو عنوان byte واحد. والـ label بيعلّم على مكان في الـ **code segment** بتبدأ فيه instruction أو procedure، فـ `B30` هو عنوان instruction `ADD BL,25` و `MAIN` هو عنوان الـ procedure. وعشان كده الـ label ينفع يبقى **هدف jump** والـ name ما ينفعش.",
              "مثال: في `COUNTER DB 0` الـ identifier `COUNTER` اسم، وبعده directive الـ `DB` والقيمة. وفي `L30: MOV AX,0` الـ identifier `L30` label، وبعده **نقطتين**، والـ statement اللي بعده instruction. النقطتين هما الفرق اللي بعينك بين الاتنين على سطر الكود.",
              "والربط: الـ identifier هو المجال الأول في شكل الـ statement اللي جاي، وهو **اختياري**: السطر اللي ملهوش اسم ولا label بيبدأ بالعملية على طول، زي `RET` و `INC BX`."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "الـ identifier ينفع يستخدم **الحروف الأبجدية** من `A` لـ `Z` ومن `a` لـ `z`، و**الأرقام** من `0` لـ `9` بشرط **مش أول حرف**، والحروف الخاصة `?` و `_` و `$` و `@` (ومكتوب عليها **avoided**)، و `.` بشرط مش أول حرف.",
              "اقرا الشرطين دول بحرص لأنهم هما اللي بيكسّروا الكود. الرقم ينفع يبقى جوه الاسم بس **مستحيل** يبقى أول حرف، فـ `2ND` غلط و `SECOND2` صح، لأن الـ assembler هيقرا الرقم اللي في الأول كإنه بداية **رقم** مش اسم. والنقطة كمان ينفع تيجي بس مش في الأول. أما `@` فمكتوب عليها avoided: قانونية، بس الـ predefined symbols بتاعة الـ assembler بتبدأ بيها، فاستخدامها بيعرّضك لتعارض.",
              "مثال: `COUNTER` و `VAR_1` و `SUM$` و `NEXT?` و `.DATA` كلهم قانونيين بالقواعد دي. أما `1ST` و `A B` و `@DATA` فمش قانونيين: الأول بيبدأ برقم، والتاني فيه **مسافة**، والتالت بيتعارض مع predefined symbol محجوز.",
              "والربط: الحروف دي هي كل مفردات الأسماء والـ labels، فالسؤال اللي بعده طبيعي: الاسم بيتحط فين في السطر وإيه اللي ينفع ييجي بعده."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "لغة الـ assembly فيها نوعين من الـ statements. الـ **instruction statement** بيبدأ بعملية والـ assembler بيترجمه لـ machine code. والـ **directive statement** بيقول للـ assembler ينفّذ إجراء معين زي تعريف عنصر بيانات، و**مش بيولّد machine code**. والاتنين بيتكتبوا بنفس الأربع مجالات: `[identifier] Operation [operand(s)] [; comment]`، والقوسين المربعين معناهم إن المجال **اختياري**.",
              "السطر بيتقرا من الشمال لليمين بترتيب ثابت. المجال الأول هو الـ identifier، الاسم أو الـ label من السكشن اللي فات، وينفع يكون فاضي. المجال التاني هو الـ **operation**، وهو المجال الوحيد اللي **عمره ما يبقى فاضي**: إما instruction أو directive. المجال التالت فيه الـ operands، وعددهم بيعتمد على العملية. والمجال الرابع هو الـ comment، وكل حاجة من الـ semicolon ورايح بتتجاهل.",
              "مثال من السلايد: `COUNTER DB 1 ; Define byte counter` فيه الأربع مجالات: الـ identifier `COUNTER`، والـ directive `DB`، والـ operand `1`، والـ comment. و `L30: MOV AX,0 ; Moving operation` كمان فيه أربعة: الـ label `L30`، والـ instruction `MOV`، والـ operands `AX,0`، والـ comment. أما `RET` و `INC BX` و `ADD CX, 25` فمفيش فيهم identifier خالص وبيبدأوا بالعملية على طول.",
              "والربط: ده الشكل اللي هياخده كل سطر في باقي المحاضرة، فمن هنا ورايح المحاضرة بتملى المجال التاني بس: الأول الـ directives اللي بتوصف البرنامج كله، وبعدها الـ directives اللي بتعرّف البيانات."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "الـ **directive** بتشتغل وقت **assembly** البرنامج بس، و**ما بتولّدش machine-executable code**. وفيه اتنين بيتحكموا في الـ **listing** المطبوع مش في البرنامج: `PAGE [length] [,width]` حيث length عدد السطور في الصفحة و width عدد الحروف في السطر، والافتراضي `PAGE 50,80`؛ و `TITLE text` اللي بيطبع عنوان في السطر التاني من كل صفحة من الـ listing.",
              "دول directives **خدمية**. مش بيغيّروا أي حاجة في البرنامج اللي هيوصل للـ memory، بيغيّروا بس شكل التقرير اللي الـ assembler بيطبعه، والتقرير ده هو اللي بتقرا فيه **الأخطاء**. `PAGE` بتحدد حجم صفحة التقرير و `TITLE` بتكتب عنوان فوق كل صفحة. والاتنين بيقعدوا في أول السورس، وعشان كده البرنامج الكامل في آخر المحاضرة بيفتح بـ `page 60,132` و `title Hellow World from assembly`.",
              "مثال: `page 60,132` في أول سطر بتطلب 60 سطر في الصفحة و 132 حرف في السطر، وده ضبط الطابعة العريضة؛ و `title Hellow World from assembly` بتحط النص ده في السطر التاني من كل صفحة في الـ listing. ومفيش سطر فيهم بيتحول لجزء من البرنامج.",
              "والربط: شكل الـ statement قال إن مجال العملية إما instruction أو directive، و `PAGE` و `TITLE` هما أصغر directives في المحاضرة. والسكشن الجاي هو أكبر زوج فيهم كلهم: الـ directives اللي بتعلن segment."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "الـ segment بيتعلن بـ `segment-name SEGMENT [align] [combine] ['class']`، ومحتواه بييجي بعده، وبيتقفل بـ `segment-name ENDS`. والتلات parameters الاختياريين معناهم: **align** هو الحد اللي الـ segment بيبدأ عليه، والشرط المعتاد **PARA** وده بيخلي الـ segment يبدأ على **paragraph boundary**؛ و **combine** بيقول للـ assembler يجمع الـ segment ده مع segments تانية وقت الـ linking، وقيمه **PUBLIC** و **COMMON** و **STACK**، أو NONE ودي بتتحذف؛ و **class** بتجمّع الـ segments المرتبطة وقت الـ linking، وقيمها `'code'` و `'stack'` و `'data'`.",
              "خد التلات parameters كتلات قرارات منفصلة عن الـ segment. **align** بيجاوب على سؤال: الـ segment ده ينفع يبدأ فين؟ و **PARA** معناها يبدأ على حد يقبل القسمة على **16**، وده النوع الوحيد من العناوين اللي الـ segment register يقدر يشيله، وده نفس اللي اتكلمنا عنه في المحاضرة التانية. و **combine** بيجاوب: ينفع الـ segment ده يتدمج مع segment بنفس الاسم في ملف تاني؟ و **class** بتجاوب: مرتبط بأنهي segments تانية، عشان الـ linker يحط الكود مع الكود والبيانات مع البيانات؟ والـ segment اللي ملهوش التلاتة بيتكتب `name SEGMENT` وبس.",
              "مثال من السلايد: `CodeSeg SEGMENT PARA 'Code'` وبعدها المحتوى وبعدها `CodeSeg ENDS`. الاسم `CodeSeg`، ولازم يبدأ على paragraph boundary، ومفيش قيمة combine، والـ class بتاعه `'Code'`. وعلامات التنصيص جزء من اسم الـ class؛ أما align و combine فبيتكتبوا من غير تنصيص.",
              "والربط: ده الـ directive اللي بيخلي صورة الـ memory من المحاضرة التانية حقيقية: segment في السورس بيبقى segment في الـ memory، والـ class هي اللي بتخلي الـ linker يحط الـ code segments مع بعض والـ data segments مع بعض."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "مع **PUBLIC** combining، الـ segments اللي ليها نفس الاسم ومعلنة PUBLIC في **modules متجمّعة بشكل منفصل** بيتعملها **concatenation** من الآخر للآخر: الـ linker بيضمهم لـ segment واحد متصل ويعدّل الـ offsets، فبيانات الموديول التاني بتبدأ عند آخر بيانات الموديول الأول.",
              "كل ملف بيتجمّع لوحده ومش عارف حاجة عن التاني. ولما الـ linker يشوف segmentين بنفس الاسم والاتنين PUBLIC، بيعاملهم كـ segment واحد: بيحط الأول، وبعدين يحط التاني **مباشرة بعده**، وبيعيد كتابة كل شارة عشان الأسماء تفضل بتشاور على الـ bytes الصح. المبرمج كتب segmentين صغيرين، والبرنامج طلع له segment واحد.",
              "مثال من السلايد: `FILE1.ASM` بتعلن `DATA_SEG SEGMENT PUBLIC 'DATA'` وتحط جواها `var1 DW 100h`، و `FILE2.ASM` بتعلن نفس اسم الـ segment وتحط جواها `var2 DW 200h`. وبعد الـ linking، `var1` و `var2` بقوا في data segment واحد متصل، `var1` الأول على offset `0` و `var2` بعده على offset `2`.",
              "والربط: **PUBLIC** بترد على سؤال الـ combine للبيانات اللي محتاجة تتجمع مع بعض. وقيمة الـ combine اللي بعدها، **COMMON**، للحالة العكسية: بيانات محتاجة **تشارك نفس العنوان** بدل ما تيجي ورا بعضها."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "مع **COMMON** combining، الـ segments اللي ليها نفس الاسم بيتحطوا **فوق بعض على نفس عنوان البداية** بدل ما يتصفّوا ورا بعض: بيتشاركوا نفس الـ memory، ومحتواهم بيتداخل، وحجم الـ segment النهائي بيبقى حجم **أكبرهم**.",
              "**COMMON** للـ memory اللي كذا موديول محتاجينها بس مش في نفس الوقت، أو لـ **buffer** عايزين يتشاركوه. كل موديول بيعلن نسخته من الـ segment والـ buffer بتاعه، والـ linker بيخلي كلهم يبدأوا من نفس الـ offset. والنتيجة مش مجموع الأجزاء، لكن **أكبر جزء**: اللي بيستخدم الـ buffer آخر واحد بيسيب بياناته هناك للي بعده.",
              "مثال من السلايد: `BUFFER SEGMENT COMMON 'DATA'` في مكان مع `buf1 DB 100 DUP(?)`، وفي مكان تاني مع `buf2 DB 200 DUP(?)`. وبعد الـ linking، `buf1` و `buf2` بيبدأوا على نفس العنوان والـ segment النهائي **200 byte** مش 300: الـ buffer اللي حجمه 100 قاعد جوه اللي حجمه 200.",
              "والربط: قارن الرسمتين. **PUBLIC** بتجمع الأطوال، و **COMMON** بتاخد الأطول. والاتنين بيتختاروا بنفس parameter الـ combine، يعني القرار بيتاخد في سطر الـ SEGMENT مش في الكود."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "مع **STACK** combining، الـ stack segments اللي ليها نفس الاسم في modules متجمّعة بشكل منفصل بيتجمعوا في **منطقة stack واحدة**: الأحجام بتتجمع، و `SS:SP` بيشاور على **آخر** المنطقة المجمّعة.",
              "كل برنامج محتاج stack، والبرنامج المقسم على كذا موديول كان هيبقى ليه stack لكل موديول. قيمة **STACK** بتقول إن الـ segments دي كلها **نفس الـ stack**، فالـ linker بيحطهم مع بعض ويجمع أحجامهم. وبما إن الـ stack بينمو من آخر المنطقة **لتحت**، فمؤشر الـ stack بيتظبط على **قمة** البلوك المجمّع.",
              "مثال من السلايد: `STACK_SEG SEGMENT STACK 'STACK'` مع `DB 100 DUP(?)` في `MAIN.ASM`، ونفس اسم الـ segment مع `DB 50 DUP(?)` في `SUB.ASM`. الـ stack النهائي **150 byte**، و `SS:SP` بيشاور على آخر الـ 150 byte دول.",
              "والربط: كده اكتملت قيم الـ combine التلاتة: **PUBLIC** بتضيف الـ segments ورا بعض، و **COMMON** بتحطهم فوق بعض، و **STACK** بتجمعهم في الـ stack الواحد اللي البرنامج بيستخدمه. والتلاتة بيتحددوا في سطر الـ SEGMENT قبل ما تتكتب ولا instruction."
            ]
          },
          {
            "id": "s-12",
            "paragraphs": [
              "الـ **procedure** بتتعلن بـ `Procedure-name PROC FAR` وبتتقفل بـ `Procedure-name ENDP`، و**الـ program loader بيستخدم الـ procedure دي كنقطة الدخول لأول تنفيذ**. والـ code segment ينفع يكون فيه procedures كتير، كل واحدة بـ `PROC` و `ENDP` بتوعها، و**FAR بتتغير لـ NEAR** في الحالة دي. وفيه تلات directives بيقفلوا حاجات: **ENDS** بيقفل segment، و **ENDP** بيقفل procedure، و **END** بيقفل البرنامج. و `END [procedure-name]` بياخد اسم الـ procedure المحددة كـ FAR، أو بيفضل فاضي لما الملف مش برنامج بيتنفّذ، زي ملف تعريفات بيانات.",
              "`PROC` و `ENDP` قوسين حوالين procedure واحدة، بالظبط زي `SEGMENT` و `ENDS` حوالين segment واحد، وينفع يبقوا **متداخلين**: الـ segment ينفع يشيل كذا procedure، كل واحدة بقوسيها. أما `END` فمختلف عن الاتنين، لأنه بيعلّم على نهاية **ملف السورس** كله، وكمان بيقول للـ loader يبدأ من فين. عشان كده الاسم اللي بعد `END` مهم: هو اسم الـ FAR procedure اللي الـ loader بينط عليها أول مرة. ولو سيبته فاضي، الملف بيتعامل كـ **مكتبة تعريفات** ملهاش نقطة بداية.",
              "مثال من البرنامج الكامل: الـ code segment بيفتح بـ `CodeSegm SEGMENT PARA 'Code'`، وبعدها `MAIN PROC FAR`، وبعدها الجسم، وبعدها `MAIN ENDP`، وبعدها `CodeSegm ENDS`، والملف بيخلص بـ `END MAIN`. اقرا الأربع قوافل بالترتيب: **ENDP** بيقفل الـ procedure، و **ENDS** بيقفل الـ segment، و **END** ومعاها الاسم `MAIN` بيقولوا للـ loader يبدأ من `MAIN`.",
              "والربط: زوج الـ segment إداك مكان للكود، وزوج الـ PROC إداك **مدخل مسمّى** جواه، و **END** إدت الـ loader الاسم اللي ينط عليه. بالتلات أزواج دول تقدر تكتب برنامج الـ assembler يقبله، بس لسه مش عارف **أنهي segment register** بيمشي مع أنهي segment، وده شغل **ASSUME**."
            ]
          },
          {
            "id": "s-13",
            "paragraphs": [
              "`ASSUME` **بتقول للـ assembler وظيفة كل segment** في البرنامج، على الشكل `ASSUME SS: stackname, DS: datasegname, CS: codesegname`.",
              "الـ assembler محتاج يعرف أنهي segment register المفروض يشاور على أنهي segment قبل ما يقدر يتحقق من أي operand. لما تكتب `MOV AX, [11A]`، الـ assembler لازم يقرر الـ offset `11A` بتاع أنهي segment؛ و **ASSUME** هي المكان اللي بتقول فيه إن `DS` هو الـ data segment، فالـ segment الافتراضي لأي شارة بيانات يطلع صح. وهي **statement للـ assembler بس**: مش بتولّد machine code ومش بتحمّل أي register. تحميل `DS` شغلة تانية خالص، بتتعمل بـ `MOV AX, DataSeq` و `MOV DS, AX`.",
              "مثال من البرنامج الكامل: `ASSUME DS:DataSeq, CS:CodeSegm` بتقول للـ assembler إن `DS` هيشيل الـ segment المسمى `DataSeq` وإن `CS` هيشيل `CodeSegm`. والـ `MOV` instructions اللي بعدها هي اللي بتخلي `DS` **فعلًا** شايله.",
              "والربط: دي الوصلة بين التعريفات والكود: سطور الـ **SEGMENT** عملت الـ segments، و **ASSUME** سمّت أنهي register لأي segment، والـ **MOV** instructions بتنقل العنوان للـ register وقت التشغيل. والـ simplified directives اللي بعدين في المحاضرة بتولّد الـ ASSUME دي بدالك."
            ]
          },
          {
            "id": "s-14",
            "paragraphs": [
              "`.286` و `.386` و `.486` هي directives بتتحط **قبل الـ code segment أو في أول البرنامج** وبتخلي الـ assembler يقبل instructions معالج أحدث. `.286` بتضيف **POPA** و **PUSHA**؛ و `.386` بتضيف **MOVSX** و **MOVZX** و **SHLD** و **SHRD**؛ و `.486` بتضيف **CMPXCHG** و **XADD**.",
              "الـ assembler افتراضيًا بيشتغل بمجموعة instructions بتاعة **8086**، وهو المعالج اللي باقي المادة بتستخدمه. فلو عايز instruction جديدة نزلت في شيب أحدث، لازم تقولها في أول الملف، وساعتها الـ assembler هيقبلها ويطلّع الـ encoding بتاعها. والتلات directives كل واحدة بتسمّي الـ instructions اللي بتجيبها، وده بالظبط شكل السلايد: عمود لكل معالج، وقايمة قصيرة في كل عمود.",
              "مثال: `PUSHA` بتحط كل الـ general registers على الـ stack في instruction واحدة، ومحتاجة `.286` في أول الملف. من غير الـ directive دي الـ assembler هيرفض السطر، حتى لو الجهاز اللي بيشغّل البرنامج **486** فعلًا.",
              "والربط: دول آخر الـ directives الخاصة بالبرنامج كله قبل ما المحاضرة تجمّع كل حاجة: **PAGE** و **TITLE** للـ listing، و **SEGMENT** و **ENDS** للـ segments، و **PROC** و **ENDP** للـ procedure، و **ASSUME** للـ registers، و **END** للـ loader، والتلاتة دول لمجموعة الـ instructions."
            ]
          },
          {
            "id": "s-15",
            "paragraphs": [
              "البرنامج الكامل في المحاضرة برنامج full-segment مبيعملش حاجة غير إنه يبدأ ويقف: بيعلن data segment فاضي، وبيعلن code segment، ويفتح procedure اسمها `MAIN` من نوع FAR، ويقول للـ assembler أنهي segment registers شايلة أنهي segments، ويحمّل `DS` بعنوان الـ data segment، ويقفل من خلال DOS، وينتهي بـ `END MAIN`. ومكتوب كده: `page 60,132`، `title Hellow World from assembly`، وبعدها بلوكين الـ segment.",
              "اقرا البرنامج كخمس شغلات بالترتيب. السطرين 1 و 2 **خدمة للـ listing**. والسطور من 4 لـ 6 بتعلن الـ data segment وتسيبها فاضية. والسطرين 7 و 19 بيقفلوا الـ code segment، والسطرين 9 و 18 بيقفلوا الـ procedure جواه. والسطور من 11 لـ 13 هي **التجهيز**: الـ ASSUME للـ assembler، وبعدها الـ instruction اللي بتحط عنوان الـ data segment في `DS`. والسطرين 15 و 16 هما **الخروج**: DOS function `4Ch` بتنهي البرنامج. والسطر 20 بيسلّم الـ loader نقطة البداية.",
              "مثال، والسطرين دول لازم تحفظهم لأن كل برنامج في باقي المادة بيفتح بيهم: `MOV AX, DataSeq` بتحط عنوان الـ segment في `AX`، وبعدها `MOV DS, AX` بتنقله لـ `DS`. وعنوان الـ segment **ما ينفعش** يتحط في `DS` مباشرة، عشان كده بيعدي على general register الأول.",
              "والربط: السلايد دي هي اللي الـ **simplified directives** جاية تضغطها. كل صندوق أحمر فيها ليه مقابل يقدر السكشن الجاي يولّده في سطر واحد، والسلايد اللي بعدها بتحط النسختين جنب بعض."
            ]
          },
          {
            "id": "s-16",
            "paragraphs": [
              "**Simplified segment directives** هي اختصارات لتعريف الـ segments، بدل `SEGMENT` و `ENDS`. والـ **memory model** لازم يتظبط قبل تعريف أي segment بـ `.MODEL memory-model`، وهو **بيقول للـ assembler يستخدم الـ segments إزاي، ويوفر مساحة كافية للـ object code، ويضمن أفضل سرعة تنفيذ**. والموديلات على السلايد: **Small** (code segment واحد لحد 64K و data segment واحد لحد 64K)، و **Medium** (أي عدد من الـ code segments بأي حجم، و data segment واحد لحد 64K)، و **Compact** (code segment واحد لحد 64K، وأي عدد من الـ data segments)، و **Large** و **Huge** (أي عدد بأي حجم للاتنين).",
              "الـ memory model **وعد** بعدد الـ code segments وعدد الـ data segments اللي البرنامج محتاجها، والوعد ده بيتاخد **مرة واحدة** في أول الملف قبل أي حاجة. والـ assembler بيستخدم الوعد عشان يقرر حجم الـ **pointer**: بوجود code segment واحد، الـ call ينفع يبقى **near** ويحتاج offset بس؛ ومع كذا code segment، الـ call لازم يشيل **segment** كمان. وعشان كده الموديل بيتختار قبل الكود، وعشان كده الاختيار بيأثر في مساحة الـ object code وفي سرعة التنفيذ.",
              "مثال: `.MODEL SMALL` هو الموديل اللي في الـ listing جنب بعضه في آخر المحاضرة، وهو الصح لبرنامج segment واحد: code segment واحد بحد أقصى 64K و data segment واحد بحد أقصى 64K، فكل عنوان بيدخل في offset واحد عرضه 16 bit. و **Medium** و **Compact** كل واحدة بتفك واحدة من الحدين، و **Large** و **Huge** بيفكوا الاتنين.",
              "والربط: في النسخة الـ full-segment إنت قلت كل ده بإيدك، segment segment. الـ model بيقوله في سطر واحد، والتلات directives اللي بعده بيستخدموه عشان يولّدوا سطور الـ **SEGMENT** و **ENDS** اللي كنت بتكتبها بنفسك."
            ]
          },
          {
            "id": "s-17",
            "paragraphs": [
              "الـ **MODEL directive بتولّد الـ ASSUME statement المطلوب تلقائيًا لكل الموديلات**، وتلات directives بيولّدوا الـ segments نفسها: `.STACK [size]` و `.DATA` و `.CODE [segment-name]`، وكل واحدة فيهم **بتخلي الـ assembler يولّد سطور الـ SEGMENT و ENDS المطلوبة**. والأسماء الافتراضية للـ segments، اللي مش محتاج تعرّفها، هي `STACK` و `_DATA` و `_TEXT`؛ وحجم الـ stack الافتراضي **1024 byte** وينفع تغيّره؛ واسم الـ code segment ينفع تغيّره كمان. والـ instructions اللي بتحمّل عنوان الـ data segment في `DS` هي `MOV AX, @data` وبعدها `MOV DS, AX`.",
              "كل واحدة من التلات directives دي **segment كامل في سطر**. `.STACK` بتعمل الـ stack segment، ولو ديتها رقم، الرقم ده حجمه بالـ bytes بدل الافتراضي 1024. و `.DATA` بتعمل الـ data segment واسمه الافتراضي `_DATA`. و `.CODE` بتعمل الـ code segment واسمه الافتراضي `_TEXT`، وينفع تديه اسم تاني بين قوسين. وبما إن الـ assembler بقى عارف الموديل، يقدر يكتب الـ **ASSUME** بدالك، فالتجهيز الوحيد اللي فاضل لك هو تحميل عنوان الـ data segment في `DS`.",
              "مثال: `.STACK 100H` في listing السلايد الجاية بتتجاوز الافتراضي وتطلب stack حجمه **256 byte**، لأن `100H` هي 256. والسطرين `MOV AX, @data` و `MOV DS, AX` بيعملوا نفس شغل `MOV AX, DataSeq` و `MOV DS, AX` في النسخة الكاملة: `@data` هو الـ predefined symbol، من قايمة الـ reserved words، اللي بيعبّر عن عنوان الـ data segment.",
              "والربط: الـ predefined symbol `@data` من أول المحاضرة بيظهر هنا أول مرة في كود حقيقي، وهو موجود بالظبط لأنك مع الـ simplified directives **عمرك ما بتكتب** اسم الـ data segment بنفسك."
            ]
          },
          {
            "id": "s-18",
            "paragraphs": [
              "فيه اتنين simplified directives كمان بيشيلوا الـ boilerplate: `.STARTUP` بتولّد **كود الدخول** للبرنامج، الجزء اللي النسخة الكاملة بتكتبه `MAIN PROC FAR` و `ASSUME DS:DataSeq, CS:CodeSegm` و `MOV AX, DataSeq` و `MOV DS, AX`؛ و `.EXIT` بتولّد **الخروج**، الجزء اللي النسخة الكاملة بتكتبه `MOV AX, 4C00H` و `INT 21H`. والسلايد بتعرض النسختين جنب بعض، وكل بلوك متولّد محطوط في صندوق ومكتوب عليه.",
              "الاتنين موجودين عشان يشيلوا سطور كنت هتنسخها في كل برنامج. `.STARTUP` بتكتب نقطة الدخول وتجهيز `DS` بدالك، مستخدمة الموديل وأسماء الـ segments اللي إنت معلنها، فالـ **ASSUME** والـ `MOV` instruction بيختفوا من السورس بتاعك. و `.EXIT` بتكتب نداء الإنهاء بتاع DOS. واللي بيفضل في ملفك هو بس اللي برنامجك بيعمله **فعلًا**.",
              "مثال: على يمين السلايد نفس البرنامج مكتوب تاني بالشكل المبسّط: `page 60,132`، `title Hellow World from assembly`، `.MODEL SMALL`، `.STACK 100H`، `.DATA`، `.CODE`، وبعدها بلوك الـ startup، وبعدها بلوك الـ exit، وبعدها `MAIN ENDP` و `END MAIN`. وسطر `MAIN PROC FAR` مشطوب على السلايد، لأن `.STARTUP` بقت بتوفر كود الدخول، والـ `MOV` instruction الاتنين محطوطين جوه نفس الصندوق الأخضر بتاع الـ startup.",
              "والربط: حط الـ listingين جنب بعض وعد: النسخة الكاملة بتعلن segmentين بالإيد، وبتكتب الـ ASSUME، وبتكتب تجهيز `DS` والخروج. والنسخة المبسّطة بتعلن الموديل والـ stack والـ data والـ code في أربع directives كل واحدة سطر، وبتسيب `.STARTUP` و `.EXIT` يكتبوا الباقي. وده كل الهدف من الـ simplified directives، وهو الشكل اللي باقي المادة بيستخدمه."
            ]
          },
          {
            "id": "s-19",
            "paragraphs": [
              "عنصر البيانات بيتعرّف بـ `[name] Dn expression`، حيث الاسم اختياري، و **Dn** واحدة من خمس directives للبيانات هي **DB** و **DW** و **DD** و **DQ** و **DT**، والـ expression إما **unutilized value** أو **constant value**. و `?` هي الـ unutilized value: المساحة بتتحجز ومفيش قيمة بتتخزن.",
              "الحرف اللي بعد الـ D بيقول كل عنصر هياخد قد إيه، والـ expression بيقول إيه اللي هيتحط جواه. `?` معناها احجز المساحة وسيبها زي ما هي، وده اللي بتعلن بيه متغير البرنامج هيملأ قيمته بعدين. والرقم معناه احجز المساحة وخزّن القيمة دي فيها. ونفس الـ directive ينفع ييجي بعدها كذا قيمة بينهم **فواصل**، وساعتها العناصر بتتصف في الـ memory ورا بعضها.",
              "مثال: `DATAX DB ?` بتحجز byte واحد ومش بتخزن حاجة. و `DATAX DB 25` بتحجز byte واحد وتخزن فيه 25 بالعشري. و `DATAX DB 21, 22, 23, 24, 25, 26` بتحجز **ستة bytes** وتخزن الست قيم بالترتيب، فـ `DATAX` هو عنوان الأول والخمسة اللي بعده بييجوا وراه.",
              "والربط: دي الـ directive statement من شكل الـ statement وهي بتعمل شغلها الحقيقي: `DATAX DB 25` فيها identifier و directive و operand ومفيش instruction. و**ما بتولّدش machine code** خالص، وده بالظبط اللي المحاضرة قالته عن الـ directive."
            ]
          },
          {
            "id": "s-20",
            "paragraphs": [
              "**DUP** بتكرر تعريف عدد معين من المرات: `count DUP(value)`. والسلايد بتستخدمها بتلات طرق: `DW 10 DUP(?)` بتحجز عشرة words من غير قيمة، و `DB 5 DUP(12)` بتخزن 12 خمس مرات والسلايد بتكتب الناتج `0C0C0C0C0C`، و `DB 3 DUP(5 DUP(4))` بتحط DUP جوه DUP.",
              "اقرا `n DUP(x)` كإنها **n نسخة من x**. الرقم اللي قدام هو عدد النسخ، واللي جوه القوسين هو اللي بيتكرر. ولما القيمة تبقى `?` النسخ بتتحجز فاضية، وده الاستخدام المعتاد لتعريف **array**. ولما القيمة تبقى رقم، الرقم بيتحول لحجم الـ directive الأول، فـ 12 بالعشري بتبقى البايت `0C` وخمس نسخ منها تبقى `0C0C0C0C0C`، وده بالظبط اللي السلايد مطبعاه جنب السطر.",
              "مثال: `DB 5 DUP(12)` خمس bytes كل واحدة فيها 12 بالعشري، والسلايد بتكتبهم `0C0C0C0C0C` لأن 12 بالعشري هي `0C` بالـ hex. و `DB 3 DUP(5 DUP(4))` تلات نسخ من خمسة أربعات، يعني **15 byte** كل واحدة فيها `04`. والتداخل بيشتغل من جوه لبرّه: الـ DUP الداخلي بيعمل خمس bytes، والـ DUP الخارجي بيكرر البلوك ده تلات مرات.",
              "والربط: **DUP** هي اللي بتحوّل تعريف بيانات لـ **array**. وهي كمان السبب إن directive الـ **EQUATE** في آخر المحاضرة مفيدة: الـ symbol ينفع يعبّر عن العدد، فـ `TABLE DB Val DUP(?)` بتحجز قد ما `Val` بتقول."
            ]
          },
          {
            "id": "s-21",
            "paragraphs": [
              "**Character string** بيتعرّف بإنك تحط النص بين علامات تنصيص: `DB 'Computer Science'` و `DB \"Computer Science\"` و `DB \"Sara's Computer\"` و `DB 'Sara\"s Computer'` كلهم بيعرّفوا نفس النوع من الـ byte string. والعلامة المفردة والمزدوجة الاتنين شغالين، وكل واحدة فيهم ينفع جواها التانية.",
              "علامات التنصيص **حدود**: كل حاجة بينهم بتتخزن كـ bytes، حرف لكل byte، ومفيش machine code بيتولّد. والسطور الأربعة على السلايد بتقول حاجة واحدة عن التنصيص: لما النص فيه **apostrophe** حطه بين علامتين **مزدوجتين**، ولما فيه علامة **مزدوجة** حطه بين علامتين **مفردتين**. كده علامات الترقيم بتاعة النص نفسه ما تتلخبطش مع نهاية النص.",
              "مثال: `DB 'Computer Science'` بتخزن **16 byte**: `C-o-m-p-u-t-e-r` ومسافة و `S-c-i-e-n-c-e`. و `DB \"Sara's Computer\"` بتخزن الـ apostrophe في `Sara's` كـ byte عادي، لأن النص اتفتح بعلامة مزدوجة. ونفس الحكاية في `DB 'Sara\"s Computer'` مع العلامة المزدوجة.",
              "والربط: ده نفس الشكل اللي طبعته `INT 21H` مع `AH = 09H` في المحاضرة التالتة، حيث النص كان بينتهي بـ `'$'` عشان DOS يعرف يقف فين. وهنا المحاضرة بتغطي إزاي الـ bytes بتتعرّف بس، مش إزاي بتتطبع."
            ]
          },
          {
            "id": "s-22",
            "paragraphs": [
              "الـ **numeric constant** بيشيل **radix** بتاعه في آخر حرف: `1B` **binary**، و `12D` **decimal** وهي الافتراضي، و `12H` **hexadecimal**، و `12.4R` قيمة **real**. وأول رقم في الـ hexadecimal constant لازم يكون من `0` لـ `9`.",
              "الـ assembler ما بيفرقش بين `12` و `12` غير لما تقوله إنت قاصد أنهي **base**، فاللاحقة هي اللي بتعمل الشغلانة دي. من غير لاحقة، الرقم **decimal**. ولو كتبت `H` يبقى **hexadecimal**، بس ساعتها ممنوع يبدأ بحرف، لأن `A` لـ `F` حروف قانونية في الـ identifiers، وعشان كده الـ hex constants بتتكتب `0FFH` ومش `FFH`. واللاحقة `R` بتعلّم رقم **real**، وهو الوحيد على السلايد اللي فيه **فاصلة عشرية**.",
              "مثال: `12D` و `12` الاتنين اتناشر. و `12H` هي **18**. و `1B` هي **1**. و `12.4R` قيمة real = 12.4. و `0FFH` هي **255**، أما `FFH` فكانت هترفض لأنها بتبدأ بحرف.",
              "والربط: دي نفس القاعدة اللي DEBUG فرضها في المحاضرة التالتة من الناحية التانية: هناك كل رقم بتكتبه كان **hex** سواء قصدت أو لأ، وهنا اللاحقة هي اللي بتقول أنهي base إنت قاصده."
            ]
          },
          {
            "id": "s-23",
            "paragraphs": [
              "الـ **EQUATE** بيدي اسم لقيمة: `Val=5` و `Val EQU 5` بيعملوا نفس الحاجة، وبعد أي واحد فيهم `MOV AX, Val` معناها `MOV AX, 5`. والـ equate ينفع كمان يستخدم كـ **count**، زي `TABLE DB Val DUP(?)`.",
              "الـ equate **مش متغير** ومش **storage**: هو اسم الـ assembler بيستبدله برقم وهو بيجمّع، فمافيش byte في الـ memory بيتحجز له ومافيش حاجة بتتحمّل وقت التشغيل. وعشان كده نفس الاسم ينفع يبقى **عدد التكرار** في **DUP**، وده حاجة المتغير ما يقدرش يعملها. والشكلين على السلايد، بـ `=` وبـ `EQU`، هما نفس الحاجة للـ assembler.",
              "مثال: `Val EQU 5` وبعدها `MOV AX, Val` بيتجمّعوا لـ `MOV AX, 5`. و `Val EQU 5` وبعدها `TABLE DB Val DUP(?)` بيحجزوا **خمس bytes** وبيسمّوا الأول `TABLE`.",
              "والربط: الـ equates بتقفل كلام المحاضرة عن الأسماء: الـ identifier ينفع يسمّي عنصر بيانات، أو يعلّم instruction بـ label، أو بـ **EQU** يعبّر عن **ثابت** الـ assembler بيستبدله قبل ما البرنامج يشتغل أصلًا."
            ]
          },
          {
            "id": "s-24",
            "paragraphs": [
              "السلايد اللي عنوانها **Q** فيها برنامج كامل في ملف اسمه `exam.asm`، وعنوانه `TITLE Assembly Mid-term exam 2017`: برنامج `.MODEL SMALL` بـ stack حجمه 64 byte، وتلات عناصر بيانات (`DATA1 DB 25` و `DATA2 DB 280` و `DATA3 DW ?`)، و procedure بتحمّل `DS`، وتجمع أول عنصرين، وتخزن الناتج في التالت، وبعدها تنهي. والسلايد بتدي البرنامج ومفيهاش سؤال معاه.",
              "اقرا البرنامج كشكل برنامج كامل مكتوب بالـ **simplified directives**، وده اللي المحاضرة لسه شارحاه: title، و model، و stack، و data، و code، و procedure، وتجهيز `DS`، والشغل، والخروج، و ENDP، و END. والشكل ده **صح**. أما اللي جوه البرنامج فحكاية تانية: هو برنامج امتحان، وفيه كذا سطر كان الـ assembler هيرفضه **زي ما هو مطبوع**.",
              "مثال على شغل البرنامج، وهو تلات سطور: `MOV AX, DATA1` بتحط 25 في `AX`، و `ADD AX, DATA2` بتجمع العنصر التاني، و `MOV DATA3, AX` بتخزن الناتج في الـ word المحجوز له. والباقي كله تجهيز وخروج.",
              "والربط: البرنامج ده بيستخدم كل directive في المحاضرة، من `.MODEL SMALL` لحد `END MAIN`، وعشان كده هو في الآخر: هو syntax المحاضرة في صفحة واحدة. والسطور اللي مش هتتجمّع متطبوعة زي ما المحاضرة طبعتها ومش متصحّحة هنا، والسكشن دي بتقولك إن فيه حاجات تستاهل تراجعها بنفسك بدل ما تاخدها على الثقة."
            ]
          }
        ]
      }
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
      "professorNote": "This lecture's slides carry no question from the professor; every slide is a figure or a bullet list.",      "recap": [
        "Six phases: editor, preprocessor, compiler (the assembler in this course), linker, loader, and the CPU executing each instruction.",
        "The files: prog.asm from the editor, prog.obj from the assembler with optional prog.lst and prog.crf, prog.exe from the linker with optional prog.lib and prog.map.",
        "First pass: build the symbol table of names and labels with their relative offsets in the segment, and determine how many bytes each instruction takes.",
        "Second pass: use the symbol table to generate the complete object code, and write .OBJ (for linking), .LIST (machine code and errors) and .CRF (which instructions reference which data).",
        "Assembling means: translate source into object code, calculate offsets for data and instructions, create a header for unresolved offsets.",
        "Linking means: convert .OBJ to .EXE, add the specialized loading instructions, complete unresolved offsets, and combine separately assembled programs. The map lists each segment's start, stop, length, name and class, plus the entry point.",
        "Loading means: resolve incomplete offsets, drop the header, build the 256-byte PSP, store the .EXE after it, set DS and ES to the PSP, CS:IP to the entry point, and SS:SP to the stack."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة التالتة والرابعة ورّوك إزاي تكتب برنامج وشكل السورس بتاعه. المحاضرة دي بتمشي مع السورس ده لبرّه من المحرر: الـ **assembler** بيحوّله لـ **object file** على **passين**، والـ **linker** بيحوّل الـ object لـ **executable**، والـ **loader** بيحط الـ executable في الـ **memory** ويشغّله.",
          "وكل رقم على السلايدات هو **offset** جوه segment، يعني المحاضرة دي كمان أول مكان بتتملي فيه صورة الـ segment من المحاضرة التانية بعناوين حقيقية.",
          "واللي المفروض تخرج بيه: تعرف مين بيعمل إيه في السلسلة دي، وتفرّق بين **pass 1** و **pass 2** في الـ assembler، وتقرا جدول **Prog.map**، وتفهم ليه `DS` بيوصلك على الـ **PSP** مش على بياناتك."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "أول رسمة في المحاضرة بتقسّم بناء البرنامج لست مراحل: **Editor** بيكتب فيه المبرمج البرنامج ويخزنه على الـ disk، و **Preprocessor** بيعالج الكود، و **Compiler** بيعمل **object code** ويخزنه على الـ disk، و **Linker** بيربط الـ object code بالمكتبات ويعمل **executable file** ويخزنه، و **Loader** بيحط البرنامج في الـ memory، و **CPU** بياخد كل instruction وينفّذها ويمكن يخزّن بيانات جديدة وهو شغال. وفيه سهم أحمر مكتوب عليه **Assembler** مرسوم على الرسمة دي.",
              "كل مرحلة برنامج واحد بيعمل شغلة واحدة، وكل واحدة بتسلّم **ملف** للتالية. اقرا الرسمة كسلسلة ملفات مش كسلسلة أفكار: سورس على الـ disk، وبعدها object على الـ disk، وبعدها executable على الـ disk، وبعدها memory، وبعدها تنفيذ. وفي المادة دي مرحلة الترجمة بيعملها الـ **assembler** مش الـ compiler، وعشان كده الرسمة، وهي مأخوذة من كتاب compilers، مكتوب عليها كلمة Assembler.",
              "مثال على السلسلة كاملة: الـ editor بيكتب السورس، فالـ preprocessor، فالـ compiler، فيطلع object code، فالـ linker يعمل executable، فالـ loader يحطه في الـ **primary memory**، فالـ CPU ينفّذ. والقرصين اللي على يمين الرسمة هو مكان الملفات بين المراحل، والـ primary memory هي مكان البرنامج وهو شغال.",
              "والربط: المحاضرة الرابعة خلصت على برنامج مكتوب كملف سورس. الرسمة دي هي اللي بيحصل للملف ده بعد ما تدوس Assemble، وباقي المحاضرة بتمشي على السلسلة صندوق صندوق."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "رسمة تدفّق الملفات في المحاضرة بتسمّي الملفات بالاسم: الـ **Editor** بيعمل `Prog.asm`، و **Assembling** بتحوّله لـ `Prog.obj` ويمكن كمان تكتب `Prog.lst` و `prog.crf`، و **Linking** بتحوّل `Prog.obj` لـ `Prog.exe` ويمكن تستخدم `prog.lib` وتكتب `prog.map`، و **Load/Execute** بيشغّله.",
              "الرسمة مرسومة في عمودين: البرامج على الشمال (Editor و Assembler و Linker) والملفات على اليمين. كل سهم بيعدّي من الشمال لليمين معناه برنامج بيكتب ملف، وكل سهم بيعدّي من اليمين للشمال معناه برنامج بيقرا ملف. والمخرجات الجانبية التلاتة تستاهل الانتباه: الـ assembler يقدر يكتب **listing** و **cross-reference**، والـ linker يقدر يكتب **map**، ومفيش واحد فيهم التلاتة محتاجه عشان تشغّل البرنامج.",
              "مثال على دورة واحدة في الرسمة: `Editor` بيكتب `Editor.Prog.asm`، والملف بيتخزن `Prog.asm`، والـ `Assembler` بيقرا `Prog.asm` ويكتب `Prog.obj` وكمان، لو حبيت، `Prog.lst` و `prog.crf`، والـ `Linker` بيقرا `Prog.obj` و `prog.lib` ويكتب `Prog.exe` وكمان `prog.map`، و `Load/Execute` بياخد `Prog.exe`.",
              "والربط: الست مراحل من الرسمة الأولى بقت هنا ملفات بأسماء، وباقي المحاضرة بتمشي على نفس الرسمة من فوق لتحت، سلايد لكل صندوق."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "في الـ **first pass** الـ assembler بيقرا السورس ويبني **symbol table** فيها الأسماء والـ labels اللي في البرنامج مع **مكانها النسبي** جوه الـ segment، وكمان بيحدد **حجم الكود** اللي هيتولّد لكل instruction.",
              "الـ pass الأول ما بيعملش machine code لسه، هو بيعمل **عناوين**. وهو بينما بيقرا السورس من فوق لتحت بيحافظ على offset متحرك في كل segment، وكل ما يقابل اسم أو label بيكتبه في الـ symbol table مع الـ offset اللي وصل له. وعشان يعرف يتحرك قد إيه، لازم كمان يعرف كل instruction هتاخد كام byte، وعشان كده السلايد بتحط الشغلانتين مع بعض: ابني الجدول، وقيس كل instruction.",
              "مثال من السلايد: البرنامج بيعرّف `.STACK 64`، و `.DATA` فيها `X DW 215` و `Y DW 125` و `Z DW ?`، و `.CODE` فيها `MAIN PROC FAR` و `L8: MOV AX,0123H`. الـ pass الأول بيسجل `X` على `00040` و `Y` على `00042` و `Z` على `00044` و `L8` على `00050`، لأن كل `DW` بياخد بايتين والـ stack خد أول 64.",
              "والربط: ده نفس حساب الـ offsets اللي عملته بإيدك في المحاضرة التالتة لما طلعت إن instruction طولها 3 بايت بتنقل `IP` من `0100` لـ `0103`. الـ assembler بيعمل الحساب ده لكل سطر مرة واحدة، وبيحط النتايج في جدول بدل register."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "في الـ **second pass** الـ assembler **بيستخدم الـ symbol table عشان يولّد الـ object code الكامل لكل instruction**، وبيطلع تلات ملفات: `.OBJ` و `.LIST` و `.CRF`. الـ `.OBJ` مطلوب عشان تربط البرنامج لـ EXE، و `.LIST` عشان تعرف الـ machine code اللي اتولّد لكل instruction وكمان تشوف رسايل الأخطاء، و `.CRF` عشان تعرف أنهي instructions بتشاور على أنهي data items. والخطوة كلها متلخصة في: ترجمة السورس لـ object code، وحساب الـ offsets للبيانات والـ instructions، وعمل **header** للـ offsets اللي لسه متحلت.",
              "وليه **passين** مش واحد؟ لأن الـ instruction ممكن تشاور على **label** بييجي بعدها في الملف. في الـ pass الأول الـ assembler مش قادر يملأ الشارة دي، فيسجّل الاسم ويسيب الخانة فاضية؛ وفي الـ pass التاني الـ symbol table بقت كاملة فيقدر يملأ كل شارة. واللي يفضل ناقص بعد الـ passين هو الشارات اللي بتشاور على **برّه** الموديول، ودي بتتحط في **header** الملف عشان الـ linker يكمّلها.",
              "مثال: `L8: MOV AX,0123H` بقت `B8 23 01`. الـ `B8` هو الـ **opcode** بتاع نقل ثابت 16 bit لـ `AX`، والثابت بييجي بعده **low byte first**، فـ `0123H` بيتخزن `23 01`. والتلات bytes بياخدوا `00050` و `00051` و `00052`، وده بالظبط سطر `L8` في الـ symbol table.",
              "والربط: الـ symbol table من الـ pass الأول هي مدخلات الـ pass التاني، والـ header اللي بيعمله للـ offsets اللي لسه متحلت هي مدخلات الـ **linker**، وهو الصندوق اللي بعده في الرسمة."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "الـ **linker** بيحوّل `.OBJ` لـ `.EXE`: بيجهّز الـ EXE module بـ **instructions خاصة** للتحميل والتنفيذ، وبيكمّل أي **offsets** لسه متحلت للبيانات والـ instructions، وبيجمع البرامج المتجمّعة بشكل منفصل في موديول executable واحد. والنتيجة بتظهر في جدول **Prog.map**: لكل segment فيه **START** و **STOP** و **LENGTH**، و **NAME** و **CLASS**، وكمان **program entry point**.",
              "الـ linking هو الخطوة اللي بتعرف كل حاجة هتقع فين في الآخر. الـ assembler اشتغل في **offsets** جوه كل segment؛ والـ linker بيقرر ترتيب الـ segments، ويدّي كل واحد بداية ونهاية، ويملأ الشارات اللي الـ assembler اضطر يسيبها مفتوحة. وكمان بيكتب الـ instructions الخاصة اللي بتجهّز الجهاز قبل ما كودك يشتغل، وعشان كده ملف `.EXE` أكبر من مجموع الـ instructions بتاعتك.",
              "مثال من السلايد: `Prog.map` فيه `_TEXT` من `00050` لـ `00052` بطول `0003H` و class `CODE`، و `_DATA` من `00040` لـ `00045` بطول `0006H` و class `DATA`، و `STACK` من `00000` لـ `0003F` بطول `0040H` و class `STACK`، و program entry point على `0005:0000`.",
              "والربط: الأطوال في الجدول ده هي نفس الأرقام اللي الـ pass الأول حسبها، والـ classes هي اللي توجيه الـ **SEGMENT** في المحاضرة الرابعة كان معلنها. الـ linking هو المكان اللي الحقيقتين دول بيتقابلوا فيه."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "الـ **loader** بيحمّل البرنامج للتنفيذ في الـ memory: بيحل أي **offsets** ناقصة، وبيشيل الـ **header** اللي اتعمل في ملف `.OBJ`، وبيبني **PSP** حجمها **256 bytes** على الـ segment المتاح ويحط الـ `.EXE` بعدها، وبيحط عنوان الـ PSP في **DS** و **ES**، وبيحط عنوان الـ code segment في **CS** والـ offset في **IP**، وبيجهّز **SS** و **SP** والباقي.",
              "والـ **PSP** هي **program segment prefix**: 256 byte بيعملها DOS قدام برنامجك، وفيها المعلومات اللي البرنامج محتاجها عن إزاي اتشغّل. وعشان هي أول حاجة، فـ `DS` و `ES` الاتنين بيشاوروا عليها في أول البرنامج، وده السبب إن كل برنامج بتكتبه لازم يحمّل `DS` بالـ data segment بتاعه قبل ما يلمس أي متغير. و `CS` و `IP` بيتظبطوا على نقطة الدخول اللي الـ linker سجّلها، و `SS` و `SP` على الـ stack.",
              "مثال: نقطة الدخول `0005:0000` من `Prog.map` هي اللي الـ loader بيحطها في `CS:IP`. ولو البرنامج اتحمّل على segment `1000H`، الـ PSP هتاخد من `1000:0000` لـ `1000:00FF`، والبرنامج هييجي بعدها، و `DS` و `ES` هيبقوا `1000` و `CS` هيبقى segment الـ code.",
              "والربط: ده بيقفل السلسلة اللي بدأت من الـ editor: السورس بقى object، والـ object بقى executable، والـ executable بقى `CS:IP` و `DS` و `SS` و `SP`. وكمان بيفسر السطرين اللي كل برنامج في المحاضرة الرابعة بيبدأ بيهم: `MOV AX, @data` و `MOV DS, AX` موجودين لأن الـ loader بيدّي `DS` للـ PSP مش لبياناتك."
            ]
          }
        ]
      }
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
      "professorNote": "The slide set for this lecture ends with the program that prints 1 to 100 and has no question slide, so there is nothing here quoted from the professor. The two questions printed on the INC/DEC slide, `INC FFH?` and `DEC 00H?`, are answered in that section above.",      "recap": [
        "MOV moves data from the second operand's address to the first's, both operands must agree in size, and memory to memory is not allowed; MOVSX and MOVZX exist from the 80386 on to solve the size problem.",
        "XCHG swaps two operands and allows only one of them to be memory; LEA loads an offset address rather than the data at it, which is what makes indirect addressing and loops possible.",
        "INC and DEC change an operand by 1 and affect OF, SF and ZF, which is why DEC with JNZ is the countdown loop; ADD and SUB affect six flags, covering both the signed and the unsigned view of the result.",
        "DIV is unsigned and reports two answers, a quotient and a remainder, in two registers: AL and AH for a byte operand, AX and DX for a word operand.",
        "INT saves the flags, CS and IP, performs the operation and returns through IRET to the instruction after the INT; the three programs in this lecture use it to print, to read and to exit.",
        "There are seven addressing modes to recognise in code: register, immediate, direct memory, direct-offset, indirect, base displacement, base index, and base index with displacement.",
        "In the register-based modes the segment is fixed by the register, BX, SI and DI using DS and BP using SS, and the segment override prefix 26H changes it for one instruction.",
        "A NEAR address is an offset alone and assumes DS and CS; a FAR address is segment:offset and can reach another segment."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة الرابعة إدتك **مفردات الـ assembler**، والخامسة مشت مع ملف السورس لحد **EXE** شغال. المحاضرة دي عن الـ **instructions** نفسها. بتبدأ بالـ instruction اللي كل برنامج بيتسند عليها، وهي **MOV**، وبتصرف معظم السلايدات على السؤال اللي **MOV** بتفتحه: الـ **operand** بييجي منين؟",
          "الإجابة هي الـ **addressing modes**، وتلت المحاضرة الأخير بيحطهم في الشغل في تلات برامج بتقرا حرف من الـ **keyboard** وتطبعه تاني في شكل مختلف.",
          "واللي المفروض تخرج بيه: تعرف تقرا أي سطر MOV وتقول هو قانوني ولا لأ وليه، وتفرّق بين **direct** و **indirect**، وتعرف إن الـ **brackets** هي اللي بتحوّل register من قيمة لعنوان، وتقدر تمشي جدول بـ register بدل عنوان ثابت."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "**MOV** بتنقل البيانات من **عنوان الـ operand التاني** لـ **عنوان الـ operand الأول**، والـ operandين لازم يتفقوا في **الحجم**. والسلايد بتكتب الشكل `[label: ] MOV R/M, R/M/I`.",
              "الـ **destination** بيتكتب الأول والـ **source** بعده، وده **عكس** الجملة اللي إنت هتقولها بصوتك: `MOV CX,40H` بتحط `40H` في `CX`، مش بتحط `CX` في `40H`. والشرطات المايلة في الشكل دي **قايمة اختيارات** مش قايمة عناصر: الـ operand الأول ينفع register أو مكان في الـ memory، والـ operand التاني ينفع register أو مكان في الـ memory أو **immediate value**، والحرف `I` معناه immediate. وقاعدة الحجم هي النص التاني للـ instruction: byte بيروح لـ byte و word بيروح لـ word، **وعمرهم ما يتقاطعوا**، فـ assembler بيقرا الحجم من اسم الـ register ويتحقق من الـ memory operand على أساسه.",
              "مثال: `MOV CX,40H` بتنقل الثابت `40H` لـ register عرضه 16 bit اسمه `CX`، يعني بايتين بيتحركوا. و `MOV BYTED,25` بتنقل الثابت `25` لـ byte اسمه `BYTED`، يعني بايت واحد. و `MOV AX,DS` بتنقل segment register عرضه 16 bit اسمه `DS` لـ `AX`.",
              "والربط: كل برنامج في المحاضرة التالتة والرابعة استخدم **MOV** أصلاً، و**symbol table** في المحاضرة الخامسة موجودة جزئيًا عشان الـ assembler يعرف `BYTED` بتاخد كام byte لما يقابلها هنا. والتلات سكاشن الجاية هي كتالوج السلايد نفسه: **MOV** تنفع تعمل إيه ومش تنفع تعمل إيه."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "أول تلات سلايدات بيطبعوا نفس تعريفين البيانات، `BYTED DB ?` و `WORDD DW ?`، تحت أربع عناوين، وكل سطر معاه **comment سهم** بيقول إيه بيتحرك لفين: **Register Moves** (`R--->R`، `R--->SR`، `R--->M Direct`، `R--->M Indirect`)، و **Immediate Moves** (`I--->R`، `I--->M Direct`، `I--->M Indirect`)، و **Direct Memory Moves** (`M--->R Direct`، `M--->R Indirect`)، و **Segment Register Moves** (`SR--->R`، `SR--->M`).",
              "العناوين متقسمة حسب **المصدر بييجي منين**، والسهام بتسمّي الطرفين. `R` general register، و `SR` segment register، و `M` memory، و `I` immediate. وكلمة **Direct** على السهم معناها إن الـ memory operand مكتوب **باسم**، فالـ assembler عارف العنوان؛ و **Indirect** معناها إن العنوان محفوظ في **register** ومكتوب بين **أقواس**، ومش معروف غير لما الـ instruction تشتغل. ولو قريت الأحداشر سهم مع بعض، تطلع لك **خريطة كاملة** للحركات القانونية، وتلاقي كمان التركيبة اللي **مش ظاهرة** ولا مرة: **memory to memory**.",
              "مثال: `MOV EDX,ECX` register لـ register. و `MOV ES,AX` general register لـ segment register. و `MOV BYTED,DH` register لـ byte في الـ memory ليه اسم، و `MOV [DI],BX` register لـ memory عنوانها في `DI`. و `MOV CX,40H` immediate لـ register، و `MOV BYTED,25` immediate لـ byte مسمّى، و `MOV WORDD[BX],16H` immediate لـ memory على `BX` + عنوان `WORDD`.",
              "والربط: السلايد دي هي اللي بتحوّل نص المحاضرة عن الـ **addressing modes** لحاجة محسوسة: السبعة modes اللي بعدين ماهم إلا طرق مختلفة لملء حرف `M` في السهام دي. والسلايد اللي بعدها بتاخد الست سطور اللي مش بتنتمي لأي سهم."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "سلايد واحدة بتطبع ست سطور **MOV** من غير شرح وبتعلّم عليهم إنهم **غلط**: `MOV DL,WORD_VAL`، و `MOV CX,BYTE_VAL`، و `MOV WORD_VAL,EBX`، و `MOV BYTE_VAL2,BYTE_VAL1`، و `MOV ES,225`، و `MOV ES,DS`.",
              "كل سطر فيهم بيكسر قاعدة من قواعد السلايد الأولى. أول اتنين بيكسروا **قاعدة الحجم** في الاتجاهين: byte register مش يقدر ياخد word، و word register مش يقدر ياخد byte. والتالت بيخلط الحجمين تاني، register عرضه 32 bit في word في الـ memory عرضه 16. والرابع بيحط **memory على الطرفين**، و **MOV** ملهاش شكل memory-to-memory، وعشان كده الأربع مجموعات في السكشن اللي فات **عمرها ما بتعرض** واحدة. والأخيرين بيكسروا قاعدة الـ **segment registers**: القيمة الـ immediate **ما تتحمّلش** في segment register، و segment register **ما يتنقلش** لـ segment register تاني. الـ segment register بيتحمّل من general register أو من الـ memory بس.",
              "مثال: `MOV DL,WORD_VAL` كان هيضيّع نص `WORD_VAL`، فالـ assembler بيرفضه بدل ما يختار هو نص مين. و `MOV BYTE_VAL2,BYTE_VAL1` محتاج **عنوانين** في instruction واحدة، و encoding الـ 8086 فيه مكان **لعنوان واحد**. و `MOV ES,225` بيفشل لأن الـ segment register بيتحمّل من register أو memory بس، فالطريقة المعتادة `MOV AX,225` وبعدها `MOV ES,AX`، ودي بالظبط الزوج اللي برنامج `ODD_EVEN` بيستخدمه بعدين.",
              "والربط: الست سطور دول **الصورة السالبة** للأحداشر سهم اللي فاتوا: السهام هي اللي الهاردوير بيسمح بيه، والسلايد دي هي اللي مش بيسمح بيه. والاتنين بيتسألوا في أسئلة الدكتورة في آخر الكورس، فمستحق إنك تقدر تقول كل سطر بيكسر أنهي قاعدة."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "**MOVSX** و **MOVZX** هما instructions النقل مع **الملء**. على **80386** وما بعده بتحلّوا مشكلة إن الـ destination لازم يكون بنفس طول الـ source، بإنهم ينقلوا من source بحجم byte أو word لـ destination بحجم word أو **double-word**. والشكل `[label: ] MOVSX / MOVZX R/M, R/M/I`.",
              "قاعدة الحجم **ما اتلغتش**، اتكمّلت. الـ source أقصر من الـ destination، فالبتات الزيادة في أعلى الـ destination لازم تتملى بحاجة، والـ instructions الاتنين **ما بيختلفوش** غير في اللي بيتملى بيه. **MOVSX** بينسخ **sign bit** الـ source في كل البتات الجديدة، وده **sign extension** وبيخلي الرقم السالب يفضل سالب. و **MOVZX** بيحط **أصفار** في كل البتات الجديدة، وده **zero extension** وبيتعامل مع الـ source كرقم **unsigned**. ومثال السلايد قاعد تحت directive `.386`، وهي نفس اللي المحاضرة الرابعة استخدمتها عشان تفتح instructions الـ 386.",
              "مثال، والسلايد بتستخدم نفس التمن بتات `10110000B` وتطلّع إجابتين مختلفتين: `MOVSX CX,10110000B` بتدّي `CX = 11111111 10110000`، لأن البتة العليا في الـ source `1` فبتتنسخ في `CH` كله. و `MOVZX CX,10110000B` بتدّي `CX = 00000000 10110000`، لأن أعلى الـ destination اتملى أصفار. نفس البايت بيبقى `FFB0H` أو `00B0H` حسب الـ instruction اللي تختارها.",
              "والربط: دي إجابة أول غلطتين في السلايد اللي فاتت: لو إنت فعلًا عايز تنقل byte في word، **دي** هي الـ instruction اللي بتعمل كده، وهي بتجبرك تقول **إنت قاصد أنهي معنى**. والمحاضرة التامنة هتوريك ناحية الـ machine code من نفس الفكرة لما الـ **operand-size prefix** يغيّر طريقة قراءة الـ processor للـ instruction."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "**XCHG** بتبدّل بين عنصري بيانات. والشكل `[label: ] XCHG R/M, R/M`، ومثالها بيعرّف `wordd1 DW 1512` و `wordd2 DW 2030` وبعدين بيطبع تلات سطور: `XCHG CL,BH`، و `XCHG CX,wordd1`، و `XCHG wordd2,wordd1`، والأخير مرسوم في **صندوق أحمر**.",
              "الاتنين مكتوبين، بس **مفيش واحد فيهم destination** بالمعنى اللي MOV بتستخدمه: الـ instruction **بتبدّلهم**، فكل واحد بيبقى شايل اللي التاني كان شايله. يعني مفيش **temporary** محتاج ومفيش حاجة بتضيع، وده كل سبب وجود الـ instruction. والشكل بيسمح بـ register أو مكان في الـ memory في أي من الطرفين، بس **واحد منهم بس** ينفع يبقى memory، لنفس السبب اللي MOV بترفض بيه memory-to-memory: الـ encoding فيه مكان **لعنوان واحد**.",
              "مثال بالأرقام: خد `CX = 1234H` و `BH = 56H` و `CL = 78H` و `wordd1 = 1512` بالعشري = `05E8H`. بعد `XCHG CL,BH`، الـ `CL` بيشيل `56H` والـ `BH` بيشيل `78H`، و `CX` بقت `1256H`. وبعد `XCHG CX,wordd1`، الـ `CX` بيشيل `05E8H` و `wordd1` بيشيل `1256H`.",
              "والسطر التالت `XCHG wordd2,wordd1` محطوط في صندوق لأنه **الطرفين memory**، فالـ assembler ملقاش register يبدّل بيه. والربط: دي أول instruction في المحاضرة بتغيّر **مكانين في نفس الوقت**، والسطر المحطوط في صندوق هو نفس قاعدة رابع سطر من الست سطور المرفوضة. وده كمان تذكير إن الصندوق الأحمر على السلايد **مش ديكور**: في المحاضرة دي الصندوق معناه **بص على السطر ده**."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "**LEA** بتحمّل register بـ **offset address**. والسلايد بتضيف إن الـ registers اللي بتتستخدم معاها هي **BX** و **DI** و **SI**، والشكل `[label: ] LEA R,M`.",
              "**LEA** بتحسب **عنوان** وتحطه في register، **وما بتقراش** البيانات اللي على العنوان ده. وده الفرق بين **عنوان** المتغير و**القيمة** المخزنة فيه، وهو الـ instruction اللي بتخلي الـ **indirect addressing** ممكن. والسلايد بتطبع طريقتين لنفس الشغل ومكتوب على الاتنين load offset address: `LEA BX,DATA` instruction الـ processor بينفّذها، أما `MOV BX,OFFSET DATA` فبتستخدم **OFFSET** اللي هو operator بتاع الـ assembler، فالـ assembler بيحط الرقم بنفسه والـ processor بيشوف **MOV لثابت** وبس.",
              "مثال: مع `DATA DB 25 DUP(?)` و `DBYTE DB ?`، السطر `LEA BX,DATA` بيحط offset أول byte من الـ 25 في `BX`. والسطر اللي بعده `MOV DBYTE,[BX]` بيقرا الـ byte اللي على العنوان ده، يعني أول byte في `DATA`، ويحطه في `DBYTE`. ولو كتبتها بالطريقة التانية، `MOV BX,OFFSET DATA` بتسيب `BX` شايل نفس الرقم، واللي بعدها بيتصرف بنفس الشكل.",
              "والربط: كل واحد من التلات برامج اللي بعدين في المحاضرة بيبدأ بتحميل `SI` أو `DI` بـ offset رسالة، وكلهم بيستخدموا **LEA** عشان يعملوا كده. وبرنامج الخانتين بيروح أبعد وبيوضح ليه LEA مهمة: من غير register شايل عنوان، الـ procedure **مش هتقدر** تتسلّم string تطبعه."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "**INC** و **DEC** بيزودوا أو يقللوا محتوى register أو مكان في الـ memory **بواحد**. ومحتاجين **operand واحد** بس، وبيأثروا في **OF** و **SF** و **ZF**، والـ **conditional jump** instructions ينفع تختبر الشروط دي. والشكل `[label: ] INC/DEC R/M`، والسلايد بتقفل بسؤالين: `INC FFH?` و `DEC 00H?`.",
              "operand واحد كفاية لأن **المقدار ثابت** على 1، فالـ instruction محتاجة تقول **تغيّر إيه** بس. والتلات flags اللي بتظبطهم هما التلاتة اللي الـ **loop** محتاجها: `ZF` بييجي لما النتيجة تبقى **صفر**، و `SF` لما أعلى بتة في النتيجة تتظبط، و `OF` لما الخطوة تعدّي **حد الأرقام الموقّعة**. وعشان كده `DEC CX` وبعدها `JNZ` هو العد التنازلي القياسي: `DEC` بتظبط `ZF` في الخطوة اللي توصل صفر، والـ jump بيقراه. والسؤالين في آخر السلايد بيسألوا **بيحصل إيه على أطراف المدى**، والإجابة إن القيمة **بتلف**.",
              "مثال: `INC FFH` بتزوّد واحد على أكبر byte، فالـ byte بيبقى `00` و `ZF` بيتظبط؛ ومفيش مكان للـ **carry** يروح له في byte، و **INC مش بتسجله** في `CF`. و `DEC 00H` بتطرح واحد من أصغر byte، فبيلف لـ `FFH` و `SF` بيتظبط. في الحالتين القيمة بتلف، والـ flags هي **التحذير الوحيد** اللي بتاخده.",
              "والربط: الـ countdown loop في البرنامج اللي بعد سكشنين هو بالظبط الـ instruction دي مع `JNZ`، ونفس الزوج بيظهر تاني في البرنامج اللي بيطبع من 1 لـ 100، حيث العداد **word في الـ memory** مش register."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "**ADD** و **SUB** بيجمعوا أو يطرحوا الـ operand التاني من/على الأول، وبيأثروا في **AF** و **CF** و **PF** و **OF** و **SF** و **ZF**. والشكل `[label: ] ADD/SUB R/M, R/M/I`، وأمثلة السلايد التلاتة `ADD AX,CX` و `ADD EBX,WORDD` و `SUB BL,10`.",
              "ست flags هي المجموعة الكاملة اللي تهم في الحساب: `CF` للـ **unsigned overflow**، و `OF` للـ **signed**، و `SF` و `ZF` لإشارة النتيجة وصفرها، و `PF` لـ **parity** البايت الصغير، و `AF` للـ **carry** اللي بيطلع من الـ nibble الصغير، وهو الـ flag اللي حساب **BCD** بيستخدمه. والـ operands بتمشي على نفس قاعدة الحجم بتاعة MOV، والنتيجة **بتحل محل** الـ destination، فـ `ADD AX,CX` بتسيب المجموع في `AX` والـ `CX` ما بيتغيرش.",
              "مثال: مع `AX = 0005H` و `CX = 0003H`، `ADD AX,CX` بتسيب `AX = 0008H`. و `ADD EBX,WORDD` بتجمع الـ word اللي في الـ memory على register عرضه 32 bit. و `SUB BL,10` بتطرح الثابت 10 بالعشري من `BL`، فمع `BL = 20H` النتيجة `16H` ومفيش **borrow**.",
              "والربط: المحاضرة التامنة هترجع للـ instructions دي من تحت، على مستوى الـ **opcodes** وبتات الـ flags اللي بيظبطوها. واللي يستاهل تلاحظه دلوقتي إن **ADD** و **SUB** بيبلّغوا عن النتيجة **مرتين**: مرة كرقم **موقّع** في `OF` ومرة كـ **unsigned** في `CF`، والـ instructions اللي بعدها تقدر تبص على أي واحد فيهم."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "السلايد بتطبع برنامج كامل تحت عنوان **Repetitive MOV operations**: `Sara2.asm`، بينسخ string فيه **12 حرف** لمنطقة تانية في الـ memory byte ورا byte، وبعدين بيطبع النسخة. والسلايد بتحط إطار أحمر حوالين تلات أجزاء: سطور التجهيز 14 لـ 16، والـ loop 17 لـ 23، وسطور الطباعة 25 لـ 27.",
              "البرنامج بيوضح ليه الـ instructions بتاعة المحاضرة دي محتاجة أصلاً. **MOV** ما بتنقلش memory لـ memory، فنقل string بيحتاج **register في النص**: حمّل byte من الـ source من خلال `SI`، وخزّنه من خلال `DI`، وبعدين حرّك المؤشرين وقدّر العداد نازل. و `DATA1` فيها 12 حرف، و `DATA2` معلنة `12 DUP('*'),'$'` يعني **13 byte**، فالـ loop بيكتب فوق الـ 12 نجمة وبيسيب `'$'` مكانه. وآخر byte ده **مهم**: نداء الطباعة، `INT 21H` مع `AH = 09H`، بيطبع من العنوان اللي في `DX` لحد أول `'$'` ويقف، وعشان كده البرنامج يقدر يطبع النسخة من غير ما يقول للنظام طولها كام.",
              "مثال: أول لفة في الـ loop بتحمّل `'H'` من `'Hellow World'` في `AL`، وتخزنها في أول byte في `DATA2`، وتزوّد واحد على `SI` و `DI`، وتقلّل `CX` من 12 لـ 11. و `JNZ A20` بتبص على `ZF` اللي `DEC CX` لسه ظابطاه أو ماسحاه، وبتنط تاني طول ما العداد مش صفر. وبعد 12 لفة `CX` بيبقى 0، والـ jump بيكمّل، و `DX` بيتحمّل بعنوان `DATA2` وبيتطبع.",
              "والربط: ده نفس copy loop اللي المحاضرة التالتة كتبته بـ machine code بالإيد، بس دلوقتي بلغة الـ assembler، وهو نفس النمط اللي البرنامجين الباقيين بيعيدوه: حمّل عنوان بـ **LEA**، وامشي عليه بـ **INC** أو **DEC**، واقفل المشوار على **ZF**."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "**INT** بتشغّل **program interrupt**. والسلايد بتوضح اللي بيحصل بالترتيب: INT بتحط محتوى الـ **flag register** على الـ stack، وتمسح **interrupt flag** و **trap flag**، وتحط **CS** على الـ stack، وتحط **IP** على الـ stack، وتنفّذ العملية المطلوبة، وعشان ترجع بتصدر **IRET** اللي بتشيل الـ registers من الـ stack. والـ `CS:IP` اللي بيترجع بيعمل رجوع للـ instruction اللي بعد الـ INT على طول.",
              "الـ INT **نداء بيحفظ أكتر من النداء العادي**: بيحفظ الـ **flags** كمان مع **return address**، وبيمسح **interrupt flag** و **trap flag** عشان الكود اللي بيشتغل على الناحية التانية **ما يتقاطعش** في نص شغل لازم يخلص. وترتيب الـ pushes هو ترتيب الـ pops اللي محتاجها، لأن الـ stack بيرجّع اللي اتداله **بالعكس**. `CS` بيتحط قبل `IP` عشان `IRET` وهو بيقرا لفوق ياخد `IP` الأول و `CS` التاني، والـ flags بتترجع **آخر حاجة**.",
              "مثال من `Sara2.asm`: `MOV AH,09H` وبعدها `LEA DX,DATA2` وبعدها `INT 21H`. التلات pushes بيحفظوا الجهاز، والعملية بتطبع الـ string لحد `'$'`، والـ `IRET` جوّه DOS بيرجّع الـ flags والعنوان، فالتنفيذ بيكمّل من الـ instruction اللي بعد `INT 21H`، وهي `MOV AX,4C00H`. ونفس النمط بيقفل كل برنامج في المحاضرة، حيث `MOV AX,4C00H` و `INT 21H` بيطلبوا من DOS ينهي البرنامج.",
              "والربط: دي الـ instruction اللي بتخلي التلات برامج في المحاضرة يقدروا يكلموا الشاشة والـ keyboard أصلاً. وكمان بتحضّر لك **stack discipline** اللي المحاضرة السابعة بتستخدمها للـ procedures: حط على الـ stack اللي محتاج تحفظه، وطلّعه بالعكس."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "**Register addressing** أسرع نوع عمليات لأن **مفيش شارة للـ memory**: الـ operandين registers، والسلايد بتكتبها **(R,R)**. وصندوق المثال بيطبع تلات سطور: `MOV DX,WORD_MEM` و `MOV WORD_MEM,CX` و `MOV AX,DX`.",
              "الهدف من الـ mode هو **السرعة**. الـ register قاعد **جوّه** الـ processor، فالعملية على registerين مش محتاجة **حساب عنوان** ولا **bus cycle** للـ memory، وعشان كده السلايد بتسميها الأسرع. واسم الـ mode بيوصف **الـ operand** مش الـ instruction: نفس الـ **MOV** ينفع تستخدم أي mode حسب طريقة كتابة الـ operands.",
              "مثال: `MOV AX,DX` هي الـ register mode: الـ operandين registers، فالعملية كلها بتحصل جوّه الـ processor. وفي نفس الصندوق، `MOV DX,WORD_MEM` و `MOV WORD_MEM,CX` بيوصلوا للـ memory، يعني **مش** أمثلة على الـ mode دي خالص؛ هما موجودين عشان يوروك نفس الـ instruction في أشكالها التانية.",
              "والربط: كل mode في باقي المحاضرة هي طريقة لملء حرف `M` في شكل الـ MOV من أول السلايدات، ودي الحالة اللي **مفيش فيها M** أصلاً. ولما تقرا برنامج، السطور اللي كلها registers هي اللي **مستحيل** الـ memory تبطّئها."
            ]
          },
          {
            "id": "s-12",
            "paragraphs": [
              "في **immediate addressing** القيمة **الثابتة** هي الـ operand التاني، والـ **destination** (الـ operand الأول) هو اللي بيحدد **طول البيانات**. ومثال السلايد بيعرّف `Byte_VAL DB 150` و `WORD_VAL DW 300`، وبعدين بيطبع `SUB Byte_VAL, 50` و `MOV WORD_VAL, 40H` و `MOV AX, 0245H`؛ والسلايد اللي بعدها بتضيف `MOV AL,0245H` مع **X أحمر** و `ADD AX,48H`.",
              "الـ **immediate operand** قاعد **جوّه الـ instruction** نفسها، فمفيش حاجة بتتجاب من الـ memory عشان توصله. وده كمان سبب إن **الـ destination هو اللي بيقرر الحجم**: الثابت مجرد رقم، والـ register أو المتغير اللي بيستقبله هو اللي بيقول الرقم بيتخزن **byte** ولا **word**. ولما الرقم مايدخلش في الحجم اللي الـ destination بيسمح بيه، السطر يبقى **غلط**، وده اللي الـ **X** الأحمر في السلايد التانية بيعلّم عليه.",
              "مثال: `SUB Byte_VAL,50` قانوني لأن `Byte_VAL` byte و 50 بيدخل في byte. و `MOV WORD_VAL,40H` بيخزن `0040H` في word، والبايت الأعلى صفر. و `MOV AX,0245H` بيخزن `0245H` في register عرضه 16 bit. أما `MOV AL,0245H` فمعلّم عليه غلط لأن `AL` تمن بتات و `0245H` محتاجة **16**، فالقيمة مش هتدخل؛ و `ADD AX,48H` هو نوع السطر المصحّح، بـ destination word.",
              "والربط: دي نفس قاعدة الحجم من أول سكشن، بس من ناحية الـ **immediate**. والسطرين المرفوضين `MOV DL,WORD_VAL` و `MOV CX,BYTE_VAL` هما نسخة الـ memory من نفس الغلطة."
            ]
          },
          {
            "id": "s-13",
            "paragraphs": [
              "في **direct memory addressing** واحد من الـ operands register والتاني مكان في الـ memory، والسلايد بتضيف إن **MOVS** و **CMPS** هما الـ instructions الوحيدين اللي بيسمحوا إن **الاتنين** يشاوروا على الـ memory مباشرة. ومثالها `SUB Byte_VAL,DL` و `MOV BX,WORD_VAL`.",
              "كلمة **direct** بتشير لطريقة **كتابة العنوان**: اسم المتغير بيظهر **في الـ instruction**، فالـ assembler بيحط الـ offset بتاعه جوه الـ instruction والـ processor مش محتاج register يلاقيه بيه. والـ segment بييجي من **DS**، وعشان كده كل برنامج في المحاضرة بيحمّل `DS` الأول. والملاحظة عن **MOVS** و **CMPS** هي الاستثناء اللي بيثبت القاعدة: الـ string instructions دول مبنيين عشان ينقلوا ويقارنوا من memory لـ memory، ومفيش حاجة تانية بتعمل كده.",
              "مثال: `SUB Byte_VAL,DL` بتطرح الـ register `DL` من الـ byte المسمّى `Byte_VAL`. و `MOV BX,WORD_VAL` بتنقل الـ word المسمّى `WORD_VAL` لـ `BX`. وفي السطرين طرف **اسم** وطرف **register**، فالعنوان **ثابت وقت الـ assembly** والبيانات بتتجاب **وقت التشغيل**.",
              "والربط: دي الـ mode اللي ورا كل `MOV AX,@data` وكل شارة لمتغير مسمّى في برامج المحاضرة. والسكشن الجاي بيضيف ثابت على الاسم ويطلع الـ **direct-offset** mode."
            ]
          },
          {
            "id": "s-14",
            "paragraphs": [
              "**Direct-offset addressing** بتضيف **ثابت** على عنوان مسمّى. والسلايد بتعلن `Byte_TABEL DB 12, 15, 16, 22` و `WORD_TABEL DW 163, 227, 485`، وبعدين بتطبع أربع سطور: `MOV CL,Byte_TABEL[2]` و `MOV CL,Byte_TABEL+2` و `MOV CX,WORD_TABEL[4]` و `MOV CX,WORD_TABEL+4`.",
              "الاسم بيدّي **الأساس** والرقم بيدّي **يبص بعد الأساس قد إيه**، فده اللي بيخليك تقرا **جدول** في مكان ثابت **من غير register**. والسلايد بتطبع كل قراءة **مرتين**، مرة الرقم بين قوسين ومرة بعلامة **زائد**، لأن الـ assembler بيعامل الشكلين كـ **نفس التعبير**: offset الاسم + الثابت. ووحدة الـ offset هي **bytes** مش عناصر، وعشان كده قراءات الـ word بتستخدم **4** مش 2 عشان توصل للـ word التالت.",
              "مثال: `Byte_TABEL` فيها أربع bytes على offsets `0` و `1` و `2` و `3`، فـ `Byte_TABEL[2]` و `Byte_TABEL+2` الاتنين بيقروا تالت byte، وهو **16**، في `CL`. و `WORD_TABEL` فيها تلات words على offsets `0` و `2` و `4`، فـ `WORD_TABEL[4]` و `WORD_TABEL+4` الاتنين بيقروا تالت word، وهو **485**، في `CX`.",
              "والربط: السكشنين الجايين بيستبدلوا الثابت بـ **register**، وده اللي بيحوّل المكان **الثابت** في الجدول لمكان **متحرك**. والخطوة دي هي اللي الـ loop محتاجها، وهي اللي copy loop في `Sara2.asm` كان بيعملها أصلاً من خلال `SI` و `DI`."
            ]
          },
          {
            "id": "s-15",
            "paragraphs": [
              "في **indirect memory addressing** العنوان محفوظ في **register** بدل ما يتكتب في الـ instruction. والسلايد بتسمّي الـ registers اللي ينفع تشيله: **BX** و **BP** و **DI** و **SI**، وأزواج الـ segment: **DS:BX** و **DS:SI** و **DS:DI** و **SS:BP**. وبتضيف إنه لما الـ operand الأول يشيل عنوان indirect، الـ operand التاني المفروض يبقى register أو immediate. ومثالها `Byte_Val DB 50` و `LEA BX,Byte_Val` و `MOV [BX],CL` و `ADD CL,[BX]` و `MOV BYTE PTR [DI],25` و `ADD [BP],CL`.",
              "الأقواس هي **كل الحكاية**: `BX` معناها **الرقم** اللي في `BX`، و `[BX]` معناها **الـ memory** اللي على العنوان اللي في `BX`. وعشان كده الـ mode دي محتاجة **LEA** الأول، وعشان كده هي الـ mode اللي الـ loop بيستخدمها: غيّر الـ register والـ instruction نفسها توصل لـ byte تاني. وربط الـ registers بالـ segments **ثابت** ومش من اختيار المبرمج: `BX` و `SI` و `DI` بيشاوروا على الـ **data segment** و `BP` بيشاور على الـ **stack segment**، وده اللي الأربع أزواج بتسجله. وآخر سطر في المثال **mode تانية** لابسة نفس الأقواس، لأن رقم بين قوسين **عنوان** مش register شايل عنوان.",
              "مثال: مع `LEA BX,Byte_Val`، الـ `BX` بيشيل offset الـ byte الواحد ده. `MOV [BX],CL` بيكتب `CL` جواه، و `ADD CL,[BX]` بتضيفه على `CL`، فالـ `CL` بيطلع **مضاعف**. و `MOV BYTE PTR [DI],25` بيكتب الثابت 25 على العنوان اللي في `DI`؛ والحجم لازم يتقال لأن الثابت **ملوش حجم** من نفسه، و `BYTE PTR` هي اللي بتوفر الحجم ده. و `ADD [BP],CL` بيوصل جوه الـ **stack segment**.",
              "والربط: دي الـ mode اللي copy loop في `Sara2.asm` عايش عليها. وهي كمان المكان اللي الست سطور المرفوضة من أول المحاضرة بتدفع فيه: **memory destination** مع **register source** قانوني، و **memory destination** مع **memory source** لأ."
            ]
          },
          {
            "id": "s-16",
            "paragraphs": [
              "في **base displacement addressing** بيتجمع **base register**، واحد من **BX** أو **BP** أو **DI** أو **SI**، مع **displacement** وهو رقم أو قيمة offset، عشان يتكوّن الـ **effective address**. ومثال السلايد `Byte_TBL DB 365 DUP(?)` و `LEA BX,Byte_TBL` و `MOV BYTE PTR [BX+2],0` مع التعليق `MOV 0 to Byte_TBL+2`، و `ADD CL,[DI+12]`، و `SUB Byte_TBL[SI],25`، و `MOV Byte_TBL[DI],DL`.",
              "الـ **displacement** ينفع يتكتب في تلات أماكن وبيبقى نفس المعنى في كلهم: **جوه الأقواس**، أو **برّه الأقواس**، أو **جزء من الاسم**. وعشان كده السلايد بتكتب `[BX+2]` في سطر و `Byte_TBL[SI]` في سطر تاني: الاتنين register + ثابت. والـ mode دي هي اللي بتمشي بيها **جدول** بخطوة ثابتة من أساس متحرك، أو مكان ثابت من أساس ثابت، من غير ما الثابت يتحرق جوه الاسم.",
              "مثال: `MOV BYTE PTR [BX+2],0` بيكتب byte صفر على `Byte_TBL+2`، والسلايد بتكتب ده صريح في تعليقها. ولو `DI` بيشاور على جدول و `CL` شايل 5، `ADD CL,[DI+12]` بتضيف على `CL` الـ byte اللي بعد `DI` بـ **12**. و `SUB Byte_TBL[SI],25` بتطرح 25 من الـ byte اللي على `Byte_TBL` + `SI`، و `MOV Byte_TBL[DI],DL` بتنقل `DL` للـ byte اللي على `Byte_TBL` + `DI`.",
              "والربط: الـ copy loop بقى ينفع يتكتب **من غير** ما تزوّد `SI` و `DI` أصلاً، باستخدام **عداد الـ loop** كـ displacement. والنسخة اللي على السلايد ماسكة شكل الـ **INC**، وعشان كده الطريقتين مستحقين تتعرفوا كإنهم **نفس الحاجة**."
            ]
          },
          {
            "id": "s-17",
            "paragraphs": [
              "**Base-index addressing** بتجمع **اتنين** من الـ registers **BX** و **BP** و **DI** و **SI** على بعض، زي `MOV AX,[BX+SI]` و `ADD [BX+DI],CL`. و **Base-index with displacement** بتضيف **ثابت** كمان، زي `MOV AX,[BX+SI+10]` اللي السلايد بتلاحظ إنه ينفع يتكتب `10[BX+SI]`، و `MOV CL,DATA_TBL[BX+DI]` اللي ينفع يتكتب `[BX+DI+DATA_TBL]`.",
              "registerين + ثابت هو **الشكل العام** للـ effective address، وهو اللي **جدول ثنائي الأبعاد** محتاجه: register يبقى **الصف** والتاني **العمود**، والثابت بيحدد مكان الجدول نفسه. والبدائل اللي على السلايد هي الـ assembler وهو **متساهل في الترتيب**، مش instructions مختلفة: نفس التلات أرقام بتجمع لنفس العنوان أي كان ترتيب كتابتهم.",
              "مثال: مع `BX = 0100H` و `SI = 0004H`، `MOV AX,[BX+SI]` بتقرا الـ word اللي على `DS:0104H`. ولو ضفت الـ displacement، `MOV AX,[BX+SI+10]` بتقرا الـ word اللي على `DS:010EH`، يعني **عشرة bytes** أبعد. و `MOV CL,DATA_TBL[BX+DI]` بتقرا byte على offset `DATA_TBL` + `BX` + `DI`.",
              "والربط: الـ modeين دول آخر السبعة، وهما اللي بيفسّروا **addressing field** في الـ machine instruction من المحاضرة التالتة، حيث byte جوه الـ instruction كان بيحدد أنهي registers بتتجمع. والسبعة modes هما **اختيارات الحقل ده**، بس بأسماء."
            ]
          },
          {
            "id": "s-18",
            "paragraphs": [
              "الـ **segment override** بتقول لـ instruction واحدة تستخدم segment **غير** اللي الـ addressing mode بتاعتها بيفترضه عادة. وأمثلة السلايد `MOV DX, ES: [BX]` و `MOV ES: [SI+36], CL`، وبتشرح إن الـ assembler بيولّد object code والـ override operator محطوط كـ **prefix بحجم byte واحد (26H)** قبل الـ instruction على طول. وبعدين بتطبع نفس السطرين والـ prefix مكتوب في الأول: `ES: MOV DX, [BX]` و `ES: MOV [SI+36],CL`.",
              "في العادي الـ segment بيتقرر بالـ **register**: `BX` معناها `DS`، و `BP` معناها `SS`. والـ **override** بتكسر القاعدة دي **لـ instruction واحدة بس**، وبما إن الـ processor لازم يتقال له **جوه الـ instruction**، فالـ assembler بيحط **prefix بحجم byte** قبل الـ **opcode**. الـ `26H` هو prefix الـ `ES`، وكل segment ليه قيمة prefix بتاعته. والكتابة التانية اللي على السلايد، بـ `ES:` في أول السطر كله، هي **نفس الطلب** مكتوب على مستوى الـ instruction بدل مستوى الـ operand، وعشان كده الـ code المتولّد واحد.",
              "مثال: `MOV DX,ES:[BX]` بتقرا الـ word اللي على العنوان اللي في `BX`، بس من الـ **extra segment** بدل الـ data segment. و `MOV ES:[SI+36],CL` بتكتب `CL` على بعد 36 من `SI`، برضه في الـ extra segment.",
              "والربط: برنامج الخانتين وبرنامج الـ 1 لـ 100 الاتنين بيحطّوا `ES` بالـ data segment في الأول بـ `MOV ES,AX`، وده أرخص طريقة تخلي `ES` و `DS` متفقين فالـ override مايكلفش حاجة في المعنى. وده كمان المكان الوحيد في المحاضرة اللي بيتكلم فيه عن **object code** الـ instruction مش عن سطر السورس بس."
            ]
          },
          {
            "id": "s-19",
            "paragraphs": [
              "السلايد بتقفل مادة الـ addressing بنوعين عنوان. الـ **NEAR address** هو **جزء الـ offset** بس، عرضه 16 bit، والـ instruction اللي بتشاور على near address بتفترض إن الـ segments الحالية هي **DS** للبيانات و **CS** للـ instructions. والـ **FAR address** بيتكتب **segment:offset**، والـ instruction تقدر تشاور على الـ far address من الـ segment الحالي أو من segment تاني.",
              "الفرق هو **قد إيه من العنوان** الـ instruction شايلاه. الـ near reference محتاج **16 bit**، لأن الـ segment معروف أصلاً، فهو **أقصر وأسرع**. والـ far reference شايل **النصين**، **32 bit**، وده اللي بيخلي الوصول للبيانات أو الكود **برّه** الـ segments الحالية ممكن. وكل برنامج في المحاضرة **small model**، يعني كوده وبياناته كل واحد جوه segment واحد، فكل الـ jumps بتاعته **near**.",
              "مثال: `MOV AX,[BX]` شارة **near** للبيانات: الـ offset في `BX` والـ segment هو `DS`. و `MOV CX,DS:[38B0H]` من سلايد الـ indirect هي كمان **near**، بس بـ segment override مكتوب. والـ far reference كان هيسمّي النصين، زي `JMP FAR PTR` لـ label في code segment تاني، حيث الـ assembler لازم يوفّر الـ **segment** كمان مع الـ offset.",
              "والربط: المحاضرة السابعة بتستخدم التمييز ده تاني للـ procedures، حيث **NEAR procedure** بتتنادى من الـ segment بتاعها و **FAR** من segment تاني. والكلمتين معناهم هنا نفس معناها هناك: **قد إيه من العنوان بيسافر مع الشارة**."
            ]
          },
          {
            "id": "s-20",
            "paragraphs": [
              "التلات سلايدات الجايين بيطبعوا برنامج كامل، `ODD_EVEN_PROGRAM`، من السطر 1 لـ 62. بيطبع `Enter the number`، ويقرا حرف واحد، ويقسمه على 2، ويختبر الباقي بـ `CMP AH,0` و `JNE ODD`، ويطبع إما `Number is odd` أو `Number is even`.",
              "ده أول برنامج في المحاضرة فيه **قرار**. الـ `DIV BL` بتسيب **الخارج** في `AL` و **الباقي** في `AH`، فالباقي هو **parity** الرقم، و `CMP AH,0` وبعدها `JNE` هو الاختبار كله: لو الباقي **مش صفر**، انط لفرع الـ odd. والفرعين بيتقابلوا تاني عند `Bye`، وهو مكان خروج البرنامج. والتلات procedures في الآخر كل واحدة بتعمل شغلة: `PRINT` بتطبع الـ string اللي عنوانها في `SI`، و `NEW_LINE` بتطبع carriage return و line feed اللي في `nl`، والاتنين بيتنادوا **من غير arguments في registers**، بس من خلال `SI` والبيانات الثابتة.",
              "مثال: كتابة `6` بتبعت الحرف `'6'` اللي هو `36H` في `AL`. وبعدين `MOV BL,2` و `DIV BL` بيقسموا `AX` على 2: الخارج بيروح `AL` كـ `1BH` والباقي بيروح `AH` كـ `0`. و `CMP AH,0` بتمسح `ZF`، فـ `JNE ODD` **مش بتتنفذ**، والبرنامج بيكمّل لفرع الـ even: سطر جديد، وبعدها `MS3` اللي هو `Number is even`. ولو كان الباقي `1`، الـ jump لـ `ODD` كان هيطبع `MS2`.",
              "والربط: الهيكل هنا هو اللي كل برنامج بعده بيستخدمه: رسالة بتتطبع من خلال procedure، وقراءة من خلال procedure، والشغل الحقيقي في الـ main procedure بينهم. وهو كمان الـ **conditional branch** الوحيد في المحاضرة، وبيختبر **flag** مش قيمة، وده بالظبط الهدف من مادة الـ flags اللي فوق."
            ]
          },
          {
            "id": "s-21",
            "paragraphs": [
              "التلات سلايدات الجايين بيطبعوا برنامج عنوانه **Enter & Display a Number with Two Digits**. بيطبع prompt، ويقرا **حرفين**، ويطرح **48** من كل واحد عشان يحوّل **ASCII code** لرقم، ويجمعهم بـ `MUL Ten` و `ADD AL,N2`، وبعدين يطبع الناتج تاني كحرفين. والسلايد بتطبع جنب الكود جدول بأكواد الـ ASCII: من 48 لـ 57 بالعشري، ومن `30` لـ `39` بالـ hex، ومن `00110000` لـ `00111001` بالـ binary، للأرقام من `0` لـ `9`.",
              "فيه **تحويلين** بيخلوا البرنامج ده يشتغل. **وهو داخل**، الـ keyboard بيدّي **حرف** مش رقم، فلازم تطرح 48 من كود الـ ASCII: ده اللي بيحوّل `'9'` لـ **9**. **وهو خارج**، الرقم لازم يرجع **حروف**، وده اللي `PRINT_C` بتعمله بإنها تضيف 48 قبل الطباعة من خلال `INT 21H` مع `AH = 02H`. وبين التحويلين، الحرفين بيتجمعوا في قيمة واحدة بالطريقة اللي النظام العشري بيعملها: **الرقم الأول في عشرة، زائد الرقم التاني**. وبعدها `MOV AH,00` بتمسح نص `AX` عشان `DIV Ten` تقسم الرقم **لوحده**، والخارج والباقي هما الرقمين، وبيتطبعوا **الرقم الأعلى الأول**.",
              "مثال: كتابة `98` بتخلي `READ` تاخد الحرف `'9'` اللي هو `39H`، ناقص 48 يبقى `09H`، ويتخزن في `N1`. والقراءة التانية بتاخد `'8'` اللي هو `38H`، ناقص 48 يبقى `08H`، ويتخزن في `N2`. وبعدين `MOV AL,N1` بيحط 9 في `AL`، و `MUL Ten` بيضربها في 10 فيطلع `005AH` في `AX`، و `ADD AL,N2` بيضيف 8 على البايت الصغير فيطلع `62H` اللي هو **98**. وبعد `MOV AH,00`، `DIV Ten` بتدّي خارج **9** في `AL` وباقي **8** في `AH`. و `PRINT_C` بتتنادى مرتين، الأولانية بـ `DL = 9` والتانية بـ `DL = 8`، وكل نداء بيضيف 48 ويطبع، فالشاشة بتوري `98`.",
              "والربط: ده البرنامج اللي كل instructions المحاضرة بتتقابل فيه: **LEA** لتحميل عناوين الـ prompt، و **MOV** والـ addressing modes لنقل الحروف، و **MUL** و **DIV** للحساب، وتلات procedures عشان يخلّوا السطر الرئيسي مقروء. وطباعة حرف واحد كمان بتكمّل الصورة اللي `ODD_EVEN` بدأها، لأن ده ما طبعش **رقم** خالص."
            ]
          },
          {
            "id": "s-22",
            "paragraphs": [
              "آخر برنامج في المحاضرة بيطبع الأرقام من **0** لـ **100**، كل واحد في سطر. وبياناته فيها `NUM DW ?`، و **buffer** من أربع حروف `N DB 4 DUP('*'),'$'`، وتسلسل **new-line**. والـ main procedure بتعد `NUM` من 0 بـ `CMP NUM,100` و `JBE Go`، ولكل قيمة بتنادي **Get_Num** تكتب الأرقام في `N` و **Print_Num** تطبعهم. ونافذة المخرجات بتوري آخر التشغيل، من `82**` لحد `100*`.",
              "الشغل كله في **Get_Num**، اللي بتحوّل رقم لحروف. بتقسم على **10** بشكل متكرر، وتحط كل **باقي** على الـ **stack**، لحد ما **الخارج** يبقى صفر؛ وبعدين بتشيلهم تاني، بتضيف **48** على كل واحد، وتخزنه في الـ buffer. والـ pushes بيطلعوا **بالعكس**، وده بالظبط المطلوب: **آخر باقي** اتحط هو **أعلى رقم**، فبيبقى **أول حرف** بيتكتب. و instruction الـ **LOOP** في الآخر بتعد بـ **CX**، اللي اتزوّد مرة لكل رقم، فبتكتب **بظبط** عدد الحروف اللي كانت أرقام. والنجوم في الـ buffer **عمرها ما بتتكتب فوقها** لما الرقم يبقى قصير، و `'$'` اللي بعدهم بيوقف الطباعة، وعشان كده النافذة بتوري `82**` و `100*`.",
              "مثال: لما `NUM = 98`، **Get_Num** بتقسم 98 على 10 وتطلع **9** والباقي **8**، فتحط 8 على الـ stack، وبعدين تقسم 9 على 10 وتطلع **0** والباقي **9**، فتحط 9، وتقف لأن الخارج صفر. وبعدها **pop loop** بتكتب `'9'` و `'8'` في الـ buffer، وتسيب النجمة والنجمة والتانية و `'$'` مكانهم، فـ **Print_Num** بتطبع `98**`. ولو `NUM = 100`، نفس الـ routine بتحط 0، وبعدها 0، وبعدها 1، والـ pops بتكتب `100`، وبعدهم نجمة واحدة فاضلة، فيطلع `100*`.",
              "والربط: البرنامج ده هو اللي المحاضرة كلها كانت بتبني نحوه: بيستخدم الـ **addressing modes** عشان يمشي على الـ buffer، و **INC** و **CMP** مع conditional jump عشان يشغّل الـ loop، و **DIV** والـ **stack** عشان يفتّت الرقم لأرقام، ونفس تلات procedures الطباعة بتاعة البرامج اللي فاتت. وكمان بيجاوب على السؤال اللي في تعليق `MOV SI,offset N`، لأن السطر ده ينفع يتكتب `LEA SI,N`."
            ]
          }
        ]
      }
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
              "sourceNote": "Slide 11. The slide's JBE row lists AF, CF; CF and ZF is the correct pair for JBE."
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
      "professorNote": "This lecture's slides contain no question slide, so there is nothing here quoted from the professor. The questions the slides do pose are the two worked examples of stack arithmetic: `0040 - 0002 = 3E` on the CALL slides, and the offsets BP+6 and BP+4 on the parameter slides.",      "recap": [
        "An address inside an instruction has a size, and the size sets the reach: short is one byte and -128 to 127, near is two bytes and -32768 to 32767, and both stay in the segment; far is four bytes and names another segment.",
        "JMP can be any of the three sizes, a conditional jump short or near (.386+) but never far, LOOP short only, and CALL near or far but never short.",
        "A jump to a label above it goes backwards and can be encoded at once; a jump to a label below it goes forwards and needs the assembler's second pass to fill in the distance.",
        "LOOP decrements CX and jumps while it is not zero; LOOPE adds a test that ZF is set and LOOPNE a test that it is clear, so a loop can also end when a comparison stops matching.",
        "CMP subtracts and stores nothing, setting AF, CF, OF, PF, SF and ZF; ZF means equal, SF means a negative signed difference, CF means a borrow, and CMPS is the version for strings.",
        "Unsigned comparisons use JA, JAE, JB and JBE with CF and ZF; signed comparisons use JG, JGE, JL and JLE with OF, SF and ZF; JCXZ tests CX and no flag at all.",
        "CALL pushes the address of the next instruction and jumps, RET pops it, and nested calls therefore return in the reverse order they were made.",
        "A procedure with arguments sets up a frame with PUSH BP and MOV BP,SP, reads its arguments at BP+4 and above with the return address at BP+2, and can pass them by value or by reference.",
        "RET 4 discards the arguments as it returns, and the standard prologue PUSH BP, MOV BP,SP, PUSHF, PUSHA with POPA, POPF, POP BP leaves the caller's registers and flags exactly as they were."
      ],
      "arabic": {
        "bigPicture": [
          "المحاضرة السادسة إدتك الـ **instructions** اللي بتنقل وتغيّر البيانات. المحاضرة دي عن الـ instructions اللي بتغيّر **مكان تشغيل البرنامج**: الـ **jumps** والـ **loops** والـ **calls** والـ **returns**.",
          "نصها الأول عن **المسافة**، لأن الـ jump اللي طوله **byte** ما بيوصلش لبعيد زي اللي طوله بايتين، والسلايدات بتشتغل على كل instruction بتوصل لحد فين. ونصها التاني عن الـ **procedures**، والجزء الممتع فيه هو الـ **stack**: الـ call بتحط **return address** عليه، والـ procedure اللي ليها **parameters** بتلاقيهم على **offsets** ثابتة من **BP**، ونفس الـ stack بيشيل الـ registers المحفوظة اللي الـ procedure المفروض تسيبها زي ما هي.",
          "واللي المفروض تخرج بيه: تختار حجم الـ jump الصح، وتقرا جدول الـ conditional jumps وتعرف هو بيختبر أنهي **flags**، وتشرح إزاي `RET 4` بتمسح الـ arguments، وتكتب frame قياسي لأي procedure."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "السلايد بتدي تلات أحجام للعنوان. الـ **short address** محدود بمسافة من `-128 (80H)` لـ `127 (7FH)`، وطوله **byte واحد**، وبيفضل في نفس الـ segment. والـ **NEAR address** محدود من `-32768 (8000H)` لـ `32767 (7FFFH)`، وطوله **بايتين**، وبرضه في نفس الـ segment. والـ **FAR address** طوله **4 bytes** وبيوصل لـ segment تاني.",
              "حجم العنوان هو **الموضوع كله**. الـ jump instruction بتشيل **المسافة** اللي هتنطها كرقم **جوّه الـ instruction**، فعدد الـ bytes اللي الـ instruction بتصرفها على الرقم ده هو اللي بيحدد **بتوصل لفين**: byte واحد بيشيل **256** قيمة، ودي بتغطي من `-128` لـ `+127`، وبايتين بيشيلوا **65536** قيمة، ودي بتغطي من `-32768` لـ `+32767`. والاتنين مسافات **جوه الـ segment** الحالي، فالـ jump مش محتاج يقول في أنهي segment؛ أما الـ far jump فلازم يقول **فين** و**في أنهي segment**، وعشان كده بياخد **أربع bytes**.",
              "مثال من سلايدات الترميز: للـ short address، `7FH` هي `127`، و `00H` هي `0`، و `FFH` هي **two's complement** لـ `-1`، و `FEH` هي `-2`، و `80H` هي `-128`، فالـ byte الواحد بيغطي من `127` لـ `-128`. وللـ near address نفس النمط على بايتين: `7FFFH` هي `32767`، و `0000H` هي `0`، و `FFFFH` هي `-1`، و `8000H` هي `-32768`. والبتة العليا هي **الإشارة**، فالمدى متقسم **بالساوي** على ناحية الصفر.",
              "والربط: ده نفس حساب المدى **الموقّع** و **غير الموقّع** من المحاضرة الأولى، بس دلوقتي **له نتيجة**: الـ assembler لازم يعرف إنت قاصد أنهي حجم jump، ولو الهدف بعيد أكتر من الحجم اللي اخترته بيعمل **error** بدل ما ينط لمكان غلط في صمت."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "السلايد اللي بعدها بتحط أربع instructions قصاد تلات أحجام عنوان. **JMP** ينفع **short** أو **near** أو **far**. و **Jnnn**، الـ conditional jump، ينفع **short** أو **near**، والشكل الـ near معلّم عليه `(.386+)`، ومستحيل يبقى far. و **LOOP** ينفع **short** وبس. و **CALL** مش ينفع short خالص، معلّم عليه **N/A**، وينفع **near** أو **far**.",
              "اقرا الجدول كقايمة **كل instruction عندها مكان لإيه**. الـ conditional jump محتاجة تشيل **الشرط** و**المسافة** مع بعض، وعلى الـ 8086 ده بيسيب **byte واحد بس** للمسافة؛ ومن 386 بقى فيه شكل near كمان. والـ **LOOP** ملهاش شكل near على أي معالج من دول، فالـ loop اللي جسمه أطول من مدى short jump لازم يتكتب **jump لجump**. والـ **CALL** عمرها ما تبقى short لأن النداء لازم يقدر يوصل لـ procedure في أي مكان في الـ segment أو برّه.",
              "مثال: loop جسمه يعدّي **127 byte** مش ينفع يتقفل بـ `LOOP label` على الـ 8086: الـ assembler هيرفض الـ jump لأن الهدف **برّه المدى**. والحل المعتاد إنك تحط الـ jump الراجع على label قريب، والـ label ده ينط المسافة الباقية، وعشان كده صف الـ LOOP في الجدول فيه **علامة واحدة** بس.",
              "والربط: السكشن الجاي بيوضح الاتجاهين اللي الـ jump بينط فيهم، وسكاشن الـ **LOOP** والـ **conditional jump** اللي بعدها كلها jumps **short**، وعشان كده هي اللي بتقابلها جوه أجسام الـ loops الصغيرة."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "السلايد بتعرض نفس الـ jump في **مكانين**. لما الـ label يبقى **فوق** الـ jump، زي `L10:` وبعدها `JMP L10`، الـ jump بيمشي **لورا**. ولما الـ label يبقى **تحت** الـ jump، زي `JMP L10` وبعدها `L10:`، الـ jump بيمشي **لقدام**.",
              "الاتجاه **يهم الـ assembler** مش الـ processor. الـ jump الراجع لـ label **شافه** قبل كده ينفع يتعمله encoding في **الـ pass الأول**، لأن المسافة **معروفة**. أما الـ jump اللي لقدام فبيشاور على label الـ assembler **لسه ما وصلهوش**، فلازم يسيب المسافة تتملى في **الـ pass التاني**، وده بالظبط **symbol table** وميكانيزم الـ **passين** من المحاضرة الخامسة. وفي السورس، الفرق الوحيد هو **الـ label قبل الـ jump ولا بعده**.",
              "مثال: الـ **loop** عبارة عن jump **راجع**: الـ label في أول الجسم والـ jump في آخره بيرجع له. والـ **if-then-else** عبارة عن jump **لقدام**: الـ jump بينط فوق الفرع اللي **مش بيتنفّذ**، والـ label اللي بينط له قاعد **بعد** الفرع، وده شكل برنامج `ODD_EVEN` في المحاضرة السادسة.",
              "والربط: التلات سكاشن الجايين كلهم jumps **رجّع** جوه loops، وجداول الـ conditional jumps اللي بعدهم هي الـ **طالعة** اللي بتاخد القرارات."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "**LOOPE/LOOPZ** (loop while equal، أو loop while zero) بتفضل تلف طول ما **CX مش صفر** و**شرط الصفر متحقق**، وبتقلل **CX** بواحد تلقائيًا. والسلايد بتعيد صياغتها **LOOPZ/LOOPE Loop While CX > 0 and ZF = 1**. و **LOOPNE/LOOPNZ** (loop while not equal أو not zero) بتفضل تلف طول ما **CX مش صفر** والشرط **مش** متحقق: **LOOPNZ/LOOPNE Loop While CX > 0 and ZF = 0**.",
              "التلات instructions دول بيعملوا **حاجتين** في كل تنفيذ: بيقللوا **CX**، وبعدها **يختبروا**. الـ **LOOP** العادية بتختبر **CX** بس، فبتلف **عدد ثابت** من المرات. و **LOOPE** بتضيف اختبار تاني على **ZF**، فبتلف لحد ما إما **العداد يخلص** أو **مقارنة تبطّل تتطابق**، وده اللي إنت عايزه لما تدوّر على قيمة في جدول **ممكن ما تكونش موجودة**. و **LOOPNE** نفس الحاجة بس الاختبار **مقلوب**، وده شكل البحث اللي بيكمّل طول ما الـ bytes **مختلفة**. والاتنين بيسيبوا الـ loop في أول تنفيذ **يفشل فيه أي شرط**، فخروج الـ loop مش بس لما العداد يخلص.",
              "مثال على مقارنة stringين byte ورا byte: `CMP [SI],[DI]` بتظبط `ZF` لما الـ bytes يتساووا، و `LOOPE next` بتكمّل طول ما هما متساويين و `CX` مش صفر، فالـ loop بيقف عند **أول اختلاف**. و `LOOPNE next` بتعمل العكس وتقف عند **أول تطابق**. وفي الحالتين `CX` بيتقلل **قبل** الاختبار، فعداد 10 معناه **10 لفات على الأكثر**.",
              "والربط: برامج المحاضرة السادسة استخدمت **LOOP** العادية عشان تكتب عدد أرقام قد عدد الـ pushes، ونفس الـ instruction بتظهر هنا مع **اختبار flag** مضاف. والـ **CMP** اللي بتوفر الـ flag ده هي السكشن الجاي."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "**CMP** بتقارن operandين. والشكل `[label: ] CMP R/M, R/M/I`، والسلايد بتقول إن **البيانات الرقمية بس** هي اللي تتقارن، وإن **CMPS** هي الـ instruction بتاعة مقارنة الـ strings، وإن النتيجة بتأثر في **AF** و **CF** و **OF** و **PF** و **SF** و **ZF**. ومثالها `CMP DX,00` وبعدها `JE L10`.",
              "**CMP** بتشتغل **بالطرح** وبعدها **ترمي الناتج**. بتنفّذ **الـ operand الأول ناقص التاني**، وتظبط الـ **flags** بالظبط زي `SUB`، وتسيب الـ operandين **زي ما هما**. وعشان كده السلايد بتصرف صفحتها التانية على الـ **flags** مش على النتيجة: `ZF` بييجي لما الـ operandين **متساويين**، لأن الفرق بينهم صفر؛ و `SF` بييجي لما الفرق يبقى **سالب**؛ و `CF` بييجي لما احتجنا **borrow**، وده الطريقة **الـ unsigned** لقول إن الأول **أصغر** من التاني. وبعدها الـ conditional jump بتقرا الـ flag اللي بيجاوب على سؤالك.",
              "مثال: `CMP DX,00` بتطرح صفر من `DX`. لو `DX` شايل صفر فالنتيجة صفر، و `ZF` بيتظبط، و `JE L10` بتنط. ولو `DX` شايل أي حاجة تانية، `ZF` بيتسح، والـ jump **ما بتتنفذش**. ومفيش حاجة بتتخزن، فالـ `DX` زي ما هو في الحالتين، وده اللي بيخليك تقارن **نفس القيمة** كذا مرة ورا بعضها.",
              "والربط: **CMP** شريكة كل conditional jump في التلات سكاشن الجايين. وبرنامج `ODD_EVEN` من المحاضرة السادسة استخدم `CMP` على `AH` لنفس السبب: الـ **flags** هي الإجابة، والقيمة بتفضل مكانها."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "السلايد بتدي **ست jumps** للمقارنات **غير الموقّعة**، كل واحدة مع الـ flags اللي بتختبرها: **JE/JZ** (jump equal أو jump zero) بتختبر **ZF**؛ و **JNE/JNZ** بتختبر **ZF**؛ و **JA/JNBE** (jump above، أو not below or equal) بتختبر **CF و ZF**؛ و **JAE/JNB** (jump above or equal، أو not below) بتختبر **CF**؛ و **JB/JNAE** (jump below، أو not above or equal) بتختبر **CF**؛ و **JBE/JNA** (jump below or equal، أو not above) بتختبر **CF و ZF**.",
              "**Above** و **below** هما كلمتين المقارنة **غير الموقّعة**، والـ flags اللي بيستخدموها هي اللي بيطلعها **طرح غير موقّع**: `CF` للـ **borrow** و `ZF` للـ **تساوي**. واسمين لكل jump مش **اختيار**، دي **نفس الـ instruction** موصوفة من الناحيتين، فـ `JA` و `JNBE` **opcode واحد**. والأزواج دي تستاهل تقراها كـ **جمل**: above معناها **not below and not equal**، وعشان كده `JA` بتختبر `CF` و `ZF` **مع بعض**.",
              "مثال: `CMP AL,100` وبعدها `JA big` بتنط لما `AL` تبقى **أكبر من 100** كرقم **غير موقّع**. ونفس المقارنة مع `JB small` بتنط لما `AL` تبقى **أقل من 100**، و `JBE small_or_equal` بتضيف حالة **التساوي**. ولو `AL` شايل **200**، `JB` هتنط لأن 200 كـ **unsigned byte** أكبر من 100 ومفيش **borrow**؛ ومقارنة **موقّعة** لنفس البايت هتقول **العكس**، وده بالظبط موضوع الجدول الجاي.",
              "والربط: البرنامج اللي طبع من 1 لـ 100 في المحاضرة السادسة استخدم `CMP NUM,100` و `JBE Go`، وده **آخر صف** في الجدول ده. والسكشن الجاي هو نفس الست أسئلة بس على بيانات **موقّعة**."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "السلايد بتدي المجموعة **الموقّعة** بنفس اتنين jumps التساوي وأربع jumps للترتيب: **JE/JZ** بتختبر **ZF**؛ و **JNE/JNZ** بتختبر **ZF**؛ و **JG/JNLE** (jump greater، أو not less or equal) بتختبر **OF و SF و ZF**؛ و **JGE/JNL** (jump greater or equal، أو not less) بتختبر **OF و SF**؛ و **JL/JNGE** (jump less، أو not greater or equal) بتختبر **OF و SF**؛ و **JLE/JNG** (jump less or equal، أو not greater) بتختبر **OF و SF و ZF**.",
              "المقارنة الموقّعة محتاجة **overflow flag** كمان، وده الفرق الحقيقي الوحيد عن الجدول اللي فات. `SF` لوحده كان هيبقى **غلط** كل مرة الطرح يعمل **overflow**: طرح رقم سالب كبير من رقم موجب ممكن يدّي نتيجة **بتة إشارتها** بتقول سالب في حين إن الإجابة الحقيقية **موجبة**، و `OF` هو الـ flag اللي بيقول إن **بتة الإشارة مش موثوقة**. والقاعدة اللي السلايدات دي بتوصل لها إن `JL` بتختبر `SF` و `OF` إنهم **مختلفين**، و `JG` بتختبرهم **متساويين**، وعشان كده الاتنين بيظهروا في الجدول.",
              "مثال: مع `AL = 200` والمقارنة `CMP AL,100`، القراءة **الموقّعة** بتقول إن 200 هي **-56**، ودي **أقل** من 100، فـ `JL` هتنط في حين `JB` **مش** هتنط. والجدولين **مش متعارضين**؛ هما بيجاوبوا على **سؤالين مختلفين** عن نفس البتات، والمبرمج بيختار اللي يمشي مع **طريقة قراءة البيانات**.",
              "والربط: الـ **DIV** بتاعة المحاضرة السادسة وحساب الـ **two's complement** من المحاضرة الأولى هما الخلفية هنا: نفس البايت ينفع يبقى **above** أو **below** حسب الجدول اللي تستخدمه، ونقطة المحاضرة إن **الاختيار للمبرمج** مش للـ processor."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "آخر سلايدين للـ conditional jumps بيجمعوا الـ jumps اللي بتختبر **flag واحدة** لوحدها. **JCXZ** (jump if CX is zero) **مش بتختبر flag خالص**. و **JC** (jump carry، نفس `JB`) و **JNC** (jump no carry) بتختبروا **CF**. و **JO** (jump overflow) و **JNO** بتختبروا **OF**. و **JP/JPE** (jump parity أو parity even) و **JNP/JPO** (jump no parity أو parity odd) بتختبروا **PF**. و **JS** (jump sign أو negative) و **JNS** (jump no sign أو positive) بتختبروا **SF**.",
              "دول instructions **سؤال واحد** مش مقارنة. و **JCXZ** هي **الشاذة** لأنها بتقرا **register** ومش flag: هي اختبار **العداد الفاضي**، ولازم تستخدمها **قبل** الـ **LOOP**، لأن LOOP بتقلل `CX` **قبل** ما تختبرها، فكانت هتحوّل عداد **صفر** لـ **65535**. والباقي قراءة **مباشرة** لـ flag واحدة، وعشان كده مش شايلة **اسم تاني** من جداول المقارنة غير `JC` اللي السلايد نفسها بتقول إنها **زي `JB`**.",
              "مثال: `JCXZ done` بتنط **على طول** لما `CX` تبقى صفر، وده **الحرس** اللي الـ loop محتاجه لو العداد **ينفع** يبقى صفر. و `JC carry` بعد `ADD` بتنط لما الجمع طلّع **carry** من البتة العليا، وده اللي بيتعمل بيه جمع **32-bit** من اتنين **16-bit**. و `JS negative` بتقرا **إشارة** آخر نتيجة **مباشرة**.",
              "والربط: التسعة jumps دول والاتناشر اللي قبلهم هما **مجموعة الـ conditional** الكاملة في المادة دي، وكل قرار في برامج المحاضرة السادسة كان واحد فيهم. وباقي المحاضرة بيسيب الـ **flags** وراه وبيتحول للـ **procedures**."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "**CALL** بتنقل الـ control لـ **procedure** بتتنادى. والسلايد بتكتب الشكلين `[label: ] CALL Proc-name` و `[label: ] RET[n] [immediate]`، وبتشرح إن **RET** بترجع من الـ procedure اللي اتنادت، وإن **RETN** هي الرجوع لـ **near procedure** و **RETF** هي الرجوع لـ **far** واحدة.",
              "الـ call هي **jump بتفتكر** هي جاية منين. الـ processor بيحفظ **عنوان الـ instruction اللي بعد CALL** وبعدها بينط، فالـ procedure مش محتاجة تعرف **مين ناداها** ولا **ترجع فين**. و **RET** هي **النص التاني**: بتاخد العنوان ده من الـ **stack** وتنط عليه. و **RETN** و **RETF** بيقولوا **قد إيه من العنوان** متوقع، وده تمييز الـ **NEAR** و **FAR** من المحاضرة اللي فاتت منقول للـ procedures: near procedure بترجع بـ **offset**، و far واحدة بترجع بـ **segment** كمان.",
              "مثال من البرنامج اللي على السلايد الجاية: `CALL B10` قاعد على offset `0000`، والـ instruction اللي بعدها `MOV AH,4CH` على `0003`. فالـ call بتحط **0003** على الـ stack وتنط لـ `B10` على `0008`. وجوّه `B10`، `CALL C10` بتحط **000B**، اللي هو عنوان **RET** بتاعة `B10` نفسها، وتنط لـ `C10` على `000C`. و **RET** بتاعة `C10` بترجع لـ `000B`، و **RET** بتاعة `B10` بترجع لـ `0003`، والبرنامج الرئيسي بيكمّل من هناك.",
              "والربط: ده **stack discipline** اللي instruction الـ **INT** استخدمته في المحاضرة السادسة، بس **من غير الـ flags**. وباقي المحاضرة عن **إيه كمان** بيتحط على الـ stack حوالين الـ call، لأن هناك عايشين الـ **parameters** والـ **registers** المحفوظة."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "السلايد الجاية بتطبع برنامج كامل مع **offset كل instruction** جنبه. `Main PROC FAR` على **0000** و `CALL B10` بتاعها على **0000**؛ و `MOV AH,4CH` على **0003** و `INT21H` على **0006**؛ و `B10 PROC NEAR` على **0008** و `CALL C10` بتاعتها على **0008** برضه؛ و **RET** بتاعة `B10` على **000B**؛ و `C10 PROC NEAR` على **000C** و **RET** بتاعتها على **000D**.",
              "الـ **offsets** هي موضوع السلايد. **حجم كل instruction** ظاهر فيهم: `CALL B10` بياخد **تلات bytes**، لأن اللي بعدها بيبدأ على `0003`؛ و `MOV AH,4CH` بياخد **بايتين**، فالعنوان بيمشي من `0003` لـ `0005`؛ و `INT21H` بياخد **بايتين** وبيوصل `0007`، وسطر `PROC NEAR` بتاع `B10` **مايكلفش حاجة** لأنه **directive** مش instruction. وقراءة الأرقام نازل على الشمال هي نفس تمرين محاضرة الـ **machine code** اللي جاية، بس **بالعكس**.",
              "مثال، وامشي مع نداء واحد: `CALL B10` على `0000` بتحط عنوان الـ instruction اللي بعدها، `0003`، وتنط لـ `0008`. و `B10` بتنفّذ `CALL C10` بتاعتها على `0008`، اللي بتحط `000B` وتنط لـ `000C`. و **RET** بتاعة `C10` على `000D` بتشيل `000B` وترجع هناك، و **RET** بتاعة `B10` على `000B` بتشيل `0003` وترجع هناك، و `MOV AH,4CH` بتشتغل، وبعدها نداء DOS اللي بينهي البرنامج.",
              "والربط: لوحة الـ **C#** على السلايد هي نفس الفكرة بلغة الفصل عارفها: method بتنادي method تانية والـ runtime بيفتكر يرجع فين. والنسخة بالـ assembly بتخلي **الافتكار** ده **مرئي**، وده اللي سلايدات الـ stack الجاية عنه."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "التلات سلايدات الجاية بتتبع نفس البرنامج على الـ **stack**. البرنامج بيبدأ بـ `.STACK 64`، فالـ stack pointer بيبدأ على **SP = 64 = 0040H**، وكل call بتقلل `SP` بـ **2**. والسلايد بتحسب الأولانية على الشاشة: `0040 - 0002 = 3E`، فـ `SP` بيبقى **003EH** و**return address** بيتخزن على `003E`. ورسمة الـ stack بعدها بتوري **003E شايل 0003** و **003C شايل 000B**.",
              "ده الميكانيزم اللي ورا السكشن اللي فات. الـ call بتحط **word**، فالـ stack pointer بيتحرك **لتحت** بايتين والـ return address بيقعد على العنوان الجديد. وتاني call بتحط word تاني على العنوان اللي تحته، وعشان كده تاني return address على `003C`، وعشان كده الـ returns بترجع **بالعكس**. وسهام السلايد بتكمل الباقي: من كل **CALL** للـ procedure، ومن كل procedure لمدخل الـ stack اللي هيرجّعها، ومن كل **RET** للمدخل اللي بتشيله.",
              "مثال بالأرقام: ابدأ بـ `SP = 0040H`. `CALL B10` بتخزن `0003` على `003E` وتسيب `SP = 003EH`. و `CALL C10` بتخزن `000B` على `003C` وتسيب `SP = 003CH`. و **RET** بتاعة `C10` بتشيل `000B`، فـ `SP` يرجع `003EH`؛ و **RET** بتاعة `B10` بتشيل `0003`، فـ `SP` يرجع `0040H`، وهو اللي بدأ منه. والـ stack **فاضي** تاني في الآخر لأن الـ **calls** والـ **returns** بيتوازنوا.",
              "والربط: السكشن الجاية بتحط **حاجة تانية** على الـ stack جانب الـ return address، والـ offsets من **BP** ملهاش معنى غير لما الصورة دي تبقى واضحة: `BP` هيشاور على **قيمة BP المحفوظة**، والـ return address على **BP+2**، وأول **parameter** على **BP+4**."
            ]
          },
          {
            "id": "s-12",
            "paragraphs": [
              "**Passing by value** بتدي الـ procedure **البيانات نفسها**. والسلايد بتعرضها مرتين. في النسخة الأولى القيم بتمشي في **registers**: `MOV AX,MULTIPLICAND` و `MOV BX,MULTIPLIER` و `CALL M3MULT`، والـ procedure هي `MUL BX` وبعدها `RET`. وفي النسخة التانية بتمشي على الـ **stack**: `PUSH MULTIPLICAND` و `PUSH MULTIPLIER` و `CALL M3MULT`، والـ procedure بتقراهم بـ `MOV AX,[BP+6]` و `MUL WORD PTR [BP+4]`، بعد ما عملت `PUSH BP` و `MOV BP,SP`، وبترجع بـ `POP BP` و `RET 4`.",
              "نسخة الـ **registers** هي الأقصر واللي تتكتب لما يبقى عندك **قيمة أو قيمتين**. نقطة ضعفها إن الـ registers **قليلة** وإن أي procedure بتستخدمها لازم **تحفظ** اللي استعارته. ونسخة الـ **stack** بتكلف instructions أكتر بس بتتوسّع: اللي بينادي بيحط الـ **arguments** بالترتيب، والـ **call** بتحط الـ **return address** فوقهم، فالـ procedure بتلاقي كل حاجة على **مسافة ثابتة** من **BP**. و `MOV BP,SP` بعد `PUSH BP` هي **الحيلة** اللي بتخلي المسافات دي **ثابتة**: `BP` بيشاور على **قيمة BP المحفوظة**، والـ return address على `BP+2`، وآخر argument اتحط على `BP+4` وأول واحد على `BP+6`. و `RET 4` بترمي **الـ argumentين** وهي بترجع، وعشان كده اللي بينادي **مش محتاج** يضيفهم تاني لـ `SP` بنفسه.",
              "مثال، وامشي على الـ stack في النسخة التانية: اللي بينادي بيحط `MULTIPLICAND`، وبعدها `MULTIPLIER`، وبعدها بينادي، فمن `BP` والترتيب طالع لفوق: **BP المحفوظة** على `BP`، والـ **return address** على `BP+2`، و `MULTIPLIER` على `BP+4`، و `MULTIPLICAND` على `BP+6`. فـ `MOV AX,[BP+6]` بتحمّل الـ multiplicand، و `MUL WORD PTR [BP+4]` بتضربها في الـ multiplier، والناتج بيطلع في `DX:AX`. وبعدها `POP BP` بترجّع frame pointer بتاع اللي نادى، و `RET 4` بترجع و**ترمي الـ argumentين**.",
              "والربط: الـ offsets دي هي نفس الأرقام اللي السلايد بترسمها جنب الـ stack، وهي **مش بتشتغل** غير بسبب **ترتيب الـ push**: آخر حاجة اتحطت هي أول حاجة فوق الـ return address. والسكشن الجاية بتحافظ على نفس التخطيط وتحط **عناوين** بدل القيم."
            ]
          },
          {
            "id": "s-13",
            "paragraphs": [
              "**Passing by reference** بتدي الـ procedure **عناوين** البيانات بدل البيانات نفسها. في نسخة الـ **registers** اللي بينادي بيعمل `LEA BX,MULTIPLICAND` و `LEA SI,MULTIPLIER` و `CALL M30MULT`، والـ procedure بتعمل `MOV AX,[BX]` و `MUL WORD PTR [SI]`. وفي نسخة الـ **stack** اللي بينادي بيعمل `PUSH OFFSET MULTIPLICAND` و `PUSH OFFSET MULTIPLIER` و `CALL M30MULT`، والـ procedure بتقرا العنوانين من الـ stack بـ `MOV BX,[BP+6]` و `MOV DI,[BP+4]`، وبعدين `MOV AX,[BX]` و `MUL WORD PTR [DI]`، وبترجع بـ `POP BP` و `RET 4`.",
              "تخطيط الـ stack **مطابق** لنسخة الـ **by value**؛ الفرق في **إيه اللي** جوّه الكلمتين اللي على `BP+4` و `BP+6`. في الـ by value هما **الأرقام نفسها**؛ وفي الـ by reference هما **offsets**، فالـ procedure محتاجة **خطوة تانية** عشان توصل للبيانات، وعشان كده آخر نسختين فيهم **MOV زيادة** عن اللي فوقهم. والمكسب إن الـ **reference** بتكلف **نفس البايتين** مهما كانت البيانات كبيرة، وإن الـ procedure تقدر **تغيّر** بيانات اللي نادى لو حبت، لأنها بتشتغل على **الأصل** مش على **نسخة**.",
              "مثال: مع `MULTIPLICAND` و `MULTIPLIER` كـ words في الـ data segment، نسخة الـ stack بالـ reference بتحط **العنوانين** بتوعهم. `MOV BX,[BP+6]` بتحمّل عنوان الـ multiplicand، و `MOV DI,[BP+4]` عنوان الـ multiplier، وبعدها `MOV AX,[BX]` بتقرا الـ multiplicand من خلاله. والضرب نفسه هو نفس `MUL`، فالشغل الجديد الوحيد هو **الخطوة الزيادة** من خلال register شايل عنوان.",
              "والربط: دي **indirect addressing mode** من المحاضرة السادسة وهي بتعمل الشغل اللي اتعملت عشانه، ونفس نمط **الخطوتين** بيظهر كل مرة procedure تشتغل على **string** أو **جدول** كبير أوي إنه يتنسخ على الـ stack."
            ]
          },
          {
            "id": "s-14",
            "paragraphs": [
              "السلايد بتدي **فتح وقفل قياسي** لأي procedure. الفتح هو `PUSH BP` و `MOV BP,SP` و `PUSHF` و `PUSHA`. والجسم بييجي بعدهم، مرسوم كصفين نقط. والقفل هو `POPA` و `POPF` و `POP BP`.",
              "ده **الـ frame** من السكاشن اللي فاتت مع كل حاجة ممكن الـ procedure **تزعجها** محفوظة ومترجّعة حوالين الجسم. `PUSH BP` و `MOV BP,SP` بيدّوا الـ **arguments** الـ **offsets** الثابتة بتاعتهم. و `PUSHF` بتحفظ الـ **flags**، فاللي الجسم يعمله فيهم **ما يتسربش** للي نادى. و `PUSHA` بتحفظ الـ **تمن general registers** في instruction واحدة، و `POPA` بترجّعهم. والقفل بيشيلهم **بالعكس**، وده القاعدة اللي المحاضرة كلها بتبنيها: **أي حاجة تحطها، طلّعها بالترتيب المعاكس**، وإلا ترجع على **عنوان غلط**.",
              "مثال: procedure مكتوبة بالطريقة دي تقدر تستخدم `AX` و `BX` و `CX` و `DX` و `SI` و `DI` و `BP` والـ flags **من غير ما تقول** للي نادى، لأن كل واحد فيهم بيرجع مكانه **قبل RET**. والتكلفة **تسع pushes و pops** لـ procedure ممكن ما تكونش محتاجة لهم، وعشان كده السلايد بتسميها **practice** مش **rule**.",
              "والربط: **PUSHA** و **POPA** هما الـ instructions الجديدة الوحيدة هنا، وهما instruction واحدة لكل واحدة بدل **تمن pushes**. والباقي كله على السلايد هو الـ **frame** والـ **discipline** من سكشنين الـ parameters."
            ]
          },
          {
            "id": "s-15",
            "paragraphs": [
              "آخر سلايد في المحاضرة **عنوان بس**: **BOOLEN OPERATIONS**، وفي نصها مكتوب **Self Study!!**. ومفيش أي محتوى عليها.",
              "السلايد بتعلن موضوع وتسيبه للطالب، فالمحاضرة نفسها **ما بتغطيش** الـ **logical instructions**. وده يستاهل تعرفه وقت المراجعة: الـ **Boolean operations** متسمّية هنا بس سلايداتها **مش في الملف ده**، ومفيش حاجة في برامج المحاضرة بتستخدمها.",
              "مثال: مفيش حاجة على السلايدات تتمشى عليها. والسكشن دي موجودة عشان اللي بيمشي على المحاضرة **بالترتيب** ما يفتكرش إن فيه سلايد **ضايعة**.",
              "والربط: المحاضرة اللي قبل دي غطّت instructions الـ **حساب**، ودي غطّت **control flow**. والـ **Boolean instructions** هي المجموعة التالتة، وعلى السلايدات دي هي **مسيبة للطالب**، والملاحظة إن كلمة `BOOLEN` مكتوبة كده على السلايد نفسها."
            ]
          }
        ]
      }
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
      "professorNote": "This lecture's slide set ends with the INC encoding example and contains no questions slide, so there are no questions to reproduce verbatim.",      "recap": [
        "Machine language is the microprocessor's own binary code; on the 8086 through 80286 instructions take the 16-bit form of Figure 4-1(a) and run from 1 to 13 bytes, with over 100,000 variations and no complete list.",
        "The four fields are opcode (1-2 bytes), MOD-REG-R/M (0-1), displacement (0-1) and immediate (0-2); a field that is not needed is left out, which is why the length varies.",
        "D chooses the direction of the data flow (1 = to REG from R/M, 0 = from REG to R/M) and W chooses the size (1 = word and above, 0 = byte).",
        "MOD has four values: 00 no displacement, 01 one sign-extended byte, 10 two signed bytes, 11 R/M is a register.",
        "Table 4-3 gives the register codes in a byte column and a word column; Table 4-4 gives the memory addressing modes, with SS for the four modes that use BP.",
        "MOD = 00 with R/M = 110 is the special case: direct addressing, with a two-byte address following, not SS:[BP].",
        "Segment registers are named by Table 4-6 in the REG field of the 8C opcode, and CS can be read but not loaded.",
        "ADD has three templates (R/M with R, immediate to R/M with an s bit, immediate to AC), and INC uses one general template, 1111111 W plus Mod 000 R/M, so INC AL is FE C0."
      ],
      "arabic": {
        "bigPicture": [
          "كل محاضرة قبل دي كتبت **instructions** ووثقت في الـ **assembler** إنه يحوّلهم لـ **bytes**. المحاضرة دي **بتفتح الـ assembler** من جوّه.",
          "الـ instructions بتاعة الـ **8086** ليها **شكل**: أربع مجالات بترتيب ثابت. وأول ما تعرف الجداول اللي بتملى المجالات دي، تقدر تاخد instruction زي `MOV BP,SP` وتفكها لبتات وتكتب الـ **hex** بإيدك، أو تمشي في الاتجاه التاني وتقرا **listing** من bytes hex وترجّعها instructions.",
          "والمحاضرة بتعمل ده بالظبط، **MOV** واحدة ورا التانية، وبعدين تكرره مع **ADD** و **INC**. واللي المفروض تخرج بيه: تقرا أول byte وتقول هو أنهي عملية، وتفك تاني byte لـ **MOD** و **REG** و **R/M**، وتعرف إمتى الـ **displacement** بتيجي وإمتى الـ **immediate** بتيجي."
        ],
        "sections": [
          {
            "id": "s-1",
            "paragraphs": [
              "**Machine language** هو الكود **الثنائي** الأصلي اللي الـ **microprocessor** بيفهمه وبيستخدمه كـ instructions عشان يتحكم في شغله. والسلايد بتدي حقيقتين عنه: instructions الـ **machine language** من الـ **8086** لحد **Core2** أطوالها بتتفاوت من **byte واحد** لحد **13 byte**، وفيه أكتر من **100,000** شكل للـ machine language instructions، ومفيش **قايمة كاملة** ليهم.",
              "الـ instruction على المعالج ده **مش حاجة بحجم ثابت**. هي **سلسلة مجالات**، والمجال اللي مش محتاجينه **مش بيتكتب** أصلاً، وعشان كده instruction تنفع تبقى **byte واحد** والتانية **13**. وده كمان سبب إن عدد الأشكال **كبير** أوي وإن مفيش كتاب بيعدهم كلهم: نفس الـ instruction ليها **encoding** مختلف لكل تركيبة من الـ operands، فـ **MOV** لوحدها بتعمل **دستات** من أنماط الـ bytes. وشغل الـ **assembler** من المحاضرة الخامسة هو إنه ياخد **الاختيارات** دي بالظبط.",
              "مثال بالأطوال: `INC AL` بايتين، و `MOV AL,BL` بايتين، و `MOV AX,F000H` تلاتة، و `MOV [1000H],DL` أربعة، و `MOV WORD PTR [BX+1000H],1234H` ستة. كل واحد فيهم **MOV** أو **INC**، والطول بيتغير لأن **المجالات** اللي بعد الـ opcode بتتغير.",
              "والربط: ده **آخر السلسلة** اللي في المحاضرة الخامسة: الـ **pass الأول** بيقرا السورس والـ **pass التاني** بيطلّع الـ bytes دي. وباقي المحاضرة هو **الجداول** اللي الـ assembler بيستخدمها وهو بيعمل كده."
            ]
          },
          {
            "id": "s-2",
            "paragraphs": [
              "instructions الـ **8086** لحد **80286** هي **16-bit mode instructions** وبتاخد الشكل اللي في `Figure 4-1(a)`، اللي السلايد بترسمه أربع صناديق في صف: **Opcode** من **1-2 bytes**؛ و **MOD-REG-R/M** من **0-1 bytes**؛ و **Displacement** من **0-1 bytes**؛ و **Immediate** من **0-2 bytes**.",
              "الصناديق الأربعة هما **أربع أسئلة** الـ instruction لازم تجاوب عليهم، **بالترتيب**. الـ **opcode** بيقول **تعمل إيه**. و byte الـ **MOD-REG-R/M** بيقول **أنهي register** و**أنهي شكل من الـ memory operand**، أو إن **مفيش memory operand** خالص. والـ **displacement** بيدي **ثابت** يتضاف للعنوان. والـ **immediate** بيدي **ثابت** يتستخدم كبيانات. والمجال اللي إجابته **مش محتاجة** بيتشال **بالكامل**، والـ processor بيعرف إنه ناقص لأن **المجالات اللي قبله** قالت كده، وعشان كده الشكل **متغير الطول** وعشان كده الـ opcode لازم يتقرا **الأول**.",
              "مثال: `MOV AL,BL` مش محتاجة displacement ولا immediate، فبتستخدم أول **صندوقين** بس وبتطلع **بايتين** `8A C3`. أما `MOV WORD PTR [BX+1000H],1234H` فمحتاجة **الأربعة**: opcode، و byte الـ MOD-REG-R/M، و displacement بحجم بايتين قيمته `1000H`، و immediate بحجم بايتين قيمته `1234H`، وعشان كده طولها **ست bytes**.",
              "والربط: المجالات الأربعة هي **نسخة الـ machine code** من أجزاء سطر السورس: الـ **opcode** هو الـ instruction، و byte الـ **MOD-REG-R/M** هو الـ **addressing mode**، والـ **displacement** هو الثابت اللي في `[BX+1000H]`، والـ **immediate** هو الثابت اللي في `MOV AX,F000H`."
            ]
          },
          {
            "id": "s-3",
            "paragraphs": [
              "الـ **opcode** طوله **byte** أو **اتنين**، ومش دايمًا رقم عادي. لـ instructions الـ **MOV** في المحاضرة دي أعلى **ست بتات** فيه هي **1 0 0 0 1 0**، وآخر **بتتين** في أول byte هما **D** و **W**. والسلايد بتشرح الاتنين: **D** هو **اتجاه تدفّق البيانات**، حيث `D = 1` معناها البيانات بتمشي **لـ REG من R/M**، و `D = 0` معناها بتمشي **من REG لـ R/M**. و **W** هو **حجم تدفّق البيانات**، حيث `W = 1` معناها تدفّق **word وما فوقه**، و `W = 0` معناها تدفّق **byte**.",
              "ست بتات opcode وبتتين تفاصيل هو **النمط** اللي المحاضرة بتقابله على طول. الـ **D** موجودة لأن **نفس الـ opcode** لازم يخدم **الاتجاهين**: `MOV AL,BL` و `MOV BL,AL` instructions مختلفة بـ **نفس الـ opcode**، و `D` هي اللي بتفرق بينهم. والـ **W** موجودة لأن نفس الـ opcode بيخدم عمليات **byte** و **word**، وهي كمان البتة اللي بتقرر **إزاي يتقرا مجال REG**، لأن نفس التلات بتات معناها `AL` في الـ byte و `AX` في الـ word. ولو بتحلل encoding **بالعكس**، أول حاجة تعملها تاخد **أول ست بتات** من أول byte للـ instruction، وبعدها `D` و `W` للاتجاه والحجم.",
              "مثال: `MOV AL,BL` هي `8A C3`. أول byte `8A` هو `1000 1010`، اللي هو opcode `100010` وبعده `D = 0` و `W = 0`. `D = 0` بتقول البيانات بتمشي **من REG لـ R/M**، فالـ destination هو الـ R/M operand؛ و `W = 0` بتقول **byte** بيتحرك. و `MOV BP,SP` هي `8B EC`: الـ `8B` هو `1000 1011`، نفس ست بتات الـ opcode مع `D = 1` و `W = 1`، فالبيانات بتمشي **لـ REG من R/M** و **word** بيتحرك.",
              "والربط: البتتين **D** و **W** هما السبب إن قاعدة الحجم بتاعة المحاضرة السادسة كان **الـ assembler يقدر يفرضها**: `W` هو المجال اللي بيسجل **الحجم**، و instruction اللي operands بتوعها **مختلفين** ملهاش `W` **متسق** يتحط."
            ]
          },
          {
            "id": "s-4",
            "paragraphs": [
              "أول **بتتين** في byte الـ **MOD-REG-R/M** هما مجال **MOD**، و**Table 4-1** بتدي الأربع قيم بتاعته: **00** معناها **no displacement**، و **01** معناها **8-bit sign-extended displacement**، و **10** معناها **16-bit signed displacement**، و **11** معناها **R/M هو register**.",
              "الـ **MOD** بيقرر **حاجتين في نفس الوقت**: هل فيه **displacement** أصلاً، وهل مجال الـ **R/M** بيسمّي **register** ولا **memory operand**. وعشان كده صندوق الـ displacement في شكل الـ instruction من **0 لـ 1 byte**: `MOD 00` مفيش، و `MOD 01` بايت، و `MOD 10` بايتين. وكلمة **signed** مهمة: الـ displacement بحجم byte بيتوسّع لـ **16 bit** بنسخ **بتة إشارته**، فـ displacement قيمته `FFH` معناها **-1** ومش **+255**.",
              "مثال: `MOV DL,[DI]` هي `8A 15`، وتاني byte `15H` هو `00 010 101`: `MOD = 00`، يعني مفيش displacement والـ instruction **بايتين**. و `MOV DL,[DI+1]` هي `8A 55 01`، حيث `55H` هو `01 010 101`: `MOD = 01`، يعني بايت displacement بييجي بعده، وهو `01`. و `MOV DL,[DI+1000]` هي `8A 95 00 10`، حيث `95H` هو `10 010 101`: `MOD = 10`، يعني displacement بحجم **بايتين** بييجي بعده.",
              "والربط: الـ **MOD** هو الشكل بالـ machine code للـ **addressing modes** من المحاضرة السادسة. والجدولين الجايين بيملوا المجالين التانيين في نفس الـ byte، **REG** و **R/M**، وبين التلاتة يقدر الـ byte يوصف أي mode من دول."
            ]
          },
          {
            "id": "s-5",
            "paragraphs": [
              "**Table 4-3** بتدي أكواد الـ **registers** بتلات بتات، في **عمودين** لأن بتة **W** بتغيّر معنى كل كود: `000` هي `AL` أو `AX`، و `001` هي `CL` أو `CX`، و `010` هي `DL` أو `DX`، و `011` هي `BL` أو `BX`، و `100` هي `AH` أو `SP`، و `101` هي `CH` أو `BP`، و `110` هي `DH` أو `SI`، و `111` هي `BH` أو `DI`. ونفس الجدول بيتستخدم لمجال **REG** ولمجال **R/M** لما `MOD = 11`. و **Table 4-4** بتدي أكواد **R/M** لما الـ **MOD** مش `11`، يعني لما الـ operand يبقى في الـ **memory**: `000` هي `DS:[BX+SI]`، و `001` هي `DS:[BX+DI]`، و `010` هي `SS:[BP+SI]`، و `011` هي `SS:[BP+DI]`، و `100` هي `DS:[SI]`، و `101` هي `DS:[DI]`، و `110` هي `SS:[BP]` مع ملاحظة بتشاور على **addressing mode خاصة**، و `111` هي `DS:[BX]`.",
              "مجال واحد بتلات بتات، **معنيين**، والـ **MOD** هو اللي بيقولك تستخدم أنهي معنى. مع `MOD = 11` المجال بيبقى **رقم register** وجدول **4-3** هو اللي بيتطبق. ومع `MOD = 00` أو `01` أو `10` المجال بيبقى **addressing mode** وجدول **4-4** هو اللي بيتطبق، وعشان كده نفس الكود `101` معناه `DI` في حالة و `DS:[DI]` في الحالة التانية. وجدول **4-4** كمان هو اللي بيظهر فيه **ربط الـ segments** من المحاضرة السادسة في الـ machine code: أربع صفوف من التمانية بيستخدموا **SS**، وهم الأربعة اللي فيهم **BP**.",
              "مثال: في `MOV DL,[DI]` = `8A 15`، تاني byte هو `00 010 101`: الـ `REG = 010`، اللي جدول **4-3** بيقراه `DL` لأن `W = 0`، والـ `R/M = 101`، اللي جدول **4-4** بيقراه `DS:[DI]` لأن `MOD = 00`. فالـ instruction نقل **byte** من الـ memory على `DS:DI` لـ `DL`. وفي `MOV BP,SP` = `8B EC`، الـ `MOD = 11`، فالـ `R/M = 100` بيتقرا من جدول **4-3** كـ `SP` لأن `W = 1`، والـ `REG = 101` هو `BP`.",
              "والربط: الصفوف الأربعة بتاعة **SS** هي **السبب بالـ machine code** لأزواج الـ segments على سلايدات الـ parameters في المحاضرة السابعة: argument بيتقرا من خلال `BP` بيتقرا من الـ **stack segment** افتراضيًا، ومش محتاج **override prefix**."
            ]
          },
          {
            "id": "s-6",
            "paragraphs": [
              "السلايد بتفك `MOV BP,SP`. الـ opcode معطى **1 0 0 0 1 0**، والنتيجة **MOV BP,SP = 8BEC**، والسلايد بتطبع الـ **16 بتة** كده: **1 0 0 0 1 0 1 1  1 1 1 0 1 1 0 0**، مجموعة في أربع أرقام hex: **8** و **B** و **E** و **C**.",
              "الـ operandين registers، فده **أبسط شكل**: byte opcode و byte **MOD-REG-R/M**، ومفيش displacement ومفيش immediate. byte الـ opcode هو الست بتات `100010` وبعدهم `D` و `W`. والبيانات بتمشي **من SP لـ BP**، يعني **للـ REG operand من الـ R/M operand**، فـ `D = 1`؛ والـ registerين **words**، فـ `W = 1`. وده بيدّي `10001011` اللي هو `8BH`. وتاني byte هو `MOD = 11` لأن الـ operandين registers، و `REG = 101` لـ `BP`، و `R/M = 100` لـ `SP`، فيطلع `11 101 100` اللي هو `ECH`.",
              "مثال على القراءة بالعكس: `8B` هو `1000 1011`، فأول ست بتات هي opcode الـ **MOV** و `D = 1` و `W = 1`. و `EC` هو `1110 1100`، فـ `MOD = 11` و `REG = 101` و `R/M = 100`. وجدول **4-3** مع `W = 1` بيدي `BP` لـ `101` و `SP` لـ `100`، و `D = 1` بيخلي الـ **REG operand** هو الـ destination. يعني `MOV BP,SP`، مستخرجة من الـ **bytes** لوحدها.",
              "والربط: دي نفس الـ instruction اللي المحاضرة السابعة استخدمتها عشان تجهّز **stack frame**، فالـ encoding هنا هو **الـ bytes** اللي ورا زوج `PUSH BP` و `MOV BP,SP`."
            ]
          },
          {
            "id": "s-7",
            "paragraphs": [
              "السلايد الجاية بتعمل encoding لـ `MOV AL,BL`. الـ opcode هو نفسه **1 0 0 0 1 0**، والنتيجة **MOV AL,BL = 8AC3**، والبتات متطبوعة **1 0 0 0 1 0 1 0  1 1 0 0 0 0 1 1**، فالنتيجة الأرقام **8** و **A** و **C** و **3**.",
              "**بتة واحدة** بتختلف عن السلايد اللي فاتت وبتغيّر الـ instruction **بالكامل**. البيانات بتمشي **من BL لـ AL**، فالـ destination هو الـ **R/M operand** و `D = 0`. والـ operandين **bytes**، فـ `W = 0`. فـ byte الـ opcode يبقى `10001010` اللي هو `8AH`. وتاني byte برضه فيه `MOD = 11`، بس دلوقتي `REG = 011` اللي جدول **4-3** بيقراه `BL` مع `W = 0`، و `R/M = 000` اللي هو `AL`.",
              "مثال على الفرق: `MOV AL,BL` و `MOV BL,AL` بيتشاركوا في **نفس الـ opcode** وبيختلفوا **بس** في طريقة ملء مجالي `REG` و `R/M` في تاني byte: `11 011 000` هي `C3` للأولانية، و `11 000 011` هي **مرآة** الـ `C3`، يعني `83H`، للتانية. ومقارنة الاتنين أسرع طريقة تشوف بيها **ليه D موجودة** أصلاً.",
              "والربط: زوج السلايدين ده هو **إثبات المحاضرة** إن الـ opcode **مش** الـ instruction كلها: نفس الست بتات بتخدم **الاتجاهين**، و byte الـ operand هو اللي بيقرر إنت هتاخد أنهي واحد."
            ]
          },
          {
            "id": "s-8",
            "paragraphs": [
              "تلات سلايدات ورا بعض بيعملوا encoding لـ `MOV DL,[DI]` = **8A15**، و `MOV DL,[DI+1]` = **8A5501**، و `MOV DL,[DI+1000]` = **8A950010**. التلاتة ليهم **نفس byte الـ opcode** وبيختلفوا **بس** في مجال **MOD** والـ **displacement** اللي بييجي بعده.",
              "ده جدول **MOD** وهو شغال. byte الـ opcode `8A` هو نفسه من السلايد اللي فاتت: `D = 0` و `W = 0`، يعني **byte** بيتحرك من الـ **REG operand** للـ **R/M operand**، والـ R/M operand هو **مكان الـ memory**. وفي تاني byte، الـ `REG = 010` هو `DL`، والـ `R/M = 101` هو الـ memory mode `DS:[DI]` من جدول **4-4**. والتلات سلايدات بعدها بيمشّوا الـ **MOD** من `00` لـ `01` لـ `10`: مفيش displacement، وبعدها **بايت**، وبعدها **بايتين**، والـ displacement بيتحط **بعد** تاني byte.",
              "مثال: `MOV DL,[DI]` هي `8A 15`: الـ `15H` هو `00 010 101`، فمفيش displacement بعده. و `MOV DL,[DI+1]` هي `8A 55 01`: الـ `55H` هو `01 010 101`، فبايت displacement بييجي بعده، وهو `01`. و `MOV DL,[DI+1000]` هي `8A 95 00 10`: الـ `95H` هو `10 010 101`، فـ displacement بحجم **بايتين** بييجي بعده، و `1000H` متخزن **low byte first** كـ `00 10`.",
              "والربط: ترتيب **low byte first** هو نفس اللي في صورة الـ **memory** من المحاضرة الأولى، وبيظهر تاني في سلايدات الـ **immediate** اللي بعدها: الـ processor بيخزن ويجيب الـ **word** بـ **least significant byte** الأول، وعشان كده `1000H` بتظهر في الـ bytes كـ `00 10`."
            ]
          },
          {
            "id": "s-9",
            "paragraphs": [
              "السلايدين الجايين بيغطوا شكل **immediate to register**، اللي السلايد بتكتبه كنمط البتات **1 0 1 1 w reg**، وبعدين بتعمل encoding لـ **MOV AX,F000H = B800F0**، وبتطبع البتات **1 0 1 1 1 0 0 0  0 0 0 0 0 0 0 0** وبعدها **1 1 1 1 0 0 0 0**، فالنتيجة **B** و **8** و **0** و **0**، وبعدها **F** و **0**.",
              "الشكل ده **مفيهوش** مجال **MOD** ولا مجال **R/M**، لأن مفيش **تاني operand** يتوصف: البيانات **جوّه الـ instruction**. الـ opcode هو **عشر بتات** نمط، `1011`، وبعدها **w** وبعدها **تلات بتات** بتاعة **reg**، وكود الـ register بيتقرا من جدول **4-3** وهو بيستخدم **w** كعمود. واللي بييجي بعد byte الـ opcode هو الـ **immediate** نفسه، بعدد bytes قد ما **w** بتقول. وعشان كده الـ instruction **تلات bytes**: byte opcode و immediate بحجم **بايتين**.",
              "مثال: لـ `MOV AX,F000H`، الـ `w = 1` لأن `AX` **word**، والـ `reg = 000` لأن `AX` كودها `000`. فـ byte الـ opcode يبقى `1011 1000` اللي هو `B8H`، والـ immediate `F000H` بيتخزن **low byte first** كـ `00 F0`، فالـ instruction كلها `B8 00 F0`. ولو `w = 0` و `reg = 000`، نفس byte الـ opcode يبقى `B0H` والـ immediate يبقى **byte واحد**، وده شكل `MOV AL,25`.",
              "والربط: دي **نفس عائلة** الـ opcode بتاعة الـ MOVs اللي فوق، بس **template مختلف**: اللي كان بيصرف تاني byte على `MOD` و `R/M` في شكل register-to-register، ده بيصرف الـ bytes على **البيانات نفسها**."
            ]
          },
          {
            "id": "s-10",
            "paragraphs": [
              "شكل **immediate to R/M** بيتكتب كنمط البتات **1 1 0 0 0 1 1 W**، وبعدها **Mod 0 0 0 R/M**، وبعدها **البيانات**. والسلايد بتستخدمه على **MOV WORD PTR [BX+1000H],1234H**، اللي بيطلع **C7870010 3412**، وبتطبع البتات **1 1 0 0 0 1 1 1**، و **1 0 0 0 0 1 1 1**، و **0 0 0 0 0 0 0 0**، و **0 0 0 1 0 0 0 0**، وبعدها **0 0 1 1 0 1 0 0**، و **0 0 0 1 0 0 1 0**.",
              "ده **أطول شكل** في المحاضرة، لأنه محتاج **الأربع مجالات** في نفس الوقت. الـ destination **memory**، فمجال الـ **R/M** بيشيل **addressing mode**، ومجال الـ **REG** هنا **مش register** خالص: هو **ثابت على 000**، وده اللي بيعلّم إن الـ template ده هو **شكل الـ immediate**. ومجال الـ **MOD** بعدها بيوصف العنوان. `MOD = 10` بتقول displacement بحجم **بايتين** بييجي، و `R/M = 111` بتقول إن الأساس هو `BX`، فالـ displacement `1000H` بيتضاف على `BX`. والبيانات بتيجي **آخر حاجة**، كـ immediate بحجم **بايتين** لأن `W = 1`.",
              "مثال، وعد الـ bytes بيتأكد الشكل: byte opcode `C7`، و byte **MOD-REG-R/M** `87`، و displacement بحجم بايتين `00 10` للـ `1000H`، و immediate بحجم بايتين `34 12` للـ `1234H`. يعني **ست bytes**، وهو أكبر مثال في المحاضرة وبرضه جوّه **صناديق الشكل** الأربعة.",
              "والربط: `WORD PTR` بتعمل شغل **حقيقي** في الـ encoding: هي اللي بتقول للـ assembler يظبط `W = 1` ويكتب **بايتين immediate**. من غيرها الـ assembler مش هيعرف `1234H` **byte** ولا **بايتين**."
            ]
          },
          {
            "id": "s-11",
            "paragraphs": [
              "السلايد اللي عنوانها **MOV Num,DL** بتعمل encoding لخزن **register** في مكان **مسمّى** في الـ memory وبتدي **MOV [1000H],DL = 88160010**، وبتطبع البتات **1 0 0 0 1 0 0 0**، و **0 0 0 1 0 1 1 0**، و **0 0 0 0 0 0 0 0**، و **0 0 0 1 0 0 0 0**. والسلايد اللي بعدها بتعمل نفس الحاجة لـ **MOV [BP],DL = 885600**، وبتطبع **1 0 0 0 1 0 0 0**، و **0 1 0 1 0 1 1 0**، و **0 0 0 0 0 0 0 0**.",
              "الأولانية هي **الـ addressing mode الخاصة** اللي ملاحظة جدول **4-4** بتشاور عليها. مع `MOD = 00` و `R/M = 110` المجال **مش** معناه `SS:[BP]` زي ما صف الجدول كان هيقول؛ معناه إنه **مفيش base register** خالص و**عنوان مباشر بحجم بايتين** بييجي بعده. وده اللي بيتعمل بيه `[1000H]` العادي، وعشان كده الـ instruction **أربع bytes**. والسلايد التانية هي القراءة **العادية** لنفس كود الـ R/M: `MOD = 01` بتحط **بايت displacement** بعد byte الـ operand، فـ `R/M = 110` بجد `SS:[BP]`، والـ displacement `00` بيقول **مفيش offset** من `BP`. والسلايدين مع بعض هما الزوج اللي بيوضح **ليه الملاحظة موجودة**.",
              "مثال: `MOV [1000H],DL` = `88 16 00 10`: الـ `88H` هو **MOV** مع `D = 0` و `W = 0`، والـ `16H` هو `00 010 110`، فـ `MOD = 00` و `REG = DL` و `R/M = 110` بيتقرا كـ **عنوان مباشر**، والعنوان `1000H` بييجي **low byte first**. و `MOV [BP],DL` = `88 56 00`: الـ `56H` هو `01 010 110`، فـ `MOD = 01` و `REG = DL` و `R/M = 110` بيتقرا كـ `SS:[BP]`، و byte الـ displacement الوحيد هو `00`.",
              "والربط: ده الشكل بالـ **machine code** للـ **direct** و **based** addressing modes من المحاضرة السادسة، وهو السبب إن متغير معلن **باسم** بيتجمّع لـ **خزن أربع bytes** بدل خزن register."
            ]
          },
          {
            "id": "s-12",
            "paragraphs": [
              "**Table 4-6** بتدي أكواد الـ **segment registers** بتلات بتات: **000** لـ `ES`، و **001** لـ `CS` (وعليها **نجمة**)، و **010** لـ `SS`، و **011** لـ `DS`، و **100** لـ `FS`، و **101** لـ `GS`. وملاحظة النجمة على السلايد بتقول **MOV CS,R/M و POP CS مش مسموحين**. والسلايد بتعمل encoding لـ **MOV BX,CS = 8CCB** بـ opcode **1 0 0 0 1 1 0 0** والبتات **1 0 0 0 1 1 0 0  1 1 0 0 1 0 1 1**.",
              "أي نقل فيه **segment register** ليه **opcode** بتاعه، `10001100`، لأن مجال الـ **REG** بقى لازم يسمّي **segment register** مش general register، وجدول **4-6** هو جدول ده. وتاني byte هو `MOD = 11` و `REG = 001` لـ `CS` و `R/M = 011` لـ `BX`. وخد بالك من **الاتجاه**: الـ **general register** في مجال **R/M** والـ **segment register** في مجال **REG**، فالنقل **لـ** segment register والنقل **منه** بيتشاركوا الـ opcode ده وبيتفرقوا بـ **D**، بنفس طريقة الـ MOVs العادية.",
              "مثال: `MOV BX,CS` = `8C CB`. الـ `8CH` هو `1000 1100`، وهو opcode نقل الـ **segment register**؛ و `CBH` هو `11 001 011`، فـ `MOD = 11` و `REG = 001` اللي جدول **4-6** بيقراه `CS`، و `R/M = 011` اللي جدول **4-3** بيقراه `BX` مع `W = 1`. والبيانات بتمشي **من CS لـ BX**.",
              "والربط: الملاحظة بتفسر قاعدة من المحاضرة السادسة: **CS** ينفع **تتقرا** بس **ما تتحمّلش** بـ MOV، وعشان كده الـ processor بيوفر **JMP FAR** و **RETF** لتغييرها بدل كده."
            ]
          },
          {
            "id": "s-13",
            "paragraphs": [
              "السلايد اللي عنوانها `More Machine Language codes (ADD)` بتدي **تلات templates** لنفس الـ instruction. **R/M with R** هو `0 0 0 0 0 0 d W` وبعده `Mod reg R/M`. و **Immediate to R/M** هو `1 0 0 0 0 0 s W` وبعده `Mod 0 0 0 R/M` وبعدها `Data`. و **Immediate to AC** هو `0 0 0 0 0 1 0 W` وبعده `Data`. والسلايد اللي بعدها، **ADD AX,4789H**، بتطبع **058947** جنب template الـ **immediate to AC**.",
              "الـ **ADD** محتاجة **تلات templates** لأن عندها **تلات أنواع** من أزواج الـ operands ومش ينفع يتشاركوا **opcode واحد**. الأول بيغطي كل جمع **register-to-register** و**register-to-memory**، والـ `d` بيختار **الاتجاه** زي ما عمل في MOV. والتاني بيغطي **ثابت** بيتضاف لـ register أو لمكان في الـ memory، وهنا بيظهر **bit جديد**: `s` بدل `d`. الـ `d` كان بيختار **اتجاه**، أما `s` فبيختار **حجم الثابت**، عشان ثابت صغير يتعمله encoding في **byte واحد** حتى لو الـ destination **word**. والتالت شكل **قصير خاص** لجمع ثابت على الـ **accumulator**، وعشان كده مش محتاج **byte operand** خالص وطوله **byte واحد** زيادة على الثابت نفسه.",
              "مثال: `ADD AX,4789H` بتستخدم الـ **template التالت**. الـ `AX` هو الـ accumulator، و `W = 1` لأن **word** بيتجمع، فـ byte الـ opcode يبقى `00000101` اللي هو `05H`، والثابت بييجي بعده **بايتين low byte first**: `89H` وبعدها `47H`. فالـ instruction `05 89 47`، وهو نفس الـ hex اللي السلايد بتطبعه. ونفس الجمع لو اتكتب `ADD WORD PTR [BX],4789H` كان لازم يستخدم الـ **template التاني** وكان هيبقى **أطول**، لأن الـ destination مش الـ accumulator.",
              "والربط: التلات templates هما السبب إن الـ **assembler** مش مجرد **lookup** بسيط: لازم يختار **أقصر template** يناسب الـ operands، وهو نفس القرار اللي خلّى `ADD AX,1` و `INC AX` **instructions مختلفة** في المحاضرة السادسة."
            ]
          },
          {
            "id": "s-14",
            "paragraphs": [
              "آخر سلايد في الـ encoding هي `More Machine Language codes (INC)`. الـ template بتاعها **R/M**، مكتوب **1 1 1 1 1 1 1 W** وبعده **Mod 0 0 0 R/M**، ومثالها المشروح **INC AL = FE C0**.",
              "الـ **INC** ليها **operand واحد**، فمفيش حاجة الـ **d** تختار بينها ومفيش حاجة مجال **REG** يسميها؛ فالـ template بتسيب بتات **REG** ثابتة على `000` زي ما عمل شكل الـ **immediate**. واللي فاضل هو بتة **W** للحجم، ومجال **R/M** مع بتات **MOD** للـ operand. وقارنها بالـ MOVs: **نفس تاني byte**، بيتقرا بنفس **الجدولين**، بس **byte opcode مختلف** لأن **العملية مختلفة**.",
              "مثال: `INC AL` = `FE C0`. الـ `FEH` هو `1111 1110`، وهو opcode الـ **INC** مع `W = 0` لـ **byte**؛ و `C0H` هو `11 000 000`، فـ `MOD = 11`، وبتات **REG** هي الـ `000` الثابتة، و `R/M = 000` اللي جدول **4-3** بيقراه `AL` مع `W = 0`. أما `INC AX` فكان هيبقى `40H`، **byte واحد**، لأن الـ 8086 عنده أشكال **قصيرة بحجم byte** للـ INC على register من المحاضرة السادسة؛ والـ template اللي على السلايد دي هو **العام** اللي بيوصل للـ memory كمان.",
              "والربط: التناقض ده مستحق تمسكه: نفس العملية ينفع يكون ليها **encoding بحجم byte** للـ register و**encoding عام بحجم بايتين** بيغطي الـ memory كمان، والـ **assembler** بيختار اللي يناسب الـ operand اللي إنت كتبته."
            ]
          }
        ]
      }
    }
  ]
};
