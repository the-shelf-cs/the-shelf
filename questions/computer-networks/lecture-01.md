## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-01`
- lecture_title: `What the Internet Is: Nuts and Bolts, Protocols, Delay and Layering`

---

## MCQ

### MCQ-001

**Question:**
Which of these is the definition of a protocol given in the lecture?

**Options:**
- A) The physical medium that carries bits between a transmitter and a receiver
- B) The format and order of messages exchanged among network entities, and the actions taken on message transmission and receipt
- C) A reserved circuit between a source and a destination for the duration of a call
- D) The table inside a router that maps header values to output links

**Correct answer:** B

**Explanation:**
The protocol slide defines a protocol as the format and order of messages sent and received among network entities, plus the actions taken on message transmission, receipt, or other events. Option D describes a forwarding table and option C describes circuit switching, which are mechanisms a protocol may use, not the definition.

**Difficulty:** Easy

**Topic:** What is a protocol

**Source:** Chapter 1, slide 7

---

### MCQ-002

**Question:**
A host sends a 10 Kbit packet into a link whose transmission rate is 100 Mbps. What is the packet transmission delay?

**Options:**
- A) 0.1 ms
- B) 1 ms
- C) 10 ms
- D) 100 ms

**Correct answer:** A

**Explanation:**
Transmission delay is L/R. With L = 10 000 bit and R = 100 000 000 bit/s, L/R = 0.0001 s, which is 0.1 ms. This is the one-hop numerical example on the store-and-forward slide.

**Difficulty:** Easy

**Topic:** Transmission delay

**Source:** Chapter 1, slide 30

---

### MCQ-003

**Question:**
On a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10% of the time, how many users can be served under circuit switching?

**Options:**
- A) 10 users
- B) 35 users
- C) 100 users
- D) 1 user

**Correct answer:** A

**Explanation:**
Circuit switching reserves 100 Mb/s per user, so a 1 Gb/s link holds 10 circuits. Packet switching, by contrast, serves 35 users with a probability below 0.0004 that more than 10 are active at once.

**Difficulty:** Easy

**Topic:** Packet switching versus circuit switching

**Source:** Chapter 1, slide 35

---

### MCQ-004

**Question:**
Which delay term depends on the length of the physical link and the propagation speed in the medium?

**Options:**
- A) Processing delay
- B) Queueing delay
- C) Transmission delay
- D) Propagation delay

**Correct answer:** D

**Explanation:**
Propagation delay is d/s, where d is the length of the physical link and s is the propagation speed, about 2 x 10^8 m/s. Transmission delay is L/R and depends on packet length and link rate, not on distance.

**Difficulty:** Easy

**Topic:** Packet delay: four sources

**Source:** Chapter 1, slide 49

---

### MCQ-005

**Question:**
What does the traffic intensity La/R measure?

**Options:**
- A) The ratio of the bit arrival rate at a link to the link's bit service rate
- B) The number of packets lost in a router's buffer
- C) The time a bit takes to cross the link
- D) The number of users a circuit-switched link can serve

**Correct answer:** A

**Explanation:**
L is the packet length, a the average arrival rate and R the link rate, so L times a over R is the arrival rate of bits divided by the service rate of bits. When it approaches 1 the average queueing delay becomes large, and above 1 the average delay is infinite.

**Difficulty:** Medium

**Topic:** Queueing delay

**Source:** Chapter 1, slide 52

---

### MCQ-006

**Question:**
In the traceroute output on the slides, what does a line ending in three stars (`* * *`) mean?

**Options:**
- A) The router is the destination
- B) No response: the probe was lost or the router does not reply
- C) The delay is below one millisecond
- D) The packet was retransmitted by the previous node

**Correct answer:** B

**Explanation:**
The slide's footnote says a star means no response, either because the probe was lost or because the router does not reply. In the example this happens at hops 17 and 18, after which the destination at hop 19 still answers.

**Difficulty:** Easy

**Topic:** Real Internet delays and routes

**Source:** Chapter 1, slide 54

---

### MCQ-007

**Question:**
A server link runs at Rs = 100 Mbps and the client link at Rc = 10 Mbps. What is the average end-to-end throughput?

**Options:**
- A) 110 Mbps
- B) 100 Mbps
- C) 10 Mbps
- D) 55 Mbps

**Correct answer:** C

**Explanation:**
The average end-to-end throughput is min(Rs, Rc). The slower link constrains the path, so it is 10 Mbps, and the client link is the bottleneck.

**Difficulty:** Easy

**Topic:** Throughput

**Source:** Chapter 1, slide 57

---

### MCQ-008

**Question:**
Which two layers are present in the ISO/OSI reference model but missing from the Internet protocol stack?

**Options:**
- A) Presentation and session
- B) Transport and network
- C) Link and physical
- D) Application and transport

**Correct answer:** A

**Explanation:**
The OSI model has seven layers. The two the Internet stack does not have are presentation, which lets applications interpret the meaning of data such as encryption and compression, and session, which handles synchronisation, checkpointing and recovery. The slides note that if these services are needed they must be implemented in the application.

**Difficulty:** Easy

**Topic:** ISO/OSI reference model

**Source:** Chapter 1, slide 77

---

### MCQ-009

**Question:**
In encapsulation, what is the unit called after the network layer adds its header?

**Options:**
- A) Message
- B) Segment
- C) Datagram
- D) Frame

**Correct answer:** C

**Explanation:**
The application message M becomes a transport segment Ht|M, the segment becomes a network datagram Hn|Ht|M, and the datagram becomes a link frame Hl|Hn|Ht|M. So the network layer produces the datagram.

**Difficulty:** Easy

**Topic:** Encapsulation

**Source:** Chapter 1, slides 71 to 75

---

### MCQ-010

**Question:**
Which access technology gives each subscriber a dedicated line to the central office rather than sharing the medium with neighbours?

**Options:**
- A) Cable with HFC
- B) DSL
- C) WiFi in the home
- D) 4G cellular

**Correct answer:** B

**Explanation:**
The DSL slide says voice and data are transmitted at different frequencies over a dedicated line to the central office, which is the difference from cable, where homes share the access network to the cable headend.

**Difficulty:** Easy

**Topic:** Access networks

**Source:** Chapter 1, slides 15 and 16

---

## TRUE_FALSE

### TF-001

**Statement:**
Forwarding is the global action of determining the source-to-destination paths taken by packets.

**Correct answer:** False

**Correction:**
Forwarding is the local action of moving an arriving packet from a router's input link to the appropriate output link; routing is the global action that determines the paths.

**Explanation:**
The two core functions slide separates them exactly this way: forwarding uses the destination address in the header and the local forwarding table, while routing runs algorithms that determine paths.

**Difficulty:** Easy

**Topic:** The network core

**Source:** Chapter 1, slide 27

---

### TF-002

**Statement:**
In store-and-forward packet switching, an entire packet must arrive at a router before it can be transmitted on the next link.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
This is the definition given on the store-and-forward slide, and it is why the transmission delay L/R is incurred at every hop.

**Difficulty:** Easy

**Topic:** Packet switching

**Source:** Chapter 1, slide 30

---

### TF-003

**Statement:**
In FDM each call is allocated periodic time slots, and in TDM each call is allocated its own frequency band.

**Correct answer:** False

**Correction:**
In FDM each call is allocated its own frequency band; in TDM time is divided into slots and each call is allocated periodic slots.

**Explanation:**
The slide defines FDM as dividing optical or electromagnetic frequencies into narrow bands with one band per call, and TDM as dividing time into slots with each call getting periodic slots.

**Difficulty:** Easy

**Topic:** Circuit switching: FDM and TDM

**Source:** Chapter 1, slide 34

---

### TF-004

**Statement:**
When the traffic intensity La/R exceeds 1, the average queueing delay becomes infinite.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The queueing delay slide states that when La/R is greater than 1 more work arrives than can be serviced, so the average delay is infinite.

**Difficulty:** Easy

**Topic:** Queueing delay

**Source:** Chapter 1, slide 52

---

### TF-005

**Statement:**
Packet loss happens because bits in the packet are corrupted in transit.

**Correct answer:** False

**Correction:**
Packet loss happens when a packet arrives at a full buffer and is dropped for lack of space; the packet itself need not be corrupted.

**Explanation:**
The packet loss slide says the queue preceding a link has finite capacity and a packet arriving at a full queue is dropped. Corruption is a different failure, handled by the error check in processing delay.

**Difficulty:** Medium

**Topic:** Packet loss

**Source:** Chapter 1, slide 55

---

### TF-006

**Statement:**
The slides state that the Internet protocol stack includes the presentation and session layers.

**Correct answer:** False

**Correction:**
The Internet protocol stack does not include the presentation and session layers; if those services are needed they must be implemented in the application.

**Explanation:**
The OSI slide lists the two layers as "not found in Internet protocol stack" and says the Internet stack is missing them.

**Difficulty:** Easy

**Topic:** ISO/OSI reference model

**Source:** Chapter 1, slide 77

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the four sources of packet delay and say which one varies with congestion.

**Model answer:**
The nodal delay at a router is the sum of four terms. Processing delay is the time to check the packet for bit errors and determine its output link, typically under a microsecond. Queueing delay is the time the packet waits at the output link for its turn to be transmitted, and it depends on the congestion level of the router. Transmission delay is L over R, the time needed to push the whole packet onto the link. Propagation delay is d over s, the time for the signal to travel the length of the physical link at the speed of the medium. Queueing is the term that varies with congestion, and it is the only one that can grow without bound as the traffic intensity approaches one.

**Key points:**
- d_nodal = d_proc + d_queue + d_trans + d_prop
- Processing: bit errors and output link, under a microsecond
- Queueing: depends on congestion, the varying term
- Transmission L/R and propagation d/s are different delays

**Difficulty:** Medium

**Topic:** Packet delay: four sources

**Source:** Chapter 1, slides 48 and 49

---

### ORAL-002

**Question:**
Why is packet switching a better fit for bursty data than circuit switching, and what does it cost?

**Model answer:**
Packet switching shares the network's resources on demand instead of reserving them. A bursty application has data to send only some of the time, so reserving a circuit for it wastes capacity whenever it is silent. The slides' example makes the gain concrete: on a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10 percent of the time, circuit switching serves 10 users while packet switching serves 35 with a probability below 0.0004 that more than 10 are active at once. The cost is that congestion becomes possible: packets can queue and be lost through buffer overflow, which is why protocols for reliable data transfer and congestion control are needed.

**Key points:**
- Resource sharing instead of reservation
- No call setup, simpler
- 10 users with circuits versus 35 users with packets in the slide's example
- The cost is congestion, delay and loss

**Difficulty:** Medium

**Topic:** Packet switching versus circuit switching

**Source:** Chapter 1, slides 35 and 36

---

### ORAL-003

**Question:**
Explain how the Internet is structured as a network of networks, and why it evolved that way.

**Model answer:**
Hosts connect through access ISPs, and access ISPs must be interconnected so that any two hosts can exchange packets. Connecting every access ISP directly to every other would need on the order of N squared links, which does not scale. Connecting each access ISP to one global transit ISP works until competitors appear; the competitors then need to interconnect, which is what Internet exchange points and peering links provide. Regional ISPs arise to aggregate access networks, and content provider networks build their own infrastructure to bring content close to users and often bypass the tier-1 and regional ISPs. At the centre are a small number of well-connected tier-1 ISPs with national and international coverage.

**Key points:**
- Access ISPs, then regional, then tier-1 ISPs
- O(N squared) direct interconnection does not scale
- IXPs and peering links interconnect competing ISPs
- Content provider networks bypass the hierarchy to reach users directly

**Difficulty:** Medium

**Topic:** Internet structure

**Source:** Chapter 1, slides 37 to 45

---

### ORAL-004

**Question:**
What is encapsulation, and how does it explain the difference between what a switch and a router must read?

**Model answer:**
Encapsulation is each layer adding its own header to the data it receives from the layer above. The application message M becomes a transport segment Ht followed by M, the segment becomes a network datagram Hn followed by Ht followed by M, and the datagram becomes a link frame Hl followed by Hn followed by Ht followed by M. Because each layer treats the layer above's data as opaque payload, a link-layer switch only needs to read the link header Hl to forward a frame to the next hop, while a router must read the network header Hn to decide the next hop across the network. This is also why a layer can be changed without changing the layers above it.

**Key points:**
- Each layer adds its own header: Ht, Hn, Hl
- The names: message, segment, datagram, frame
- Switch reads the link header; router reads the network header
- Opacity is what gives layering its modularity

**Difficulty:** Medium

**Topic:** Encapsulation

**Source:** Chapter 1, slides 71 to 76

---

### ORAL-005

**Question:**
What is the difference between transmission delay and propagation delay, and why does the lecture insist they are different?

**Model answer:**
Transmission delay is the time needed to push an entire packet onto the link, and it equals L over R, the packet length in bits divided by the link's transmission rate. Propagation delay is the time for a signal to travel the length of the physical link, and it equals d over s, the link length divided by the propagation speed, about 2 times 10 to the 8 metres per second. They are different because one depends on the packet and the link rate while the other depends on distance and the medium. A short link at a low rate can have a large transmission delay and a small propagation delay, so treating them as one delay would give the wrong answer.

**Key points:**
- Transmission delay L/R, from packet length and link rate
- Propagation delay d/s, from distance and medium speed
- One depends on the packet, the other on the distance
- The slides stress "dtrans and dprop very different"

**Difficulty:** Medium

**Topic:** Packet delay: four sources

**Source:** Chapter 1, slides 49 and 50

---

### ORAL-006

**Question:**
How does traceroute measure delay to each router along a path?

**Model answer:**
Traceroute sends three packets for each hop, and each of those packets has a time-to-live field set to the hop number i. When the time-to-live reaches zero at router i, that router returns a packet to the sender, and the sender measures the interval between sending the probe and receiving the reply. Doing this for i equal to 1, 2, 3 and so on gives the delay to each router along the path in turn, three measurements per hop. A star in the output means no reply came back, either because the probe was lost or because the router does not answer.

**Key points:**
- Three probes per hop
- Time-to-live set to the hop number
- The router returns a packet; the sender times the round trip
- A star means no response

**Difficulty:** Medium

**Topic:** Real Internet delays and routes

**Source:** Chapter 1, slides 53 and 54

---

## AUTHOR NOTES (OPTIONAL)

- Source material used: Chapter 1, Introduction, Computer Networking: A Top-Down Approach, 8th edition (Kurose and Ross), 84 slides, as taught by Dr. Mohammed Mahfouz.
- Questions are written only from the slides. Where a slide states a result without deriving it (the 0.0004 probability), the question asks only what the slide states.
