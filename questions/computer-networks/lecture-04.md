## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-04`
- lecture_title: `The Network Layer, Data Plane: Routers, IP, NAT and Generalized Forwarding`

---

## MCQ

### MCQ-001

**Question:**
Which of these is a function of the data plane rather than the control plane?

**Options:**
- A) Running a routing algorithm that computes paths across the network
- B) Deciding, for each arriving datagram, which output port it goes to
- C) Installing forwarding tables from a remote controller
- D) Deciding the route from source host to destination host

**Correct answer:** B

**Explanation:**
The slides define the data plane as the local, per-router function that determines how a datagram arriving on an input port is forwarded to an output port, working in nanoseconds. Routing algorithms, remote controllers and end-to-end path decisions are control-plane functions working in milliseconds.

**Difficulty:** Easy

**Topic:** Data plane and control plane

**Source:** Chapter 4, slide 6

---

### MCQ-002

**Question:**
What does longest prefix matching do?

**Options:**
- A) Uses the longest address prefix that matches the destination address
- B) Uses the first entry in the forwarding table
- C) Uses the shortest matching prefix
- D) Matches the whole 32-bit address exactly

**Correct answer:** A

**Explanation:**
The slide defines it directly: when looking for the forwarding table entry for a given destination address, use the longest address prefix that matches the destination address. It is what handles ranges that do not divide up neatly.

**Difficulty:** Easy

**Topic:** Longest prefix matching

**Source:** Chapter 4, slides 18 and 19

---

### MCQ-003

**Question:**
What is head-of-line blocking?

**Options:**
- A) A packet at the front of a queue preventing the packets behind it from moving forward
- B) A packet being dropped because the buffer is full
- C) A routing loop between two routers
- D) A link being slower than the switch fabric

**Correct answer:** A

**Explanation:**
The input port queuing slide defines HOL blocking as a queued datagram at the front of a queue preventing others in the queue from moving forward, even when their own output ports are free.

**Difficulty:** Easy

**Topic:** Input port queuing

**Source:** Chapter 4, slide 30

---

### MCQ-004

**Question:**
Which scheduling policy gives each class a share of service proportional to a weight, providing a minimum bandwidth guarantee per class?

**Options:**
- A) FCFS
- B) Priority scheduling
- C) Round robin
- D) Weighted fair queueing

**Correct answer:** D

**Explanation:**
The WFQ slide says each class has a weight wi and receives a weighted amount of service in each cycle, which gives a minimum bandwidth guarantee per traffic class. Round robin sends one complete packet from each class in turn, without weights.

**Difficulty:** Easy

**Topic:** Packet scheduling

**Source:** Chapter 4, slide 38

---

### MCQ-005

**Question:**
In an IPv4 datagram, which field is decremented at each router and used by traceroute?

**Options:**
- A) The fragment offset
- B) The time to live
- C) The header checksum
- D) The type of service

**Correct answer:** B

**Explanation:**
The IP datagram format slide labels the time to live as the remaining max hops, decremented at each router. The earlier chapter's traceroute works by setting it to each hop number in turn.

**Difficulty:** Easy

**Topic:** IP datagram format

**Source:** Chapter 4, slide 44

---

### MCQ-006

**Question:**
What is a subnet, according to the slides?

**Options:**
- A) All the hosts in one building
- B) Device interfaces that can physically reach each other without passing through an intervening router
- C) Any group of addresses with the same first octet
- D) The set of routers in one ISP

**Correct answer:** B

**Explanation:**
The subnet slide defines a subnet as device interfaces that can physically reach each other without passing through an intervening router, and gives the recipe: detach each interface, and each isolated network is a subnet.

**Difficulty:** Easy

**Topic:** Subnets

**Source:** Chapter 4, slide 48

---

### MCQ-007

**Question:**
How does 200.23.16.0/23 differ from 200.23.16.0/20?

**Options:**
- A) The /23 has a longer subnet portion, so fewer host addresses
- B) The /23 has a shorter subnet portion
- C) They are the same block
- D) The /23 is an IPv6 address

**Correct answer:** A

**Explanation:**
In CIDR the number after the slash is the number of bits in the subnet portion. /23 means 23 subnet bits, leaving 9 host bits, while /20 leaves 12 host bits, so the /23 is the smaller block.

**Difficulty:** Medium

**Topic:** CIDR

**Source:** Chapter 4, slides 51 and 59

---

### MCQ-008

**Question:**
What does the NAT router change in an outgoing datagram?

**Options:**
- A) The destination IP address only
- B) The source IP address and source port number
- C) The TTL only
- D) The checksum only

**Correct answer:** B

**Explanation:**
The NAT slides say the router replaces the (source IP address, port number) of every outgoing datagram with (NAT IP address, new port number), records the pair in the translation table, and reverses it for incoming datagrams.

**Difficulty:** Easy

**Topic:** NAT

**Source:** Chapter 4, slides 67 and 68

---

### MCQ-009

**Question:**
Which fields are missing from the IPv6 header compared with IPv4?

**Options:**
- A) Source and destination addresses
- B) The checksum, fragmentation and options
- C) The version and payload length
- D) The hop limit and next header

**Correct answer:** B

**Explanation:**
The IPv6 datagram slide lists what is missing: no checksum, to speed processing at routers; no fragmentation or reassembly; and no options, which are available as an upper-layer next-header protocol.

**Difficulty:** Easy

**Topic:** IPv6

**Source:** Chapter 4, slide 71

---

### MCQ-010

**Question:**
In the match-plus-action abstraction, what does the action field of a flow table entry allow?

**Options:**
- A) Only forward or drop
- B) Forward to a port, drop, modify header fields, or send the packet to a controller
- C) Only modify header fields
- D) Only send to a controller

**Correct answer:** B

**Explanation:**
The OpenFlow flow table slide lists four actions: forward the packet to port(s), drop the packet, modify fields in header(s), and encapsulate and forward to the controller.

**Difficulty:** Easy

**Topic:** Generalized forwarding

**Source:** Chapter 4, slide 82

---

## TRUE_FALSE

### TF-001

**Statement:**
The Internet's network-layer service model guarantees in-order delivery of datagrams.

**Correct answer:** False

**Correction:**
The Internet's model is best effort, with no guarantees on bandwidth, loss, order or timing.

**Explanation:**
The service model table gives the Internet "best effort" with none for bandwidth and no for loss, order and timing, while architectures such as ATM Constant Bit Rate and Internet Intserv guarantee more.

**Difficulty:** Easy

**Topic:** Service model

**Source:** Chapter 4, slides 10 and 11

---

### TF-002

**Statement:**
Switching via memory is limited by memory bandwidth because each datagram crosses the bus twice.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The switching via memory slide says the packet is copied to system memory and that speed is limited by memory bandwidth, with two bus crossings per datagram.

**Difficulty:** Easy

**Topic:** Switching fabrics

**Source:** Chapter 4, slide 26

---

### TF-003

**Statement:**
An IP address is associated with a host rather than with an interface.

**Correct answer:** False

**Correction:**
An IP address is a 32-bit identifier associated with each host or router interface; a router typically has multiple interfaces, and each has its own address.

**Explanation:**
The IP addressing introduction slide defines the address as associated with an interface, and notes that routers typically have multiple interfaces while hosts have one or two.

**Difficulty:** Easy

**Topic:** IP addressing

**Source:** Chapter 4, slide 45

---

### TF-004

**Statement:**
DHCP can return the address of the first-hop router and the address of a DNS server, not just an IP address.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The DHCP slide says it can return the address of the first-hop router for the client, the name and IP address of the DNS server, and the network mask.

**Difficulty:** Easy

**Topic:** DHCP

**Source:** Chapter 4, slide 56

---

### TF-005

**Statement:**
Tunneling carries an IPv6 datagram as the payload of an IPv4 datagram between IPv4 routers.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The transition slide describes tunneling as the IPv6 datagram carried as payload in an IPv4 datagram among IPv4 routers, a packet within a packet.

**Difficulty:** Easy

**Topic:** IPv6 transition

**Source:** Chapter 4, slide 72

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Walk through what happens to a datagram inside a router, from the input port to the output link.

**Model answer:**
The datagram arrives at an input port, which terminates the physical line and processes the link-layer header. The port then does decentralized switching: it uses header field values, in destination-based forwarding the destination IP address, to look up the output port in the forwarding table held in the port's memory, which is the match-plus-action abstraction. The goal is to finish that at line speed. The switching fabric then moves the datagram to the chosen output port, and the output port buffers it if the fabric delivers faster than the link can transmit, then schedules it for transmission. If the fabric is slower than the input ports combined, queues build at the inputs, and if the output link is slower than the fabric, queues build at the outputs; both cause delay and loss, and head-of-line blocking can hold up packets behind a blocked one.

**Key points:**
- Input port: line termination, link layer, lookup at line speed
- Match plus action, destination-based forwarding
- Switching fabric: memory, bus or interconnection network
- Output port: buffering and scheduling
- Queues at both sides, and head-of-line blocking at the input

**Difficulty:** Medium

**Topic:** Router internals

**Source:** Chapter 4, slides 14 to 32

---

### ORAL-002

**Question:**
Explain longest prefix matching and why hierarchical addressing depends on it.

**Model answer:**
Longest prefix matching means that when a router looks up a destination address, it uses the longest address prefix in the table that matches, which is the most specific entry. That is how routers handle address ranges that do not divide up neatly: the table holds prefixes rather than exact ranges, and the most specific one wins. Hierarchical addressing depends on it because an ISP can advertise one aggregate prefix for all its customers, and when one customer moves to another ISP, the new ISP advertises a more specific prefix for that customer alone. Longest prefix matching then sends that customer's traffic to the new ISP while everything else still follows the aggregate route, with no change to any other router's table.

**Key points:**
- Longest matching prefix wins
- Handles ranges that do not divide neatly
- Aggregation: one route for a whole ISP block
- More specific route for a moved customer, chosen automatically

**Difficulty:** Medium

**Topic:** Forwarding

**Source:** Chapter 4, slides 19 to 23 and 60 to 62

---

### ORAL-003

**Question:**
What is NAT, how does it work, and what are its costs?

**Model answer:**
NAT lets all the devices in a local network share one IPv4 address as far as the outside world is concerned. Inside, the devices use private addresses from the 10/8, 172.16/12 or 192.168/16 spaces. The NAT router rewrites the source IP address and port number of every outgoing datagram to its own public address and a new port number, and records the mapping in a translation table. When a reply comes back to that public address and port, the router rewrites the destination fields back to the internal address and port. It saves addresses, hides the internal network and lets the ISP change without changing internal addresses. The costs are that the router is modifying transport-layer fields, which violates the layer boundary and the end-to-end argument, and that a client outside cannot easily connect to a server behind NAT.

**Key points:**
- One public address for many private devices
- Rewrite source IP and port outbound, destination inbound
- Translation table records the pairs
- Costs: layer violation, end-to-end argument, NAT traversal

**Difficulty:** Medium

**Topic:** NAT

**Source:** Chapter 4, slides 65 to 69

---

### ORAL-004

**Question:**
What is the end-to-end argument, and how does it explain the Internet's best-effort network layer?

**Model answer:**
The end-to-end argument says that some functions, such as reliable data transfer and congestion control, can be implemented completely and correctly only with the knowledge and help of the applications standing at the endpoints of the communication. Providing such a function as a feature of the communication system itself is therefore not possible, although an incomplete version inside the network may still be useful as a performance enhancement. It explains why the Internet's network layer is best effort: reliability, ordering and congestion response are implemented in the endpoints, in TCP, rather than in the routers. It also explains why middleboxes that inspect and modify transport headers are treated as a departure from the architecture, even though they are now everywhere.

**Key points:**
- Function needs endpoint knowledge to be complete
- In-network version can only be a performance enhancement
- Best effort plus TCP at the endpoints
- Middleboxes are the architectural exception

**Difficulty:** Medium

**Topic:** Architectural principles

**Source:** Chapter 4, slides 95 to 97

---

### ORAL-005

**Question:**
How does a host get an IP address, and how does a network get its block of addresses?

**Model answer:**
A host gets its address either hard-coded by an administrator in a configuration file or dynamically through DHCP. DHCP has four messages: the host broadcasts a discover, the server offers an address, the host requests it, and the server acknowledges it, and the first two can be skipped when a client reuses a previously allocated address. DHCP can also return the first-hop router, the DNS server and the network mask. A network gets its block from its provider ISP, which allocates a portion of its own address space, for example an ISP with 200.23.16.0/20 handing out eight /23 blocks. Above that, ISPs get blocks from ICANN through five regional registries, and ICANN also manages the DNS root zone.

**Key points:**
- Host: hard-coded or DHCP
- DHCP: discover, offer, request, ack
- Network: allocated from the provider ISP's block
- ISP: from ICANN through regional registries

**Difficulty:** Medium

**Topic:** Address allocation

**Source:** Chapter 4, slides 52 to 63

---

## AUTHOR NOTES (OPTIONAL)

- Source material used: Chapter 4, Network Layer: Data Plane, Computer Networking: A Top-Down Approach, 8th edition (Kurose and Ross), 99 slides, as taught by Dr. Mohammed Mahfouz.
- The deck is a set of slide images with no text layer; questions use only content legible on the rendered slides.
