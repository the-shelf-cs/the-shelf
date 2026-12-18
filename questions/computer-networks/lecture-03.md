## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-03`
- lecture_title: `The Transport Layer: Multiplexing, Reliable Transfer, TCP and Congestion`

---

## MCQ

### MCQ-001

**Question:**
Which fields does TCP use to demultiplex an arriving segment to the correct socket?

**Options:**
- A) The destination port number only
- B) The source and destination IP addresses and port numbers
- C) The sequence number and acknowledgement number
- D) The checksum and the receive window

**Correct answer:** B

**Explanation:**
The slides say a TCP socket is identified by the 4-tuple of source IP address, source port number, destination IP address and destination port number, and the receiver uses all four values. UDP, by contrast, uses the destination port only.

**Difficulty:** Easy

**Topic:** Connection-oriented demultiplexing

**Source:** Chapter 3, slides 25 to 27

---

### MCQ-002

**Question:**
What does the UDP checksum field contain?

**Options:**
- A) The length of the segment in bytes
- B) The one's complement sum of the segment's contents treated as 16-bit integers
- C) The destination port number
- D) A sequence number for the datagram

**Correct answer:** B

**Explanation:**
The Internet checksum slide says the sender treats the contents of the UDP segment, including header fields and IP addresses, as a sequence of 16-bit integers and puts the one's complement sum in the checksum field.

**Difficulty:** Easy

**Topic:** UDP checksum

**Source:** Chapter 3, slides 36 to 38

---

### MCQ-003

**Question:**
What is the fatal flaw of rdt2.0?

**Options:**
- A) It has no checksum
- B) It cannot handle a corrupted ACK or NAK
- C) It sends more than one packet at a time
- D) It has no timer

**Correct answer:** B

**Explanation:**
If the ACK or NAK is corrupted the sender does not know what happened at the receiver, and it cannot simply retransmit because that may duplicate a packet the receiver already delivered. rdt2.1 fixes this with sequence numbers.

**Difficulty:** Easy

**Topic:** rdt2.0

**Source:** Chapter 3, slide 55

---

### MCQ-004

**Question:**
In Go-Back-N, what does the sender do on timeout(n)?

**Options:**
- A) Retransmits only packet n
- B) Retransmits packet n and all higher sequence number packets in the window
- C) Retransmits nothing and waits for a duplicate ACK
- D) Retransmits the whole file

**Correct answer:** B

**Explanation:**
The Go-Back-N sender slide states that timeout(n) retransmits packet n and all higher sequence number packets in the window. Selective Repeat, by contrast, retransmits only the single packet whose timer expired.

**Difficulty:** Easy

**Topic:** Go-Back-N

**Source:** Chapter 3, slide 72

---

### MCQ-005

**Question:**
What does the TCP acknowledgement number contain?

**Options:**
- A) The sequence number of the last byte received
- B) The sequence number of the next byte expected from the other side
- C) The number of bytes in the receive buffer
- D) The number of segments received so far

**Correct answer:** B

**Explanation:**
The slides say the acknowledgement number is the seq # of the next byte expected from the other side, and that TCP ACKs are cumulative. The sequence number, by contrast, counts bytes of data into the byte stream.

**Difficulty:** Easy

**Topic:** TCP sequence numbers and ACKs

**Source:** Chapter 3, slide 84

---

### MCQ-006

**Question:**
With EstimatedRTT = 100 ms and DevRTT = 10 ms, what is the TCP timeout interval?

**Options:**
- A) 100 ms
- B) 110 ms
- C) 140 ms
- D) 400 ms

**Correct answer:** C

**Explanation:**
TimeoutInterval = EstimatedRTT + 4 times DevRTT, so 100 + 4(10) = 140 ms. The safety margin grows with the variation in the RTT estimate.

**Difficulty:** Medium

**Topic:** TCP timeout

**Source:** Chapter 3, slide 88

---

### MCQ-007

**Question:**
What triggers TCP fast retransmit?

**Options:**
- A) A timeout on the oldest unacknowledged segment
- B) Receipt of three additional ACKs for the same data
- C) A zero receive window
- D) A SYN segment arriving out of order

**Correct answer:** B

**Explanation:**
The fast retransmit slide says that if the sender receives three additional ACKs for the same data (triple duplicate ACKs), it resends the unacknowledged segment with the smallest sequence number without waiting for the timer.

**Difficulty:** Easy

**Topic:** TCP fast retransmit

**Source:** Chapter 3, slide 93

---

### MCQ-008

**Question:**
What does the rwnd field in the TCP header advertise?

**Options:**
- A) The congestion window the sender should use
- B) The number of bytes the receiver is willing to accept, based on free buffer space
- C) The maximum segment size
- D) The number of retransmissions allowed

**Correct answer:** B

**Explanation:**
The flow control slides say the receiver advertises free buffer space in the rwnd field, and the sender limits unacknowledged in-flight data to the received rwnd, which guarantees the receive buffer will not overflow.

**Difficulty:** Easy

**Topic:** TCP flow control

**Source:** Chapter 3, slide 99

---

### MCQ-009

**Question:**
How does TCP Tahoe react to a loss detected by timeout?

**Options:**
- A) It cuts cwnd in half
- B) It cuts cwnd to 1 MSS
- C) It keeps cwnd unchanged
- D) It doubles cwnd

**Correct answer:** B

**Explanation:**
The AIMD slide says the sending rate is cut in half on loss detected by triple duplicate ACK (TCP Reno) and cut to 1 MSS when loss is detected by timeout (TCP Tahoe).

**Difficulty:** Easy

**Topic:** TCP congestion control

**Source:** Chapter 3, slide 125

---

### MCQ-010

**Question:**
How many round trips does QUIC need to establish reliability, congestion control, authentication and encryption state?

**Options:**
- A) One
- B) Two serial handshakes
- C) Three
- D) None

**Correct answer:** A

**Explanation:**
The QUIC slides say connection establishment sets up reliability, congestion control, authentication, encryption and state in one RTT, compared with HTTP over TCP which needs a TCP handshake followed by a TLS handshake, two serial handshakes.

**Difficulty:** Easy

**Topic:** QUIC

**Source:** Chapter 3, slides 143 and 144

---

### MCQ-011

**Question:**
What is the utilization of stop-and-wait on a 1 Gbps link with a 15 ms propagation delay and 8000-bit packets?

**Options:**
- A) About 0.027 percent
- B) About 27 percent
- C) About 2.7 percent
- D) About 100 percent

**Correct answer:** A

**Explanation:**
Transmission time is 8000/10^9 = 8 microseconds and the round trip is 30 ms, so utilization is about 0.008/30.008, which is 0.00027 or 0.027 percent. The slides use this number to conclude that rdt3.0's performance stinks.

**Difficulty:** Medium

**Topic:** Stop-and-wait performance

**Source:** Chapter 3, slides 67 to 69

---

## TRUE_FALSE

### TF-001

**Statement:**
UDP demultiplexes arriving segments using the destination port number only.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The summary slide states that UDP demultiplexing uses the destination port number only, so datagrams with the same destination port but different source addresses go to the same socket.

**Difficulty:** Easy

**Topic:** Multiplexing and demultiplexing

**Source:** Chapter 3, slides 23 and 27

---

### TF-002

**Statement:**
In rdt2.2 the receiver sends a NAK when a packet arrives corrupted.

**Correct answer:** False

**Correction:**
rdt2.2 is NAK-free: instead of a NAK the receiver sends an ACK for the last packet received correctly, including its sequence number, and a duplicate ACK at the sender causes a retransmission.

**Explanation:**
The rdt2.2 slide says it has the same functionality as rdt2.1 using ACKs only, and that TCP uses this approach to be NAK-free.

**Difficulty:** Easy

**Topic:** rdt2.2

**Source:** Chapter 3, slide 59

---

### TF-003

**Statement:**
Selective Repeat retransmits only the packet whose timer expired.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The Selective Repeat slide says the sender maintains a timer for each unacknowledged packet and on timeout retransmits the single unacknowledged packet associated with that timeout.

**Difficulty:** Easy

**Topic:** Selective Repeat

**Source:** Chapter 3, slide 75

---

### TF-004

**Statement:**
TCP acknowledgements are cumulative.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The TCP overview lists cumulative ACKs, and the sequence and ACK slide shows an ACK covering an earlier lost ACK: a cumulative ACK for 120 covers the earlier data.

**Difficulty:** Easy

**Topic:** TCP overview

**Source:** Chapter 3, slides 82 and 92

---

### TF-005

**Statement:**
Congestion control and flow control are the same thing.

**Correct answer:** False

**Correction:**
Flow control is about one sender being too fast for one receiver; congestion control is about too many senders sending too fast for the network.

**Explanation:**
The congestion slide draws the distinction directly: congestion control is too many senders, sending too fast, while flow control is one sender too fast for one receiver.

**Difficulty:** Easy

**Topic:** Congestion

**Source:** Chapter 3, slide 110

---

### TF-006

**Statement:**
The TCP three-way handshake lets the client send data in the third segment.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The three-way handshake slide says the third segment, the ACK for the SYNACK, may contain client-to-server data.

**Difficulty:** Medium

**Topic:** TCP connection management

**Source:** Chapter 3, slide 106

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain how rdt2.0 evolves into rdt3.0, and why each step is needed.

**Model answer:**
rdt2.0 handles a channel that can corrupt bits. It uses a checksum to detect corruption, ACKs and NAKs for feedback, and stop-and-wait so only one packet is in flight. Its fatal flaw is that the ACK or NAK itself can be corrupted, leaving the sender unable to tell what the receiver did; it cannot just retransmit, because that may duplicate a packet already delivered. rdt2.1 adds a sequence number of 0 or 1 to each packet and each acknowledgement so the receiver can detect duplicates, at the cost of twice as many states, since each side must remember which sequence number it expects. rdt2.2 removes the NAK by acknowledging the sequence number of the last correctly received packet, so a duplicate ACK acts as a NAK. rdt3.0 then assumes the channel can also lose packets: it adds a timer, and the sender retransmits if no ACK arrives in a reasonable time, with the sequence numbers handling the duplicates a premature timeout can create.

**Key points:**
- rdt2.0: checksum, ACK/NAK, stop-and-wait
- Flaw: corrupted feedback is ambiguous
- rdt2.1: sequence numbers and duplicate detection
- rdt2.2: ACK-only, NAK-free
- rdt3.0: timers for loss

**Difficulty:** Medium

**Topic:** Reliable data transfer

**Source:** Chapter 3, slides 49 to 64

---

### ORAL-002

**Question:**
Compare Go-Back-N and Selective Repeat, and explain the window-size requirement in Selective Repeat.

**Model answer:**
Both protocols pipeline, keeping a window of up to N consecutive sequence numbers, and both need a larger sequence number space than stop-and-wait. Go-Back-N uses cumulative acknowledgements and a single timer for the oldest in-flight packet; on a timeout it retransmits that packet and every higher packet in the window, and the receiver only acknowledges the highest in-order packet, discarding or buffering out-of-order ones. Selective Repeat acknowledges each correctly received packet individually, keeps a timer per packet, buffers out-of-order packets, and on a timeout resends only the missing packet, so it does not waste bandwidth. The cost is more state, and it needs a sequence number space at least twice the window size: with four sequence numbers and a window of three, the slides show a retransmitted packet being accepted as a new one, because the receiver cannot tell the old copy from a new packet.

**Key points:**
- Both use a window of N and pipeline
- GBN: cumulative ACKs, one timer, resends n and above
- SR: individual ACKs, per-packet timers, resends only n
- SR needs sequence space larger than the window

**Difficulty:** Hard

**Topic:** Pipelined protocols

**Source:** Chapter 3, slides 72 to 80

---

### ORAL-003

**Question:**
How does TCP estimate the round-trip time and choose its timeout?

**Model answer:**
TCP measures SampleRTT as the time from transmitting a segment to receiving its acknowledgement, ignoring retransmissions. Because SampleRTT varies, TCP keeps an exponential weighted moving average, EstimatedRTT, updated as (1 minus alpha) times the old estimate plus alpha times the new sample, with alpha typically 0.125, so the influence of past samples decays exponentially. It also keeps DevRTT, an EWMA of the absolute difference between SampleRTT and EstimatedRTT, with beta typically 0.25. The timeout interval is EstimatedRTT plus four times DevRTT: the estimate plus a safety margin that grows when the RTT is varying a lot, so TCP does not retransmit prematurely.

**Key points:**
- SampleRTT, retransmissions ignored
- EstimatedRTT is an EWMA with alpha 0.125
- DevRTT is an EWMA of the deviation, beta 0.25
- TimeoutInterval = EstimatedRTT + 4 DevRTT

**Difficulty:** Medium

**Topic:** TCP timeout

**Source:** Chapter 3, slides 86 to 88

---

### ORAL-004

**Question:**
Explain how TCP's congestion control works from connection start to steady state.

**Model answer:**
TCP starts in slow start with cwnd = 1 MSS and doubles cwnd every RTT, so the rate grows exponentially until it reaches ssthresh. From then on it is in congestion avoidance and increases cwnd linearly, by about one MSS per RTT. On a loss event it reacts multiplicatively: a timeout sets ssthresh to half of cwnd and cwnd to 1 MSS, while three duplicate ACKs set ssthresh to half of cwnd and cwnd to ssthresh plus three and retransmit the missing segment immediately, which is fast retransmit. The result is the AIMD sawtooth, rising linearly and dropping at each loss, which probes for available bandwidth and has been shown to optimise flow rates network-wide and to be stable.

**Key points:**
- Slow start: cwnd = 1 MSS, doubling every RTT
- Switch to linear at ssthresh
- Multiplicative decrease on loss: half on triple duplicate ACK, 1 MSS on timeout
- AIMD produces the sawtooth and is stable

**Difficulty:** Medium

**Topic:** TCP congestion control

**Source:** Chapter 3, slides 124 to 129

---

### ORAL-005

**Question:**
Why is a two-way handshake not enough, and what does the third message add?

**Model answer:**
A two-way handshake fails because the network has variable delays, retransmitted messages after loss, and reordering, and neither side can see the other. The slides show two failures: a half-open connection, where the server keeps state for a client that has already terminated after a retransmitted request, and a case where duplicate data is accepted. The third message of the three-way handshake fixes this. The client sends a SYN with its initial sequence number x, the server replies with a SYNACK carrying its own initial sequence number y and acknowledging x+1, and the client acknowledges y+1. Now each side knows the other's initial sequence number has arrived and that the other is live, and the third segment may already carry data.

**Key points:**
- Two-way fails: variable delay, retransmission, reordering, no visibility
- Failures: half-open connection, duplicate data accepted
- Three-way: SYN, SYNACK, ACK
- Third segment can carry data

**Difficulty:** Medium

**Topic:** TCP connection management

**Source:** Chapter 3, slides 102 to 108

---

### ORAL-006

**Question:**
What are the costs of congestion, and how do end-end and network-assisted control differ?

**Model answer:**
Congestion means too many sources sending too much data too fast. Its costs build up in the slides' three scenarios: with infinite buffers, delay grows as the arrival rate approaches capacity; with finite buffers, retransmissions and unneeded duplicates waste capacity and lower the achievable throughput; and with multi-hop paths, a packet dropped downstream has already consumed upstream transmission capacity and buffering, so that work is wasted. End-end congestion control, which TCP uses, gets no explicit feedback from the network and infers congestion from observed loss or delay. Network-assisted control has routers give direct feedback to the hosts, either indicating the congestion level or explicitly setting a sending rate, as with TCP ECN, ATM and DECbit.

**Key points:**
- Costs: delay, loss, wasted retransmissions, wasted upstream capacity
- End-end: infer from loss or delay, no explicit feedback
- Network-assisted: routers signal congestion, e.g. ECN
- TCP uses AIMD as its end-end approach

**Difficulty:** Medium

**Topic:** Congestion control

**Source:** Chapter 3, slides 110 to 122

---

## AUTHOR NOTES (OPTIONAL)

- Source material used: Chapter 3, Transport Layer, Computer Networking: A Top-Down Approach, 8th edition (Kurose and Ross), 146 slides, as taught by Dr. Mohammed Mahfouz.
- The deck is a set of slide images with no text layer; questions use only content that is legible on the rendered slides.
