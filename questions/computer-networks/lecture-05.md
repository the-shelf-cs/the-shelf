## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-05`
- lecture_title: `Network Protocols in Practice: ARP to TCP/IP and the LAN Standards`

---

## MCQ

### MCQ-001

**Question:**
The slide asks whether an address in a packet header identifies the way forward or the message's final destination. Which element of a protocol does that question belong to?

**Options:**
- A) Syntax
- B) Semantics
- C) Timing
- D) Topology

**Correct answer:** B

**Explanation:**
Semantics is the semantic meaning of each bit section: how a pattern is interpreted and what actions to take based on that interpretation. Syntax is the data structure and the order in which the parts occur, and timing is the third element, so the meaning of a field is a semantic question.

**Difficulty:** Easy

**Topic:** Protocol elements

**Source:** Chapter 5, slides 104 and 105

---

### MCQ-002

**Question:**
In the layer comparison on the slide, which OSI layers are marked as not present in the TCP/IP model?

**Options:**
- A) Data link and physical
- B) Transport and network
- C) Presentation and session
- D) Application only

**Correct answer:** C

**Explanation:**
The slide's two-column figure maps OSI's application, presentation and session layers onto the single TCP/IP application layer and marks presentation and session as not present in the model. Data link and physical are present, folded into host-to-network.

**Difficulty:** Easy

**Topic:** OSI and TCP/IP models

**Source:** Chapter 5, slide 107

---

### MCQ-003

**Question:**
A host needs to send a frame to another host on the same LAN and knows only its IP address. What does ARP do first?

**Options:**
- A) Broadcasts an ARP request to the whole network
- B) Checks its ARP cache for an IP-to-MAC mapping
- C) Asks a DNS server for the MAC address
- D) Sends the frame with a broadcast MAC address

**Correct answer:** B

**Explanation:**
The slide's ARP sequence starts with the cache: the device first checks its ARP cache, a table of IP-to-MAC mappings, and only if the address is not there does it broadcast an ARP request. The reply then updates the cache so later traffic needs no new request.

**Difficulty:** Medium

**Topic:** ARP

**Source:** Chapter 5, slides 108, 109 and 121

---

### MCQ-004

**Question:**
RARP is used when a device knows its physical address and needs its logical address. Where does the answer come from?

**Options:**
- A) The device's own configuration file on disk
- B) Another device acting as a server that holds the IP addresses
- C) The DNS server for the domain
- D) The default gateway, in the frame header

**Correct answer:** B

**Explanation:**
The slide says the device creates a RARP request packet and transmits it, and another device on the network that works as a server and has all the IP addresses responds with a RARP response packet containing the sender's IP address. The configuration file on disk is the normal place for a logical address, which is exactly what a device that needs RARP does not have.

**Difficulty:** Medium

**Topic:** RARP

**Source:** Chapter 5, slides 108 and 110

---

### MCQ-005

**Question:**
How do ICMP messages travel, according to the slides?

**Options:**
- A) In their own link-layer frame type, separate from IP
- B) Inside IP datagrams, in the datagram's data area
- C) As TCP segments on port 1
- D) As raw bits on the physical medium, below IP

**Correct answer:** B

**Explanation:**
The slide shows the ICMP message inside an IP packet after the IP header, and states that datagrams carrying ICMP messages are routed exactly like datagrams carrying user data, so they may be lost or discarded; the only difference is that they will not generate another ICMP message.

**Difficulty:** Easy

**Topic:** ICMP

**Source:** Chapter 5, slide 111

---

### MCQ-006

**Question:**
What is the size of the UDP header, and what follows it?

**Options:**
- A) 4 bytes, then the port numbers
- B) 8 bytes, then the data
- C) 20 bytes, then the data
- D) 8 bytes, then the IP header

**Correct answer:** B

**Explanation:**
The slide draws the user datagram as an eight-byte header plus data, and the header holds source port number, destination port number, total length and checksum, 16 bits each. The IP header is not part of the UDP header.

**Difficulty:** Easy

**Topic:** UDP

**Source:** Chapter 5, slides 112 and 114

---

### MCQ-007

**Question:**
Which protocol uses two separate channels, one for commands and responses and one for the actual file?

**Options:**
- A) SMTP
- B) TFTP
- C) FTP
- D) SNMP

**Correct answer:** C

**Explanation:**
FTP uses a control channel, which handles commands and responses between client and server, and a data channel, which is responsible for transferring the actual files. TFTP is a smaller utility, and SMTP and SNMP are mail and management protocols.

**Difficulty:** Easy

**Topic:** FTP

**Source:** Chapter 5, slides 130 and 131

---

### MCQ-008

**Question:**
In the DHCP exchange shown on the slide, what is the order of the four messages?

**Options:**
- A) DISCOVER, OFFER, REQUEST, ACK
- B) OFFER, DISCOVER, ACK, REQUEST
- C) DISCOVER, REQUEST, OFFER, ACK
- D) REQUEST, OFFER, DISCOVER, ACK

**Correct answer:** A

**Explanation:**
The figure numbers the messages: 1 DHCP DISCOVER, an IP address request; 2 DHCP OFFER, an IP address offer; 3 DHCP REQUEST, an IP address selection; 4 DHCP Ack, an IP address acknowledgement. That order is the DORA sequence.

**Difficulty:** Easy

**Topic:** DHCP

**Source:** Chapter 5, slide 134

---

### MCQ-009

**Question:**
Which IEEE standard does the slide give for Token Ring?

**Options:**
- A) 802.3
- B) 802.2
- C) 802.5
- D) 802.1Q

**Correct answer:** C

**Explanation:**
The slide states that the IEEE has defined the Token Ring technology as standard 802.5, and the table beside it lists token passing, 4 and 16 Mbps, star topology and differential Manchester encoding. 802.3 is Ethernet and 802.2 is the LLC header inside an 802.3 frame.

**Difficulty:** Easy

**Topic:** Frame specifications

**Source:** Chapter 5, slides 146 and 147

---

### MCQ-010

**Question:**
In the CSMA/CD flowchart, what happens immediately after a collision is detected?

**Options:**
- A) The transmission continues to the end of the frame
- B) A jam signal is sent, then the host waits according to the backoff strategy
- C) The host sends the frame again at once
- D) The host gives up and drops the frame

**Correct answer:** B

**Explanation:**
On the flowchart, the collision branch goes to "Send Jam signal", then up to "Wait according to Backoff strategy", and back to the test of whether the transmission medium is free. The slide's text adds that after a collision each host waits a short time interval and broadcasts the data again.

**Difficulty:** Medium

**Topic:** CSMA/CD

**Source:** Chapter 5, slides 160 and 161

---

## TRUE_FALSE

### TF-001

**Statement:**
UDP provides sequencing and acknowledgements to make delivery reliable.

**Correct answer:** False

**Correction:**
UDP has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; datagrams are sent independently and the receiving side gets no guarantee of order or reliability.

**Explanation:**
The UDP slides list the absence of windowing, sequencing and acknowledgements as the protocol's defining properties, and say it suits applications that put low latency first, such as audio and video streaming or online gaming.

**Difficulty:** Easy

**Topic:** UDP

**Source:** Chapter 5, slides 112 to 114

---

### TF-002

**Statement:**
According to the comparison table, the OSI transport layer guarantees delivery of packets while the TCP/IP transport layer does not.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
Point 2 of the slide's ten-point comparison says exactly that: in the OSI model the transport layer guarantees the delivery of packets, and in the TCP/IP model the transport layer does not guarantee delivery of packets.

**Difficulty:** Easy

**Topic:** OSI and TCP/IP compared

**Source:** Chapter 5, slide 157

---

### TF-003

**Statement:**
HDLC is a bit-oriented protocol that can run in both half-duplex and full-duplex.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The DLC slide describes HDLC as a bit-oriented protocol, where the data frame is interpreted as a series of bits, which can be communicated in both half-duplex and full-duplex and ensures the data is received in the correct order without error losses.

**Difficulty:** Easy

**Topic:** Data link control

**Source:** Chapter 5, slides 117 and 118

---

### TF-004

**Statement:**
SMTP uses TCP port 25 by default.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The SMTP slide ends with the line "Default SMTP uses TCP port 25", and adds that the protocol is simple and text-based and that Telnet can be used to verify the connection.

**Difficulty:** Easy

**Topic:** SMTP

**Source:** Chapter 5, slide 128

---

### TF-005

**Statement:**
An FDDI network contains two token rings, with the main ring running at 100 Mbit/s.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The FDDI slide says an FDDI network contains two token rings, that the main ring has a 100 Mbit/s capacity, and that FDDI is an ANSI standard supporting 500 stations at 2 kilometres.

**Difficulty:** Easy

**Topic:** FDDI

**Source:** Chapter 5, slide 137

---

### TF-006

**Statement:**
ATM transmits data in variable-length packets, unlike other protocols that use fixed-size packets.

**Correct answer:** False

**Correction:**
ATM transmits all data into small packets of a fixed size, while other protocols transfer variable-length packets.

**Explanation:**
The ATM slide states the fixed-size cell as the protocol's defining difference from other protocols, along with its 155 Mbps rate and its compatibility with video, CD and image.

**Difficulty:** Easy

**Topic:** ATM

**Source:** Chapter 5, slide 143

---

## ORAL_ESSAY

### ORAL-001

**Question:**
What is a protocol, and what are its essential elements? Give the slide's example of each.

**Model answer:**
A protocol is a set of rules for communication between computers on a network: rules that regulate and govern the characteristics of the network, the allowed physical topologies, the access method and the cable type. Its essential elements are semantics, syntax and timing. Syntax is the data structure or format and the order in which the parts occur; the slide's example is a simple protocol that expects the first eight bits of data to be the sender's address, the second eight bits to be the destination address, and the rest of the stream to be the message itself. Semantics is the meaning of each bit section, how a pattern is interpreted and what actions follow from that interpretation; the slide's example is whether an address identifies the way forward or the message's final destination. Protocols are implemented in either hardware or software, and a protocol stack is a collection of protocols defining the interfaces between all the layers.

**Key points:**
- Rules covering topologies, access method and cable type
- Syntax: structure, format and order of the fields
- Semantics: meaning of each bit section and the action it triggers
- Timing as the third element
- Protocols in hardware or software, collected into a stack with interfaces

**Difficulty:** Medium

**Topic:** Protocol elements

**Source:** Chapter 5, slides 104 to 106

---

### ORAL-002

**Question:**
Explain ARP and RARP, including the packets each one sends.

**Model answer:**
Data packets travel through different physical networks, and on the physical level routers and hosts are identified by a physical address, a local address that can only reach a target on the same network. Communication between different networks needs both the physical MAC address and the logical IP address, so a host must be able to give one from the other. ARP maps the logical address to a physical address: each time a server or router needs the physical address of another host or router, it broadcasts an ARP query packet containing the IP address, all devices on the network receive it and check the address, and the device that owns it replies with an ARP response packet carrying its IP and physical address, after which the sender can send everything addressed to that receiver. The second ARP slide adds the cache: the device checks its ARP cache first, broadcasts only on a miss, and stores the reply so later traffic needs no new request. RARP does the reverse, assigning the physical address to a logical address: a device starts and reads the physical address of its NIC, creates a RARP request packet and transmits it, and another device working as a server, which holds all the IP addresses, answers with a RARP response packet containing the sender's IP address.

**Key points:**
- Physical address is local; reaching another network needs both addresses
- ARP: broadcast query with the IP address, unicast reply with the MAC address
- ARP cache checked first, updated from the reply
- RARP: request from a device that has just booted, answered by a server holding the address table

**Difficulty:** Medium

**Topic:** ARP and RARP

**Source:** Chapter 5, slides 108 to 110 and 121 to 122

---

### ORAL-003

**Question:**
Describe the UDP header and explain what UDP does not provide.

**Model answer:**
UDP is a transport layer connectionless protocol that uses port numbers to make process-to-process communication available. Its user datagram is an eight-byte header plus the data, and the header holds the source port number (16 bits), the destination port number (16 bits), the total length (16 bits) and the checksum (16 bits). UDP supports smaller process units, and if it detects errors in a data unit that unit is dropped. Datagrams are sent independently and are unrelated to each other even when they come from the same application code and arrive at the same destination. It has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; it uses IP as its transport and sits at layer 4. On the receiving side the destination port number identifies the application or service, and the datagrams are passed up independently without any guarantee of order or reliability, which suits applications that prioritise low latency and real-time data, such as audio and video streaming or online gaming. The slide's note is that TCP and UDP both carry source and destination port numbers and a checksum field.

**Key points:**
- Eight-byte header: two ports, total length, checksum
- Connectionless, no windowing, no sequencing, no acknowledgements
- Datagrams independent of each other, dropped on error
- Port numbers do process-to-process multiplexing
- Fits low-latency real-time traffic

**Difficulty:** Medium

**Topic:** UDP

**Source:** Chapter 5, slides 112 to 114

---

### ORAL-004

**Question:**
Explain DHCP and the DORA exchange, and say what else besides an address a client gets.

**Model answer:**
DHCP, the Dynamic Host Configuration Protocol, is a set of rules used by a communication device such as a router adapter or a computer on a network that allows the device to request and obtain an IP address from a server. It gives the device an IP address and other settings: a gateway, DNS and the subnet mask. DHCP ensures that all IP addresses are unique and that address management is done centrally, and the allocation of addresses expires after a determined time. It works in four phases known as DORA: the client sends a DHCP DISCOVER, which the figure labels an IP address request; the server answers with a DHCP OFFER, an IP address offer; the client sends a DHCP REQUEST, an IP address selection; and the server closes with a DHCP ACK, an IP address acknowledgement. The figure shows the exchange on one LAN segment, a server and a client joined by a hub, with a sniffer attached, which is possible because the early messages are broadcast.

**Key points:**
- DHCP hands out an address plus gateway, DNS and subnet mask
- Addresses are unique and centrally managed, and leases expire
- Four messages: DISCOVER, OFFER, REQUEST, ACK
- The client asks, the server offers, the client chooses, the server confirms

**Difficulty:** Medium

**Topic:** DHCP

**Source:** Chapter 5, slides 133 and 134

---

### ORAL-005

**Question:**
Compare the Ethernet and Token Ring frame specifications as the slides present them.

**Model answer:**
The two main frame types are Ethernet and Token Ring, and there are four different types of Ethernet frames, the most popular being the one described in the IEEE 802.3 standards. The Ethernet frame is a preamble of 8 bytes, of which the last byte is the start-of-frame delimiter, a 6-byte destination address, a 6-byte source address, a 2-byte field that is a type in older Ethernet standards or a length in 802.3, 46 to 1500 bytes of data, and a 4-byte frame check sequence. In the 802.3 form an 802.2 LLC header of 3 or 8 bytes follows the addresses, carrying information about the protocols framed by the packet, which is not present in older Ethernet packets. Token Ring is IEEE standard 802.5: data rates of 4 and 16 Mbps, up to 260 stations per segment on shielded twisted pair or 250 on unshielded, star topology, twisted pair medium, baseband signalling, token passing as the access method, and differential Manchester encoding.

**Key points:**
- Ethernet and Token Ring are the two frame families
- Ethernet frame: preamble, addresses, type or length, data, FCS
- 802.3 replaces the type field's role with a length and adds an 802.2 LLC header
- Token Ring is 802.5: token passing, 4 and 16 Mbps, star on twisted pair, differential Manchester

**Difficulty:** Hard

**Topic:** Frame specifications

**Source:** Chapter 5, slides 145 to 147

---

### ORAL-006

**Question:**
How does the TCP/IP suite relate to the OSI model, and how does a message travel through TCP/IP?

**Model answer:**
TCP/IP is considered an enhanced mode for the OSI model, but OSI has a standard of seven layers and TCP/IP has four. OSI provides layer functioning and defines the functions of all the layers, while TCP/IP is more based on protocols and its protocols are not flexible with other layers; OSI's transport layer guarantees delivery while TCP/IP's does not; OSI follows a horizontal approach and TCP/IP a vertical one; OSI has a separate presentation layer and TCP/IP does not; OSI is a general model and TCP/IP cannot be used in any other application; OSI's network layer gives both connection-oriented and connectionless service while TCP/IP's gives connectionless; OSI has the problem of fitting protocols into the model while TCP/IP does not fit any protocol; protocols are hidden in OSI and easily replaced while in TCP/IP replacing a protocol is not easy; and OSI separates services, interfaces and protocols clearly while TCP/IP does not. Inside TCP/IP, the top layer, TCP, manages assembling a message or file, breaks it into smaller packets for transmission and reassembles the received packets into the original message; the lower layer, IP, handles the address part of each packet so it reaches the right destination, and each gateway checks that address to decide where to forward the message. Packets of the same message may be routed differently, but all reassembly happens at the destination. The suite's application layer holds Telnet, FTP, SMTP, DNS, RIP and SNMP, the transport layer holds TCP, UDP, IGMP and ICMP, the internet layer holds IP and IPSEC, and the network interface layer holds Ethernet, Token Ring, Frame Relay and ATM.

**Key points:**
- Seven layers against four, with presentation and session folded in
- OSI is a general model; TCP/IP is protocol-based and hard to change
- TCP segments and reassembles; IP addresses and routes
- Packets may take different paths, reassembly at the destination
- The suite's four layers and the protocols in each

**Difficulty:** Hard

**Topic:** TCP/IP and OSI

**Source:** Chapter 5, slides 148 to 157

---

## AUTHOR NOTES (OPTIONAL)

- The deck prints numbered descriptions rather than question-and-answer slides; the MCQ and essay sources point at the slides those descriptions sit on.
- Slide numbers are the printed page numbers of the chapter handout, 103 to 162.
