## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-08`
- lecture_title: `Ethernet Technologies: CSMA/CD, Fast Ethernet and Gigabit Ethernet`

---

## MCQ

### MCQ-001

**Question:**
Which IEEE standard defines Ethernet?

**Options:**
- A) 802.3
- B) 802.5
- C) 802.11
- D) 802.2

**Correct answer:** A

**Explanation:**
The slide says Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5, and that IEEE 802.3 LANs are now the dominant LAN type.

**Difficulty:** Easy

**Topic:** LAN standards

**Source:** Chapter 9, slide 221

---

### MCQ-002

**Question:**
Which two media access control methods does the slide name?

**Options:**
- A) CSMA/CD and token passing
- B) TDMA and FDMA
- C) CSMA/CA and ALOHA
- D) Polling and priority queuing

**Correct answer:** A

**Explanation:**
To share bandwidth equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing.

**Difficulty:** Easy

**Topic:** Media access control

**Source:** Chapter 9, slide 220

---

### MCQ-003

**Question:**
Why does the slide say IEEE 802.3 LANs became the dominant LAN type?

**Options:**
- A) Because they need no addressing
- B) Because CSMA/CD can operate at much higher bit rates
- C) Because they use only fibre optic cable
- D) Because they use a central controller

**Correct answer:** B

**Explanation:**
The slide says 802.3 LANs are now dominant mainly because the CSMA/CD MAC method can operate at much higher bit rates, which became possible thanks to advances in transmission technology.

**Difficulty:** Easy

**Topic:** LAN standards

**Source:** Chapter 9, slide 221

---

### MCQ-004

**Question:**
How does an Ethernet network coordinate transmission?

**Options:**
- A) A central controller grants turns to each station
- B) All stations participate in a distributed scheme called CSMA
- C) Each station has a fixed time slot
- D) A token circulates around the cable

**Correct answer:** B

**Explanation:**
An Ethernet network does not have a centralised controller that tells each station how to take its turn. Instead all computers connected to the network participate in a distributed coordinated scheme called Carrier Sense Multiple Access.

**Difficulty:** Easy

**Topic:** CSMA

**Source:** Chapter 9, slides 222 and 223

---

### MCQ-005

**Question:**
In the CSMA/CD flowchart, what does a station do when it detects a collision?

**Options:**
- A) Finishes the current frame and stops
- B) Sends a jam signal, then waits according to the backoff strategy
- C) Switches to the token method
- D) Increases its transmission speed

**Correct answer:** B

**Explanation:**
On the collision branch the station sends a jam signal, then waits according to the backoff strategy and returns to checking whether the medium is free.

**Difficulty:** Easy

**Topic:** CSMA/CD

**Source:** Chapter 9, slide 225

---

### MCQ-006

**Question:**
What happens to data when two stations transmit at the same time on a shared Ethernet medium?

**Options:**
- A) The frames are queued and both are delivered
- B) They collide and are destroyed, so the data must be retransmitted
- C) The later frame is discarded and the earlier one delivered
- D) The medium switches to full duplex

**Correct answer:** B

**Explanation:**
The slide says that if two sets of data are placed on the environment at the same time they will collide, destroying data, and if data are destroyed during transmission they must be retransmitted; after the collision each host waits a short time interval and broadcasts again.

**Difficulty:** Easy

**Topic:** CSMA/CD

**Source:** Chapter 9, slides 225 and 226

---

### MCQ-007

**Question:**
What transmission speed does Fast Ethernet support?

**Options:**
- A) 10 Mbps
- B) 100 Mbps
- C) 1 Gbps
- D) 155 Mbps

**Correct answer:** B

**Explanation:**
The Ethernet protocol gained a new standard supporting 100 Mbps, commonly called Fast Ethernet, which requires more expensive concentrators and hubs as well as network interface cards.

**Difficulty:** Easy

**Topic:** Fast Ethernet

**Source:** Chapter 9, slides 225 and 226

---

### MCQ-008

**Question:**
What is Gigabit Ethernet mainly used for at the time of the slide?

**Options:**
- A) Connections to workstations
- B) Backbones on a network
- C) Wireless access points
- D) Telephone lines

**Correct answer:** B

**Explanation:**
Gigabit Ethernet, at 1 Gbps, is mainly used for backbones on a network at this time, and in the future it is likely to be used for connections to workstations and servers.

**Difficulty:** Easy

**Topic:** Gigabit Ethernet

**Source:** Chapter 9, slide 226

---

### MCQ-009

**Question:**
Which wireless LAN standard does the slide say is compatible with IEEE 802.3 LANs?

**Options:**
- A) IEEE 802.11
- B) IEEE 802.5
- C) IEEE 802.2
- D) IEEE 802.1Q

**Correct answer:** A

**Explanation:**
The slide says several wireless LANs have been developed and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.

**Difficulty:** Easy

**Topic:** Wireless LANs

**Source:** Chapter 9, slides 221 and 222

---

### MCQ-010

**Question:**
Why is a LAN usually built from several segments rather than one shared cable?

**Options:**
- A) Because each MAC method fixes a maximum number of stations and a maximum medium length
- B) Because segments are cheaper than cable
- C) Because routing requires multiple segments
- D) Because Ethernet cannot use repeaters

**Correct answer:** A

**Explanation:**
Both MAC methods have a defined maximum number of connected stations and a maximum length of the transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple segments interconnected by repeaters, bridges or high-speed switches.

**Difficulty:** Medium

**Topic:** LAN structure

**Source:** Chapter 9, slide 220

---

## TRUE_FALSE

### TF-001

**Statement:**
An Ethernet network has a centralised controller that decides which station transmits next.

**Correct answer:** False

**Correction:**
An Ethernet network does not have a centralised controller; all computers participate in a distributed coordinated scheme called Carrier Sense Multiple Access.

**Explanation:**
The slide makes the absence of a central controller the interesting part of Ethernet's coordination mechanism.

**Difficulty:** Easy

**Topic:** CSMA

**Source:** Chapter 9, slides 222 and 223

---

### TF-002

**Statement:**
Token Ring LANs are defined in IEEE 802.5.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide states that Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5.

**Difficulty:** Easy

**Topic:** LAN standards

**Source:** Chapter 9, slide 221

---

### TF-003

**Statement:**
All IEEE 802.3 LANs use fixed wiring, such as coaxial cable, twisted pair or optical fibre.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide says all IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and that wireless LANs were developed separately, with 802.11 compatible with 802.3.

**Difficulty:** Easy

**Topic:** Media

**Source:** Chapter 9, slides 221 and 222

---

### TF-004

**Statement:**
After a collision, a station sends a jam signal before waiting according to the backoff strategy.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The flowchart's collision branch goes to Send Jam signal and then to Wait according to Backoff strategy, before the station tests the medium again.

**Difficulty:** Easy

**Topic:** CSMA/CD

**Source:** Chapter 9, slide 225

---

### TF-005

**Statement:**
Gigabit Ethernet supports 1 Gbps and can run over both fibre optic cable and copper.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide gives 1 Gbps for Gigabit Ethernet and says it can be used with fibre optic cables and copper, naming 1000BaseTX as the copper wire whose formal standard was expected in 1999.

**Difficulty:** Easy

**Topic:** Gigabit Ethernet

**Source:** Chapter 9, slide 226

---

### TF-006

**Statement:**
Fast Ethernet requires cheaper hubs and network interface cards than earlier Ethernet.

**Correct answer:** False

**Correction:**
Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards.

**Explanation:**
The slide's point is that the tenfold speed increase was bought with new, more expensive hardware at both the hub and the network card.

**Difficulty:** Easy

**Topic:** Fast Ethernet

**Source:** Chapter 9, slides 225 and 226

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain the IEEE 802 series and how bandwidth is shared on a LAN.

**Model answer:**
The body responsible for international LAN standards is the IEEE, and all the different types of LAN are part of the IEEE 802 series. They operate over one network of high-speed shared transmission of bits, with all stations and their associated information frames sharing the transmission sessions. To ensure the transmission bandwidth is shared equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing. Both have a defined maximum number of connected stations and a maximum length of the associated transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple LAN segments interconnected by devices such as repeaters or bridges and high-speed switches.

**Key points:**
- IEEE sets the LAN standards, all in the 802 series
- One shared high-speed medium, bandwidth shared among stations
- Two MAC methods: CSMA/CD and token passing
- Each method fixes a maximum station count and medium length
- Therefore LANs are multiple segments joined by repeaters, bridges or switches

**Difficulty:** Medium

**Topic:** LAN standards

**Source:** Chapter 9, slide 220

---

### ORAL-002

**Question:**
Compare IEEE 802.3 and IEEE 802.5, and explain why one became dominant.

**Model answer:**
Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5. The 802.3 family uses the CSMA/CD media access method, while the 802.5 family uses token control. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates, which have become possible thanks to advances in transmission technology in recent years. All IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and the wireless standard compatible with 802.3 is defined in IEEE 802.11.

**Key points:**
- 802.3 is Ethernet with CSMA/CD, 802.5 is Token Ring with a token
- 802.3 dominates because CSMA/CD scales to higher bit rates
- 802.3 media: coax, twisted pair, fibre
- 802.11 is the compatible wireless standard

**Difficulty:** Medium

**Topic:** LAN standards

**Source:** Chapter 9, slides 221 and 222

---

### ORAL-003

**Question:**
Explain CSMA and then CSMA/CD, including what happens after a collision.

**Model answer:**
CSMA is Carrier Sense Multiple Access. The most interesting aspect of Ethernet is the mechanism used to coordinate transmission: there is no centralised controller telling each station how to take its turn on the shared cable, and instead all computers connected to the network participate in a distributed coordinated scheme. Carrier sense means a station listens to the medium before sending; multiple access means every station is attached to the same medium and can transmit on it. CSMA/CD adds collision detection: a node ready to transmit asks whether the medium is free, waits according to a backoff strategy if it is not, and starts sending if it is. While sending it checks for a collision; if two sets of data were placed on the environment at the same time they collide and are destroyed, so the station sends a jam signal, waits according to the backoff strategy, and tries again. If there is no collision it waits for the end of transmission, and network access is finished. After a collision each host waits a short time interval and broadcasts the data again.

**Key points:**
- No central controller, a distributed scheme
- Carrier sense: listen before sending; multiple access: everyone on the medium
- Collision detection: two transmissions destroy each other
- Jam signal, then backoff, then retry
- Data destroyed in a collision must be retransmitted

**Difficulty:** Medium

**Topic:** CSMA/CD

**Source:** Chapter 9, slides 222 to 226

---

### ORAL-004

**Question:**
Describe Fast Ethernet and Gigabit Ethernet and what each one requires.

**Model answer:**
The Ethernet protocol gained a new standard that supports 100 Mbps, developed to enable a higher transmission speed, commonly called Fast Ethernet. Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards, and the slide adds a requirement about the cable. The latest development in the Ethernet standard is a protocol with a transmission speed of 1 Gbps, Gigabit Ethernet, which is mainly used for backbones on a network at this time and is likely in future to be used for connections to workstations and servers. It can be used with fibre optic cables and copper, and the 1000BaseTX copper wire used for Gigabit Ethernet expects its formal standard in 1999. In both cases the MAC method stays the same and the hardware and medium change.

**Key points:**
- Fast Ethernet: 100 Mbps, needs more expensive hubs, concentrators and NICs
- Gigabit Ethernet: 1 Gbps, used for backbones, fibre or copper
- 1000BaseTX is the copper standard, expected in 1999
- Same MAC method, faster hardware underneath

**Difficulty:** Medium

**Topic:** Ethernet speeds

**Source:** Chapter 9, slides 225 and 226

---

### ORAL-005

**Question:**
What does the slide say about wireless LANs and their relation to Ethernet?

**Model answer:**
All IEEE 802.3 LANs use fixed wiring as a transmission medium: coaxial cable, twisted pair, and, most recently, optical fibre. However, the advent of sophisticated palmtops and laptops means that in addition to operating as handheld devices they often need to communicate with computers connected to a wired LAN, so several wireless LANs have been developed, and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.

**Key points:**
- 802.3 is wired: coax, twisted pair, fibre
- Laptops and palmtops need to reach the wired LAN
- Several wireless LANs were developed
- 802.11 is the one compatible with 802.3

**Difficulty:** Easy

**Topic:** Wireless LANs

**Source:** Chapter 9, slides 221 and 222

---

## AUTHOR NOTES (OPTIONAL)

- Slide numbers are the printed page numbers of the chapter handout, 219 to 226.
- The deck prints the CSMA/CD flowchart twice, once in Portuguese and once in English; the figure used here is the English version.
