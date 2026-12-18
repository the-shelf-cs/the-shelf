## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-02`
- lecture_title: `Applications on the Internet: HTTP, Cookies, DNS, P2P and Sockets`

---

## MCQ

### MCQ-001

**Question:**
Which identifier does a process need in order to receive messages?

**Options:**
- A) The IP address of its host only
- B) A port number only
- C) Both the IP address of the host and a port number
- D) The MAC address of its network card

**Correct answer:** C

**Explanation:**
The slides say the identifier includes both the IP address and the port numbers associated with the process on that host, because many processes can run on the same host. HTTP servers use port 80 and mail servers port 25.

**Difficulty:** Easy

**Topic:** Addressing processes

**Source:** Chapter 2, slide 10

---

### MCQ-002

**Question:**
What is the response time for one object under non-persistent HTTP?

**Options:**
- A) One RTT plus file transmission time
- B) Two RTTs plus file transmission time
- C) Three RTTs plus file transmission time
- D) File transmission time only

**Correct answer:** B

**Explanation:**
One RTT is needed to initiate the TCP connection and one RTT for the HTTP request and the first bytes of the response, and then the file is transmitted. The slide writes it as 2RTT + file transmission time.

**Difficulty:** Easy

**Topic:** Non-persistent HTTP

**Source:** Chapter 2, slide 24

---

### MCQ-003

**Question:**
Which transport service does UDP provide according to the slides?

**Options:**
- A) Reliable transfer with flow control
- B) Congestion control and timing guarantees
- C) Unreliable data transfer with no reliability, flow control, congestion control, timing or security
- D) Encrypted transfer with connection setup

**Correct answer:** C

**Explanation:**
The UDP slide lists what UDP does not provide: reliability, flow control, congestion control, timing, throughput guarantee, security and connection setup. It offers unreliable data transfer between the sending and receiving process.

**Difficulty:** Easy

**Topic:** Internet transport services

**Source:** Chapter 2, slide 14

---

### MCQ-004

**Question:**
In the cookie example, what does the server send in the first HTTP response so the browser will identify itself later?

**Options:**
- A) `cookie: 1678`
- B) `set-cookie: 1678`
- C) `If-modified-since: 1678`
- D) `Host: 1678`

**Correct answer:** B

**Explanation:**
The server creates ID 1678 and returns it in the response header `set-cookie: 1678`. Later requests from that browser carry `cookie: 1678`, which the server uses for a cookie-specific action.

**Difficulty:** Easy

**Topic:** Cookies

**Source:** Chapter 2, slide 34

---

### MCQ-005

**Question:**
In the caching example, the access link runs at 1.54 Mbps and the average data rate to browsers is 1.50 Mbps. What is the access link utilisation?

**Options:**
- A) 0.0097
- B) 0.58
- C) 0.97
- D) 1.54

**Correct answer:** C

**Explanation:**
Utilisation is the average data rate divided by the link rate: 1.50/1.54 = 0.97. That high utilisation is the problem the slide describes, because queueing delays grow at high utilisation. With a cache and a 0.4 hit rate, the rate over the link becomes 0.9 Mbps and utilisation falls to 0.58.

**Difficulty:** Medium

**Topic:** Web caches

**Source:** Chapter 2, slides 44 and 47

---

### MCQ-006

**Question:**
What does an HTTP response with status code 304 mean?

**Options:**
- A) The requested object was not found
- B) The object has not been modified since the date in If-modified-since, so no object is sent
- C) The object moved permanently to a new location
- D) The request was not understood by the server

**Correct answer:** B

**Explanation:**
The conditional GET slide shows `HTTP/1.0 304 Not Modified` as the response when the browser-cached copy is up to date, and 200 OK with the data when the object has changed.

**Difficulty:** Easy

**Topic:** Conditional GET

**Source:** Chapter 2, slide 48

---

### MCQ-007

**Question:**
Which HTTP/2 change addresses head-of-line blocking?

**Options:**
- A) Dividing objects into frames and scheduling the frames
- B) Removing status codes
- C) Requiring a new TCP connection for every object
- D) Sending objects strictly in the order requested

**Correct answer:** A

**Explanation:**
HTTP/2 divides objects into frames and schedules those frames so that small objects are not stuck behind a large one. The slide shows O2, O3 and O4 delivered quickly while O1 is slightly delayed.

**Difficulty:** Easy

**Topic:** HTTP/2

**Source:** Chapter 2, slides 51 and 52

---

### MCQ-008

**Question:**
Which DNS record type maps a domain to the hostname of its authoritative name server?

**Options:**
- A) A
- B) NS
- C) CNAME
- D) MX

**Correct answer:** B

**Explanation:**
The record slide gives type=A as hostname to IP address, type=NS as domain to the hostname of the authoritative name server for that domain, type=CNAME as alias to canonical name, and type=MX as the name of the SMTP mail server.

**Difficulty:** Easy

**Topic:** DNS records

**Source:** Chapter 2, slide 75

---

### MCQ-009

**Question:**
In BitTorrent, which peers does a peer send chunks to under tit-for-tat?

**Options:**
- A) Every peer in the torrent
- B) The four peers currently sending it chunks at the highest rate
- C) The peers with the lowest upload rate
- D) Only the tracker

**Correct answer:** B

**Explanation:**
The slide says Alice sends chunks to those four peers currently sending her chunks at the highest rate, and the others are choked. The top four are re-evaluated every 10 seconds, and every 30 seconds one more peer is optimistically unchoked.

**Difficulty:** Easy

**Topic:** BitTorrent

**Source:** Chapter 2, slide 88

---

### MCQ-010

**Question:**
Why does the TCP server call `accept()` instead of using its welcoming socket for the conversation?

**Options:**
- A) Because `accept()` returns a new socket for that particular client, so the welcoming socket stays free for other clients
- B) Because TCP requires two connections per client
- C) Because the welcoming socket cannot send data at all
- D) Because `accept()` converts the socket from UDP to TCP

**Correct answer:** A

**Explanation:**
The slides say that when contacted by a client, the server TCP creates a new socket for the server process to communicate with that particular client, which allows the server to talk with multiple clients. The client's source port and IP address distinguish the clients.

**Difficulty:** Medium

**Topic:** Socket programming with TCP

**Source:** Chapter 2, slides 112 and 113

---

### MCQ-011

**Question:**
What does DASH put on the client side?

**Options:**
- A) The encoding of the video into chunks
- B) The decision of when to request a chunk, at what rate, and from which server
- C) The storage of all rate encodings in one file
- D) The manifest file itself

**Correct answer:** B

**Explanation:**
The DASH slides say the intelligence is at the client: the client determines when to request a chunk so the buffer neither starves nor overflows, what encoding rate to request, and where to request it from. The server divides the video into chunks, encodes each at several rates, and provides a manifest.

**Difficulty:** Easy

**Topic:** Streaming multimedia

**Source:** Chapter 2, slides 98 and 99

---

## TRUE_FALSE

### TF-001

**Statement:**
In the peer-to-peer architecture there is an always-on server that peers contact.

**Correct answer:** False

**Correction:**
In the peer-to-peer architecture there is no always-on server; arbitrary end systems communicate directly, each requesting service from other peers and providing service in return.

**Explanation:**
The P2P slide states there is no always-on server, and lists self scalability and intermittent connectivity as its properties. The always-on server belongs to the client-server architecture.

**Difficulty:** Easy

**Topic:** Architectures

**Source:** Chapter 2, slides 6 and 7

---

### TF-002

**Statement:**
HTTP is a stateless protocol: the server maintains no information about past client requests.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The HTTP overview slide says HTTP is stateless, and notes that protocols which maintain state are complex because past history must be maintained and reconciled after a crash.

**Difficulty:** Easy

**Topic:** HTTP overview

**Source:** Chapter 2, slide 20

---

### TF-003

**Statement:**
SMTP is a pull protocol: the client pulls messages from the server.

**Correct answer:** False

**Correction:**
SMTP is a push protocol: the sending mail server pushes the message to the receiving mail server. HTTP is the pull protocol in the comparison.

**Explanation:**
The SMTP observations slide compares the two directly: HTTP is client pull, SMTP is client push.

**Difficulty:** Easy

**Topic:** SMTP

**Source:** Chapter 2, slide 60

---

### TF-004

**Statement:**
In an iterated DNS query, the contacted server replies with the name of the server to contact next.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The iterated query slide defines it that way: the contacted server replies with the name of the server to contact, saying it does not know the name but the requester should ask that server.

**Difficulty:** Easy

**Topic:** DNS resolution

**Source:** Chapter 2, slide 72

---

### TF-005

**Statement:**
In P2P file distribution, the minimum distribution time grows linearly with the number of peers, just as it does in client-server.

**Correct answer:** False

**Correction:**
The P2P time stays nearly flat as the number of peers grows, because each peer adds upload capacity as well as demand. It is the client-server time that grows linearly in N.

**Explanation:**
The comparison graph shows the client-server curve rising linearly and the P2P curve levelling off. The P2P formula has NF in the numerator but also the sum of peer upload rates in the denominator.

**Difficulty:** Medium

**Topic:** File distribution

**Source:** Chapter 2, slides 83 to 85

---

### TF-006

**Statement:**
With UDP sockets the client must attach the server address to every datagram it sends.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The UDP slide says there is no connection and the sender explicitly attaches the IP destination address and port number to each packet. The TCP client, by contrast, connects once and then sends without an address.

**Difficulty:** Easy

**Topic:** Socket programming with UDP

**Source:** Chapter 2, slide 108

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain what a cookie is made of and how the four components work together to keep state.

**Model answer:**
A cookie has four components: a cookie header line in the HTTP response message, a cookie header line in the next HTTP request message, a cookie file kept on the user's host and managed by the browser, and a back-end database at the web site. When the first request arrives, the site creates a unique identifier, stores an entry for it in its database, and returns it in the response with set-cookie. The browser writes it into its cookie file and includes it in every later request to that site. The server reads the identifier, looks up its entry, and performs a cookie-specific action. That is how a stateless protocol supports multi-step transactions such as a shopping cart or an authenticated session.

**Key points:**
- Set-cookie in the response, cookie in later requests
- A cookie file on the client, a database on the server
- State is carried in the messages, not held at the protocol endpoints
- Used for authorization, carts, recommendations and session state

**Difficulty:** Medium

**Topic:** Cookies

**Source:** Chapter 2, slides 32 to 35

---

### ORAL-002

**Question:**
Walk through the caching example and say whether a cache or a faster link is the better answer.

**Model answer:**
The institution has a 1.54 Mbps access link, a 2 second RTT to the origin server, objects of 100 Kbit and 15 requests per second, so the average data rate is 1.50 Mbps and the access link runs at 0.97 utilisation. At that utilisation queueing delays become large, and the end-to-end delay is 2 seconds plus minutes. Buying a 154 Mbps link drops utilisation to 0.0097 and the delay to milliseconds, but the link is expensive. Installing a cache is cheap: with a hit rate of 0.4, only 60 percent of requests reach the origin, so the rate over the access link is 0.6 times 1.50, which is 0.9 Mbps, and utilisation is 0.9 divided by 1.54, which is 0.58, low enough that queueing is milliseconds. The average end-to-end delay becomes 0.6 times 2.01 plus 0.4 times about a millisecond, roughly 1.2 seconds, which is better than the fast link and cheaper.

**Key points:**
- 1.50/1.54 = 0.97 utilisation is the problem
- Faster link: 0.0097 utilisation, expensive
- Cache with 0.4 hit rate: 0.58 utilisation, cheap
- Average delay about 1.2 s, better than the fast link

**Difficulty:** Hard

**Topic:** Web caches

**Source:** Chapter 2, slides 44 to 47

---

### ORAL-003

**Question:**
Describe the DNS hierarchy and explain the difference between an iterated and a recursive query.

**Model answer:**
DNS is a distributed hierarchical database. At the top are the root name servers, the contact of last resort for names that cannot be resolved; then the top-level domain servers responsible for .com, .org, .edu and the country domains; then the authoritative servers of each organisation, which hold the actual hostname-to-IP mappings. A host sends its query to its local DNS server, which does not strictly belong to the hierarchy. In an iterated query that local server asks each level in turn and each reply names the next server to contact, so the local server does the walking. In a recursive query the contacted server takes on the work of resolution itself and returns the final answer, which places the load on the upper levels of the hierarchy. Caching in any of these servers shortens both, until the record's TTL expires.

**Key points:**
- Root, top-level domain, authoritative servers, plus the local DNS server
- Iterated: each reply names the next server to ask
- Recursive: the contacted server resolves the name itself
- Caching with TTL shortens resolution but can be stale

**Difficulty:** Medium

**Topic:** DNS

**Source:** Chapter 2, slides 64 to 74

---

### ORAL-004

**Question:**
Why is P2P file distribution faster than client-server as N grows, and what does BitTorrent's tit-for-tat add?

**Model answer:**
In client-server the server must upload N copies, so the distribution time is at least NF over us and grows linearly with N. In P2P the server uploads only one copy, and although the peers together must download NF bits, they also together provide upload capacity, so the bound is NF over us plus the sum of the peers' upload rates. The numerator grows with N and so does the denominator, because each new peer brings capacity as well as demand, which is why the P2P curve stays nearly flat. Tit-for-tat adds the incentive that makes peers actually contribute: a peer sends chunks to the four peers sending to it at the highest rate and chokes the rest, re-evaluating every 10 seconds, and every 30 seconds it optimistically unchokes a random peer so that newcomers can join the top four. A higher upload rate therefore buys better trading partners and a faster download.

**Key points:**
- Client-server: NF/us, linear in N
- P2P: NF/(us + sum ui), so capacity grows with N
- Tit-for-tat: send to the top four uploaders, choke the rest
- Re-evaluate every 10 s, optimistic unchoke every 30 s

**Difficulty:** Medium

**Topic:** P2P and BitTorrent

**Source:** Chapter 2, slides 82 to 89

---

### ORAL-005

**Question:**
Compare the UDP and TCP client-server socket interactions from the slides.

**Model answer:**
With UDP there is no connection. The server creates a datagram socket, binds it to a port, and then loops on recvfrom, which returns both the message and the client's address; it replies with sendto to that address. The client creates a datagram socket, reads a line, and sends it with sendto, attaching the server name and port every time, then receives the reply and closes. With TCP the server creates a welcoming socket, binds it and listens, then loops on accept; accept returns a new socket for that particular client, and the conversation happens on that socket, so the welcoming socket stays free for others. The client creates a stream socket, connects once to the server's address and port, and then just sends and receives bytes without attaching an address, because the connection already identifies the other end.

**Key points:**
- UDP: no connection, address attached to each datagram, address learned from recvfrom
- TCP: connect once, then a byte stream
- TCP server: welcoming socket plus a new socket per client from accept
- Both examples uppercase a line and send it back

**Difficulty:** Medium

**Topic:** Socket programming

**Source:** Chapter 2, slides 108 to 115

---

### ORAL-006

**Question:**
What problem does playout buffering solve in streaming stored video?

**Model answer:**
Streaming stored video has a continuous playout constraint: during playout the timing must match the original timing, but network delays vary from moment to moment, which is jitter. If the client played each frame as it arrived, jitter would show up as stutter. The client therefore buffers received video and starts playout after a delay, so that the buffer can absorb the variation in arrival times while playout continues at the constant encoded rate. The cost is that extra initial delay, and the benefit is smooth playback as long as the buffer never empties.

**Key points:**
- Continuous playout constraint versus variable network delay (jitter)
- Client-side buffer plus playout delay
- Trade: added start-up delay for smooth playback
- Streaming = encoding + DASH + playout buffering

**Difficulty:** Medium

**Topic:** Video streaming

**Source:** Chapter 2, slides 95 to 99

---

## AUTHOR NOTES (OPTIONAL)

- Source material used: Chapter 2, Application Layer, Computer Networking: A Top-Down Approach, 8th edition (Kurose and Ross), 115 slides, as taught by Dr. Mohammed Mahfouz.
- Questions are built only from the slides. The one question the deck asks but does not answer in this chapter (is TCP fair) is not tested here.
