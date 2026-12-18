## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-06`
- lecture_title: `IP Addressing: Classes, Masks, Subnets, NAT and IPv6`

---

## MCQ

### MCQ-001

**Question:**
What does the first three bytes of an Ethernet MAC address hold?

**Options:**
- A) The vendor-assigned serial number
- B) The 24-bit OUI that identifies the manufacturer
- C) The host's IP address
- D) The subnet mask

**Correct answer:** B

**Explanation:**
The OUI is a 24-bit number that uniquely identifies a supplier or manufacturer, bought from the IEEE authority. In a MAC address it is combined with a 24-bit vendor-assigned number, and the first three bytes are the OUI.

**Difficulty:** Easy

**Topic:** MAC addresses

**Source:** Chapter 7, slide 178

---

### MCQ-002

**Question:**
Which part of an IP address identifies the network a computer is connected to?

**Options:**
- A) The suffix
- B) The prefix
- C) The checksum
- D) The port number

**Correct answer:** B

**Explanation:**
An IP address consists of a prefix and a suffix: the prefix identifies the network to which the computer is connected, and the suffix identifies the computer within that network.

**Difficulty:** Easy

**Topic:** IP address structure

**Source:** Chapter 7, slide 179

---

### MCQ-003

**Question:**
What class is the address 193.131.27.255?

**Options:**
- A) Class A
- B) Class B
- C) Class C
- D) Class D

**Correct answer:** C

**Explanation:**
The class comes from the first dotted decimal number: 0 to 127 is A, 128 to 191 is B, 192 to 223 is C, 224 to 239 is D and 240 to 255 is E. 193 falls in the class C range.

**Difficulty:** Easy

**Topic:** Address classes

**Source:** Chapter 7, slides 184 and 191

---

### MCQ-004

**Question:**
What does an address with a network prefix and an all-1s suffix mean?

**Options:**
- A) This computer, used during bootstrap
- B) The network itself
- C) A directed broadcast on the specified network
- D) Loopback, used for testing

**Correct answer:** C

**Explanation:**
The special address table gives: network prefix with all-1s suffix is a directed broadcast on the specified network, while all-1s prefix with all-1s suffix is the limited broadcast on the local network.

**Difficulty:** Easy

**Topic:** Special addresses

**Source:** Chapter 7, slide 185

---

### MCQ-005

**Question:**
A router is connected to three networks. How many IP addresses does it have?

**Options:**
- A) One, the address of the box
- B) One per interface, so three
- C) One per host on each network
- D) None, routers are addressed by MAC only

**Correct answer:** B

**Explanation:**
The slide states that an IP address specifies an interface or network attachment point, not a computer, and a router has multiple IP addresses, one for each interface. The figure shows one router with 131.108.99.5, 223.240.129.17 and 78.0.0.17.

**Difficulty:** Medium

**Topic:** Routers and addressing

**Source:** Chapter 7, slide 186

---

### MCQ-006

**Question:**
What is the default mask of a class B network, and what CIDR prefix does it correspond to?

**Options:**
- A) 255.0.0.0, /8
- B) 255.255.0.0, /16
- C) 255.255.255.0, /24
- D) 255.255.255.255, /32

**Correct answer:** B

**Explanation:**
The slide's structure table gives class A as 255.0.0.0 with /8, class B as 255.255.0.0 with /16 and class C as 255.255.255.0 with /24.

**Difficulty:** Easy

**Topic:** Masks

**Source:** Chapter 7, slide 188

---

### MCQ-007

**Question:**
Which of these addresses is written incorrectly?

**Options:**
- A) 111.56.45.78
- B) 221.34.7.8.20
- C) 75.45.301.14
- D) 14.23.120.8

**Correct answer:** B

**Explanation:**
An address has at most four numbers, so 221.34.7.8.20 is malformed. The other errors the slide names are a leading zero (111.56.045.78), a number above 255 (75.45.301.14) and mixing binary with dotted decimal.

**Difficulty:** Medium

**Topic:** Dotted decimal notation

**Source:** Chapter 7, slide 190

---

### MCQ-008

**Question:**
For the block 205.16.37.39/28, what is the last address?

**Options:**
- A) 205.16.37.32
- B) 205.16.37.47
- C) 205.16.37.63
- D) 205.16.37.255

**Correct answer:** B

**Explanation:**
Setting the rightmost 32 - 28 = 4 bits to 1 gives 11001101 00010000 00100101 00101111, which is 205.16.37.47. The first address, with those bits set to 0, is 205.16.37.32.

**Difficulty:** Medium

**Topic:** Classless addressing

**Source:** Chapter 7, slides 196 and 197

---

### MCQ-009

**Question:**
In the ISP example, the block 190.100.0.0/16 is divided among three groups. How many addresses are still available afterwards?

**Options:**
- A) 8,192
- B) 16,384
- C) 24,576
- D) 40,960

**Correct answer:** C

**Explanation:**
The three groups take 16,384, 16,384 and 8,192 addresses, which is 40,960 allocated. Of the 65,536 granted, 65,536 minus 40,960 leaves 24,576 available.

**Difficulty:** Hard

**Topic:** Subnet design

**Source:** Chapter 7, slides 198 to 200

---

### MCQ-010

**Question:**
Why does a NAT translation table need the transport port as well as the addresses?

**Options:**
- A) To encrypt the payload
- B) To tell apart two internal hosts that share the same external address
- C) To give each host a MAC address
- D) To choose the subnet mask

**Correct answer:** B

**Explanation:**
The table has private address, private port, external address, external port and protocol, and the slide's two rows map 172.18.3.1:1400 and 172.18.3.2:1401 to the same external address and port. Without the port the router could not know which internal host a reply belongs to.

**Difficulty:** Medium

**Topic:** NAT

**Source:** Chapter 7, slide 202

---

## TRUE_FALSE

### TF-001

**Statement:**
Host addresses cannot be reused on different networks, because every host address must be globally unique.

**Correct answer:** False

**Correction:**
Host addresses can be reused on different networks; it is the combination of network number prefix and host address suffix that is unique, and host allocation can be managed locally.

**Explanation:**
The properties slide lists network numbers as globally coordinated and host addresses as locally managed, precisely because the prefix makes the whole address unique.

**Difficulty:** Easy

**Topic:** IP address properties

**Source:** Chapter 7, slide 180

---

### TF-002

**Statement:**
Class D addresses are used for multicast, where routers deliver a single packet from the source to all members of the group.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide describes class D as multicast, a limited form of broadcast: internet hosts join a multicast group, packets are delivered to all members, and routers manage the delivery of a single packet to all members.

**Difficulty:** Easy

**Topic:** Address classes

**Source:** Chapter 7, slide 182

---

### TF-003

**Statement:**
A classless block must have a number of addresses that is a power of 2, and its first address must be evenly divisible by that number.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
Those are two of the three restrictions the slide gives, the third being that the addresses in the block must be contiguous.

**Difficulty:** Easy

**Topic:** Classless addressing

**Source:** Chapter 7, slide 195

---

### TF-004

**Statement:**
The first address of a classless block is found by ORing the given address with the mask.

**Correct answer:** False

**Correction:**
The first address is found by ANDing the address with the mask; the last address is found by ORing the address with the complement of the mask.

**Explanation:**
The slide works both: address AND mask gives 205.16.37.32, address OR mask complement gives 205.16.37.47 for the block 205.16.37.39/28.

**Difficulty:** Medium

**Topic:** Classless addressing

**Source:** Chapter 7, slide 197

---

### TF-005

**Statement:**
IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide gives 128 bits as 16 bytes or 32 hex digits, and hexadecimal colon notation as eight groups separated by colons, with leading zeros droppable and one run of zero groups replaceable by a double colon.

**Difficulty:** Easy

**Topic:** IPv6

**Source:** Chapter 7, slide 203

---

### TF-006

**Statement:**
In classful addressing the address space is divided into five classes, and the class is identified by the first four bits.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide says the class of an address is identified by the first four bits, and that classful addressing divides the space into classes A, B, C, D and E.

**Difficulty:** Easy

**Topic:** Classful addressing

**Source:** Chapter 7, slides 181 and 189

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the structure of an IP address and why the designers split the 32 bits into classes.

**Model answer:**
An IP address is a 32-bit number assigned to each host and unique throughout the internet. It consists of a prefix and a suffix: the prefix identifies the network the computer is connected to, and the suffix identifies the computer within that network, which is what makes routing efficient. Each network has a unique number and each host on that network has a unique number; network numbers must be coordinated globally, while host addresses can be reused on different networks and managed locally, because the prefix and suffix together are what has to be unique. The designers chose 32 bits and then had to allocate some to the prefix and some to the suffix: a large prefix with a small suffix gives many networks with few hosts each, and a small prefix with a large suffix gives few networks with many hosts each. Because a variety of technologies needed both large and small networks, they chose a compromise of multiple address formats, the classes A, B and C, with class D for multicast and class E reserved.

**Key points:**
- 32 bits, unique throughout the internet
- Prefix names the network, suffix names the host
- Network numbers coordinated globally, host addresses managed locally
- Big prefix means many small networks, small prefix means few large ones
- Classes are the compromise, identified by the first four bits

**Difficulty:** Medium

**Topic:** IP address structure

**Source:** Chapter 7, slides 179 to 182

---

### ORAL-002

**Question:**
How do you find the class of an address, and what is each class used for?

**Model answer:**
The class is identified by the first four bits: class A starts with 0, class B with 10, class C with 110, class D with 1110 and class E with 1111. In dotted decimal it is enough to look at the first number: 0 through 127 is class A, 128 through 191 is B, 192 through 223 is C, 224 through 239 is D and 240 through 255 is E. Classes A, B and C are the primary classes, used for ordinary host addressing, and they break between prefix and suffix on a byte boundary: one byte of network in A, two in B, three in C. Class D is used for multicast, a limited form of broadcast in which hosts join a multicast group, packets go to all members, and routers manage the delivery of a single packet from the source to all members. Class E is reserved.

**Key points:**
- First four bits, or the first dotted decimal number
- A 0 to 127, B 128 to 191, C 192 to 223, D 224 to 239, E 240 to 255
- A, B and C are primary classes with byte-boundary splits
- D is multicast, E is reserved

**Difficulty:** Easy

**Topic:** Address classes

**Source:** Chapter 7, slides 181, 182 and 184

---

### ORAL-003

**Question:**
What do the special IP addresses mean?

**Model answer:**
Five combinations of prefix and suffix are reserved. An all-0s prefix with an all-0s suffix means this computer, and is used during bootstrap. A network prefix with an all-0s suffix identifies a network. A network prefix with an all-1s suffix is a directed broadcast, broadcast on the specified network. An all-1s prefix with an all-1s suffix is the limited broadcast, broadcast on the local network. A prefix of 127 with any suffix is loopback, used for testing. The difference between the two broadcasts is reach: the directed broadcast names one network and goes to every host on it, while the limited broadcast stays on the local network.

**Key points:**
- All-0s, all-0s: this computer, bootstrap
- Network, all-0s: the network itself
- Network, all-1s: directed broadcast on that network
- All-1s, all-1s: limited broadcast, local only
- 127 with any suffix: loopback

**Difficulty:** Easy

**Topic:** Special addresses

**Source:** Chapter 7, slide 185

---

### ORAL-004

**Question:**
Work through the block 205.16.37.39/28: give the mask, the first address, the last address and the number of addresses.

**Model answer:**
A /28 mask is 28 consecutive 1s followed by 4 zeros, which is 11111111 11111111 11111111 11110000, or 255.255.255.240. The first address is the given address ANDed with the mask: 11001101 00010000 00100101 00100111 AND the mask gives 11001101 00010000 00100101 00100000, which is 205.16.37.32. The last address is the given address ORed with the complement of the mask, 00000000 00000000 00000000 00001111, giving 11001101 00010000 00100101 00101111, which is 205.16.37.47. The number of addresses is the complement read as a decimal plus 1, so 15 plus 1, which is 16, the same as 2 to the power 32 minus 28. The block therefore runs from 205.16.37.32 to 205.16.37.47 and holds 16 addresses.

**Key points:**
- /28 mask is 255.255.255.240
- First address: address AND mask gives 205.16.37.32
- Last address: address OR mask complement gives 205.16.37.47
- Number of addresses: 2^4 = 16, or complement plus 1
- The three classless restrictions: contiguous, power of two, first address divisible by the size

**Difficulty:** Medium

**Topic:** Classless addressing

**Source:** Chapter 7, slides 195 to 198

---

### ORAL-005

**Question:**
Explain NAT and the translation table.

**Model answer:**
Network Address Translation lets a site use private addresses internally and a single address externally. Its benefits are that one IP address can be shared among many devices in a network, and that a home user can share a dynamic IP address. The private ranges are 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255 and 192.168.0.0 to 192.168.255.255. In the slide's figure, hosts at 172.18.3.1, 172.18.3.2 and 172.18.3.20 sit behind a NAT router whose inside address is 172.18.3.30 and whose outside address is 200.24.5.8: a packet leaving the site has its source translated to the public address, and the reply has its destination translated back. The translation table has five columns, private address, private port, external address, external port and transport protocol, and the port is what distinguishes two internal hosts that are both talking to the same external address and port.

**Key points:**
- One public address for many private hosts
- Private ranges 10/8, 172.16/12, 192.168/16
- Source rewritten on the way out, destination on the way back
- Five-column table: private address and port, external address and port, protocol

**Difficulty:** Medium

**Topic:** NAT

**Source:** Chapter 7, slides 200 to 202

---

## AUTHOR NOTES (OPTIONAL)

- Slide numbers are the printed page numbers of the chapter handout, 177 to 205.
- The bitwise examples were recomputed from the operations being demonstrated, because the scan loses digits in those lines; the recomputed values agree with the dotted-decimal shortcuts printed on the same slides.
