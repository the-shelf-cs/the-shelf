/* ==========================================================================
   questions/assembly.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/assembly/<lecture-id>.md
   Rebuild with:    node tools/build-questions.mjs

   The questions for one subject, registered on window.QUESTION_BANK.
   Loaded by js/app.js when a questions page for this subject is opened,
   never with the rest of the site. Every string is JSON.
   ========================================================================== */

window.QUESTION_BANK = window.QUESTION_BANK || {};
(function (bank) {
  for (var slug in bank) {
    if (Object.prototype.hasOwnProperty.call(bank, slug)) window.QUESTION_BANK[slug] = bank[slug];
  }
})({
  "assembly": {
    "slug": "assembly",
    "code": "CS214P",
    "name": "Assembly Language",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "Assembly Language: An Introduction",
        "demo": false,
        "source": "questions/assembly/lecture-01.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 5,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which program translates a program written in assembly language into machine language?",
            "options": [
              {
                "label": "A",
                "text": "The compiler"
              },
              {
                "label": "B",
                "text": "The assembler"
              },
              {
                "label": "C",
                "text": "The linker"
              },
              {
                "label": "D",
                "text": "The loader"
              }
            ],
            "answer": "B",
            "explanation": "The slides define the assembler as the program that translates assembly language into machine language. A compiler goes from a high-level language to assembly, and the linker and loader work on the object and executable files later in the chain.",
            "difficulty": "Easy",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "MCQ-002",
            "question": "How many machine instructions does one assembly language instruction correspond to?",
            "options": [
              {
                "label": "A",
                "text": "Exactly one"
              },
              {
                "label": "B",
                "text": "At least two"
              },
              {
                "label": "C",
                "text": "As many as the compiler decides"
              },
              {
                "label": "D",
                "text": "It depends on the length of the line"
              }
            ],
            "answer": "A",
            "explanation": "Assembly is a low-level language with a one-to-one correspondence to machine code: each assembly instruction is one machine instruction. This is the property that separates it from a high-level language, where one statement generates many low-level instructions.",
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "MCQ-003",
            "question": "The 8086 has 1MB of memory and, on these slides, a word size of one byte. How many bits wide is its address bus?",
            "options": [
              {
                "label": "A",
                "text": "16 bits"
              },
              {
                "label": "B",
                "text": "20 bits"
              },
              {
                "label": "C",
                "text": "24 bits"
              },
              {
                "label": "D",
                "text": "32 bits"
              }
            ],
            "answer": "B",
            "explanation": "1MB is 2^20 bytes, and with one byte per word that is 2^20 words, so 20 bits are needed to name every word. The slide's own question \"How many bits for address bus?\" is answered with 20 bits.",
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          },
          {
            "id": "MCQ-004",
            "question": "How is the value 0529H stored in memory on an x86 processor?",
            "options": [
              {
                "label": "A",
                "text": "05 at the lower address, 29 at the higher"
              },
              {
                "label": "B",
                "text": "29 at the lower address, 05 at the higher"
              },
              {
                "label": "C",
                "text": "Both bytes in the same location"
              },
              {
                "label": "D",
                "text": "05 only, since the low byte is dropped"
              }
            ],
            "answer": "B",
            "explanation": "x86 is little-endian: the least significant byte is stored at the lowest address. The low byte 29H goes to the lower address and the high byte 05H to the next one up.",
            "difficulty": "Easy",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          },
          {
            "id": "MCQ-005",
            "question": "A location is given as the segment:offset pair 04F00h:0003h. What absolute address does it name?",
            "options": [
              {
                "label": "A",
                "text": "04F03h"
              },
              {
                "label": "B",
                "text": "04F30h"
              },
              {
                "label": "C",
                "text": "4F003h"
              },
              {
                "label": "D",
                "text": "00034F00h"
              }
            ],
            "answer": "A",
            "explanation": "The two parts are added: 04F00h + 0003h = 04F03h. The result is the 20-bit absolute address of the location.",
            "difficulty": "Easy",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "MCQ-006",
            "question": "Where does the 8086's memory map place video RAM?",
            "options": [
              {
                "label": "A",
                "text": "640K starting at 00000h"
              },
              {
                "label": "B",
                "text": "128K starting at A0000h"
              },
              {
                "label": "C",
                "text": "256K starting at C0000h"
              },
              {
                "label": "D",
                "text": "The top of the 1MB space"
              }
            ],
            "answer": "B",
            "explanation": "The slide's memory map gives RAM 640K from 00000h, video RAM 128K from A0000h, and ROM 256K from C0000h.",
            "difficulty": "Medium",
            "topic": "The 8086 memory map",
            "source": "Lecture 1, the 8086 memory map"
          },
          {
            "id": "MCQ-007",
            "question": "What does the control unit of the processor do?",
            "options": [
              {
                "label": "A",
                "text": "It performs the arithmetic and logic operations"
              },
              {
                "label": "B",
                "text": "It stores the values being worked on"
              },
              {
                "label": "C",
                "text": "It directs the operation of the processor"
              },
              {
                "label": "D",
                "text": "It carries the address to memory"
              }
            ],
            "answer": "C",
            "explanation": "The slides separate the two parts of the processor: the ALU performs arithmetic and logic operations, and the control unit directs the operation.",
            "difficulty": "Easy",
            "topic": "The CPU",
            "source": "Lecture 1, the CPU and the three buses"
          },
          {
            "id": "MCQ-008",
            "question": "In which order does the processor carry out its three repeating steps?",
            "options": [
              {
                "label": "A",
                "text": "Decode, fetch, execute"
              },
              {
                "label": "B",
                "text": "Fetch, execute, decode"
              },
              {
                "label": "C",
                "text": "Fetch, decode, execute"
              },
              {
                "label": "D",
                "text": "Execute, fetch, decode"
              }
            ],
            "answer": "C",
            "explanation": "The processor reads the instruction (fetch), works out what it is (decode), and carries it out (execute), then repeats.",
            "difficulty": "Easy",
            "topic": "Fetch, decode, execute",
            "source": "Lecture 1, fetch, decode, execute"
          },
          {
            "id": "MCQ-009",
            "question": "Which statement about the 8086's data bus is correct?",
            "options": [
              {
                "label": "A",
                "text": "It is 8 bits wide, so one word is fetched at a time"
              },
              {
                "label": "B",
                "text": "It is 16 bits wide, so two words are fetched at a time"
              },
              {
                "label": "C",
                "text": "It is 20 bits wide, one bit per address line"
              },
              {
                "label": "D",
                "text": "It is 32 bits wide, so four words are fetched at a time"
              }
            ],
            "answer": "B",
            "explanation": "The data bus is 16 bits wide and a word is 8 bits on these slides, so two words are transferred at a time. That is the slide's answer to \"How many words can be fetched from a memory at a time?\".",
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A program written in assembly language for the 8086 can be assembled unchanged for a different processor family.",
            "answer": false,
            "correction": "A program written in assembly language is specific to one processor family; the instructions and registers it names belong to that processor, so it has to be rewritten or reassembled from different source for a different family.",
            "explanation": "Assembly is a low-level language designed for a specific processor, which is why the slides call it machine specific.",
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "TF-002",
            "statement": "One statement in a high-level language can generate many low-level instructions.",
            "answer": true,
            "correction": "N/A",
            "explanation": "A high-level language is designed to eliminate the technicality of low-level hardware details, and one statement expands into many low-level instructions through the compiler.",
            "difficulty": "Easy",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "TF-003",
            "statement": "An absolute address on the 8086 is a 20-bit value that directly references a specific memory location.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The 20-bit width follows from the 1MB address space, and an absolute address names one location directly, without a segment and an offset to add.",
            "difficulty": "Easy",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "TF-004",
            "statement": "Storing the value 0529H takes two words, because a word is one byte on these slides.",
            "answer": true,
            "correction": "N/A",
            "explanation": "With a word size of one byte, each byte of the value occupies one word, so 0529H occupies two words at consecutive addresses.",
            "difficulty": "Medium",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          },
          {
            "id": "TF-005",
            "statement": "The ROM region of the 8086 memory map is 256K starting at C0000h.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The map gives RAM 640K at 00000h, video RAM 128K at A0000h, and ROM 256K at C0000h.",
            "difficulty": "Medium",
            "topic": "The 8086 memory map",
            "source": "Lecture 1, the 8086 memory map"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is assembly language, and why is it called a low-level language?",
            "modelAnswer": "Assembly language is a programming language whose instructions are written in a symbolic format designed for one specific processor, and each of its instructions corresponds to exactly one machine instruction. It is called low-level because it sits one step above the machine's own binary code and keeps the processor's own view of the world: the programmer names registers, memory addresses and individual instructions, rather than describing a problem in general terms the way a high-level language does. The translation to machine language is done by the assembler.",
            "keyPoints": [
              "Instructions are symbolic but tied to one processor family.",
              "One assembly instruction equals one machine instruction.",
              "The assembler does the translation.",
              "A high-level language hides hardware detail and expands one statement into many instructions."
            ],
            "difficulty": "Easy",
            "topic": "What is assembly language",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the three levels of programming and how each level is translated into the level below it.",
            "modelAnswer": "The three levels are machine language, low-level assembly language, and high-level language. Machine language is the sequence of ones and zeros the processor executes directly, one instruction at a time. Assembly language writes those same instructions symbolically, so it needs only the assembler to become machine language. A high-level language removes the hardware detail, and one of its statements can generate many low-level instructions, so it needs the compiler to become assembly language and then the assembler to become machine language. The chain is therefore high-level to assembly by compiler, and assembly to machine by assembler.",
            "keyPoints": [
              "Machine language is executed directly.",
              "Assembly maps one instruction to one machine instruction and is translated by the assembler.",
              "A compiler turns high-level language into assembly.",
              "The full path is high-level, then assembly, then machine language."
            ],
            "difficulty": "Medium",
            "topic": "Levels of programming",
            "source": "Lecture 1, levels of programming"
          },
          {
            "id": "ORAL-003",
            "question": "Given a memory size and a word size, how do you work out how many bits the address bus needs? Apply it to the 8086.",
            "modelAnswer": "Divide the memory size by the word size to get the number of words, then take the base-2 logarithm of that number, because each address bit doubles the number of words that can be named. On the 8086 the memory is 1MB and, on these slides, the word size is one byte, so there are 2^20 words and the address bus needs 20 bits. The same reasoning explains the data bus: it is 16 bits wide and a word is 8 bits, so two words are fetched at a time.",
            "keyPoints": [
              "Number of words equals memory size divided by word size.",
              "Address bits equal log base 2 of the number of words.",
              "1MB with one byte per word gives 2^20 words and 20 address bits.",
              "A 16-bit data bus with 8-bit words moves two words per transfer."
            ],
            "difficulty": "Medium",
            "topic": "Intel 8086",
            "source": "Lecture 1, the 8086 slides"
          },
          {
            "id": "ORAL-004",
            "question": "Why does the 8086 use a segment and an offset instead of a single address, and how do the two combine?",
            "modelAnswer": "The 8086 has 16-bit registers, so a register can hold only 16 bits, while the address space needs 20 bits to reach all of 1MB. A single 16-bit register therefore cannot hold a complete address. The processor splits the address into two 16-bit parts, the start of a segment and an offset into it, and adds them to produce the 20-bit absolute address. For example 04F00h with offset 0003h gives 04F03h. This keeps every address expressible with the registers the processor actually has.",
            "keyPoints": [
              "Registers are 16 bits; the address space is 20 bits.",
              "A segment start plus an offset are added to form the absolute address.",
              "04F00h:0003h gives 04F03h.",
              "The pair lets 16-bit registers reach the whole 1MB."
            ],
            "difficulty": "Medium",
            "topic": "Absolute and segment:offset addresses",
            "source": "Lecture 1, absolute addresses"
          },
          {
            "id": "ORAL-005",
            "question": "What does little-endian mean, and how is the value 0529H stored?",
            "modelAnswer": "Little-endian is the x86 rule that the least significant byte of a value is stored at the lowest address. For 0529H the least significant byte is 29H, so 29H goes at the lower address and 05H at the next address up. With a word size of one byte on these slides, each byte occupies one word, so the value takes two words: 29 at the first address and 05 at the one after it. Reading the two bytes back in address order would give 2905, so the processor must know the order to reassemble the value correctly.",
            "keyPoints": [
              "Least significant byte at the lowest address.",
              "29H at the lower address, 05H at the higher one.",
              "Two bytes means two words when a word is one byte.",
              "The order is a property of the processor, not of the value."
            ],
            "difficulty": "Medium",
            "topic": "Little-endian storage",
            "source": "Lecture 1, addressing data in memory"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Segments, Registers, the Stack and the Loader",
        "demo": false,
        "source": "questions/assembly/lecture-02.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 4,
          "total": 18
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A segment must begin on a paragraph boundary. Which of these addresses is a valid segment start?",
            "options": [
              {
                "label": "A",
                "text": "038E5H"
              },
              {
                "label": "B",
                "text": "038E0H"
              },
              {
                "label": "C",
                "text": "038E2H"
              },
              {
                "label": "D",
                "text": "038EFH"
              }
            ],
            "answer": "B",
            "explanation": "A paragraph boundary is an address divisible by decimal 16, which in hex means the rightmost digit is zero. 038E0H is the only one of the four whose last hex digit is zero, and it is the address the lecture restores from DS = 038E.",
            "difficulty": "Easy",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "MCQ-002",
            "question": "With DS = 038EH and offset 0032H, what is the actual memory address used by the processor?",
            "options": [
              {
                "label": "A",
                "text": "038E2H"
              },
              {
                "label": "B",
                "text": "03912H"
              },
              {
                "label": "C",
                "text": "0391EH"
              },
              {
                "label": "D",
                "text": "0410EH"
              }
            ],
            "answer": "B",
            "explanation": "The segment register does not store the trailing zero, so the segment start is 038E0H. Adding the offset gives 038E0H + 0032H = 03912H. This is the slide's own worked question.",
            "difficulty": "Easy",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "MCQ-003",
            "question": "Which pair of registers names the next instruction to be executed?",
            "options": [
              {
                "label": "A",
                "text": "SS:SP"
              },
              {
                "label": "B",
                "text": "DS:BX"
              },
              {
                "label": "C",
                "text": "CS:IP"
              },
              {
                "label": "D",
                "text": "ES:DI"
              }
            ],
            "answer": "C",
            "explanation": "CS holds the start of the code segment and IP holds the offset of the next instruction, so the instruction is at CS:IP. SS:SP names the top of the stack, not the next instruction.",
            "difficulty": "Easy",
            "topic": "The register families",
            "source": "Lecture 2, the register families"
          },
          {
            "id": "MCQ-004",
            "question": "Which general-purpose register is the only one that can be used for indirect addressing?",
            "options": [
              {
                "label": "A",
                "text": "AX"
              },
              {
                "label": "B",
                "text": "BX"
              },
              {
                "label": "C",
                "text": "CX"
              },
              {
                "label": "D",
                "text": "DX"
              }
            ],
            "answer": "B",
            "explanation": "BX is the only general-purpose register usable for indirect addressing. CX is used to count loops and shifts, and DX pairs with AX for MUL and DIV.",
            "difficulty": "Medium",
            "topic": "General purpose registers",
            "source": "Lecture 2, general purpose registers and their jobs"
          },
          {
            "id": "MCQ-005",
            "question": "What does PUSH do to the stack?",
            "options": [
              {
                "label": "A",
                "text": "It stores a word and then increments SP by 2"
              },
              {
                "label": "B",
                "text": "It decrements SP by 2 and stores a word at the new offset"
              },
              {
                "label": "C",
                "text": "It copies a word and leaves SP unchanged"
              },
              {
                "label": "D",
                "text": "It decrements SP by 1 and stores a byte"
              }
            ],
            "answer": "B",
            "explanation": "PUSH decrements SP by 2 first, then stores the word at the new offset, which is why the stack grows downward in memory. POP is the reverse: it copies the word and increments SP by 2.",
            "difficulty": "Medium",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "MCQ-006",
            "question": "How large is the program segment prefix that the loader builds, and which registers receive its address?",
            "options": [
              {
                "label": "A",
                "text": "16 bytes, into CS and IP"
              },
              {
                "label": "B",
                "text": "256 bytes, into DS and ES"
              },
              {
                "label": "C",
                "text": "64 bytes, into SS and SP"
              },
              {
                "label": "D",
                "text": "1KB, into DS and BX"
              }
            ],
            "answer": "B",
            "explanation": "The PSP is a 256-byte block the loader builds to store program state and the command line arguments, and its address is placed in DS and ES.",
            "difficulty": "Medium",
            "topic": ".COM, .EXE and the loader",
            "source": "Lecture 2, the program loader"
          },
          {
            "id": "MCQ-007",
            "question": "What is the first instruction address executed after power-on, and where does it come from?",
            "options": [
              {
                "label": "A",
                "text": "00000H in RAM"
              },
              {
                "label": "B",
                "text": "FFFF0H in ROM, from CS = FFFF and IP = 0000"
              },
              {
                "label": "C",
                "text": "00400H in the BIOS data area"
              },
              {
                "label": "D",
                "text": "0100H in the program segment"
              }
            ],
            "answer": "B",
            "explanation": "At power-on CS = FFFF and IP = 0000, so the first instruction is at FFFF0H in ROM, where the BIOS begins. The BIOS then clears and checks memory, sets up the IVT at 0 and the BIOS data area at 40[0], and loads the bootstrap loader.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          },
          {
            "id": "MCQ-008",
            "question": "A .COM program and a .EXE program differ in how many segments they use. Which is correct?",
            "options": [
              {
                "label": "A",
                "text": "COM uses one segment for code, data and stack; .EXE uses three"
              },
              {
                "label": "B",
                "text": "COM uses three segments; .EXE uses one"
              },
              {
                "label": "C",
                "text": "Both use exactly three segments"
              },
              {
                "label": "D",
                "text": "Both use one segment, and .EXE only differs in name"
              }
            ],
            "answer": "A",
            "explanation": "The lecture contrasts the two: a .COM file is one segment holding code, data and stack, while a .EXE file has three separate segments.",
            "difficulty": "Easy",
            "topic": ".COM, .EXE and the loader",
            "source": "Lecture 2, .COM and .EXE"
          },
          {
            "id": "MCQ-009",
            "question": "How many entries does the interrupt vector table hold, and how large is each entry?",
            "options": [
              {
                "label": "A",
                "text": "128 entries of two bytes"
              },
              {
                "label": "B",
                "text": "256 entries of four bytes"
              },
              {
                "label": "C",
                "text": "256 entries of two bytes"
              },
              {
                "label": "D",
                "text": "512 entries of four bytes"
              }
            ],
            "answer": "B",
            "explanation": "The table holds one entry per interrupt number from 0 to 255, so 256 entries, and each entry is a four-byte segment:offset address of the routine that handles that interrupt.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, the IVT and the BIOS data area"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The stack grows downward in memory, toward lower addresses.",
            "answer": true,
            "correction": "N/A",
            "explanation": "PUSH decrements SP by 2 before storing, so each new item goes to a lower address than the one before it.",
            "difficulty": "Easy",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "TF-002",
            "statement": "IP always advances by exactly two bytes after an instruction executes.",
            "answer": false,
            "correction": "IP advances by the length of the instruction that just executed, which depends on its operands: two bytes in the loader example, and three for mov AL,[0016].",
            "explanation": "The lecture's question on IP asks for the increment for mov AL,[0016], and the answer is 3 because that instruction is three bytes long.",
            "difficulty": "Medium",
            "topic": "Instruction execution",
            "source": "Lecture 2, instruction execution and addressing"
          },
          {
            "id": "TF-003",
            "statement": "DX pairs with AX for multiplication and division.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture assigns each general-purpose register a job: BX for indirect addressing, CX for counting loops and shifts, and DX paired with AX for MUL and DIV.",
            "difficulty": "Easy",
            "topic": "General purpose registers",
            "source": "Lecture 2, general purpose registers and their jobs"
          },
          {
            "id": "TF-004",
            "statement": "The segment register holds the full segment start address, including its trailing zero.",
            "answer": false,
            "correction": "The segment register holds only the first four hex digits; the trailing zero of the paragraph boundary is not stored and is restored when the address is formed.",
            "explanation": "This is why DS = 038E means the segment starts at 038E0H, and why the offset is added to that restored value.",
            "difficulty": "Medium",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "TF-005",
            "statement": "The BIOS data area begins at location 40[0] and holds the status of the attached devices.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture places the BIOS data area at 40[0], inside the interrupt vector table's first page, and it records the state of the attached devices.",
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "How is an absolute memory address formed from a segment and an offset, and why is the trailing zero not stored?",
            "modelAnswer": "A segment begins on a paragraph boundary, which is an address divisible by decimal 16, so in hex its last digit is zero. Because that digit is always zero, the segment register stores only the first four hex digits and the zero is restored when the address is formed. The processor takes the segment start, with the zero put back, and adds the offset to it. For DS = 038E and offset 0032H, the segment start is 038E0H and the absolute address is 03912H.",
            "keyPoints": [
              "Paragraph boundary means the last hex digit is zero.",
              "The register stores four hex digits; the zero is implied.",
              "Absolute address equals segment start plus offset.",
              "038E0H + 0032H = 03912H."
            ],
            "difficulty": "Medium",
            "topic": "Segments and addressing",
            "source": "Lecture 2, segments and addressing"
          },
          {
            "id": "ORAL-002",
            "question": "List the register families of the 8086 and say what each family is for.",
            "modelAnswer": "The segment registers are CS, DS, SS and ES and they hold the starts of the code, data, stack and extra segments. The pointer registers are IP, SP and BP: IP holds the offset of the next instruction, SP the offset of the top of the stack, and BP a base for a stack frame. The general-purpose registers are AX, BX, CX and DX, used for the values being processed, with BX the only one usable for indirect addressing, CX counting loops and shifts, and DX pairing with AX for MUL and DIV. The index registers are SI and DI, used for positions in a string or table. The flag register records properties of the last result.",
            "keyPoints": [
              "Segment: CS, DS, SS, ES.",
              "Pointer: IP, SP, BP.",
              "General purpose: AX, BX, CX, DX, with BX for indirect addressing, CX for counts, DX with AX for MUL and DIV.",
              "Index: SI and DI. Plus the flag register."
            ],
            "difficulty": "Medium",
            "topic": "The register families",
            "source": "Lecture 2, the register families"
          },
          {
            "id": "ORAL-003",
            "question": "Explain what PUSH and POP do to the stack and to SP.",
            "modelAnswer": "PUSH decrements SP by 2 and then stores the word at the new offset, so the stack grows downward in memory and the newest item sits at the lowest address used so far. The word is stored low byte first, consistent with the processor's little-endian order. POP does the reverse: it copies the word from the current offset into its destination and then increments SP by 2, which returns the stack to the state before the matching PUSH. Because each operation moves SP by two, the stack stays word aligned.",
            "keyPoints": [
              "PUSH decrements SP by 2, then stores.",
              "The stack grows downward.",
              "POP copies, then increments SP by 2.",
              "The word is stored low byte first."
            ],
            "difficulty": "Medium",
            "topic": "The stack",
            "source": "Lecture 2, the stack"
          },
          {
            "id": "ORAL-004",
            "question": "What does the BIOS do from power-on until the program starts running?",
            "modelAnswer": "At power-on CS = FFFF and IP = 0000, so the processor begins at FFFF0H in ROM. The BIOS there clears and checks memory, then sets up the interrupt vector table at location 0 and the BIOS data area at 40[0], which holds the status of the attached devices. It then loads the bootstrap loader from disk into memory and transfers control to it. The loader in turn builds the 256-byte program segment prefix, puts its address in DS and ES, and starts the program.",
            "keyPoints": [
              "First instruction at FFFF0H from CS = FFFF, IP = 0000.",
              "The BIOS clears and checks memory.",
              "It sets up the IVT at 0 and the BIOS data area at 40[0].",
              "It loads the bootstrap loader, which builds the PSP and starts the program."
            ],
            "difficulty": "Medium",
            "topic": "The operating system and the BIOS",
            "source": "Lecture 2, what the BIOS does at boot"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "The Debug Program",
        "demo": false,
        "source": "questions/assembly/lecture-03.md",
        "counts": {
          "mcq": 9,
          "tf": 5,
          "oral": 4,
          "total": 18
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "In DEBUG, what does the number 25 that you type mean?",
            "options": [
              {
                "label": "A",
                "text": "25 decimal"
              },
              {
                "label": "B",
                "text": "25H, which is 37 decimal"
              },
              {
                "label": "C",
                "text": "25 binary"
              },
              {
                "label": "D",
                "text": "An error, because numbers must be decimal"
              }
            ],
            "answer": "B",
            "explanation": "One of DEBUG's rules is that every number you type is hexadecimal, so 25 means 25H, which is 37 in decimal.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "MCQ-002",
            "question": "A dump line produced by the D command has three parts. Which are they?",
            "options": [
              {
                "label": "A",
                "text": "The command, the count and the checksum"
              },
              {
                "label": "B",
                "text": "The address of the first byte, sixteen bytes in hex, and the same sixteen bytes as ASCII"
              },
              {
                "label": "C",
                "text": "The segment, the offset and the flags"
              },
              {
                "label": "D",
                "text": "The opcode, the operands and the comment"
              }
            ],
            "answer": "B",
            "explanation": "Each dump line shows the address of its first byte, then sixteen bytes in hexadecimal, then the same sixteen bytes shown as ASCII characters.",
            "difficulty": "Easy",
            "topic": "The Display command: D",
            "source": "Lecture 3, the D command"
          },
          {
            "id": "MCQ-003",
            "question": "Which DEBUG command assembles symbolic instructions into machine code as you type them?",
            "options": [
              {
                "label": "A",
                "text": "A"
              },
              {
                "label": "B",
                "text": "U"
              },
              {
                "label": "C",
                "text": "E"
              },
              {
                "label": "D",
                "text": "T"
              }
            ],
            "answer": "A",
            "explanation": "A accepts symbolic assembly instructions and converts them into machine code in memory. U does the opposite: it turns machine code back into symbolic code.",
            "difficulty": "Easy",
            "topic": "The A command",
            "source": "Lecture 3, the A command"
          },
          {
            "id": "MCQ-004",
            "question": "What does the U command do?",
            "options": [
              {
                "label": "A",
                "text": "Uploads a file into memory"
              },
              {
                "label": "B",
                "text": "Unassembles machine code back into symbolic code, showing the address and the bytes"
              },
              {
                "label": "C",
                "text": "Updates the registers"
              },
              {
                "label": "D",
                "text": "Undoes the last command"
              }
            ],
            "answer": "B",
            "explanation": "Unassemble converts machine code back into symbolic code and shows the address and the bytes of each instruction, which is how you check what A actually produced.",
            "difficulty": "Easy",
            "topic": "The U command",
            "source": "Lecture 3, the U command"
          },
          {
            "id": "MCQ-005",
            "question": "The command `G=200 206` is given. What does 206 mean?",
            "options": [
              {
                "label": "A",
                "text": "The number of instructions to execute"
              },
              {
                "label": "B",
                "text": "The breakpoint where execution stops"
              },
              {
                "label": "C",
                "text": "The number of bytes to display"
              },
              {
                "label": "D",
                "text": "The value to put in IP at the start"
              }
            ],
            "answer": "B",
            "explanation": "G runs the program, and the address after the starting address is the breakpoint: execution stops when it is reached. Here it starts at 200 and stops at 206.",
            "difficulty": "Medium",
            "topic": "The G command",
            "source": "Lecture 3, commands and rules"
          },
          {
            "id": "MCQ-006",
            "question": "Before an INT that needs a specific service, where does the function code go?",
            "options": [
              {
                "label": "A",
                "text": "In AL"
              },
              {
                "label": "B",
                "text": "In AH"
              },
              {
                "label": "C",
                "text": "In the flags"
              },
              {
                "label": "D",
                "text": "In IP"
              }
            ],
            "answer": "B",
            "explanation": "A function code is a number placed in AH before an INT to request a specific action from the interrupt service, such as 2A for the date.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          },
          {
            "id": "MCQ-007",
            "question": "What does the PTR operator do?",
            "options": [
              {
                "label": "A",
                "text": "It states the size of an operand, as in WORD PTR or BYTE PTR"
              },
              {
                "label": "B",
                "text": "It points the assembler at a label"
              },
              {
                "label": "C",
                "text": "It prints the registers"
              },
              {
                "label": "D",
                "text": "It sets a breakpoint"
              }
            ],
            "answer": "A",
            "explanation": "PTR states the size of an operand when the instruction itself does not make it clear: WORD PTR for two bytes and BYTE PTR for one.",
            "difficulty": "Medium",
            "topic": "The PTR operator",
            "source": "Lecture 3, using the PTR operator"
          },
          {
            "id": "MCQ-008",
            "question": "Which command runs a single instruction and then shows the registers?",
            "options": [
              {
                "label": "A",
                "text": "R"
              },
              {
                "label": "B",
                "text": "T"
              },
              {
                "label": "C",
                "text": "P"
              },
              {
                "label": "D",
                "text": "E"
              }
            ],
            "answer": "B",
            "explanation": "T traces one instruction and shows the registers after it, including how far IP advanced. R shows and edits the registers without executing anything, and P runs a whole procedure or interrupt routine.",
            "difficulty": "Easy",
            "topic": "The T command",
            "source": "Lecture 3, E, R and T"
          },
          {
            "id": "MCQ-009",
            "question": "How many software interrupts can the INT instruction name?",
            "options": [
              {
                "label": "A",
                "text": "8"
              },
              {
                "label": "B",
                "text": "16"
              },
              {
                "label": "C",
                "text": "256"
              },
              {
                "label": "D",
                "text": "1024"
              }
            ],
            "answer": "C",
            "explanation": "The interrupt vector table has an entry for every interrupt number from 0 to 255, so INT X can name 256 different interrupts.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In DEBUG, upper case and lower case letters mean different things, so commands must be typed in capitals.",
            "answer": false,
            "correction": "Case does not matter in DEBUG: commands work the same whether typed in upper or lower case.",
            "explanation": "That is one of the four rules of DEBUG commands, along with hexadecimal numbers, spaces only separating parameters, and segment:offset addresses.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "TF-002",
            "statement": "The E command writes bytes into memory.",
            "answer": true,
            "correction": "N/A",
            "explanation": "E enters bytes at an address; R shows and edits registers; T traces one instruction.",
            "difficulty": "Easy",
            "topic": "The E command",
            "source": "Lecture 3, E, R and T"
          },
          {
            "id": "TF-003",
            "statement": "DEBUG writes addresses in the form segment:offset, with the segment before the colon.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is one of DEBUG's rules, and an address such as 073F:0100 has the segment 073F before the colon and the offset 0100 after it.",
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "TF-004",
            "statement": "The area at 40:00 holds the BIOS data area, which begins with four words of serial port addresses and four words of parallel port addresses.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The lecture reads that area with D and shows the serial port addresses, then the parallel port addresses, then the equipment status word at offset 10.",
            "difficulty": "Medium",
            "topic": "Reading the ROM BIOS with D",
            "source": "Lecture 3, reading the ROM BIOS with D"
          },
          {
            "id": "TF-005",
            "statement": "DEBUG can only run a program from beginning to end; it cannot stop part way through.",
            "answer": false,
            "correction": "DEBUG can stop part way through: T executes one instruction at a time, and G runs until a breakpoint you give it.",
            "explanation": "Single-step mode and breakpoints are two of the reasons DEBUG is used to trace execution.",
            "difficulty": "Medium",
            "topic": "Tracing execution",
            "source": "Lecture 3, E, R and T; the G command"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is DEBUG, and what are its rules for typing commands?",
            "modelAnswer": "DEBUG is a program that lets you view memory, enter programs into memory and trace their execution, showing all code and data in hexadecimal. It follows four rules. Case does not matter, so commands may be typed in upper or lower case. Every number typed is hexadecimal, so 25 means 25H, which is 37 decimal. Spaces only separate parameters and carry no other meaning. Addresses are written as segment:offset, with the segment before the colon and the offset after it, as in 073F:0100.",
            "keyPoints": [
              "DEBUG views memory, enters programs and traces execution, all in hex.",
              "Case does not matter.",
              "All numbers are hexadecimal.",
              "Spaces only separate parameters.",
              "Addresses are segment:offset."
            ],
            "difficulty": "Easy",
            "topic": "Rules of DEBUG commands",
            "source": "Lecture 3, rules of DEBUG commands"
          },
          {
            "id": "ORAL-002",
            "question": "Describe the commands used to enter and inspect a program in DEBUG, and what each one shows you.",
            "modelAnswer": "A assembles symbolic instructions into machine code in memory, and U unassembles those bytes back into symbolic code, showing each address and its bytes, so A and U check each other. E writes bytes directly into memory. R shows the registers and lets you edit them. T executes one instruction and displays the registers afterwards, which is how you watch IP advance by the length of that instruction. G runs the program until a breakpoint you name, as in G=200 206. P runs a whole procedure or interrupt routine instead of stepping into it.",
            "keyPoints": [
              "A assembles, U unassembles.",
              "E enters bytes; R shows and edits registers.",
              "T is single-step and shows IP advancing.",
              "G runs to a breakpoint.",
              "P runs a whole routine."
            ],
            "difficulty": "Medium",
            "topic": "DEBUG commands",
            "source": "Lecture 3, DEBUG commands"
          },
          {
            "id": "ORAL-003",
            "question": "How does the INT instruction work, and what is the function code for?",
            "modelAnswer": "INT X generates a software interrupt: the processor uses the number X to select an entry in the interrupt vector table, which holds 256 four-byte segment:offset addresses beginning at location 0, and transfers control to the routine that entry names. When the service needs to know which of its actions you want, you put a function code in AH before the INT, such as 2A to ask for the date. In DEBUG, T steps into the interrupt routine instruction by instruction while P runs the whole routine and returns.",
            "keyPoints": [
              "INT X is a software interrupt chosen by the number X.",
              "The IVT has 256 entries of four bytes each, from location 0.",
              "The function code goes in AH before the INT.",
              "T steps into the routine, P runs it whole."
            ],
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 3, using the INT instruction"
          },
          {
            "id": "ORAL-004",
            "question": "Why does assembly need a PTR operator, and when do you use WORD PTR rather than BYTE PTR?",
            "modelAnswer": "An instruction does not always make the size of its operand clear, and the assembler has to know whether it is working with one byte or two in order to choose the right instruction. The PTR operator states that size: WORD PTR says the operand is two bytes and BYTE PTR says it is one. It is used where the other operand does not settle the size, for example when a constant is being moved to a memory address whose declared type does not match the size you intend.",
            "keyPoints": [
              "The assembler must know the operand size.",
              "PTR states it explicitly.",
              "WORD PTR is two bytes, BYTE PTR is one.",
              "Used where the instruction alone does not settle the size."
            ],
            "difficulty": "Medium",
            "topic": "The PTR operator",
            "source": "Lecture 3, using the PTR operator"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "Requirements for Coding in Assembly Language",
        "demo": false,
        "source": "questions/assembly/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A statement line in assembly has four fields. Which is the correct order?",
            "options": [
              {
                "label": "A",
                "text": "Operation, identifier, operand, comment"
              },
              {
                "label": "B",
                "text": "[identifier] Operation [operand(s)] [; comment]"
              },
              {
                "label": "C",
                "text": "[comment] Operation [identifier] [operand(s)]"
              },
              {
                "label": "D",
                "text": "Operand, operation, identifier, comment"
              }
            ],
            "answer": "B",
            "explanation": "The identifier comes first when there is one, then the operation, then the operands, then a comment after a semicolon. The operation is either an instruction, which becomes machine code, or a directive, which generates none.",
            "difficulty": "Easy",
            "topic": "The statement line",
            "source": "Lecture 4, the statement line and its four fields"
          },
          {
            "id": "MCQ-002",
            "question": "Which of these is a directive rather than an instruction?",
            "options": [
              {
                "label": "A",
                "text": "MOV"
              },
              {
                "label": "B",
                "text": "ADD"
              },
              {
                "label": "C",
                "text": "MODEL"
              },
              {
                "label": "D",
                "text": "INC"
              }
            ],
            "answer": "C",
            "explanation": "A directive tells the assembler to perform an action and generates no machine code. MOV, ADD and INC are instructions that the assembler translates into machine code.",
            "difficulty": "Easy",
            "topic": "Directives",
            "source": "Lecture 4, directives and the statement line"
          },
          {
            "id": "MCQ-003",
            "question": "X is defined with `X DB 82`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "82H"
              },
              {
                "label": "B",
                "text": "52H"
              },
              {
                "label": "C",
                "text": "38H"
              },
              {
                "label": "D",
                "text": "0FH"
              }
            ],
            "answer": "B",
            "explanation": "Without a radix suffix or quotes, 82 is a decimal constant, and 82 decimal is 52H. This is the slide's own question and its marked answer.",
            "difficulty": "Medium",
            "topic": "Numeric constants",
            "source": "Lecture 4, numeric constants"
          },
          {
            "id": "MCQ-004",
            "question": "X is defined with `X DB '82'`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "82H"
              },
              {
                "label": "B",
                "text": "52H"
              },
              {
                "label": "C",
                "text": "38H"
              },
              {
                "label": "D",
                "text": "The address of X"
              }
            ],
            "answer": "C",
            "explanation": "In quotes the digits are a character string, so the byte stored is the ASCII code of the first character, '8', which is 38H.",
            "difficulty": "Medium",
            "topic": "Character strings",
            "source": "Lecture 4, character strings"
          },
          {
            "id": "MCQ-005",
            "question": "X is defined with `X DB 5 DUP(15)`. After `MOV AL,X` executes, what is in AL?",
            "options": [
              {
                "label": "A",
                "text": "15H"
              },
              {
                "label": "B",
                "text": "0FH"
              },
              {
                "label": "C",
                "text": "05H"
              },
              {
                "label": "D",
                "text": "The offset of X"
              }
            ],
            "answer": "B",
            "explanation": "5 DUP(15) stores the decimal value 15 five times, and 15 decimal is 0FH. MOV AL,X reads the first of those bytes.",
            "difficulty": "Medium",
            "topic": "DUP",
            "source": "Lecture 4, DUP"
          },
          {
            "id": "MCQ-006",
            "question": "Which data directive defines a data type of ten bytes?",
            "options": [
              {
                "label": "A",
                "text": "DB"
              },
              {
                "label": "B",
                "text": "DW"
              },
              {
                "label": "C",
                "text": "DD"
              },
              {
                "label": "D",
                "text": "DT"
              }
            ],
            "answer": "D",
            "explanation": "The five data directives are DB for a byte, DW for a word, DD for a doubleword, DQ for a quadword and DT for ten bytes.",
            "difficulty": "Easy",
            "topic": "Defining data types",
            "source": "Lecture 4, defining data types"
          },
          {
            "id": "MCQ-007",
            "question": "If CS = 1000H and IP = 2000H, what is the address of the next instruction executed?",
            "options": [
              {
                "label": "A",
                "text": "3000H"
              },
              {
                "label": "B",
                "text": "12000H"
              },
              {
                "label": "C",
                "text": "10200H"
              },
              {
                "label": "D",
                "text": "1002000H"
              }
            ],
            "answer": "B",
            "explanation": "The physical address is the segment shifted one hex digit, giving 10000H, plus the offset 2000H, which is 12000H.",
            "difficulty": "Medium",
            "topic": "Segment and offset arithmetic",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-008",
            "question": "`Std DD 1,6,5,8,9` begins at offset 2002H. What is the offset of the second value, 6?",
            "options": [
              {
                "label": "A",
                "text": "2003H"
              },
              {
                "label": "B",
                "text": "2004H"
              },
              {
                "label": "C",
                "text": "2006H"
              },
              {
                "label": "D",
                "text": "200AH"
              }
            ],
            "answer": "C",
            "explanation": "Each DD is four bytes, so the first value occupies 2002H to 2005H and the second value begins at 2006H.",
            "difficulty": "Medium",
            "topic": "Defining data types",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-009",
            "question": "AX contains 6521H. After `SUB AL, AH` executes, what does AX contain?",
            "options": [
              {
                "label": "A",
                "text": "65BCH"
              },
              {
                "label": "B",
                "text": "2165H"
              },
              {
                "label": "C",
                "text": "4400H"
              },
              {
                "label": "D",
                "text": "0065H"
              }
            ],
            "answer": "A",
            "explanation": "AH is 65H and AL is 21H. SUB AL,AH computes 21H - 65H = BCH with a borrow, and writes the result into AL, so AX becomes 65BCH while AH keeps its value.",
            "difficulty": "Hard",
            "topic": "Arithmetic and register halves",
            "source": "Lecture 4, the exam program on the Q slide"
          },
          {
            "id": "MCQ-010",
            "question": "A microprocessor uses 6 bits for its operation code. How many different operations can it support?",
            "options": [
              {
                "label": "A",
                "text": "6"
              },
              {
                "label": "B",
                "text": "12"
              },
              {
                "label": "C",
                "text": "64"
              },
              {
                "label": "D",
                "text": "128"
              }
            ],
            "answer": "C",
            "explanation": "Six bits give 2^6, which is 64 different codes, so the system can support 64 operations.",
            "difficulty": "Easy",
            "topic": "Instruction encoding",
            "source": "Lecture 4, the exam program on the Q slide"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An identifier may begin with a digit as long as the rest of the name is valid.",
            "answer": false,
            "correction": "A digit may not be the first character of an identifier; letters, ?, _ and $ may, and @ should be avoided while . may appear but not first.",
            "explanation": "This rule is why $50 and 23AC are invalid data item names on the slide's own question.",
            "difficulty": "Easy",
            "topic": "Identifiers",
            "source": "Lecture 4, which characters an identifier may use"
          },
          {
            "id": "TF-002",
            "statement": "The EQU directive gives a name to a value, and the assembler substitutes that value wherever the name appears.",
            "answer": true,
            "correction": "N/A",
            "explanation": "`Val EQU 5` or `Val=5` makes Val stand for 5 throughout the program, substituted by the assembler rather than stored in memory.",
            "difficulty": "Easy",
            "topic": "EQUATE directives",
            "source": "Lecture 4, EQUATE directives"
          },
          {
            "id": "TF-003",
            "statement": "With PUBLIC combining, segments of the same name are placed at the same start address and their sizes are added.",
            "answer": false,
            "correction": "With PUBLIC combining, segments of the same name are joined end to end. Placing them at the same start address with the largest size is COMMON, and adding their sizes is STACK.",
            "explanation": "The three combine values behave differently: PUBLIC joins end to end, COMMON overlays at the same address, and STACK adds the sizes.",
            "difficulty": "Hard",
            "topic": "Segment directives",
            "source": "Lecture 4, PUBLIC, COMMON and STACK combining"
          },
          {
            "id": "TF-004",
            "statement": "ASSUME tells the assembler which segment register belongs to which segment, and it generates no machine code.",
            "answer": true,
            "correction": "N/A",
            "explanation": "ASSUME is a directive in the form ASSUME SS: stackname, DS: datasegname, CS: codesegname; it informs the assembler and produces nothing in the object code.",
            "difficulty": "Medium",
            "topic": "ASSUME",
            "source": "Lecture 4, ASSUME"
          },
          {
            "id": "TF-005",
            "statement": "A comment on a source line generates no machine code.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Text after a semicolon is a comment for the reader; the assembler ignores it and emits nothing for it.",
            "difficulty": "Easy",
            "topic": "Comments",
            "source": "Lecture 4, comments"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Describe the four fields of an assembly statement line and say which of them produce machine code.",
            "modelAnswer": "A statement line is [identifier] Operation [operand(s)] [; comment]. The identifier is optional and is a name for a data item or a label for an instruction, procedure or segment. The operation is required and is either an instruction, which the assembler translates into machine code, or a directive, which tells the assembler to do something and generates none. The operands give the data or addresses the operation works on. The comment starts with a semicolon and is for the reader only. So only the operation field, when it holds an instruction, produces machine code, together with whatever its operands encode.",
            "keyPoints": [
              "Order: identifier, operation, operands, comment.",
              "Identifier names a data item or labels an instruction.",
              "Operation is an instruction (machine code) or a directive (none).",
              "Comment follows a semicolon and generates nothing."
            ],
            "difficulty": "Easy",
            "topic": "The statement line",
            "source": "Lecture 4, the statement line and its four fields"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the difference between a name and a label, and give the identifier rules.",
            "modelAnswer": "Both are identifiers, which are names applied to items in the program that you expect to reference. A name refers to the address of a data item, as in COUNTER DB 0. A label refers to the address of an instruction, a procedure or a segment, as in B30: ADD BL,25. The rules for the characters are that an identifier may contain letters, digits, ?, _, $, @ and ., but a digit may not be the first character and neither may a period, and @ should be avoided. Reserved words cannot be used as identifiers at all, because the assembler has already claimed them.",
            "keyPoints": [
              "A name addresses data; a label addresses an instruction, procedure or segment.",
              "Letters, digits, ?, _, $, @ and . are allowed.",
              "No digit or period first; @ avoided.",
              "Reserved words are not available as names."
            ],
            "difficulty": "Medium",
            "topic": "Identifiers",
            "source": "Lecture 4, identifiers and which characters an identifier may use"
          },
          {
            "id": "ORAL-003",
            "question": "Explain the SEGMENT directive and the three combine values PUBLIC, COMMON and STACK.",
            "modelAnswer": "A segment is declared with segment-name SEGMENT [align] [combine] ['class'] and closed with segment-name ENDS. The align value decides the boundary the segment starts on, with PARA causing it to begin on a paragraph boundary. The combine value decides how segments of the same name are joined at link time: PUBLIC joins them end to end, COMMON puts them at the same start address and takes the largest size, and STACK adds their sizes together. The class name groups segments of the same kind.",
            "keyPoints": [
              "Form: name SEGMENT [align] [combine] ['class'] and name ENDS.",
              "PARA aligns on a paragraph boundary.",
              "PUBLIC joins end to end, COMMON overlays at the same address, STACK adds sizes.",
              "The class groups segments of a kind."
            ],
            "difficulty": "Hard",
            "topic": "Segment directives",
            "source": "Lecture 4, SEGMENT and ENDS"
          },
          {
            "id": "ORAL-004",
            "question": "Explain the simplified segment directives .MODEL, .STACK, .DATA and .CODE and the defaults they carry.",
            "modelAnswer": "The simplified directives replace the full SEGMENT declarations. .MODEL comes first, before any segment, and states the memory model: Small, Medium, Compact, Large or Huge, which fixes how many code segments and how many data segments the program will use. .STACK then declares the stack segment, with a default size of 1024 bytes, and .DATA and .CODE declare the data and code segments with the default names _DATA and _TEXT, the stack taking the name STACK. .STARTUP and .EXIT generate the program's entry and exit code, so the programmer does not write them out.",
            "keyPoints": [
              ".MODEL comes first and names the memory model.",
              ".STACK defaults to 1024 bytes and the name STACK.",
              ".DATA and .CODE default to _DATA and _TEXT.",
              ".STARTUP and .EXIT generate entry and exit code."
            ],
            "difficulty": "Medium",
            "topic": "Simplified segment directives",
            "source": "Lecture 4, .MODEL, .STACK, .DATA and .CODE"
          },
          {
            "id": "ORAL-005",
            "question": "Explain how DB, DW, DD, DQ and DT define data, and what `?` and DUP do.",
            "modelAnswer": "Data is defined as [name] Dn expression, where the directive fixes how many bytes each value takes: DB one byte, DW a word, DD a doubleword, DQ a quadword and DT ten bytes. A question mark reserves space without giving it a value, so the contents are whatever was already in memory. DUP repeats a definition: n DUP(value) makes n copies of value, and DUPs can be nested, as in 3 DUP(2 DUP(2 DUP('5'))). Character strings go in quotes, where each character contributes its ASCII code.",
            "keyPoints": [
              "DB, DW, DD, DQ, DT give one, two, four, eight and ten bytes.",
              "`?` reserves space with no value.",
              "n DUP(value) makes n copies and may be nested.",
              "Quoted characters store their ASCII codes."
            ],
            "difficulty": "Medium",
            "topic": "Defining data types",
            "source": "Lecture 4, defining data types, DUP and character strings"
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Assembling, Linking, and Executing Programs",
        "demo": false,
        "source": "questions/assembly/lecture-05.md",
        "counts": {
          "mcq": 8,
          "tf": 5,
          "oral": 4,
          "total": 17
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which six phases take a program from source text to a running instruction?",
            "options": [
              {
                "label": "A",
                "text": "Editor, preprocessor, compiler, linker, loader, and the CPU executing each instruction"
              },
              {
                "label": "B",
                "text": "Editor, assembler, debugger, linker, loader, and the operating system"
              },
              {
                "label": "C",
                "text": "Compiler, assembler, debugger, linker, loader, and the BIOS"
              },
              {
                "label": "D",
                "text": "Editor, preprocessor, assembler, debugger, loader, and the CPU"
              }
            ],
            "answer": "A",
            "explanation": "The slide's six phases are the editor, the preprocessor, the compiler (the assembler in this course), the linker, the loader, and then the CPU executing each instruction.",
            "difficulty": "Easy",
            "topic": "Six phases",
            "source": "Lecture 5, six phases"
          },
          {
            "id": "MCQ-002",
            "question": "What does the assembler build during its first pass?",
            "options": [
              {
                "label": "A",
                "text": "The .EXE file"
              },
              {
                "label": "B",
                "text": "The symbol table of names and labels with their relative offsets"
              },
              {
                "label": "C",
                "text": "The map file"
              },
              {
                "label": "D",
                "text": "The program segment prefix"
              }
            ],
            "answer": "B",
            "explanation": "The first pass builds the symbol table, recording the names and labels with the number of bytes each occupies and its start and stop offsets in the segment, and determines how many bytes each instruction takes.",
            "difficulty": "Easy",
            "topic": "The first pass",
            "source": "Lecture 5, the assembler's first pass"
          },
          {
            "id": "MCQ-003",
            "question": "Which file tells you which instructions reference which data items?",
            "options": [
              {
                "label": "A",
                "text": "The .OBJ file"
              },
              {
                "label": "B",
                "text": "The .LIST file"
              },
              {
                "label": "C",
                "text": "The .CRF file"
              },
              {
                "label": "D",
                "text": "The .map file"
              }
            ],
            "answer": "C",
            "explanation": "The cross-reference file, .CRF, records which instructions reference which data items. The .LIST file is for the machine code of each instruction and for error diagnostics, and the .OBJ file is what the linker needs.",
            "difficulty": "Medium",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "MCQ-004",
            "question": "Which of these does the linker do?",
            "options": [
              {
                "label": "A",
                "text": "Translate assembly source into object code"
              },
              {
                "label": "B",
                "text": "Convert .OBJ into .EXE, complete unresolved offsets and combine separately assembled programs"
              },
              {
                "label": "C",
                "text": "Build the program segment prefix"
              },
              {
                "label": "D",
                "text": "Execute each instruction"
              }
            ],
            "answer": "B",
            "explanation": "Linking converts the object file into an executable, initialises the module with the specialized instructions for loading and execution, completes unresolved offsets, and can combine separately assembled programs. Building the PSP is the loader's job.",
            "difficulty": "Easy",
            "topic": "Linking",
            "source": "Lecture 5, linking and the .map file"
          },
          {
            "id": "MCQ-005",
            "question": "What does the loader put into CS and IP?",
            "options": [
              {
                "label": "A",
                "text": "The address of the PSP"
              },
              {
                "label": "B",
                "text": "The program entry point, shown on the map as 0005:0000"
              },
              {
                "label": "C",
                "text": "The stack segment and the stack pointer"
              },
              {
                "label": "D",
                "text": "The start of the data segment twice"
              }
            ],
            "answer": "B",
            "explanation": "The loader sets CS:IP to the program entry point, which the slide's Prog.map prints as 0005:0000. DS and ES receive the PSP address, and SS:SP the stack.",
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "MCQ-006",
            "question": "How large is the program segment prefix, and where does the .EXE go in relation to it?",
            "options": [
              {
                "label": "A",
                "text": "64 bytes, with the .EXE before it"
              },
              {
                "label": "B",
                "text": "256 bytes, with the .EXE stored after it"
              },
              {
                "label": "C",
                "text": "256 bytes, with the .EXE stored inside it"
              },
              {
                "label": "D",
                "text": "1KB, with the .EXE before it"
              }
            ],
            "answer": "B",
            "explanation": "The loader constructs the 256-byte PSP on the available segment and stores the .EXE after it, then loads DS and ES with the PSP's address.",
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "MCQ-007",
            "question": "What does the second pass of the assembler produce?",
            "options": [
              {
                "label": "A",
                "text": "Only the symbol table"
              },
              {
                "label": "B",
                "text": "The complete object code for each instruction, using the symbol table"
              },
              {
                "label": "C",
                "text": "The map file and the entry point"
              },
              {
                "label": "D",
                "text": "The PSP and the segment registers"
              }
            ],
            "answer": "B",
            "explanation": "The second pass reads the source again, uses the symbol table built in the first pass to generate the complete object code for each instruction, and writes the .OBJ, .LIST and .CRF files.",
            "difficulty": "Medium",
            "topic": "The second pass",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "MCQ-008",
            "question": "What does the map file list for each segment?",
            "options": [
              {
                "label": "A",
                "text": "Only its name"
              },
              {
                "label": "B",
                "text": "Its START, STOP and LENGTH with its NAME and CLASS, plus the program entry point"
              },
              {
                "label": "C",
                "text": "The machine code of every instruction"
              },
              {
                "label": "D",
                "text": "The names of the data items and the instructions that use them"
              }
            ],
            "answer": "B",
            "explanation": "Prog.map gives each segment's START, STOP and LENGTH along with its NAME and CLASS, and it prints the program entry point, which is what the loader uses for CS:IP.",
            "difficulty": "Medium",
            "topic": "Linking and the .map file",
            "source": "Lecture 5, linking and the .map file"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The .OBJ file is the assembler's output and is required for linking a program into an EXE.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The object file holds the object code and a header for unresolved offsets, and the linker needs it to produce the .EXE.",
            "difficulty": "Easy",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "TF-002",
            "statement": "Assembling a program means translating the source into object code, calculating the offsets of data and instructions, and creating a header for unresolved offsets.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Those three actions are the lecture's own definition of assembling.",
            "difficulty": "Medium",
            "topic": "Six phases",
            "source": "Lecture 5, six phases"
          },
          {
            "id": "TF-003",
            "statement": "The loader translates the assembly source into object code.",
            "answer": false,
            "correction": "The loader loads an executable into memory for execution: it resolves incomplete offsets, drops the header, builds the PSP and sets the segment registers and CS:IP. Translating source into object code is the assembler's job.",
            "explanation": "Each of the six phases does one job, and the loader is the last of them before the CPU executes the instructions.",
            "difficulty": "Easy",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          },
          {
            "id": "TF-004",
            "statement": "The .LIST file is used for knowing the generated machine code for each instruction and for error diagnostics.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is exactly how the lecture describes the listing file, as distinct from the .CRF file, which shows which instructions reference which data items.",
            "difficulty": "Easy",
            "topic": "The three files",
            "source": "Lecture 5, the assembler's second pass"
          },
          {
            "id": "TF-005",
            "statement": "The linker builds the program segment prefix.",
            "answer": false,
            "correction": "The loader builds the 256-byte program segment prefix. The linker converts the .OBJ file into an .EXE and completes the unresolved offsets.",
            "explanation": "The PSP belongs to loading, which is the phase after linking.",
            "difficulty": "Medium",
            "topic": "Linking",
            "source": "Lecture 5, linking and loading"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Walk through the six phases a program passes through, naming the file each phase produces.",
            "modelAnswer": "The editor writes the source, prog.asm. The preprocessor prepares it, and the compiler, which in this course is the assembler, translates it into object code, prog.obj, with the optional listing prog.lst and cross-reference prog.crf. The linker converts the object file into an executable, prog.exe, and can also produce a library prog.lib and a map prog.map. The loader then loads the executable into memory, builds the PSP, drops the header and sets the registers so that execution can begin. Finally the CPU executes each instruction.",
            "keyPoints": [
              "Editor produces prog.asm.",
              "Assembler produces prog.obj, with optional .lst and .crf.",
              "Linker produces prog.exe, with optional .lib and .map.",
              "Loader loads and sets up; the CPU executes."
            ],
            "difficulty": "Easy",
            "topic": "Six phases",
            "source": "Lecture 5, six phases and the file flow"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the two passes of the assembler and why two are needed.",
            "modelAnswer": "On the first pass the assembler reads the source and builds the symbol table: every name and label with the number of bytes it occupies and its start and stop offsets within the segment, and it works out how many bytes each instruction will take. On the second pass it reads the source again and uses that table to generate the complete object code for each instruction, writing the .OBJ file for the linker, the .LIST file with the machine code and any errors, and the .CRF file showing which instructions reference which data items. Two passes are needed because a forward reference names something whose address is not yet known when the line is first read; the first pass records the name and the second fills in the address once every offset is settled.",
            "keyPoints": [
              "First pass builds the symbol table and the instruction sizes.",
              "Second pass generates object code from the table.",
              "Three files: .OBJ, .LIST, .CRF.",
              "Forward references need the second pass."
            ],
            "difficulty": "Medium",
            "topic": "The two passes",
            "source": "Lecture 5, the first and second passes"
          },
          {
            "id": "ORAL-003",
            "question": "What does the linker do, and what does its map file tell you?",
            "modelAnswer": "The linker converts the .OBJ file into an .EXE, initialises the module with the specialized instructions needed for loading and execution, completes the unresolved offsets left in the object file, and combines separately assembled programs into one executable. Its map file, Prog.map, lists each segment with its NAME and CLASS and its START, STOP and LENGTH addresses, and it prints the program entry point, the segment and offset the loader will put into CS:IP.",
            "keyPoints": [
              ".OBJ to .EXE.",
              "Adds the specialized loading instructions.",
              "Completes unresolved offsets and combines modules.",
              "The map lists START, STOP, LENGTH, NAME, CLASS and the entry point."
            ],
            "difficulty": "Medium",
            "topic": "Linking",
            "source": "Lecture 5, linking and the .map file"
          },
          {
            "id": "ORAL-004",
            "question": "What does the loader do to a program before the first instruction runs?",
            "modelAnswer": "The loader loads the executable into memory and resolves any incomplete offsets, then drops the header that the linker left at the start of the file. It builds the 256-byte program segment prefix on the available segment, stores the .EXE after it, and loads DS and ES with the PSP's address. It sets CS:IP to the program entry point, which the map file shows as 0005:0000, and SS:SP to the stack. When all of that is done the program's first instruction is ready to execute.",
            "keyPoints": [
              "Loads and resolves incomplete offsets.",
              "Drops the header.",
              "Builds the 256-byte PSP, stores the .EXE after it, puts its address in DS and ES.",
              "Sets CS:IP to the entry point and SS:SP to the stack."
            ],
            "difficulty": "Medium",
            "topic": "Loading and executing",
            "source": "Lecture 5, loading and executing: the PSP"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "Data Transfer Instructions and Addressing Modes",
        "demo": false,
        "source": "questions/assembly/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What is the form of the MOV instruction, and what does it move?",
            "options": [
              {
                "label": "A",
                "text": "`MOV R/M, R/M/I`, moving data from the address of the second operand to the address of the first"
              },
              {
                "label": "B",
                "text": "`MOV R, M`, moving only from memory to a register"
              },
              {
                "label": "C",
                "text": "`MOV M, M`, moving from memory to memory"
              },
              {
                "label": "D",
                "text": "`MOV I, R`, moving an immediate into a register only"
              }
            ],
            "answer": "A",
            "explanation": "MOV takes a register or memory destination and a register, memory or immediate source, and copies the data from the source's address to the destination's address.",
            "difficulty": "Easy",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the MOV instruction and the size rule"
          },
          {
            "id": "MCQ-002",
            "question": "Which combination of operands does the assembler refuse?",
            "options": [
              {
                "label": "A",
                "text": "Register to register"
              },
              {
                "label": "B",
                "text": "Immediate to register"
              },
              {
                "label": "C",
                "text": "Memory to memory"
              },
              {
                "label": "D",
                "text": "Register to memory"
              }
            ],
            "answer": "C",
            "explanation": "The two operands of MOV must agree in size, and memory to memory is not allowed: at least one operand must be a register or an immediate. MOVS and CMPS are the only instructions that work with two memory operands.",
            "difficulty": "Easy",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the size rule"
          },
          {
            "id": "MCQ-003",
            "question": "What does LEA do?",
            "options": [
              {
                "label": "A",
                "text": "It loads the data stored at a memory address"
              },
              {
                "label": "B",
                "text": "It loads the offset address of a memory operand into a register"
              },
              {
                "label": "C",
                "text": "It exchanges two operands"
              },
              {
                "label": "D",
                "text": "It loads a segment register"
              }
            ],
            "answer": "B",
            "explanation": "LEA, `LEA R, M`, puts the offset address of the memory operand into a register instead of the data at that address. The assembler operator OFFSET does the same thing in a MOV.",
            "difficulty": "Medium",
            "topic": "LEA",
            "source": "Lecture 6, LEA"
          },
          {
            "id": "MCQ-004",
            "question": "Which flags do INC and DEC affect?",
            "options": [
              {
                "label": "A",
                "text": "OF, SF and ZF"
              },
              {
                "label": "B",
                "text": "AF, CF, PF, OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "Only ZF"
              },
              {
                "label": "D",
                "text": "Only CF"
              }
            ],
            "answer": "A",
            "explanation": "INC and DEC change the operand by 1 and affect OF, SF and ZF, which is why DEC combined with JNZ makes the countdown loop. The six-flag list belongs to ADD and SUB.",
            "difficulty": "Medium",
            "topic": "INC and DEC",
            "source": "Lecture 6, INC and DEC"
          },
          {
            "id": "MCQ-005",
            "question": "`DIV` is given a byte operand. Where do the two results go?",
            "options": [
              {
                "label": "A",
                "text": "Quotient in AL, remainder in AH"
              },
              {
                "label": "B",
                "text": "Quotient in AX, remainder in DX"
              },
              {
                "label": "C",
                "text": "Quotient in AH, remainder in AL"
              },
              {
                "label": "D",
                "text": "Quotient in DX, remainder in AX"
              }
            ],
            "answer": "A",
            "explanation": "DIV is unsigned. With a byte operand, AX is divided by the operand, the quotient goes to AL and the remainder to AH. With a word operand, the quotient goes to AX and the remainder to DX.",
            "difficulty": "Medium",
            "topic": "Arithmetic instructions",
            "source": "Lecture 6, the arithmetic instructions"
          },
          {
            "id": "MCQ-006",
            "question": "What does the INT instruction save on the stack?",
            "options": [
              {
                "label": "A",
                "text": "Only IP"
              },
              {
                "label": "B",
                "text": "The flags, then CS and IP"
              },
              {
                "label": "C",
                "text": "AX, BX, CX and DX"
              },
              {
                "label": "D",
                "text": "The segment registers only"
              }
            ],
            "answer": "B",
            "explanation": "INT pushes the flags, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine. IRET pops those registers back and returns to the instruction after the INT.",
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 6, the INT instruction"
          },
          {
            "id": "MCQ-007",
            "question": "Which registers may hold an address in indirect memory addressing, and which segment does BP use by default?",
            "options": [
              {
                "label": "A",
                "text": "BX, BP, DI, SI; BP uses SS"
              },
              {
                "label": "B",
                "text": "AX, BX, CX, DX; BP uses DS"
              },
              {
                "label": "C",
                "text": "BX, CX, DX, SI; BP uses ES"
              },
              {
                "label": "D",
                "text": "BX, BP, DI, SI; BP uses DS"
              }
            ],
            "answer": "A",
            "explanation": "Indirect addressing brackets one of BX, BP, DI or SI. The segment pairing follows the register: BX, SI and DI use DS, while BP uses SS.",
            "difficulty": "Medium",
            "topic": "Indirect memory addressing",
            "source": "Lecture 6, indirect memory addressing"
          },
          {
            "id": "MCQ-008",
            "question": "What is the segment override prefix for ES, and where does it go?",
            "options": [
              {
                "label": "A",
                "text": "26H, inserted immediately before the instruction"
              },
              {
                "label": "B",
                "text": "2EH, inserted after the instruction"
              },
              {
                "label": "C",
                "text": "26H, inserted at the end of the segment"
              },
              {
                "label": "D",
                "text": "36H, placed in a register first"
              }
            ],
            "answer": "A",
            "explanation": "The override is a one-byte prefix, 26H for ES, that the assembler inserts immediately before the instruction so it uses that segment instead of the default. It is written in source as ES: [BX].",
            "difficulty": "Hard",
            "topic": "The segment override prefix",
            "source": "Lecture 6, the segment override prefix"
          },
          {
            "id": "MCQ-009",
            "question": "What is the difference between a NEAR address and a FAR address?",
            "options": [
              {
                "label": "A",
                "text": "NEAR is a 16-bit offset that assumes DS for data and CS for instructions; FAR is segment:offset and can reach another segment"
              },
              {
                "label": "B",
                "text": "NEAR is segment:offset; FAR is an offset only"
              },
              {
                "label": "C",
                "text": "NEAR can reach any segment; FAR only the current one"
              },
              {
                "label": "D",
                "text": "There is no difference in the 8086"
              }
            ],
            "answer": "A",
            "explanation": "A NEAR address is only the 16-bit offset, so the instruction assumes DS for data and CS for instructions. A FAR address carries both a segment and an offset and can therefore reach another segment.",
            "difficulty": "Medium",
            "topic": "NEAR and FAR addresses",
            "source": "Lecture 6, NEAR and FAR addresses"
          },
          {
            "id": "MCQ-010",
            "question": "`Byte_TABEL[2]` and `Byte_TABEL+2` are written in source. How does the assembler treat them, and what does the 2 count?",
            "options": [
              {
                "label": "A",
                "text": "As different expressions; the 2 counts entries"
              },
              {
                "label": "B",
                "text": "As the same expression; the 2 counts bytes"
              },
              {
                "label": "C",
                "text": "As different expressions; the 2 counts words"
              },
              {
                "label": "D",
                "text": "As the same expression; the 2 counts bits"
              }
            ],
            "answer": "B",
            "explanation": "Direct-offset addressing writes a named address plus a constant, and the assembler treats the bracketed and added forms as the same expression. The offset counts bytes, not entries.",
            "difficulty": "Medium",
            "topic": "Direct-offset addressing",
            "source": "Lecture 6, direct-offset addressing"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "XCHG allows both of its operands to be memory locations.",
            "answer": false,
            "correction": "XCHG swaps the contents of its two operands, but only one of them may be memory; the other must be a register.",
            "explanation": "The same restriction that stops MOV from moving memory to memory applies to XCHG.",
            "difficulty": "Easy",
            "topic": "XCHG",
            "source": "Lecture 6, XCHG"
          },
          {
            "id": "TF-002",
            "statement": "In register addressing, both operands are registers, and the slide calls it the fastest type of operation because there is no reference to memory.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Register addressing is the (R,R) mode, and with no memory access the operation completes fastest.",
            "difficulty": "Easy",
            "topic": "Register addressing",
            "source": "Lecture 6, register addressing"
          },
          {
            "id": "TF-003",
            "statement": "In immediate addressing, the first operand defines the length of the data.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The second operand is the constant held in the instruction, and the destination, which is the first operand, settles whether one byte or two are involved.",
            "difficulty": "Medium",
            "topic": "Immediate addressing",
            "source": "Lecture 6, immediate addressing"
          },
          {
            "id": "TF-004",
            "statement": "Base-index addressing adds two of BX, BP, DI and SI to each other, as in [BX+SI].",
            "answer": true,
            "correction": "N/A",
            "explanation": "Base-index addressing combines two of those four registers, and adding a displacement as well, as in [BX+SI+10], makes it base-index with displacement.",
            "difficulty": "Easy",
            "topic": "Base-index addressing",
            "source": "Lecture 6, base-index addressing"
          },
          {
            "id": "TF-005",
            "statement": "MOVSX and MOVZX are original 8086 instructions for moving between sizes.",
            "answer": false,
            "correction": "MOVSX and MOVZX were introduced with the 80386 and later processors; they solve the size problem by copying a smaller operand into a larger one and filling the new high bits.",
            "explanation": "On the 8086 the two operands of MOV must agree in size, so a move between sizes needs a separate step.",
            "difficulty": "Medium",
            "topic": "MOVSX and MOVZX",
            "source": "Lecture 6, MOVSX and MOVZX"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "State the size rule for MOV and explain how MOVSX and MOVZX deal with it.",
            "modelAnswer": "The two operands of MOV must agree in size, and memory to memory is not allowed, so one operand is a register or an immediate. That rule means a byte cannot be moved directly into a word register. MOVSX and MOVZX, added with the 80386 and later, solve this: both copy a smaller operand into a larger one, and MOVSX fills the new high bits with copies of the sign bit so the value keeps its sign, while MOVZX fills them with zeros so the value is treated as unsigned.",
            "keyPoints": [
              "MOV operands must match in size; no memory to memory.",
              "MOVSX and MOVZX move a smaller operand into a larger one.",
              "MOVSX sign-extends; MOVZX zero-extends.",
              "They exist from the 80386 onward."
            ],
            "difficulty": "Medium",
            "topic": "The MOV instruction",
            "source": "Lecture 6, the size rule and MOVSX/MOVZX"
          },
          {
            "id": "ORAL-002",
            "question": "Explain LEA and OFFSET, and why loading an address rather than data matters.",
            "modelAnswer": "LEA, `LEA R, M`, loads the offset address of a memory operand into a register instead of loading the data stored there. The assembler operator OFFSET does the same thing inside a MOV, as in `MOV BX,OFFSET DATA`. Loading an address rather than data is what makes indirect addressing and loops possible: once a register holds the address of a table entry, the program can use that register to reach the data, change the register to move along the table, and repeat. Only BX, DI and SI are used this way with LEA in the lecture's examples.",
            "keyPoints": [
              "LEA puts an offset address into a register.",
              "OFFSET is the assembler operator that returns a label's offset.",
              "The address, not the data, is what indirect addressing and loops need.",
              "BX, DI and SI are the registers used."
            ],
            "difficulty": "Medium",
            "topic": "LEA",
            "source": "Lecture 6, LEA"
          },
          {
            "id": "ORAL-003",
            "question": "Name the addressing modes of the 8086 as the lecture presents them and give one example of each.",
            "modelAnswer": "Register addressing has both operands as registers, as in MOV AX,BX. Immediate addressing has a constant in the instruction, as in MOV AL,25. Direct memory addressing names a memory location, as in MOV AL,[1234H]. Direct-offset addressing adds a constant to a name, as in Byte_TABEL[2] or Byte_TABEL+2. Indirect memory addressing puts the address in a register, as in [BX]. Base displacement addressing adds a displacement to one base register, as in [BX+2] or [DI+12]. Base-index addressing adds two registers, as in [BX+SI], and with a displacement as in [BX+SI+10] it is base-index with displacement.",
            "keyPoints": [
              "Register: both operands registers.",
              "Immediate: a constant in the instruction.",
              "Direct: a named address.",
              "Direct-offset: name plus constant, counted in bytes.",
              "Indirect: address in BX, BP, DI or SI.",
              "Base displacement and base index, with and without a displacement."
            ],
            "difficulty": "Medium",
            "topic": "Addressing modes",
            "source": "Lecture 6, the addressing mode sections"
          },
          {
            "id": "ORAL-004",
            "question": "Explain the INT instruction and its return.",
            "modelAnswer": "INT performs a program interrupt. It pushes the flags onto the stack, clears the interrupt and trap flags, then pushes CS and IP, and transfers control to the routine that handles that interrupt number. The routine does its work and returns with IRET, which pops IP, CS and the flags back, restoring the interrupted program so it continues at the instruction after the INT. In this lecture the three programs use INT to print characters, to read a character from the keyboard, and to exit to DOS.",
            "keyPoints": [
              "INT pushes the flags, clears IF and TF, then pushes CS and IP.",
              "Control goes to the interrupt routine.",
              "IRET pops IP, CS and the flags.",
              "Execution resumes after the INT."
            ],
            "difficulty": "Medium",
            "topic": "The INT instruction",
            "source": "Lecture 6, the INT instruction"
          },
          {
            "id": "ORAL-005",
            "question": "How does the processor choose the segment for a memory operand, and how can that choice be changed?",
            "modelAnswer": "In the register-based addressing modes the segment is fixed by the register used: BX, SI and DI pair with DS, and BP pairs with SS. In direct memory addressing the operand names the address and DS is used. A NEAR address is only an offset and so follows the same rules, while a FAR address carries its own segment. To use a different segment for one instruction, the programmer writes a segment override such as ES: [BX], and the assembler inserts the one-byte prefix 26H immediately before the instruction.",
            "keyPoints": [
              "BX, SI and DI use DS; BP uses SS.",
              "Direct memory addressing uses DS.",
              "NEAR is an offset and follows the defaults; FAR carries its segment.",
              "The override prefix, 26H for ES, is inserted before the instruction."
            ],
            "difficulty": "Hard",
            "topic": "Segment override prefix",
            "source": "Lecture 6, the segment override prefix"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Short, Near and Far Jumps, Loops and Procedures",
        "demo": false,
        "source": "questions/assembly/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "A short address in a jump instruction is one byte. What distance can it reach?",
            "options": [
              {
                "label": "A",
                "text": "128 (80H) to 127 (7FH), inside the same segment"
              },
              {
                "label": "B",
                "text": "32768 to 32767, inside the same segment"
              },
              {
                "label": "C",
                "text": "Anywhere in another segment"
              },
              {
                "label": "D",
                "text": "0 to 255 bytes forward only"
              }
            ],
            "answer": "A",
            "explanation": "A short address is one byte and its range is -128 to 127, written 80H to 7FH in two's complement, and it stays inside the current segment.",
            "difficulty": "Easy",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses"
          },
          {
            "id": "MCQ-002",
            "question": "Which instruction is available in short form only, with no near or far form?",
            "options": [
              {
                "label": "A",
                "text": "JMP"
              },
              {
                "label": "B",
                "text": "Jnnn"
              },
              {
                "label": "C",
                "text": "LOOP"
              },
              {
                "label": "D",
                "text": "CALL"
              }
            ],
            "answer": "C",
            "explanation": "The slide's table gives LOOP short only. JMP can be short, near or far; a conditional jump can be short or near from the 386 on but never far; CALL can be near or far but never short.",
            "difficulty": "Medium",
            "topic": "Which instruction can reach how far",
            "source": "Lecture 7, which instruction can reach how far"
          },
          {
            "id": "MCQ-003",
            "question": "What does LOOP do?",
            "options": [
              {
                "label": "A",
                "text": "It decrements CX and jumps back while CX is not zero"
              },
              {
                "label": "B",
                "text": "It increments CX and jumps while CX is not zero"
              },
              {
                "label": "C",
                "text": "It tests ZF and jumps if it is set"
              },
              {
                "label": "D",
                "text": "It compares two operands and stores the difference"
              }
            ],
            "answer": "A",
            "explanation": "LOOP decrements CX implicitly and jumps back to its target while CX is not zero, which makes it the counted loop of the processor.",
            "difficulty": "Easy",
            "topic": "LOOP",
            "source": "Lecture 7, LOOP and its two conditional variants"
          },
          {
            "id": "MCQ-004",
            "question": "What does LOOPNE (LOOPNZ) test in addition to CX?",
            "options": [
              {
                "label": "A",
                "text": "That ZF = 1"
              },
              {
                "label": "B",
                "text": "That ZF = 0"
              },
              {
                "label": "C",
                "text": "That CF = 1"
              },
              {
                "label": "D",
                "text": "That SF = 0"
              }
            ],
            "answer": "B",
            "explanation": "LOOPNZ/LOOPNE loops while CX > 0 and ZF = 0. Its counterpart LOOPZ/LOOPE loops while CX > 0 and ZF = 1.",
            "difficulty": "Medium",
            "topic": "LOOP variants",
            "source": "Lecture 7, LOOP and its two conditional variants"
          },
          {
            "id": "MCQ-005",
            "question": "What does CMP do with its result?",
            "options": [
              {
                "label": "A",
                "text": "It stores the difference in the first operand"
              },
              {
                "label": "B",
                "text": "It stores the difference in the second operand"
              },
              {
                "label": "C",
                "text": "It stores nothing; it only sets the flags"
              },
              {
                "label": "D",
                "text": "It stores the result in AX"
              }
            ],
            "answer": "C",
            "explanation": "CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing. The conditional jumps read those flags afterwards.",
            "difficulty": "Easy",
            "topic": "CMP",
            "source": "Lecture 7, CMP"
          },
          {
            "id": "MCQ-006",
            "question": "After CMP, which jump tests for unsigned \"above\"?",
            "options": [
              {
                "label": "A",
                "text": "JA / JNBE, which needs CF = 0 and ZF = 0"
              },
              {
                "label": "B",
                "text": "JG / JNLE, which needs OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "JB / JNAE, which needs CF = 1"
              },
              {
                "label": "D",
                "text": "JLE / JNG, which needs OF, SF and ZF"
              }
            ],
            "answer": "A",
            "explanation": "The unsigned words are above and below: JA/JNBE jumps when CF and ZF are both clear, which means the first operand was above the second. JG and JL belong to signed comparisons.",
            "difficulty": "Medium",
            "topic": "Conditional jumps on unsigned data",
            "source": "Lecture 7, conditional jumps on unsigned data"
          },
          {
            "id": "MCQ-007",
            "question": "Which flags does JG (JNLE) test?",
            "options": [
              {
                "label": "A",
                "text": "CF and ZF"
              },
              {
                "label": "B",
                "text": "OF, SF and ZF"
              },
              {
                "label": "C",
                "text": "SF only"
              },
              {
                "label": "D",
                "text": "No flags at all"
              }
            ],
            "answer": "B",
            "explanation": "The signed jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three again.",
            "difficulty": "Medium",
            "topic": "Conditional jumps on signed data",
            "source": "Lecture 7, conditional jumps on signed data"
          },
          {
            "id": "MCQ-008",
            "question": "Which flag does JCXZ test?",
            "options": [
              {
                "label": "A",
                "text": "CF"
              },
              {
                "label": "B",
                "text": "ZF"
              },
              {
                "label": "C",
                "text": "SF"
              },
              {
                "label": "D",
                "text": "None; it tests CX itself"
              }
            ],
            "answer": "D",
            "explanation": "JCXZ is the odd one in the special tests: it jumps when CX is zero, so it needs no flag at all. The others test CF, OF, PF or SF.",
            "difficulty": "Medium",
            "topic": "Special arithmetic tests",
            "source": "Lecture 7, the special arithmetic tests"
          },
          {
            "id": "MCQ-009",
            "question": "What does CALL save, and what does RET do with it?",
            "options": [
              {
                "label": "A",
                "text": "CALL saves the flags; RET restores them"
              },
              {
                "label": "B",
                "text": "CALL saves the address of the next instruction on the stack; RET pops it and returns there"
              },
              {
                "label": "C",
                "text": "CALL saves the arguments; RET discards them"
              },
              {
                "label": "D",
                "text": "CALL saves BP; RET restores BP"
              }
            ],
            "answer": "B",
            "explanation": "CALL transfers control to the procedure and pushes the address of the instruction after the CALL. RET pops that address and returns, so nested calls return in the reverse order they were made.",
            "difficulty": "Easy",
            "topic": "CALL and RET",
            "source": "Lecture 7, CALL and RET"
          },
          {
            "id": "MCQ-010",
            "question": "After the standard prologue `PUSH BP` and `MOV BP,SP`, where is the return address?",
            "options": [
              {
                "label": "A",
                "text": "At BP"
              },
              {
                "label": "B",
                "text": "At BP+2"
              },
              {
                "label": "C",
                "text": "At BP+4"
              },
              {
                "label": "D",
                "text": "At BP+6"
              }
            ],
            "answer": "B",
            "explanation": "The saved BP is at BP, the return address at BP+2, and the arguments begin at BP+4 and above, which is why the by-value example reads [BP+6] and [BP+4].",
            "difficulty": "Medium",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "A near address is two bytes and can reach another segment.",
            "answer": false,
            "correction": "A near address is two bytes, -32768 to 32767, but it stays inside the current segment. It is the far address, four bytes, that can reach another segment.",
            "explanation": "Short and near both remain in the segment and differ only in the distance they can encode; only far carries a segment.",
            "difficulty": "Easy",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses"
          },
          {
            "id": "TF-002",
            "statement": "A jump to a label that appears above it in the source goes backward and can be encoded on the first pass.",
            "answer": true,
            "correction": "N/A",
            "explanation": "A backward jump refers to a label the assembler has already seen, so the distance is known immediately. A forward jump needs the second pass to fill the distance in.",
            "difficulty": "Medium",
            "topic": "Backward and forward jumps",
            "source": "Lecture 7, backward and forward jumps"
          },
          {
            "id": "TF-003",
            "statement": "CMP can be used to compare character strings directly.",
            "answer": false,
            "correction": "CMP compares numeric data only; CMPS is the instruction for comparing strings.",
            "explanation": "The slide states both halves of the rule: only compare numeric data, and use CMPS for string comparing.",
            "difficulty": "Easy",
            "topic": "CMP",
            "source": "Lecture 7, CMP"
          },
          {
            "id": "TF-004",
            "statement": "A procedure that passes its arguments on the stack and returns with `RET 4` discards four bytes of arguments as it returns.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The optional immediate on RET is added to SP after the return address is popped, which removes the pushed arguments and restores the caller's stack.",
            "difficulty": "Medium",
            "topic": "CALL and RET",
            "source": "Lecture 7, CALL and RET"
          },
          {
            "id": "TF-005",
            "statement": "Passing a parameter by reference gives the procedure the data itself, so it works on a copy.",
            "answer": false,
            "correction": "Passing by reference gives the procedure the addresses of the data, with LEA or PUSH OFFSET, so it can read and change the original through indirect addressing. Giving the data itself is passing by value.",
            "explanation": "The lecture contrasts the two: by value sends a copy, by reference sends the address.",
            "difficulty": "Easy",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value and by reference"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the three address sizes in a jump instruction and which instructions may use each.",
            "modelAnswer": "A short address is one byte and reaches -128 to 127, staying in the segment. A near address is two bytes and reaches -32768 to 32767, also inside the segment. A far address is four bytes and carries a segment and an offset, so it can reach another segment. The instructions differ in what they may use: JMP can be short, near or far; a conditional jump can be short, or near from the 386 onward, but never far; LOOP is short only; and CALL can be near or far but never short.",
            "keyPoints": [
              "Short: one byte, -128 to 127, same segment.",
              "Near: two bytes, -32768 to 32767, same segment.",
              "Far: four bytes, segment:offset, another segment.",
              "JMP all three, Jnnn short or near, LOOP short only, CALL near or far."
            ],
            "difficulty": "Medium",
            "topic": "Short, near and far addresses",
            "source": "Lecture 7, short, near and far addresses and the reach table"
          },
          {
            "id": "ORAL-002",
            "question": "Explain CMP and how the conditional jumps use its flags, for unsigned and for signed data.",
            "modelAnswer": "CMP subtracts the second operand from the first, sets AF, CF, OF, PF, SF and ZF, and stores nothing, so the operands are unchanged. The conditional jumps then read those flags. For unsigned data the words are above and below: JA/JNBE needs CF and ZF clear, JAE/JNB and JB/JNAE test CF, and JBE/JNA tests the flags that follow from the subtraction. For signed data the words are greater and less, and the jumps use OF, SF and ZF: JG/JNLE tests all three, JGE/JNL and JL/JNGE test OF and SF, and JLE/JNG tests all three. Equality is ZF in both worlds, which is why JE and JNE appear in both tables.",
            "keyPoints": [
              "CMP subtracts and stores nothing, setting six flags.",
              "Unsigned: JA, JAE, JB, JBE with CF and ZF.",
              "Signed: JG, JGE, JL, JLE with OF, SF and ZF.",
              "JE and JNE test ZF and serve both."
            ],
            "difficulty": "Hard",
            "topic": "CMP and conditional jumps",
            "source": "Lecture 7, CMP and the two jump tables"
          },
          {
            "id": "ORAL-003",
            "question": "Explain what happens on the stack when one procedure calls another, using the lecture's nested-call program.",
            "modelAnswer": "The main program calls B10, so CALL pushes the address of the instruction after it, 0003, and jumps to B10. B10 calls C10, so its CALL pushes the address of its own next instruction, 000B, and jumps to C10. C10 returns first, and its RET pops 000B, so control comes back into B10 at the instruction after its CALL. B10's RET then pops 0003, returning to the main program. The stack therefore holds the return addresses in the order they were pushed and releases them in the reverse order, which is why the two RETs restore the calls correctly. With the stack starting at SP = 0040H, the first push moves SP to 003EH.",
            "keyPoints": [
              "CALL pushes the address of the next instruction.",
              "Nested calls push their return addresses in order.",
              "RET pops in the reverse order, so C10 returns to B10 and B10 to main.",
              "SP moves down by two for each push."
            ],
            "difficulty": "Hard",
            "topic": "CALL and the stack",
            "source": "Lecture 7, the nested-call program and the stack"
          },
          {
            "id": "ORAL-004",
            "question": "Explain passing parameters by value and by reference, in registers and on the stack.",
            "modelAnswer": "Passing by value gives the procedure the data itself, so it works on a copy. In registers that means loading the values into registers, as in MOV AX,MULTIPLICAND and MOV BX,MULTIPLIER, then calling the procedure. On the stack it means PUSH MULTIPLICAND and PUSH MULTIPLIER before the call, and the procedure sets up a frame with PUSH BP and MOV BP,SP so that it can read them at BP+6 and BP+4. Passing by reference gives the procedure the addresses instead: in registers with LEA BX,MULTIPLICAND and LEA SI,MULTIPLIER, or on the stack with PUSH OFFSET, after which the procedure loads the addresses into registers and reads through them. By reference lets the procedure change the caller's data; by value cannot.",
            "keyPoints": [
              "By value sends a copy, in registers or pushed on the stack.",
              "The frame makes the pushed arguments reachable at BP+4 and above.",
              "By reference sends addresses, with LEA or PUSH OFFSET.",
              "Only by reference can change the original data."
            ],
            "difficulty": "Medium",
            "topic": "Passing parameters",
            "source": "Lecture 7, passing parameters by value and by reference"
          },
          {
            "id": "ORAL-005",
            "question": "What is the standard prologue and epilogue for a called procedure, and what does it protect?",
            "modelAnswer": "The standard practice begins with PUSH BP and MOV BP,SP, which saves the caller's frame pointer and establishes a new frame for this procedure. Then PUSHF and PUSHA save the flags and the eight general registers, and at the end POPA and POPF restore them, followed by POP BP and RET. Saving the registers and flags means the procedure can use them freely without changing what the caller had, so the caller sees nothing of the procedure's work except its result.",
            "keyPoints": [
              "PUSH BP and MOV BP,SP set up the frame.",
              "PUSHF and PUSHA save flags and registers.",
              "POPA, POPF and POP BP restore them before RET.",
              "The caller's registers and flags come back unchanged."
            ],
            "difficulty": "Medium",
            "topic": "A common practice",
            "source": "Lecture 7, a common practice for a called procedure"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Machine Language: How Instructions Become Bytes",
        "demo": false,
        "source": "questions/assembly/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 4,
          "total": 19
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What are the four fields of a 16-bit mode instruction, in order?",
            "options": [
              {
                "label": "A",
                "text": "Opcode, MOD-REG-R/M, displacement, immediate"
              },
              {
                "label": "B",
                "text": "Opcode, displacement, immediate, MOD-REG-R/M"
              },
              {
                "label": "C",
                "text": "Immediate, displacement, opcode, MOD-REG-R/M"
              },
              {
                "label": "D",
                "text": "MOD-REG-R/M, opcode, immediate, displacement"
              }
            ],
            "answer": "A",
            "explanation": "The slide's Figure 4-1(a) gives opcode (1-2 bytes), MOD-REG-R/M (0-1 byte), displacement (0-1 byte) and immediate (0-2 bytes), in that order. A field that is not needed is left out.",
            "difficulty": "Easy",
            "topic": "The instruction format",
            "source": "Lecture 8, the 16-bit instruction format"
          },
          {
            "id": "MCQ-002",
            "question": "What does D = 1 mean in an instruction's opcode byte?",
            "options": [
              {
                "label": "A",
                "text": "The data flows to REG from R/M"
              },
              {
                "label": "B",
                "text": "The data flows from REG to R/M"
              },
              {
                "label": "C",
                "text": "A word moves"
              },
              {
                "label": "D",
                "text": "A byte moves"
              }
            ],
            "answer": "A",
            "explanation": "D is the direction bit: D = 1 means the data flows to REG from R/M, and D = 0 means it flows from REG to R/M. W is the separate size bit, 1 for word and above, 0 for a byte.",
            "difficulty": "Easy",
            "topic": "The D and W bits",
            "source": "Lecture 8, the D and W bits"
          },
          {
            "id": "MCQ-003",
            "question": "What does MOD = 01 mean in the MOD-REG-R/M byte?",
            "options": [
              {
                "label": "A",
                "text": "No displacement"
              },
              {
                "label": "B",
                "text": "An 8-bit sign-extended displacement follows"
              },
              {
                "label": "C",
                "text": "A 16-bit signed displacement follows"
              },
              {
                "label": "D",
                "text": "R/M is a register"
              }
            ],
            "answer": "B",
            "explanation": "Table 4-1 gives 00 as no displacement, 01 as an 8-bit sign-extended displacement, 10 as a 16-bit signed displacement, and 11 as R/M being a register.",
            "difficulty": "Easy",
            "topic": "The MOD field",
            "source": "Lecture 8, Table 4-1"
          },
          {
            "id": "MCQ-004",
            "question": "With MOD = 11, which register does the R/M code 101 name when W = 1?",
            "options": [
              {
                "label": "A",
                "text": "CH"
              },
              {
                "label": "B",
                "text": "BP"
              },
              {
                "label": "C",
                "text": "DI"
              },
              {
                "label": "D",
                "text": "SI"
              }
            ],
            "answer": "B",
            "explanation": "Table 4-3 gives 101 as CH with W = 0 and BP with W = 1. With MOD = 11 the R/M field is read from that table rather than from the memory modes of Table 4-4.",
            "difficulty": "Medium",
            "topic": "The REG and R/M codes",
            "source": "Lecture 8, Table 4-3"
          },
          {
            "id": "MCQ-005",
            "question": "What is MOV BP,SP encoded as?",
            "options": [
              {
                "label": "A",
                "text": "8BEC"
              },
              {
                "label": "B",
                "text": "8AC3"
              },
              {
                "label": "C",
                "text": "8CCB"
              },
              {
                "label": "D",
                "text": "885600"
              }
            ],
            "answer": "A",
            "explanation": "The opcode byte is 10001011, the MOV bits with D = 1 and W = 1, which is 8BH. The second byte is MOD = 11, REG = 101 for BP and R/M = 100 for SP, which is ECH.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV BP,SP"
          },
          {
            "id": "MCQ-006",
            "question": "What is MOV AL,BL encoded as?",
            "options": [
              {
                "label": "A",
                "text": "8BEC"
              },
              {
                "label": "B",
                "text": "8AC3"
              },
              {
                "label": "C",
                "text": "8A15"
              },
              {
                "label": "D",
                "text": "8CCB"
              }
            ],
            "answer": "B",
            "explanation": "The data flows from BL into AL, so D = 0, and both are bytes, so W = 0, giving the opcode byte 10001010, which is 8AH. The second byte is 11 011 000, MOD = 11, REG = BL, R/M = AL, which is C3H.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV AL,BL"
          },
          {
            "id": "MCQ-007",
            "question": "MOV DL,[DI] is 8A15 and MOV DL,[DI+1] is 8A5501. What makes the second one a byte longer?",
            "options": [
              {
                "label": "A",
                "text": "The opcode changed"
              },
              {
                "label": "B",
                "text": "MOD went from 00 to 01, so a one-byte displacement follows"
              },
              {
                "label": "C",
                "text": "W changed from 0 to 1"
              },
              {
                "label": "D",
                "text": "The REG field changed"
              }
            ],
            "answer": "B",
            "explanation": "The opcode byte and the REG and R/M fields are the same in both. The second byte differs only in MOD: 00 means no displacement, 01 means an 8-bit sign-extended displacement follows, which is the extra byte 01.",
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV DL,[DI] and MOV DL,[DI+1]"
          },
          {
            "id": "MCQ-008",
            "question": "What is MOV AX,F000H encoded as, and which template does it use?",
            "options": [
              {
                "label": "A",
                "text": "B800F0, from the immediate-to-register form 1 0 1 1 w reg"
              },
              {
                "label": "B",
                "text": "C78700103412, from the immediate-to-memory form"
              },
              {
                "label": "C",
                "text": "88160010, from the direct addressing form"
              },
              {
                "label": "D",
                "text": "058947, from the accumulator form"
              }
            ],
            "answer": "A",
            "explanation": "The immediate-to-register form is 1011 followed by w and reg. With w = 1 and reg = 000 for AX the opcode byte is B8H, and the constant F000H follows low byte first as 00 F0.",
            "difficulty": "Medium",
            "topic": "Immediate forms",
            "source": "Lecture 8, MOV AX,F000H"
          },
          {
            "id": "MCQ-009",
            "question": "Why is MOV [1000H],DL four bytes long while MOV [BP],DL is three, when both have R/M = 110?",
            "options": [
              {
                "label": "A",
                "text": "Because W differs between them"
              },
              {
                "label": "B",
                "text": "Because MOD = 00 with R/M = 110 is direct addressing, so a two-byte address follows"
              },
              {
                "label": "C",
                "text": "Because DL is a byte register in one of them"
              },
              {
                "label": "D",
                "text": "Because one of them uses a segment override"
              }
            ],
            "answer": "B",
            "explanation": "With MOD = 00 the R/M code 110 means direct addressing, the special addressing mode, so the instruction carries a two-byte address. With MOD = 01 the same code means SS:[BP] and only a one-byte displacement follows, which is 00.",
            "difficulty": "Hard",
            "topic": "Direct addressing",
            "source": "Lecture 8, MOV [1000H],DL and MOV [BP],DL"
          },
          {
            "id": "MCQ-010",
            "question": "What is INC AL encoded as, and what does the fixed REG field of its template mean?",
            "options": [
              {
                "label": "A",
                "text": "FEC0, and REG = 000 because INC names no second operand"
              },
              {
                "label": "B",
                "text": "40, and REG = 000 because INC names no second operand"
              },
              {
                "label": "C",
                "text": "FEC0, and REG = 000 names AX as the destination"
              },
              {
                "label": "D",
                "text": "8AC3, and REG = 011 names BL"
              }
            ],
            "answer": "A",
            "explanation": "The template is 1111111 W followed by Mod 000 R/M. With W = 0 the opcode byte is FEH, and the second byte is 11 000 000 for MOD = 11 and R/M = AL, which is C0H. The REG bits are fixed at 000 because INC has only one operand.",
            "difficulty": "Medium",
            "topic": "INC encoding",
            "source": "Lecture 8, INC"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Machine language instructions on the 8086 through the 80286 vary in length from one byte to as many as thirteen bytes.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives that range and adds that there are over 100,000 variations of machine language instructions, with no complete list of them.",
            "difficulty": "Easy",
            "topic": "What machine language is",
            "source": "Lecture 8, what machine language is"
          },
          {
            "id": "TF-002",
            "statement": "In Table 4-4, the R/M code 110 always means the operand is at SS:[BP].",
            "answer": false,
            "correction": "The code 110 means SS:[BP] only when MOD is not 00. With MOD = 00 it is the special addressing mode, direct addressing, and a two-byte address follows the operand byte.",
            "explanation": "The slide's table marks that row with a note pointing to the special addressing mode, and MOV [1000H],DL shows the case in practice.",
            "difficulty": "Hard",
            "topic": "The R/M codes",
            "source": "Lecture 8, Table 4-4 and the direct addressing slide"
          },
          {
            "id": "TF-003",
            "statement": "In the segment-register MOV, the general register is named in the R/M field and the segment register in the REG field.",
            "answer": true,
            "correction": "N/A",
            "explanation": "MOV BX,CS is 8C CB: MOD = 11, REG = 001 which Table 4-6 reads as CS, and R/M = 011 which Table 4-3 reads as BX.",
            "difficulty": "Medium",
            "topic": "Segment registers",
            "source": "Lecture 8, MOV BX,CS and Table 4-6"
          },
          {
            "id": "TF-004",
            "statement": "CS can be loaded with a MOV instruction.",
            "answer": false,
            "correction": "MOV CS,R/M and POP CS are not allowed. CS can be read, as in MOV BX,CS, but not loaded that way; a far jump or a far return changes it.",
            "explanation": "The note on the segment register table states the restriction explicitly.",
            "difficulty": "Medium",
            "topic": "Segment registers",
            "source": "Lecture 8, Table 4-6"
          },
          {
            "id": "TF-005",
            "statement": "The immediate-to-accumulator form of ADD needs no operand byte, so ADD AX,4789H is three bytes long.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The template is 0000010 W followed directly by the data. With W = 1 the opcode byte is 05H and the constant follows as 89 47, giving 05 89 47.",
            "difficulty": "Medium",
            "topic": "ADD encoding",
            "source": "Lecture 8, ADD AX,4789H"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Take MOV DL,[DI+1] apart into its bytes and explain what each field does.",
            "modelAnswer": "The instruction is 8A 55 01. The first byte 8AH is 1000 1010: the six MOV opcode bits 100010, then D = 0 and W = 0, which says a byte flows from the REG operand into the R/M operand, so the memory location is the destination. The second byte 55H is 01 010 101: MOD = 01 says a one-byte displacement follows, REG = 010 is DL from Table 4-3 with W = 0, and R/M = 101 is DS:[DI] from Table 4-4. The last byte 01H is the displacement, sign-extended to sixteen bits.",
            "keyPoints": [
              "8A: MOV, D = 0, W = 0, so a byte goes to memory.",
              "MOD = 01 means one displacement byte.",
              "REG = 010 is DL; R/M = 101 is DS:[DI].",
              "01 is the displacement."
            ],
            "difficulty": "Medium",
            "topic": "Worked encodings",
            "source": "Lecture 8, MOV DL,[DI+1]"
          },
          {
            "id": "ORAL-002",
            "question": "Explain the MOD field, its four values, and why the R/M field has two meanings.",
            "modelAnswer": "MOD is the first two bits of the MOD-REG-R/M byte. 00 means there is no displacement, 01 means an 8-bit sign-extended displacement follows, 10 means a 16-bit signed displacement follows, and 11 means the R/M field names a register rather than a memory operand. That last value is why the R/M field has two meanings: with MOD = 11 it is read from Table 4-3, the register table, and with 00, 01 or 10 it is read from Table 4-4, the memory addressing modes. One three-bit field, two tables, and MOD decides which one applies.",
            "keyPoints": [
              "MOD = 00 no displacement, 01 one sign-extended byte, 10 two signed bytes, 11 register.",
              "MOD = 11 makes R/M a register from Table 4-3.",
              "Otherwise R/M is a memory mode from Table 4-4.",
              "MOD also decides the instruction's length."
            ],
            "difficulty": "Medium",
            "topic": "The MOD field",
            "source": "Lecture 8, Table 4-1 and the two register tables"
          },
          {
            "id": "ORAL-003",
            "question": "How do you encode an immediate into a memory location? Use MOV WORD PTR [BX+1000H],1234H.",
            "modelAnswer": "The immediate-to-R/M template is 1100011 W followed by Mod 000 R/M and then the data, and here W = 1 because a word is written, so the opcode byte is 11000111, which is C7H. The second byte is MOD = 10 because the displacement 1000H needs two bytes, REG = 000 as the fixed marker of this template, and R/M = 111 which is DS:[BX] in Table 4-4, giving 1000 0111, which is 87H. Then come the two displacement bytes 00 10 for 1000H and the two immediate bytes 34 12 for 1234H, both low byte first. The whole instruction is C7 87 00 10 34 12.",
            "keyPoints": [
              "Template 1100011 W with the REG bits fixed at 000.",
              "W = 1 gives the opcode C7.",
              "MOD = 10 and R/M = 111 give 87, the DS:[BX] mode with a two-byte displacement.",
              "Displacement then immediate, each low byte first."
            ],
            "difficulty": "Hard",
            "topic": "Immediate to memory",
            "source": "Lecture 8, MOV WORD PTR [BX+1000H],1234H"
          },
          {
            "id": "ORAL-004",
            "question": "Why does ADD have three code templates while INC has one?",
            "modelAnswer": "ADD has three because its operand pairs are too different for one encoding: R/M with R, 000000 d W, covers a register or memory destination with a register source and uses d for the direction; immediate to R/M, 100000 s W, covers a constant destination that is not the accumulator and uses s for the size of the constant; and immediate to AC, 0000010 W, is a short form for adding a constant to the accumulator, which needs no operand byte at all. INC has a single operand, so there is no direction to choose and no second register to name: its template is 1111111 W followed by Mod 000 R/M, with the REG bits fixed, and INC AL comes out as FE C0.",
            "keyPoints": [
              "ADD: R/M with R, immediate to R/M, immediate to accumulator.",
              "d chooses direction, s chooses the constant's size.",
              "The accumulator form needs no operand byte.",
              "INC has one operand, so its REG bits are fixed at 000."
            ],
            "difficulty": "Hard",
            "topic": "ADD and INC encoding",
            "source": "Lecture 8, the ADD and INC slides"
          }
        ]
      }
    }
  }
});
