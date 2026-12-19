/* ==========================================================================
   questions/computer-networks.js
   GENERATED FILE. Do not edit by hand: your changes will be lost.

   Source of truth: questions/computer-networks/<lecture-id>.md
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
  "computer-networks": {
    "slug": "computer-networks",
    "code": "CS",
    "name": "Computer Networks",
    "demo": false,
    "lectures": {
      "lecture-01": {
        "lectureId": "lecture-01",
        "index": 0,
        "title": "What the Internet Is: Nuts and Bolts, Protocols, Delay and Layering",
        "demo": false,
        "source": "questions/computer-networks/lecture-01.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of these is the definition of a protocol given in the lecture?",
            "options": [
              {
                "label": "A",
                "text": "The physical medium that carries bits between a transmitter and a receiver"
              },
              {
                "label": "B",
                "text": "The format and order of messages exchanged among network entities, and the actions taken on message transmission and receipt"
              },
              {
                "label": "C",
                "text": "A reserved circuit between a source and a destination for the duration of a call"
              },
              {
                "label": "D",
                "text": "The table inside a router that maps header values to output links"
              }
            ],
            "answer": "B",
            "explanation": "The protocol slide defines a protocol as the format and order of messages sent and received among network entities, plus the actions taken on message transmission, receipt, or other events. Option D describes a forwarding table and option C describes circuit switching, which are mechanisms a protocol may use, not the definition.",
            "difficulty": "Easy",
            "topic": "What is a protocol",
            "source": "Chapter 1, slide 7"
          },
          {
            "id": "MCQ-002",
            "question": "A host sends a 10 Kbit packet into a link whose transmission rate is 100 Mbps. What is the packet transmission delay?",
            "options": [
              {
                "label": "A",
                "text": "0.1 ms"
              },
              {
                "label": "B",
                "text": "1 ms"
              },
              {
                "label": "C",
                "text": "10 ms"
              },
              {
                "label": "D",
                "text": "100 ms"
              }
            ],
            "answer": "A",
            "explanation": "Transmission delay is L/R. With L = 10 000 bit and R = 100 000 000 bit/s, L/R = 0.0001 s, which is 0.1 ms. This is the one-hop numerical example on the store-and-forward slide.",
            "difficulty": "Easy",
            "topic": "Transmission delay",
            "source": "Chapter 1, slide 30"
          },
          {
            "id": "MCQ-003",
            "question": "On a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10% of the time, how many users can be served under circuit switching?",
            "options": [
              {
                "label": "A",
                "text": "10 users"
              },
              {
                "label": "B",
                "text": "35 users"
              },
              {
                "label": "C",
                "text": "100 users"
              },
              {
                "label": "D",
                "text": "1 user"
              }
            ],
            "answer": "A",
            "explanation": "Circuit switching reserves 100 Mb/s per user, so a 1 Gb/s link holds 10 circuits. Packet switching, by contrast, serves 35 users with a probability below 0.0004 that more than 10 are active at once.",
            "difficulty": "Easy",
            "topic": "Packet switching versus circuit switching",
            "source": "Chapter 1, slide 35"
          },
          {
            "id": "MCQ-004",
            "question": "Which delay term depends on the length of the physical link and the propagation speed in the medium?",
            "options": [
              {
                "label": "A",
                "text": "Processing delay"
              },
              {
                "label": "B",
                "text": "Queueing delay"
              },
              {
                "label": "C",
                "text": "Transmission delay"
              },
              {
                "label": "D",
                "text": "Propagation delay"
              }
            ],
            "answer": "D",
            "explanation": "Propagation delay is d/s, where d is the length of the physical link and s is the propagation speed, about 2 x 10^8 m/s. Transmission delay is L/R and depends on packet length and link rate, not on distance.",
            "difficulty": "Easy",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slide 49"
          },
          {
            "id": "MCQ-005",
            "question": "What does the traffic intensity La/R measure?",
            "options": [
              {
                "label": "A",
                "text": "The ratio of the bit arrival rate at a link to the link's bit service rate"
              },
              {
                "label": "B",
                "text": "The number of packets lost in a router's buffer"
              },
              {
                "label": "C",
                "text": "The time a bit takes to cross the link"
              },
              {
                "label": "D",
                "text": "The number of users a circuit-switched link can serve"
              }
            ],
            "answer": "A",
            "explanation": "L is the packet length, a the average arrival rate and R the link rate, so L times a over R is the arrival rate of bits divided by the service rate of bits. When it approaches 1 the average queueing delay becomes large, and above 1 the average delay is infinite.",
            "difficulty": "Medium",
            "topic": "Queueing delay",
            "source": "Chapter 1, slide 52"
          },
          {
            "id": "MCQ-006",
            "question": "In the traceroute output on the slides, what does a line ending in three stars (`* * *`) mean?",
            "options": [
              {
                "label": "A",
                "text": "The router is the destination"
              },
              {
                "label": "B",
                "text": "No response: the probe was lost or the router does not reply"
              },
              {
                "label": "C",
                "text": "The delay is below one millisecond"
              },
              {
                "label": "D",
                "text": "The packet was retransmitted by the previous node"
              }
            ],
            "answer": "B",
            "explanation": "The slide's footnote says a star means no response, either because the probe was lost or because the router does not reply. In the example this happens at hops 17 and 18, after which the destination at hop 19 still answers.",
            "difficulty": "Easy",
            "topic": "Real Internet delays and routes",
            "source": "Chapter 1, slide 54"
          },
          {
            "id": "MCQ-007",
            "question": "A server link runs at Rs = 100 Mbps and the client link at Rc = 10 Mbps. What is the average end-to-end throughput?",
            "options": [
              {
                "label": "A",
                "text": "110 Mbps"
              },
              {
                "label": "B",
                "text": "100 Mbps"
              },
              {
                "label": "C",
                "text": "10 Mbps"
              },
              {
                "label": "D",
                "text": "55 Mbps"
              }
            ],
            "answer": "C",
            "explanation": "The average end-to-end throughput is min(Rs, Rc). The slower link constrains the path, so it is 10 Mbps, and the client link is the bottleneck.",
            "difficulty": "Easy",
            "topic": "Throughput",
            "source": "Chapter 1, slide 57"
          },
          {
            "id": "MCQ-008",
            "question": "Which two layers are present in the ISO/OSI reference model but missing from the Internet protocol stack?",
            "options": [
              {
                "label": "A",
                "text": "Presentation and session"
              },
              {
                "label": "B",
                "text": "Transport and network"
              },
              {
                "label": "C",
                "text": "Link and physical"
              },
              {
                "label": "D",
                "text": "Application and transport"
              }
            ],
            "answer": "A",
            "explanation": "The OSI model has seven layers. The two the Internet stack does not have are presentation, which lets applications interpret the meaning of data such as encryption and compression, and session, which handles synchronisation, checkpointing and recovery. The slides note that if these services are needed they must be implemented in the application.",
            "difficulty": "Easy",
            "topic": "ISO/OSI reference model",
            "source": "Chapter 1, slide 77"
          },
          {
            "id": "MCQ-009",
            "question": "In encapsulation, what is the unit called after the network layer adds its header?",
            "options": [
              {
                "label": "A",
                "text": "Message"
              },
              {
                "label": "B",
                "text": "Segment"
              },
              {
                "label": "C",
                "text": "Datagram"
              },
              {
                "label": "D",
                "text": "Frame"
              }
            ],
            "answer": "C",
            "explanation": "The application message M becomes a transport segment Ht|M, the segment becomes a network datagram Hn|Ht|M, and the datagram becomes a link frame Hl|Hn|Ht|M. So the network layer produces the datagram.",
            "difficulty": "Easy",
            "topic": "Encapsulation",
            "source": "Chapter 1, slides 71 to 75"
          },
          {
            "id": "MCQ-010",
            "question": "Which access technology gives each subscriber a dedicated line to the central office rather than sharing the medium with neighbours?",
            "options": [
              {
                "label": "A",
                "text": "Cable with HFC"
              },
              {
                "label": "B",
                "text": "DSL"
              },
              {
                "label": "C",
                "text": "WiFi in the home"
              },
              {
                "label": "D",
                "text": "4G cellular"
              }
            ],
            "answer": "B",
            "explanation": "The DSL slide says voice and data are transmitted at different frequencies over a dedicated line to the central office, which is the difference from cable, where homes share the access network to the cable headend.",
            "difficulty": "Easy",
            "topic": "Access networks",
            "source": "Chapter 1, slides 15 and 16"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Forwarding is the global action of determining the source-to-destination paths taken by packets.",
            "answer": false,
            "correction": "Forwarding is the local action of moving an arriving packet from a router's input link to the appropriate output link; routing is the global action that determines the paths.",
            "explanation": "The two core functions slide separates them exactly this way: forwarding uses the destination address in the header and the local forwarding table, while routing runs algorithms that determine paths.",
            "difficulty": "Easy",
            "topic": "The network core",
            "source": "Chapter 1, slide 27"
          },
          {
            "id": "TF-002",
            "statement": "In store-and-forward packet switching, an entire packet must arrive at a router before it can be transmitted on the next link.",
            "answer": true,
            "correction": "N/A",
            "explanation": "This is the definition given on the store-and-forward slide, and it is why the transmission delay L/R is incurred at every hop.",
            "difficulty": "Easy",
            "topic": "Packet switching",
            "source": "Chapter 1, slide 30"
          },
          {
            "id": "TF-003",
            "statement": "In FDM each call is allocated periodic time slots, and in TDM each call is allocated its own frequency band.",
            "answer": false,
            "correction": "In FDM each call is allocated its own frequency band; in TDM time is divided into slots and each call is allocated periodic slots.",
            "explanation": "The slide defines FDM as dividing optical or electromagnetic frequencies into narrow bands with one band per call, and TDM as dividing time into slots with each call getting periodic slots.",
            "difficulty": "Easy",
            "topic": "Circuit switching: FDM and TDM",
            "source": "Chapter 1, slide 34"
          },
          {
            "id": "TF-004",
            "statement": "When the traffic intensity La/R exceeds 1, the average queueing delay becomes infinite.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The queueing delay slide states that when La/R is greater than 1 more work arrives than can be serviced, so the average delay is infinite.",
            "difficulty": "Easy",
            "topic": "Queueing delay",
            "source": "Chapter 1, slide 52"
          },
          {
            "id": "TF-005",
            "statement": "Packet loss happens because bits in the packet are corrupted in transit.",
            "answer": false,
            "correction": "Packet loss happens when a packet arrives at a full buffer and is dropped for lack of space; the packet itself need not be corrupted.",
            "explanation": "The packet loss slide says the queue preceding a link has finite capacity and a packet arriving at a full queue is dropped. Corruption is a different failure, handled by the error check in processing delay.",
            "difficulty": "Medium",
            "topic": "Packet loss",
            "source": "Chapter 1, slide 55"
          },
          {
            "id": "TF-006",
            "statement": "The slides state that the Internet protocol stack includes the presentation and session layers.",
            "answer": false,
            "correction": "The Internet protocol stack does not include the presentation and session layers; if those services are needed they must be implemented in the application.",
            "explanation": "The OSI slide lists the two layers as \"not found in Internet protocol stack\" and says the Internet stack is missing them.",
            "difficulty": "Easy",
            "topic": "ISO/OSI reference model",
            "source": "Chapter 1, slide 77"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the four sources of packet delay and say which one varies with congestion.",
            "modelAnswer": "The nodal delay at a router is the sum of four terms. Processing delay is the time to check the packet for bit errors and determine its output link, typically under a microsecond. Queueing delay is the time the packet waits at the output link for its turn to be transmitted, and it depends on the congestion level of the router. Transmission delay is L over R, the time needed to push the whole packet onto the link. Propagation delay is d over s, the time for the signal to travel the length of the physical link at the speed of the medium. Queueing is the term that varies with congestion, and it is the only one that can grow without bound as the traffic intensity approaches one.",
            "keyPoints": [
              "d_nodal = d_proc + d_queue + d_trans + d_prop",
              "Processing: bit errors and output link, under a microsecond",
              "Queueing: depends on congestion, the varying term",
              "Transmission L/R and propagation d/s are different delays"
            ],
            "difficulty": "Medium",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slides 48 and 49"
          },
          {
            "id": "ORAL-002",
            "question": "Why is packet switching a better fit for bursty data than circuit switching, and what does it cost?",
            "modelAnswer": "Packet switching shares the network's resources on demand instead of reserving them. A bursty application has data to send only some of the time, so reserving a circuit for it wastes capacity whenever it is silent. The slides' example makes the gain concrete: on a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10 percent of the time, circuit switching serves 10 users while packet switching serves 35 with a probability below 0.0004 that more than 10 are active at once. The cost is that congestion becomes possible: packets can queue and be lost through buffer overflow, which is why protocols for reliable data transfer and congestion control are needed.",
            "keyPoints": [
              "Resource sharing instead of reservation",
              "No call setup, simpler",
              "10 users with circuits versus 35 users with packets in the slide's example",
              "The cost is congestion, delay and loss"
            ],
            "difficulty": "Medium",
            "topic": "Packet switching versus circuit switching",
            "source": "Chapter 1, slides 35 and 36"
          },
          {
            "id": "ORAL-003",
            "question": "Explain how the Internet is structured as a network of networks, and why it evolved that way.",
            "modelAnswer": "Hosts connect through access ISPs, and access ISPs must be interconnected so that any two hosts can exchange packets. Connecting every access ISP directly to every other would need on the order of N squared links, which does not scale. Connecting each access ISP to one global transit ISP works until competitors appear; the competitors then need to interconnect, which is what Internet exchange points and peering links provide. Regional ISPs arise to aggregate access networks, and content provider networks build their own infrastructure to bring content close to users and often bypass the tier-1 and regional ISPs. At the centre are a small number of well-connected tier-1 ISPs with national and international coverage.",
            "keyPoints": [
              "Access ISPs, then regional, then tier-1 ISPs",
              "O(N squared) direct interconnection does not scale",
              "IXPs and peering links interconnect competing ISPs",
              "Content provider networks bypass the hierarchy to reach users directly"
            ],
            "difficulty": "Medium",
            "topic": "Internet structure",
            "source": "Chapter 1, slides 37 to 45"
          },
          {
            "id": "ORAL-004",
            "question": "What is encapsulation, and how does it explain the difference between what a switch and a router must read?",
            "modelAnswer": "Encapsulation is each layer adding its own header to the data it receives from the layer above. The application message M becomes a transport segment Ht followed by M, the segment becomes a network datagram Hn followed by Ht followed by M, and the datagram becomes a link frame Hl followed by Hn followed by Ht followed by M. Because each layer treats the layer above's data as opaque payload, a link-layer switch only needs to read the link header Hl to forward a frame to the next hop, while a router must read the network header Hn to decide the next hop across the network. This is also why a layer can be changed without changing the layers above it.",
            "keyPoints": [
              "Each layer adds its own header: Ht, Hn, Hl",
              "The names: message, segment, datagram, frame",
              "Switch reads the link header; router reads the network header",
              "Opacity is what gives layering its modularity"
            ],
            "difficulty": "Medium",
            "topic": "Encapsulation",
            "source": "Chapter 1, slides 71 to 76"
          },
          {
            "id": "ORAL-005",
            "question": "What is the difference between transmission delay and propagation delay, and why does the lecture insist they are different?",
            "modelAnswer": "Transmission delay is the time needed to push an entire packet onto the link, and it equals L over R, the packet length in bits divided by the link's transmission rate. Propagation delay is the time for a signal to travel the length of the physical link, and it equals d over s, the link length divided by the propagation speed, about 2 times 10 to the 8 metres per second. They are different because one depends on the packet and the link rate while the other depends on distance and the medium. A short link at a low rate can have a large transmission delay and a small propagation delay, so treating them as one delay would give the wrong answer.",
            "keyPoints": [
              "Transmission delay L/R, from packet length and link rate",
              "Propagation delay d/s, from distance and medium speed",
              "One depends on the packet, the other on the distance",
              "The slides stress \"dtrans and dprop very different\""
            ],
            "difficulty": "Medium",
            "topic": "Packet delay: four sources",
            "source": "Chapter 1, slides 49 and 50"
          },
          {
            "id": "ORAL-006",
            "question": "How does traceroute measure delay to each router along a path?",
            "modelAnswer": "Traceroute sends three packets for each hop, and each of those packets has a time-to-live field set to the hop number i. When the time-to-live reaches zero at router i, that router returns a packet to the sender, and the sender measures the interval between sending the probe and receiving the reply. Doing this for i equal to 1, 2, 3 and so on gives the delay to each router along the path in turn, three measurements per hop. A star in the output means no reply came back, either because the probe was lost or because the router does not answer.",
            "keyPoints": [
              "Three probes per hop",
              "Time-to-live set to the hop number",
              "The router returns a packet; the sender times the round trip",
              "A star means no response"
            ],
            "difficulty": "Medium",
            "topic": "Real Internet delays and routes",
            "source": "Chapter 1, slides 53 and 54"
          }
        ]
      },
      "lecture-02": {
        "lectureId": "lecture-02",
        "index": 1,
        "title": "Applications on the Internet: HTTP, Cookies, DNS, P2P and Sockets",
        "demo": false,
        "source": "questions/computer-networks/lecture-02.md",
        "counts": {
          "mcq": 11,
          "tf": 6,
          "oral": 6,
          "total": 23
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which identifier does a process need in order to receive messages?",
            "options": [
              {
                "label": "A",
                "text": "The IP address of its host only"
              },
              {
                "label": "B",
                "text": "A port number only"
              },
              {
                "label": "C",
                "text": "Both the IP address of the host and a port number"
              },
              {
                "label": "D",
                "text": "The MAC address of its network card"
              }
            ],
            "answer": "C",
            "explanation": "The slides say the identifier includes both the IP address and the port numbers associated with the process on that host, because many processes can run on the same host. HTTP servers use port 80 and mail servers port 25.",
            "difficulty": "Easy",
            "topic": "Addressing processes",
            "source": "Chapter 2, slide 10"
          },
          {
            "id": "MCQ-002",
            "question": "What is the response time for one object under non-persistent HTTP?",
            "options": [
              {
                "label": "A",
                "text": "One RTT plus file transmission time"
              },
              {
                "label": "B",
                "text": "Two RTTs plus file transmission time"
              },
              {
                "label": "C",
                "text": "Three RTTs plus file transmission time"
              },
              {
                "label": "D",
                "text": "File transmission time only"
              }
            ],
            "answer": "B",
            "explanation": "One RTT is needed to initiate the TCP connection and one RTT for the HTTP request and the first bytes of the response, and then the file is transmitted. The slide writes it as 2RTT + file transmission time.",
            "difficulty": "Easy",
            "topic": "Non-persistent HTTP",
            "source": "Chapter 2, slide 24"
          },
          {
            "id": "MCQ-003",
            "question": "Which transport service does UDP provide according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "Reliable transfer with flow control"
              },
              {
                "label": "B",
                "text": "Congestion control and timing guarantees"
              },
              {
                "label": "C",
                "text": "Unreliable data transfer with no reliability, flow control, congestion control, timing or security"
              },
              {
                "label": "D",
                "text": "Encrypted transfer with connection setup"
              }
            ],
            "answer": "C",
            "explanation": "The UDP slide lists what UDP does not provide: reliability, flow control, congestion control, timing, throughput guarantee, security and connection setup. It offers unreliable data transfer between the sending and receiving process.",
            "difficulty": "Easy",
            "topic": "Internet transport services",
            "source": "Chapter 2, slide 14"
          },
          {
            "id": "MCQ-004",
            "question": "In the cookie example, what does the server send in the first HTTP response so the browser will identify itself later?",
            "options": [
              {
                "label": "A",
                "text": "`cookie: 1678`"
              },
              {
                "label": "B",
                "text": "`set-cookie: 1678`"
              },
              {
                "label": "C",
                "text": "`If-modified-since: 1678`"
              },
              {
                "label": "D",
                "text": "`Host: 1678`"
              }
            ],
            "answer": "B",
            "explanation": "The server creates ID 1678 and returns it in the response header `set-cookie: 1678`. Later requests from that browser carry `cookie: 1678`, which the server uses for a cookie-specific action.",
            "difficulty": "Easy",
            "topic": "Cookies",
            "source": "Chapter 2, slide 34"
          },
          {
            "id": "MCQ-005",
            "question": "In the caching example, the access link runs at 1.54 Mbps and the average data rate to browsers is 1.50 Mbps. What is the access link utilisation?",
            "options": [
              {
                "label": "A",
                "text": "0.0097"
              },
              {
                "label": "B",
                "text": "0.58"
              },
              {
                "label": "C",
                "text": "0.97"
              },
              {
                "label": "D",
                "text": "1.54"
              }
            ],
            "answer": "C",
            "explanation": "Utilisation is the average data rate divided by the link rate: 1.50/1.54 = 0.97. That high utilisation is the problem the slide describes, because queueing delays grow at high utilisation. With a cache and a 0.4 hit rate, the rate over the link becomes 0.9 Mbps and utilisation falls to 0.58.",
            "difficulty": "Medium",
            "topic": "Web caches",
            "source": "Chapter 2, slides 44 and 47"
          },
          {
            "id": "MCQ-006",
            "question": "What does an HTTP response with status code 304 mean?",
            "options": [
              {
                "label": "A",
                "text": "The requested object was not found"
              },
              {
                "label": "B",
                "text": "The object has not been modified since the date in If-modified-since, so no object is sent"
              },
              {
                "label": "C",
                "text": "The object moved permanently to a new location"
              },
              {
                "label": "D",
                "text": "The request was not understood by the server"
              }
            ],
            "answer": "B",
            "explanation": "The conditional GET slide shows `HTTP/1.0 304 Not Modified` as the response when the browser-cached copy is up to date, and 200 OK with the data when the object has changed.",
            "difficulty": "Easy",
            "topic": "Conditional GET",
            "source": "Chapter 2, slide 48"
          },
          {
            "id": "MCQ-007",
            "question": "Which HTTP/2 change addresses head-of-line blocking?",
            "options": [
              {
                "label": "A",
                "text": "Dividing objects into frames and scheduling the frames"
              },
              {
                "label": "B",
                "text": "Removing status codes"
              },
              {
                "label": "C",
                "text": "Requiring a new TCP connection for every object"
              },
              {
                "label": "D",
                "text": "Sending objects strictly in the order requested"
              }
            ],
            "answer": "A",
            "explanation": "HTTP/2 divides objects into frames and schedules those frames so that small objects are not stuck behind a large one. The slide shows O2, O3 and O4 delivered quickly while O1 is slightly delayed.",
            "difficulty": "Easy",
            "topic": "HTTP/2",
            "source": "Chapter 2, slides 51 and 52"
          },
          {
            "id": "MCQ-008",
            "question": "Which DNS record type maps a domain to the hostname of its authoritative name server?",
            "options": [
              {
                "label": "A",
                "text": "A"
              },
              {
                "label": "B",
                "text": "NS"
              },
              {
                "label": "C",
                "text": "CNAME"
              },
              {
                "label": "D",
                "text": "MX"
              }
            ],
            "answer": "B",
            "explanation": "The record slide gives type=A as hostname to IP address, type=NS as domain to the hostname of the authoritative name server for that domain, type=CNAME as alias to canonical name, and type=MX as the name of the SMTP mail server.",
            "difficulty": "Easy",
            "topic": "DNS records",
            "source": "Chapter 2, slide 75"
          },
          {
            "id": "MCQ-009",
            "question": "In BitTorrent, which peers does a peer send chunks to under tit-for-tat?",
            "options": [
              {
                "label": "A",
                "text": "Every peer in the torrent"
              },
              {
                "label": "B",
                "text": "The four peers currently sending it chunks at the highest rate"
              },
              {
                "label": "C",
                "text": "The peers with the lowest upload rate"
              },
              {
                "label": "D",
                "text": "Only the tracker"
              }
            ],
            "answer": "B",
            "explanation": "The slide says Alice sends chunks to those four peers currently sending her chunks at the highest rate, and the others are choked. The top four are re-evaluated every 10 seconds, and every 30 seconds one more peer is optimistically unchoked.",
            "difficulty": "Easy",
            "topic": "BitTorrent",
            "source": "Chapter 2, slide 88"
          },
          {
            "id": "MCQ-010",
            "question": "Why does the TCP server call `accept()` instead of using its welcoming socket for the conversation?",
            "options": [
              {
                "label": "A",
                "text": "Because `accept()` returns a new socket for that particular client, so the welcoming socket stays free for other clients"
              },
              {
                "label": "B",
                "text": "Because TCP requires two connections per client"
              },
              {
                "label": "C",
                "text": "Because the welcoming socket cannot send data at all"
              },
              {
                "label": "D",
                "text": "Because `accept()` converts the socket from UDP to TCP"
              }
            ],
            "answer": "A",
            "explanation": "The slides say that when contacted by a client, the server TCP creates a new socket for the server process to communicate with that particular client, which allows the server to talk with multiple clients. The client's source port and IP address distinguish the clients.",
            "difficulty": "Medium",
            "topic": "Socket programming with TCP",
            "source": "Chapter 2, slides 112 and 113"
          },
          {
            "id": "MCQ-011",
            "question": "What does DASH put on the client side?",
            "options": [
              {
                "label": "A",
                "text": "The encoding of the video into chunks"
              },
              {
                "label": "B",
                "text": "The decision of when to request a chunk, at what rate, and from which server"
              },
              {
                "label": "C",
                "text": "The storage of all rate encodings in one file"
              },
              {
                "label": "D",
                "text": "The manifest file itself"
              }
            ],
            "answer": "B",
            "explanation": "The DASH slides say the intelligence is at the client: the client determines when to request a chunk so the buffer neither starves nor overflows, what encoding rate to request, and where to request it from. The server divides the video into chunks, encodes each at several rates, and provides a manifest.",
            "difficulty": "Easy",
            "topic": "Streaming multimedia",
            "source": "Chapter 2, slides 98 and 99"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "In the peer-to-peer architecture there is an always-on server that peers contact.",
            "answer": false,
            "correction": "In the peer-to-peer architecture there is no always-on server; arbitrary end systems communicate directly, each requesting service from other peers and providing service in return.",
            "explanation": "The P2P slide states there is no always-on server, and lists self scalability and intermittent connectivity as its properties. The always-on server belongs to the client-server architecture.",
            "difficulty": "Easy",
            "topic": "Architectures",
            "source": "Chapter 2, slides 6 and 7"
          },
          {
            "id": "TF-002",
            "statement": "HTTP is a stateless protocol: the server maintains no information about past client requests.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The HTTP overview slide says HTTP is stateless, and notes that protocols which maintain state are complex because past history must be maintained and reconciled after a crash.",
            "difficulty": "Easy",
            "topic": "HTTP overview",
            "source": "Chapter 2, slide 20"
          },
          {
            "id": "TF-003",
            "statement": "SMTP is a pull protocol: the client pulls messages from the server.",
            "answer": false,
            "correction": "SMTP is a push protocol: the sending mail server pushes the message to the receiving mail server. HTTP is the pull protocol in the comparison.",
            "explanation": "The SMTP observations slide compares the two directly: HTTP is client pull, SMTP is client push.",
            "difficulty": "Easy",
            "topic": "SMTP",
            "source": "Chapter 2, slide 60"
          },
          {
            "id": "TF-004",
            "statement": "In an iterated DNS query, the contacted server replies with the name of the server to contact next.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The iterated query slide defines it that way: the contacted server replies with the name of the server to contact, saying it does not know the name but the requester should ask that server.",
            "difficulty": "Easy",
            "topic": "DNS resolution",
            "source": "Chapter 2, slide 72"
          },
          {
            "id": "TF-005",
            "statement": "In P2P file distribution, the minimum distribution time grows linearly with the number of peers, just as it does in client-server.",
            "answer": false,
            "correction": "The P2P time stays nearly flat as the number of peers grows, because each peer adds upload capacity as well as demand. It is the client-server time that grows linearly in N.",
            "explanation": "The comparison graph shows the client-server curve rising linearly and the P2P curve levelling off. The P2P formula has NF in the numerator but also the sum of peer upload rates in the denominator.",
            "difficulty": "Medium",
            "topic": "File distribution",
            "source": "Chapter 2, slides 83 to 85"
          },
          {
            "id": "TF-006",
            "statement": "With UDP sockets the client must attach the server address to every datagram it sends.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The UDP slide says there is no connection and the sender explicitly attaches the IP destination address and port number to each packet. The TCP client, by contrast, connects once and then sends without an address.",
            "difficulty": "Easy",
            "topic": "Socket programming with UDP",
            "source": "Chapter 2, slide 108"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain what a cookie is made of and how the four components work together to keep state.",
            "modelAnswer": "A cookie has four components: a cookie header line in the HTTP response message, a cookie header line in the next HTTP request message, a cookie file kept on the user's host and managed by the browser, and a back-end database at the web site. When the first request arrives, the site creates a unique identifier, stores an entry for it in its database, and returns it in the response with set-cookie. The browser writes it into its cookie file and includes it in every later request to that site. The server reads the identifier, looks up its entry, and performs a cookie-specific action. That is how a stateless protocol supports multi-step transactions such as a shopping cart or an authenticated session.",
            "keyPoints": [
              "Set-cookie in the response, cookie in later requests",
              "A cookie file on the client, a database on the server",
              "State is carried in the messages, not held at the protocol endpoints",
              "Used for authorization, carts, recommendations and session state"
            ],
            "difficulty": "Medium",
            "topic": "Cookies",
            "source": "Chapter 2, slides 32 to 35"
          },
          {
            "id": "ORAL-002",
            "question": "Walk through the caching example and say whether a cache or a faster link is the better answer.",
            "modelAnswer": "The institution has a 1.54 Mbps access link, a 2 second RTT to the origin server, objects of 100 Kbit and 15 requests per second, so the average data rate is 1.50 Mbps and the access link runs at 0.97 utilisation. At that utilisation queueing delays become large, and the end-to-end delay is 2 seconds plus minutes. Buying a 154 Mbps link drops utilisation to 0.0097 and the delay to milliseconds, but the link is expensive. Installing a cache is cheap: with a hit rate of 0.4, only 60 percent of requests reach the origin, so the rate over the access link is 0.6 times 1.50, which is 0.9 Mbps, and utilisation is 0.9 divided by 1.54, which is 0.58, low enough that queueing is milliseconds. The average end-to-end delay becomes 0.6 times 2.01 plus 0.4 times about a millisecond, roughly 1.2 seconds, which is better than the fast link and cheaper.",
            "keyPoints": [
              "1.50/1.54 = 0.97 utilisation is the problem",
              "Faster link: 0.0097 utilisation, expensive",
              "Cache with 0.4 hit rate: 0.58 utilisation, cheap",
              "Average delay about 1.2 s, better than the fast link"
            ],
            "difficulty": "Hard",
            "topic": "Web caches",
            "source": "Chapter 2, slides 44 to 47"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the DNS hierarchy and explain the difference between an iterated and a recursive query.",
            "modelAnswer": "DNS is a distributed hierarchical database. At the top are the root name servers, the contact of last resort for names that cannot be resolved; then the top-level domain servers responsible for .com, .org, .edu and the country domains; then the authoritative servers of each organisation, which hold the actual hostname-to-IP mappings. A host sends its query to its local DNS server, which does not strictly belong to the hierarchy. In an iterated query that local server asks each level in turn and each reply names the next server to contact, so the local server does the walking. In a recursive query the contacted server takes on the work of resolution itself and returns the final answer, which places the load on the upper levels of the hierarchy. Caching in any of these servers shortens both, until the record's TTL expires.",
            "keyPoints": [
              "Root, top-level domain, authoritative servers, plus the local DNS server",
              "Iterated: each reply names the next server to ask",
              "Recursive: the contacted server resolves the name itself",
              "Caching with TTL shortens resolution but can be stale"
            ],
            "difficulty": "Medium",
            "topic": "DNS",
            "source": "Chapter 2, slides 64 to 74"
          },
          {
            "id": "ORAL-004",
            "question": "Why is P2P file distribution faster than client-server as N grows, and what does BitTorrent's tit-for-tat add?",
            "modelAnswer": "In client-server the server must upload N copies, so the distribution time is at least NF over us and grows linearly with N. In P2P the server uploads only one copy, and although the peers together must download NF bits, they also together provide upload capacity, so the bound is NF over us plus the sum of the peers' upload rates. The numerator grows with N and so does the denominator, because each new peer brings capacity as well as demand, which is why the P2P curve stays nearly flat. Tit-for-tat adds the incentive that makes peers actually contribute: a peer sends chunks to the four peers sending to it at the highest rate and chokes the rest, re-evaluating every 10 seconds, and every 30 seconds it optimistically unchokes a random peer so that newcomers can join the top four. A higher upload rate therefore buys better trading partners and a faster download.",
            "keyPoints": [
              "Client-server: NF/us, linear in N",
              "P2P: NF/(us + sum ui), so capacity grows with N",
              "Tit-for-tat: send to the top four uploaders, choke the rest",
              "Re-evaluate every 10 s, optimistic unchoke every 30 s"
            ],
            "difficulty": "Medium",
            "topic": "P2P and BitTorrent",
            "source": "Chapter 2, slides 82 to 89"
          },
          {
            "id": "ORAL-005",
            "question": "Compare the UDP and TCP client-server socket interactions from the slides.",
            "modelAnswer": "With UDP there is no connection. The server creates a datagram socket, binds it to a port, and then loops on recvfrom, which returns both the message and the client's address; it replies with sendto to that address. The client creates a datagram socket, reads a line, and sends it with sendto, attaching the server name and port every time, then receives the reply and closes. With TCP the server creates a welcoming socket, binds it and listens, then loops on accept; accept returns a new socket for that particular client, and the conversation happens on that socket, so the welcoming socket stays free for others. The client creates a stream socket, connects once to the server's address and port, and then just sends and receives bytes without attaching an address, because the connection already identifies the other end.",
            "keyPoints": [
              "UDP: no connection, address attached to each datagram, address learned from recvfrom",
              "TCP: connect once, then a byte stream",
              "TCP server: welcoming socket plus a new socket per client from accept",
              "Both examples uppercase a line and send it back"
            ],
            "difficulty": "Medium",
            "topic": "Socket programming",
            "source": "Chapter 2, slides 108 to 115"
          },
          {
            "id": "ORAL-006",
            "question": "What problem does playout buffering solve in streaming stored video?",
            "modelAnswer": "Streaming stored video has a continuous playout constraint: during playout the timing must match the original timing, but network delays vary from moment to moment, which is jitter. If the client played each frame as it arrived, jitter would show up as stutter. The client therefore buffers received video and starts playout after a delay, so that the buffer can absorb the variation in arrival times while playout continues at the constant encoded rate. The cost is that extra initial delay, and the benefit is smooth playback as long as the buffer never empties.",
            "keyPoints": [
              "Continuous playout constraint versus variable network delay (jitter)",
              "Client-side buffer plus playout delay",
              "Trade: added start-up delay for smooth playback",
              "Streaming = encoding + DASH + playout buffering"
            ],
            "difficulty": "Medium",
            "topic": "Video streaming",
            "source": "Chapter 2, slides 95 to 99"
          }
        ]
      },
      "lecture-03": {
        "lectureId": "lecture-03",
        "index": 2,
        "title": "The Transport Layer: Multiplexing, Reliable Transfer, TCP and Congestion",
        "demo": false,
        "source": "questions/computer-networks/lecture-03.md",
        "counts": {
          "mcq": 11,
          "tf": 6,
          "oral": 6,
          "total": 23
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which fields does TCP use to demultiplex an arriving segment to the correct socket?",
            "options": [
              {
                "label": "A",
                "text": "The destination port number only"
              },
              {
                "label": "B",
                "text": "The source and destination IP addresses and port numbers"
              },
              {
                "label": "C",
                "text": "The sequence number and acknowledgement number"
              },
              {
                "label": "D",
                "text": "The checksum and the receive window"
              }
            ],
            "answer": "B",
            "explanation": "The slides say a TCP socket is identified by the 4-tuple of source IP address, source port number, destination IP address and destination port number, and the receiver uses all four values. UDP, by contrast, uses the destination port only.",
            "difficulty": "Easy",
            "topic": "Connection-oriented demultiplexing",
            "source": "Chapter 3, slides 25 to 27"
          },
          {
            "id": "MCQ-002",
            "question": "What does the UDP checksum field contain?",
            "options": [
              {
                "label": "A",
                "text": "The length of the segment in bytes"
              },
              {
                "label": "B",
                "text": "The one's complement sum of the segment's contents treated as 16-bit integers"
              },
              {
                "label": "C",
                "text": "The destination port number"
              },
              {
                "label": "D",
                "text": "A sequence number for the datagram"
              }
            ],
            "answer": "B",
            "explanation": "The Internet checksum slide says the sender treats the contents of the UDP segment, including header fields and IP addresses, as a sequence of 16-bit integers and puts the one's complement sum in the checksum field.",
            "difficulty": "Easy",
            "topic": "UDP checksum",
            "source": "Chapter 3, slides 36 to 38"
          },
          {
            "id": "MCQ-003",
            "question": "What is the fatal flaw of rdt2.0?",
            "options": [
              {
                "label": "A",
                "text": "It has no checksum"
              },
              {
                "label": "B",
                "text": "It cannot handle a corrupted ACK or NAK"
              },
              {
                "label": "C",
                "text": "It sends more than one packet at a time"
              },
              {
                "label": "D",
                "text": "It has no timer"
              }
            ],
            "answer": "B",
            "explanation": "If the ACK or NAK is corrupted the sender does not know what happened at the receiver, and it cannot simply retransmit because that may duplicate a packet the receiver already delivered. rdt2.1 fixes this with sequence numbers.",
            "difficulty": "Easy",
            "topic": "rdt2.0",
            "source": "Chapter 3, slide 55"
          },
          {
            "id": "MCQ-004",
            "question": "In Go-Back-N, what does the sender do on timeout(n)?",
            "options": [
              {
                "label": "A",
                "text": "Retransmits only packet n"
              },
              {
                "label": "B",
                "text": "Retransmits packet n and all higher sequence number packets in the window"
              },
              {
                "label": "C",
                "text": "Retransmits nothing and waits for a duplicate ACK"
              },
              {
                "label": "D",
                "text": "Retransmits the whole file"
              }
            ],
            "answer": "B",
            "explanation": "The Go-Back-N sender slide states that timeout(n) retransmits packet n and all higher sequence number packets in the window. Selective Repeat, by contrast, retransmits only the single packet whose timer expired.",
            "difficulty": "Easy",
            "topic": "Go-Back-N",
            "source": "Chapter 3, slide 72"
          },
          {
            "id": "MCQ-005",
            "question": "What does the TCP acknowledgement number contain?",
            "options": [
              {
                "label": "A",
                "text": "The sequence number of the last byte received"
              },
              {
                "label": "B",
                "text": "The sequence number of the next byte expected from the other side"
              },
              {
                "label": "C",
                "text": "The number of bytes in the receive buffer"
              },
              {
                "label": "D",
                "text": "The number of segments received so far"
              }
            ],
            "answer": "B",
            "explanation": "The slides say the acknowledgement number is the seq # of the next byte expected from the other side, and that TCP ACKs are cumulative. The sequence number, by contrast, counts bytes of data into the byte stream.",
            "difficulty": "Easy",
            "topic": "TCP sequence numbers and ACKs",
            "source": "Chapter 3, slide 84"
          },
          {
            "id": "MCQ-006",
            "question": "With EstimatedRTT = 100 ms and DevRTT = 10 ms, what is the TCP timeout interval?",
            "options": [
              {
                "label": "A",
                "text": "100 ms"
              },
              {
                "label": "B",
                "text": "110 ms"
              },
              {
                "label": "C",
                "text": "140 ms"
              },
              {
                "label": "D",
                "text": "400 ms"
              }
            ],
            "answer": "C",
            "explanation": "TimeoutInterval = EstimatedRTT + 4 times DevRTT, so 100 + 4(10) = 140 ms. The safety margin grows with the variation in the RTT estimate.",
            "difficulty": "Medium",
            "topic": "TCP timeout",
            "source": "Chapter 3, slide 88"
          },
          {
            "id": "MCQ-007",
            "question": "What triggers TCP fast retransmit?",
            "options": [
              {
                "label": "A",
                "text": "A timeout on the oldest unacknowledged segment"
              },
              {
                "label": "B",
                "text": "Receipt of three additional ACKs for the same data"
              },
              {
                "label": "C",
                "text": "A zero receive window"
              },
              {
                "label": "D",
                "text": "A SYN segment arriving out of order"
              }
            ],
            "answer": "B",
            "explanation": "The fast retransmit slide says that if the sender receives three additional ACKs for the same data (triple duplicate ACKs), it resends the unacknowledged segment with the smallest sequence number without waiting for the timer.",
            "difficulty": "Easy",
            "topic": "TCP fast retransmit",
            "source": "Chapter 3, slide 93"
          },
          {
            "id": "MCQ-008",
            "question": "What does the rwnd field in the TCP header advertise?",
            "options": [
              {
                "label": "A",
                "text": "The congestion window the sender should use"
              },
              {
                "label": "B",
                "text": "The number of bytes the receiver is willing to accept, based on free buffer space"
              },
              {
                "label": "C",
                "text": "The maximum segment size"
              },
              {
                "label": "D",
                "text": "The number of retransmissions allowed"
              }
            ],
            "answer": "B",
            "explanation": "The flow control slides say the receiver advertises free buffer space in the rwnd field, and the sender limits unacknowledged in-flight data to the received rwnd, which guarantees the receive buffer will not overflow.",
            "difficulty": "Easy",
            "topic": "TCP flow control",
            "source": "Chapter 3, slide 99"
          },
          {
            "id": "MCQ-009",
            "question": "How does TCP Tahoe react to a loss detected by timeout?",
            "options": [
              {
                "label": "A",
                "text": "It cuts cwnd in half"
              },
              {
                "label": "B",
                "text": "It cuts cwnd to 1 MSS"
              },
              {
                "label": "C",
                "text": "It keeps cwnd unchanged"
              },
              {
                "label": "D",
                "text": "It doubles cwnd"
              }
            ],
            "answer": "B",
            "explanation": "The AIMD slide says the sending rate is cut in half on loss detected by triple duplicate ACK (TCP Reno) and cut to 1 MSS when loss is detected by timeout (TCP Tahoe).",
            "difficulty": "Easy",
            "topic": "TCP congestion control",
            "source": "Chapter 3, slide 125"
          },
          {
            "id": "MCQ-010",
            "question": "How many round trips does QUIC need to establish reliability, congestion control, authentication and encryption state?",
            "options": [
              {
                "label": "A",
                "text": "One"
              },
              {
                "label": "B",
                "text": "Two serial handshakes"
              },
              {
                "label": "C",
                "text": "Three"
              },
              {
                "label": "D",
                "text": "None"
              }
            ],
            "answer": "A",
            "explanation": "The QUIC slides say connection establishment sets up reliability, congestion control, authentication, encryption and state in one RTT, compared with HTTP over TCP which needs a TCP handshake followed by a TLS handshake, two serial handshakes.",
            "difficulty": "Easy",
            "topic": "QUIC",
            "source": "Chapter 3, slides 143 and 144"
          },
          {
            "id": "MCQ-011",
            "question": "What is the utilization of stop-and-wait on a 1 Gbps link with a 15 ms propagation delay and 8000-bit packets?",
            "options": [
              {
                "label": "A",
                "text": "About 0.027 percent"
              },
              {
                "label": "B",
                "text": "About 27 percent"
              },
              {
                "label": "C",
                "text": "About 2.7 percent"
              },
              {
                "label": "D",
                "text": "About 100 percent"
              }
            ],
            "answer": "A",
            "explanation": "Transmission time is 8000/10^9 = 8 microseconds and the round trip is 30 ms, so utilization is about 0.008/30.008, which is 0.00027 or 0.027 percent. The slides use this number to conclude that rdt3.0's performance stinks.",
            "difficulty": "Medium",
            "topic": "Stop-and-wait performance",
            "source": "Chapter 3, slides 67 to 69"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "UDP demultiplexes arriving segments using the destination port number only.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The summary slide states that UDP demultiplexing uses the destination port number only, so datagrams with the same destination port but different source addresses go to the same socket.",
            "difficulty": "Easy",
            "topic": "Multiplexing and demultiplexing",
            "source": "Chapter 3, slides 23 and 27"
          },
          {
            "id": "TF-002",
            "statement": "In rdt2.2 the receiver sends a NAK when a packet arrives corrupted.",
            "answer": false,
            "correction": "rdt2.2 is NAK-free: instead of a NAK the receiver sends an ACK for the last packet received correctly, including its sequence number, and a duplicate ACK at the sender causes a retransmission.",
            "explanation": "The rdt2.2 slide says it has the same functionality as rdt2.1 using ACKs only, and that TCP uses this approach to be NAK-free.",
            "difficulty": "Easy",
            "topic": "rdt2.2",
            "source": "Chapter 3, slide 59"
          },
          {
            "id": "TF-003",
            "statement": "Selective Repeat retransmits only the packet whose timer expired.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The Selective Repeat slide says the sender maintains a timer for each unacknowledged packet and on timeout retransmits the single unacknowledged packet associated with that timeout.",
            "difficulty": "Easy",
            "topic": "Selective Repeat",
            "source": "Chapter 3, slide 75"
          },
          {
            "id": "TF-004",
            "statement": "TCP acknowledgements are cumulative.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The TCP overview lists cumulative ACKs, and the sequence and ACK slide shows an ACK covering an earlier lost ACK: a cumulative ACK for 120 covers the earlier data.",
            "difficulty": "Easy",
            "topic": "TCP overview",
            "source": "Chapter 3, slides 82 and 92"
          },
          {
            "id": "TF-005",
            "statement": "Congestion control and flow control are the same thing.",
            "answer": false,
            "correction": "Flow control is about one sender being too fast for one receiver; congestion control is about too many senders sending too fast for the network.",
            "explanation": "The congestion slide draws the distinction directly: congestion control is too many senders, sending too fast, while flow control is one sender too fast for one receiver.",
            "difficulty": "Easy",
            "topic": "Congestion",
            "source": "Chapter 3, slide 110"
          },
          {
            "id": "TF-006",
            "statement": "The TCP three-way handshake lets the client send data in the third segment.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The three-way handshake slide says the third segment, the ACK for the SYNACK, may contain client-to-server data.",
            "difficulty": "Medium",
            "topic": "TCP connection management",
            "source": "Chapter 3, slide 106"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain how rdt2.0 evolves into rdt3.0, and why each step is needed.",
            "modelAnswer": "rdt2.0 handles a channel that can corrupt bits. It uses a checksum to detect corruption, ACKs and NAKs for feedback, and stop-and-wait so only one packet is in flight. Its fatal flaw is that the ACK or NAK itself can be corrupted, leaving the sender unable to tell what the receiver did; it cannot just retransmit, because that may duplicate a packet already delivered. rdt2.1 adds a sequence number of 0 or 1 to each packet and each acknowledgement so the receiver can detect duplicates, at the cost of twice as many states, since each side must remember which sequence number it expects. rdt2.2 removes the NAK by acknowledging the sequence number of the last correctly received packet, so a duplicate ACK acts as a NAK. rdt3.0 then assumes the channel can also lose packets: it adds a timer, and the sender retransmits if no ACK arrives in a reasonable time, with the sequence numbers handling the duplicates a premature timeout can create.",
            "keyPoints": [
              "rdt2.0: checksum, ACK/NAK, stop-and-wait",
              "Flaw: corrupted feedback is ambiguous",
              "rdt2.1: sequence numbers and duplicate detection",
              "rdt2.2: ACK-only, NAK-free",
              "rdt3.0: timers for loss"
            ],
            "difficulty": "Medium",
            "topic": "Reliable data transfer",
            "source": "Chapter 3, slides 49 to 64"
          },
          {
            "id": "ORAL-002",
            "question": "Compare Go-Back-N and Selective Repeat, and explain the window-size requirement in Selective Repeat.",
            "modelAnswer": "Both protocols pipeline, keeping a window of up to N consecutive sequence numbers, and both need a larger sequence number space than stop-and-wait. Go-Back-N uses cumulative acknowledgements and a single timer for the oldest in-flight packet; on a timeout it retransmits that packet and every higher packet in the window, and the receiver only acknowledges the highest in-order packet, discarding or buffering out-of-order ones. Selective Repeat acknowledges each correctly received packet individually, keeps a timer per packet, buffers out-of-order packets, and on a timeout resends only the missing packet, so it does not waste bandwidth. The cost is more state, and it needs a sequence number space at least twice the window size: with four sequence numbers and a window of three, the slides show a retransmitted packet being accepted as a new one, because the receiver cannot tell the old copy from a new packet.",
            "keyPoints": [
              "Both use a window of N and pipeline",
              "GBN: cumulative ACKs, one timer, resends n and above",
              "SR: individual ACKs, per-packet timers, resends only n",
              "SR needs sequence space larger than the window"
            ],
            "difficulty": "Hard",
            "topic": "Pipelined protocols",
            "source": "Chapter 3, slides 72 to 80"
          },
          {
            "id": "ORAL-003",
            "question": "How does TCP estimate the round-trip time and choose its timeout?",
            "modelAnswer": "TCP measures SampleRTT as the time from transmitting a segment to receiving its acknowledgement, ignoring retransmissions. Because SampleRTT varies, TCP keeps an exponential weighted moving average, EstimatedRTT, updated as (1 minus alpha) times the old estimate plus alpha times the new sample, with alpha typically 0.125, so the influence of past samples decays exponentially. It also keeps DevRTT, an EWMA of the absolute difference between SampleRTT and EstimatedRTT, with beta typically 0.25. The timeout interval is EstimatedRTT plus four times DevRTT: the estimate plus a safety margin that grows when the RTT is varying a lot, so TCP does not retransmit prematurely.",
            "keyPoints": [
              "SampleRTT, retransmissions ignored",
              "EstimatedRTT is an EWMA with alpha 0.125",
              "DevRTT is an EWMA of the deviation, beta 0.25",
              "TimeoutInterval = EstimatedRTT + 4 DevRTT"
            ],
            "difficulty": "Medium",
            "topic": "TCP timeout",
            "source": "Chapter 3, slides 86 to 88"
          },
          {
            "id": "ORAL-004",
            "question": "Explain how TCP's congestion control works from connection start to steady state.",
            "modelAnswer": "TCP starts in slow start with cwnd = 1 MSS and doubles cwnd every RTT, so the rate grows exponentially until it reaches ssthresh. From then on it is in congestion avoidance and increases cwnd linearly, by about one MSS per RTT. On a loss event it reacts multiplicatively: a timeout sets ssthresh to half of cwnd and cwnd to 1 MSS, while three duplicate ACKs set ssthresh to half of cwnd and cwnd to ssthresh plus three and retransmit the missing segment immediately, which is fast retransmit. The result is the AIMD sawtooth, rising linearly and dropping at each loss, which probes for available bandwidth and has been shown to optimise flow rates network-wide and to be stable.",
            "keyPoints": [
              "Slow start: cwnd = 1 MSS, doubling every RTT",
              "Switch to linear at ssthresh",
              "Multiplicative decrease on loss: half on triple duplicate ACK, 1 MSS on timeout",
              "AIMD produces the sawtooth and is stable"
            ],
            "difficulty": "Medium",
            "topic": "TCP congestion control",
            "source": "Chapter 3, slides 124 to 129"
          },
          {
            "id": "ORAL-005",
            "question": "Why is a two-way handshake not enough, and what does the third message add?",
            "modelAnswer": "A two-way handshake fails because the network has variable delays, retransmitted messages after loss, and reordering, and neither side can see the other. The slides show two failures: a half-open connection, where the server keeps state for a client that has already terminated after a retransmitted request, and a case where duplicate data is accepted. The third message of the three-way handshake fixes this. The client sends a SYN with its initial sequence number x, the server replies with a SYNACK carrying its own initial sequence number y and acknowledging x+1, and the client acknowledges y+1. Now each side knows the other's initial sequence number has arrived and that the other is live, and the third segment may already carry data.",
            "keyPoints": [
              "Two-way fails: variable delay, retransmission, reordering, no visibility",
              "Failures: half-open connection, duplicate data accepted",
              "Three-way: SYN, SYNACK, ACK",
              "Third segment can carry data"
            ],
            "difficulty": "Medium",
            "topic": "TCP connection management",
            "source": "Chapter 3, slides 102 to 108"
          },
          {
            "id": "ORAL-006",
            "question": "What are the costs of congestion, and how do end-end and network-assisted control differ?",
            "modelAnswer": "Congestion means too many sources sending too much data too fast. Its costs build up in the slides' three scenarios: with infinite buffers, delay grows as the arrival rate approaches capacity; with finite buffers, retransmissions and unneeded duplicates waste capacity and lower the achievable throughput; and with multi-hop paths, a packet dropped downstream has already consumed upstream transmission capacity and buffering, so that work is wasted. End-end congestion control, which TCP uses, gets no explicit feedback from the network and infers congestion from observed loss or delay. Network-assisted control has routers give direct feedback to the hosts, either indicating the congestion level or explicitly setting a sending rate, as with TCP ECN, ATM and DECbit.",
            "keyPoints": [
              "Costs: delay, loss, wasted retransmissions, wasted upstream capacity",
              "End-end: infer from loss or delay, no explicit feedback",
              "Network-assisted: routers signal congestion, e.g. ECN",
              "TCP uses AIMD as its end-end approach"
            ],
            "difficulty": "Medium",
            "topic": "Congestion control",
            "source": "Chapter 3, slides 110 to 122"
          }
        ]
      },
      "lecture-04": {
        "lectureId": "lecture-04",
        "index": 3,
        "title": "The Network Layer, Data Plane: Routers, IP, NAT and Generalized Forwarding",
        "demo": false,
        "source": "questions/computer-networks/lecture-04.md",
        "counts": {
          "mcq": 10,
          "tf": 5,
          "oral": 5,
          "total": 20
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which of these is a function of the data plane rather than the control plane?",
            "options": [
              {
                "label": "A",
                "text": "Running a routing algorithm that computes paths across the network"
              },
              {
                "label": "B",
                "text": "Deciding, for each arriving datagram, which output port it goes to"
              },
              {
                "label": "C",
                "text": "Installing forwarding tables from a remote controller"
              },
              {
                "label": "D",
                "text": "Deciding the route from source host to destination host"
              }
            ],
            "answer": "B",
            "explanation": "The slides define the data plane as the local, per-router function that determines how a datagram arriving on an input port is forwarded to an output port, working in nanoseconds. Routing algorithms, remote controllers and end-to-end path decisions are control-plane functions working in milliseconds.",
            "difficulty": "Easy",
            "topic": "Data plane and control plane",
            "source": "Chapter 4, slide 6"
          },
          {
            "id": "MCQ-002",
            "question": "What does longest prefix matching do?",
            "options": [
              {
                "label": "A",
                "text": "Uses the longest address prefix that matches the destination address"
              },
              {
                "label": "B",
                "text": "Uses the first entry in the forwarding table"
              },
              {
                "label": "C",
                "text": "Uses the shortest matching prefix"
              },
              {
                "label": "D",
                "text": "Matches the whole 32-bit address exactly"
              }
            ],
            "answer": "A",
            "explanation": "The slide defines it directly: when looking for the forwarding table entry for a given destination address, use the longest address prefix that matches the destination address. It is what handles ranges that do not divide up neatly.",
            "difficulty": "Easy",
            "topic": "Longest prefix matching",
            "source": "Chapter 4, slides 18 and 19"
          },
          {
            "id": "MCQ-003",
            "question": "What is head-of-line blocking?",
            "options": [
              {
                "label": "A",
                "text": "A packet at the front of a queue preventing the packets behind it from moving forward"
              },
              {
                "label": "B",
                "text": "A packet being dropped because the buffer is full"
              },
              {
                "label": "C",
                "text": "A routing loop between two routers"
              },
              {
                "label": "D",
                "text": "A link being slower than the switch fabric"
              }
            ],
            "answer": "A",
            "explanation": "The input port queuing slide defines HOL blocking as a queued datagram at the front of a queue preventing others in the queue from moving forward, even when their own output ports are free.",
            "difficulty": "Easy",
            "topic": "Input port queuing",
            "source": "Chapter 4, slide 30"
          },
          {
            "id": "MCQ-004",
            "question": "Which scheduling policy gives each class a share of service proportional to a weight, providing a minimum bandwidth guarantee per class?",
            "options": [
              {
                "label": "A",
                "text": "FCFS"
              },
              {
                "label": "B",
                "text": "Priority scheduling"
              },
              {
                "label": "C",
                "text": "Round robin"
              },
              {
                "label": "D",
                "text": "Weighted fair queueing"
              }
            ],
            "answer": "D",
            "explanation": "The WFQ slide says each class has a weight wi and receives a weighted amount of service in each cycle, which gives a minimum bandwidth guarantee per traffic class. Round robin sends one complete packet from each class in turn, without weights.",
            "difficulty": "Easy",
            "topic": "Packet scheduling",
            "source": "Chapter 4, slide 38"
          },
          {
            "id": "MCQ-005",
            "question": "In an IPv4 datagram, which field is decremented at each router and used by traceroute?",
            "options": [
              {
                "label": "A",
                "text": "The fragment offset"
              },
              {
                "label": "B",
                "text": "The time to live"
              },
              {
                "label": "C",
                "text": "The header checksum"
              },
              {
                "label": "D",
                "text": "The type of service"
              }
            ],
            "answer": "B",
            "explanation": "The IP datagram format slide labels the time to live as the remaining max hops, decremented at each router. The earlier chapter's traceroute works by setting it to each hop number in turn.",
            "difficulty": "Easy",
            "topic": "IP datagram format",
            "source": "Chapter 4, slide 44"
          },
          {
            "id": "MCQ-006",
            "question": "What is a subnet, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "All the hosts in one building"
              },
              {
                "label": "B",
                "text": "Device interfaces that can physically reach each other without passing through an intervening router"
              },
              {
                "label": "C",
                "text": "Any group of addresses with the same first octet"
              },
              {
                "label": "D",
                "text": "The set of routers in one ISP"
              }
            ],
            "answer": "B",
            "explanation": "The subnet slide defines a subnet as device interfaces that can physically reach each other without passing through an intervening router, and gives the recipe: detach each interface, and each isolated network is a subnet.",
            "difficulty": "Easy",
            "topic": "Subnets",
            "source": "Chapter 4, slide 48"
          },
          {
            "id": "MCQ-007",
            "question": "How does 200.23.16.0/23 differ from 200.23.16.0/20?",
            "options": [
              {
                "label": "A",
                "text": "The /23 has a longer subnet portion, so fewer host addresses"
              },
              {
                "label": "B",
                "text": "The /23 has a shorter subnet portion"
              },
              {
                "label": "C",
                "text": "They are the same block"
              },
              {
                "label": "D",
                "text": "The /23 is an IPv6 address"
              }
            ],
            "answer": "A",
            "explanation": "In CIDR the number after the slash is the number of bits in the subnet portion. /23 means 23 subnet bits, leaving 9 host bits, while /20 leaves 12 host bits, so the /23 is the smaller block.",
            "difficulty": "Medium",
            "topic": "CIDR",
            "source": "Chapter 4, slides 51 and 59"
          },
          {
            "id": "MCQ-008",
            "question": "What does the NAT router change in an outgoing datagram?",
            "options": [
              {
                "label": "A",
                "text": "The destination IP address only"
              },
              {
                "label": "B",
                "text": "The source IP address and source port number"
              },
              {
                "label": "C",
                "text": "The TTL only"
              },
              {
                "label": "D",
                "text": "The checksum only"
              }
            ],
            "answer": "B",
            "explanation": "The NAT slides say the router replaces the (source IP address, port number) of every outgoing datagram with (NAT IP address, new port number), records the pair in the translation table, and reverses it for incoming datagrams.",
            "difficulty": "Easy",
            "topic": "NAT",
            "source": "Chapter 4, slides 67 and 68"
          },
          {
            "id": "MCQ-009",
            "question": "Which fields are missing from the IPv6 header compared with IPv4?",
            "options": [
              {
                "label": "A",
                "text": "Source and destination addresses"
              },
              {
                "label": "B",
                "text": "The checksum, fragmentation and options"
              },
              {
                "label": "C",
                "text": "The version and payload length"
              },
              {
                "label": "D",
                "text": "The hop limit and next header"
              }
            ],
            "answer": "B",
            "explanation": "The IPv6 datagram slide lists what is missing: no checksum, to speed processing at routers; no fragmentation or reassembly; and no options, which are available as an upper-layer next-header protocol.",
            "difficulty": "Easy",
            "topic": "IPv6",
            "source": "Chapter 4, slide 71"
          },
          {
            "id": "MCQ-010",
            "question": "In the match-plus-action abstraction, what does the action field of a flow table entry allow?",
            "options": [
              {
                "label": "A",
                "text": "Only forward or drop"
              },
              {
                "label": "B",
                "text": "Forward to a port, drop, modify header fields, or send the packet to a controller"
              },
              {
                "label": "C",
                "text": "Only modify header fields"
              },
              {
                "label": "D",
                "text": "Only send to a controller"
              }
            ],
            "answer": "B",
            "explanation": "The OpenFlow flow table slide lists four actions: forward the packet to port(s), drop the packet, modify fields in header(s), and encapsulate and forward to the controller.",
            "difficulty": "Easy",
            "topic": "Generalized forwarding",
            "source": "Chapter 4, slide 82"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "The Internet's network-layer service model guarantees in-order delivery of datagrams.",
            "answer": false,
            "correction": "The Internet's model is best effort, with no guarantees on bandwidth, loss, order or timing.",
            "explanation": "The service model table gives the Internet \"best effort\" with none for bandwidth and no for loss, order and timing, while architectures such as ATM Constant Bit Rate and Internet Intserv guarantee more.",
            "difficulty": "Easy",
            "topic": "Service model",
            "source": "Chapter 4, slides 10 and 11"
          },
          {
            "id": "TF-002",
            "statement": "Switching via memory is limited by memory bandwidth because each datagram crosses the bus twice.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The switching via memory slide says the packet is copied to system memory and that speed is limited by memory bandwidth, with two bus crossings per datagram.",
            "difficulty": "Easy",
            "topic": "Switching fabrics",
            "source": "Chapter 4, slide 26"
          },
          {
            "id": "TF-003",
            "statement": "An IP address is associated with a host rather than with an interface.",
            "answer": false,
            "correction": "An IP address is a 32-bit identifier associated with each host or router interface; a router typically has multiple interfaces, and each has its own address.",
            "explanation": "The IP addressing introduction slide defines the address as associated with an interface, and notes that routers typically have multiple interfaces while hosts have one or two.",
            "difficulty": "Easy",
            "topic": "IP addressing",
            "source": "Chapter 4, slide 45"
          },
          {
            "id": "TF-004",
            "statement": "DHCP can return the address of the first-hop router and the address of a DNS server, not just an IP address.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The DHCP slide says it can return the address of the first-hop router for the client, the name and IP address of the DNS server, and the network mask.",
            "difficulty": "Easy",
            "topic": "DHCP",
            "source": "Chapter 4, slide 56"
          },
          {
            "id": "TF-005",
            "statement": "Tunneling carries an IPv6 datagram as the payload of an IPv4 datagram between IPv4 routers.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The transition slide describes tunneling as the IPv6 datagram carried as payload in an IPv4 datagram among IPv4 routers, a packet within a packet.",
            "difficulty": "Easy",
            "topic": "IPv6 transition",
            "source": "Chapter 4, slide 72"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Walk through what happens to a datagram inside a router, from the input port to the output link.",
            "modelAnswer": "The datagram arrives at an input port, which terminates the physical line and processes the link-layer header. The port then does decentralized switching: it uses header field values, in destination-based forwarding the destination IP address, to look up the output port in the forwarding table held in the port's memory, which is the match-plus-action abstraction. The goal is to finish that at line speed. The switching fabric then moves the datagram to the chosen output port, and the output port buffers it if the fabric delivers faster than the link can transmit, then schedules it for transmission. If the fabric is slower than the input ports combined, queues build at the inputs, and if the output link is slower than the fabric, queues build at the outputs; both cause delay and loss, and head-of-line blocking can hold up packets behind a blocked one.",
            "keyPoints": [
              "Input port: line termination, link layer, lookup at line speed",
              "Match plus action, destination-based forwarding",
              "Switching fabric: memory, bus or interconnection network",
              "Output port: buffering and scheduling",
              "Queues at both sides, and head-of-line blocking at the input"
            ],
            "difficulty": "Medium",
            "topic": "Router internals",
            "source": "Chapter 4, slides 14 to 32"
          },
          {
            "id": "ORAL-002",
            "question": "Explain longest prefix matching and why hierarchical addressing depends on it.",
            "modelAnswer": "Longest prefix matching means that when a router looks up a destination address, it uses the longest address prefix in the table that matches, which is the most specific entry. That is how routers handle address ranges that do not divide up neatly: the table holds prefixes rather than exact ranges, and the most specific one wins. Hierarchical addressing depends on it because an ISP can advertise one aggregate prefix for all its customers, and when one customer moves to another ISP, the new ISP advertises a more specific prefix for that customer alone. Longest prefix matching then sends that customer's traffic to the new ISP while everything else still follows the aggregate route, with no change to any other router's table.",
            "keyPoints": [
              "Longest matching prefix wins",
              "Handles ranges that do not divide neatly",
              "Aggregation: one route for a whole ISP block",
              "More specific route for a moved customer, chosen automatically"
            ],
            "difficulty": "Medium",
            "topic": "Forwarding",
            "source": "Chapter 4, slides 19 to 23 and 60 to 62"
          },
          {
            "id": "ORAL-003",
            "question": "What is NAT, how does it work, and what are its costs?",
            "modelAnswer": "NAT lets all the devices in a local network share one IPv4 address as far as the outside world is concerned. Inside, the devices use private addresses from the 10/8, 172.16/12 or 192.168/16 spaces. The NAT router rewrites the source IP address and port number of every outgoing datagram to its own public address and a new port number, and records the mapping in a translation table. When a reply comes back to that public address and port, the router rewrites the destination fields back to the internal address and port. It saves addresses, hides the internal network and lets the ISP change without changing internal addresses. The costs are that the router is modifying transport-layer fields, which violates the layer boundary and the end-to-end argument, and that a client outside cannot easily connect to a server behind NAT.",
            "keyPoints": [
              "One public address for many private devices",
              "Rewrite source IP and port outbound, destination inbound",
              "Translation table records the pairs",
              "Costs: layer violation, end-to-end argument, NAT traversal"
            ],
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 4, slides 65 to 69"
          },
          {
            "id": "ORAL-004",
            "question": "What is the end-to-end argument, and how does it explain the Internet's best-effort network layer?",
            "modelAnswer": "The end-to-end argument says that some functions, such as reliable data transfer and congestion control, can be implemented completely and correctly only with the knowledge and help of the applications standing at the endpoints of the communication. Providing such a function as a feature of the communication system itself is therefore not possible, although an incomplete version inside the network may still be useful as a performance enhancement. It explains why the Internet's network layer is best effort: reliability, ordering and congestion response are implemented in the endpoints, in TCP, rather than in the routers. It also explains why middleboxes that inspect and modify transport headers are treated as a departure from the architecture, even though they are now everywhere.",
            "keyPoints": [
              "Function needs endpoint knowledge to be complete",
              "In-network version can only be a performance enhancement",
              "Best effort plus TCP at the endpoints",
              "Middleboxes are the architectural exception"
            ],
            "difficulty": "Medium",
            "topic": "Architectural principles",
            "source": "Chapter 4, slides 95 to 97"
          },
          {
            "id": "ORAL-005",
            "question": "How does a host get an IP address, and how does a network get its block of addresses?",
            "modelAnswer": "A host gets its address either hard-coded by an administrator in a configuration file or dynamically through DHCP. DHCP has four messages: the host broadcasts a discover, the server offers an address, the host requests it, and the server acknowledges it, and the first two can be skipped when a client reuses a previously allocated address. DHCP can also return the first-hop router, the DNS server and the network mask. A network gets its block from its provider ISP, which allocates a portion of its own address space, for example an ISP with 200.23.16.0/20 handing out eight /23 blocks. Above that, ISPs get blocks from ICANN through five regional registries, and ICANN also manages the DNS root zone.",
            "keyPoints": [
              "Host: hard-coded or DHCP",
              "DHCP: discover, offer, request, ack",
              "Network: allocated from the provider ISP's block",
              "ISP: from ICANN through regional registries"
            ],
            "difficulty": "Medium",
            "topic": "Address allocation",
            "source": "Chapter 4, slides 52 to 63"
          }
        ]
      },
      "lecture-05": {
        "lectureId": "lecture-05",
        "index": 4,
        "title": "Network Protocols in Practice: ARP to TCP/IP and the LAN Standards",
        "demo": false,
        "source": "questions/computer-networks/lecture-05.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 6,
          "total": 22
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "The slide asks whether an address in a packet header identifies the way forward or the message's final destination. Which element of a protocol does that question belong to?",
            "options": [
              {
                "label": "A",
                "text": "Syntax"
              },
              {
                "label": "B",
                "text": "Semantics"
              },
              {
                "label": "C",
                "text": "Timing"
              },
              {
                "label": "D",
                "text": "Topology"
              }
            ],
            "answer": "B",
            "explanation": "Semantics is the semantic meaning of each bit section: how a pattern is interpreted and what actions to take based on that interpretation. Syntax is the data structure and the order in which the parts occur, and timing is the third element, so the meaning of a field is a semantic question.",
            "difficulty": "Easy",
            "topic": "Protocol elements",
            "source": "Chapter 5, slides 104 and 105"
          },
          {
            "id": "MCQ-002",
            "question": "In the layer comparison on the slide, which OSI layers are marked as not present in the TCP/IP model?",
            "options": [
              {
                "label": "A",
                "text": "Data link and physical"
              },
              {
                "label": "B",
                "text": "Transport and network"
              },
              {
                "label": "C",
                "text": "Presentation and session"
              },
              {
                "label": "D",
                "text": "Application only"
              }
            ],
            "answer": "C",
            "explanation": "The slide's two-column figure maps OSI's application, presentation and session layers onto the single TCP/IP application layer and marks presentation and session as not present in the model. Data link and physical are present, folded into host-to-network.",
            "difficulty": "Easy",
            "topic": "OSI and TCP/IP models",
            "source": "Chapter 5, slide 107"
          },
          {
            "id": "MCQ-003",
            "question": "A host needs to send a frame to another host on the same LAN and knows only its IP address. What does ARP do first?",
            "options": [
              {
                "label": "A",
                "text": "Broadcasts an ARP request to the whole network"
              },
              {
                "label": "B",
                "text": "Checks its ARP cache for an IP-to-MAC mapping"
              },
              {
                "label": "C",
                "text": "Asks a DNS server for the MAC address"
              },
              {
                "label": "D",
                "text": "Sends the frame with a broadcast MAC address"
              }
            ],
            "answer": "B",
            "explanation": "The slide's ARP sequence starts with the cache: the device first checks its ARP cache, a table of IP-to-MAC mappings, and only if the address is not there does it broadcast an ARP request. The reply then updates the cache so later traffic needs no new request.",
            "difficulty": "Medium",
            "topic": "ARP",
            "source": "Chapter 5, slides 108, 109 and 121"
          },
          {
            "id": "MCQ-004",
            "question": "RARP is used when a device knows its physical address and needs its logical address. Where does the answer come from?",
            "options": [
              {
                "label": "A",
                "text": "The device's own configuration file on disk"
              },
              {
                "label": "B",
                "text": "Another device acting as a server that holds the IP addresses"
              },
              {
                "label": "C",
                "text": "The DNS server for the domain"
              },
              {
                "label": "D",
                "text": "The default gateway, in the frame header"
              }
            ],
            "answer": "B",
            "explanation": "The slide says the device creates a RARP request packet and transmits it, and another device on the network that works as a server and has all the IP addresses responds with a RARP response packet containing the sender's IP address. The configuration file on disk is the normal place for a logical address, which is exactly what a device that needs RARP does not have.",
            "difficulty": "Medium",
            "topic": "RARP",
            "source": "Chapter 5, slides 108 and 110"
          },
          {
            "id": "MCQ-005",
            "question": "How do ICMP messages travel, according to the slides?",
            "options": [
              {
                "label": "A",
                "text": "In their own link-layer frame type, separate from IP"
              },
              {
                "label": "B",
                "text": "Inside IP datagrams, in the datagram's data area"
              },
              {
                "label": "C",
                "text": "As TCP segments on port 1"
              },
              {
                "label": "D",
                "text": "As raw bits on the physical medium, below IP"
              }
            ],
            "answer": "B",
            "explanation": "The slide shows the ICMP message inside an IP packet after the IP header, and states that datagrams carrying ICMP messages are routed exactly like datagrams carrying user data, so they may be lost or discarded; the only difference is that they will not generate another ICMP message.",
            "difficulty": "Easy",
            "topic": "ICMP",
            "source": "Chapter 5, slide 111"
          },
          {
            "id": "MCQ-006",
            "question": "What is the size of the UDP header, and what follows it?",
            "options": [
              {
                "label": "A",
                "text": "4 bytes, then the port numbers"
              },
              {
                "label": "B",
                "text": "8 bytes, then the data"
              },
              {
                "label": "C",
                "text": "20 bytes, then the data"
              },
              {
                "label": "D",
                "text": "8 bytes, then the IP header"
              }
            ],
            "answer": "B",
            "explanation": "The slide draws the user datagram as an eight-byte header plus data, and the header holds source port number, destination port number, total length and checksum, 16 bits each. The IP header is not part of the UDP header.",
            "difficulty": "Easy",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 and 114"
          },
          {
            "id": "MCQ-007",
            "question": "Which protocol uses two separate channels, one for commands and responses and one for the actual file?",
            "options": [
              {
                "label": "A",
                "text": "SMTP"
              },
              {
                "label": "B",
                "text": "TFTP"
              },
              {
                "label": "C",
                "text": "FTP"
              },
              {
                "label": "D",
                "text": "SNMP"
              }
            ],
            "answer": "C",
            "explanation": "FTP uses a control channel, which handles commands and responses between client and server, and a data channel, which is responsible for transferring the actual files. TFTP is a smaller utility, and SMTP and SNMP are mail and management protocols.",
            "difficulty": "Easy",
            "topic": "FTP",
            "source": "Chapter 5, slides 130 and 131"
          },
          {
            "id": "MCQ-008",
            "question": "In the DHCP exchange shown on the slide, what is the order of the four messages?",
            "options": [
              {
                "label": "A",
                "text": "DISCOVER, OFFER, REQUEST, ACK"
              },
              {
                "label": "B",
                "text": "OFFER, DISCOVER, ACK, REQUEST"
              },
              {
                "label": "C",
                "text": "DISCOVER, REQUEST, OFFER, ACK"
              },
              {
                "label": "D",
                "text": "REQUEST, OFFER, DISCOVER, ACK"
              }
            ],
            "answer": "A",
            "explanation": "The figure numbers the messages: 1 DHCP DISCOVER, an IP address request; 2 DHCP OFFER, an IP address offer; 3 DHCP REQUEST, an IP address selection; 4 DHCP Ack, an IP address acknowledgement. That order is the DORA sequence.",
            "difficulty": "Easy",
            "topic": "DHCP",
            "source": "Chapter 5, slide 134"
          },
          {
            "id": "MCQ-009",
            "question": "Which IEEE standard does the slide give for Token Ring?",
            "options": [
              {
                "label": "A",
                "text": "802.3"
              },
              {
                "label": "B",
                "text": "802.2"
              },
              {
                "label": "C",
                "text": "802.5"
              },
              {
                "label": "D",
                "text": "802.1Q"
              }
            ],
            "answer": "C",
            "explanation": "The slide states that the IEEE has defined the Token Ring technology as standard 802.5, and the table beside it lists token passing, 4 and 16 Mbps, star topology and differential Manchester encoding. 802.3 is Ethernet and 802.2 is the LLC header inside an 802.3 frame.",
            "difficulty": "Easy",
            "topic": "Frame specifications",
            "source": "Chapter 5, slides 146 and 147"
          },
          {
            "id": "MCQ-010",
            "question": "In the CSMA/CD flowchart, what happens immediately after a collision is detected?",
            "options": [
              {
                "label": "A",
                "text": "The transmission continues to the end of the frame"
              },
              {
                "label": "B",
                "text": "A jam signal is sent, then the host waits according to the backoff strategy"
              },
              {
                "label": "C",
                "text": "The host sends the frame again at once"
              },
              {
                "label": "D",
                "text": "The host gives up and drops the frame"
              }
            ],
            "answer": "B",
            "explanation": "On the flowchart, the collision branch goes to \"Send Jam signal\", then up to \"Wait according to Backoff strategy\", and back to the test of whether the transmission medium is free. The slide's text adds that after a collision each host waits a short time interval and broadcasts the data again.",
            "difficulty": "Medium",
            "topic": "CSMA/CD",
            "source": "Chapter 5, slides 160 and 161"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "UDP provides sequencing and acknowledgements to make delivery reliable.",
            "answer": false,
            "correction": "UDP has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; datagrams are sent independently and the receiving side gets no guarantee of order or reliability.",
            "explanation": "The UDP slides list the absence of windowing, sequencing and acknowledgements as the protocol's defining properties, and say it suits applications that put low latency first, such as audio and video streaming or online gaming.",
            "difficulty": "Easy",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 to 114"
          },
          {
            "id": "TF-002",
            "statement": "According to the comparison table, the OSI transport layer guarantees delivery of packets while the TCP/IP transport layer does not.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Point 2 of the slide's ten-point comparison says exactly that: in the OSI model the transport layer guarantees the delivery of packets, and in the TCP/IP model the transport layer does not guarantee delivery of packets.",
            "difficulty": "Easy",
            "topic": "OSI and TCP/IP compared",
            "source": "Chapter 5, slide 157"
          },
          {
            "id": "TF-003",
            "statement": "HDLC is a bit-oriented protocol that can run in both half-duplex and full-duplex.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The DLC slide describes HDLC as a bit-oriented protocol, where the data frame is interpreted as a series of bits, which can be communicated in both half-duplex and full-duplex and ensures the data is received in the correct order without error losses.",
            "difficulty": "Easy",
            "topic": "Data link control",
            "source": "Chapter 5, slides 117 and 118"
          },
          {
            "id": "TF-004",
            "statement": "SMTP uses TCP port 25 by default.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The SMTP slide ends with the line \"Default SMTP uses TCP port 25\", and adds that the protocol is simple and text-based and that Telnet can be used to verify the connection.",
            "difficulty": "Easy",
            "topic": "SMTP",
            "source": "Chapter 5, slide 128"
          },
          {
            "id": "TF-005",
            "statement": "An FDDI network contains two token rings, with the main ring running at 100 Mbit/s.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The FDDI slide says an FDDI network contains two token rings, that the main ring has a 100 Mbit/s capacity, and that FDDI is an ANSI standard supporting 500 stations at 2 kilometres.",
            "difficulty": "Easy",
            "topic": "FDDI",
            "source": "Chapter 5, slide 137"
          },
          {
            "id": "TF-006",
            "statement": "ATM transmits data in variable-length packets, unlike other protocols that use fixed-size packets.",
            "answer": false,
            "correction": "ATM transmits all data into small packets of a fixed size, while other protocols transfer variable-length packets.",
            "explanation": "The ATM slide states the fixed-size cell as the protocol's defining difference from other protocols, along with its 155 Mbps rate and its compatibility with video, CD and image.",
            "difficulty": "Easy",
            "topic": "ATM",
            "source": "Chapter 5, slide 143"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "What is a protocol, and what are its essential elements? Give the slide's example of each.",
            "modelAnswer": "A protocol is a set of rules for communication between computers on a network: rules that regulate and govern the characteristics of the network, the allowed physical topologies, the access method and the cable type. Its essential elements are semantics, syntax and timing. Syntax is the data structure or format and the order in which the parts occur; the slide's example is a simple protocol that expects the first eight bits of data to be the sender's address, the second eight bits to be the destination address, and the rest of the stream to be the message itself. Semantics is the meaning of each bit section, how a pattern is interpreted and what actions follow from that interpretation; the slide's example is whether an address identifies the way forward or the message's final destination. Protocols are implemented in either hardware or software, and a protocol stack is a collection of protocols defining the interfaces between all the layers.",
            "keyPoints": [
              "Rules covering topologies, access method and cable type",
              "Syntax: structure, format and order of the fields",
              "Semantics: meaning of each bit section and the action it triggers",
              "Timing as the third element",
              "Protocols in hardware or software, collected into a stack with interfaces"
            ],
            "difficulty": "Medium",
            "topic": "Protocol elements",
            "source": "Chapter 5, slides 104 to 106"
          },
          {
            "id": "ORAL-002",
            "question": "Explain ARP and RARP, including the packets each one sends.",
            "modelAnswer": "Data packets travel through different physical networks, and on the physical level routers and hosts are identified by a physical address, a local address that can only reach a target on the same network. Communication between different networks needs both the physical MAC address and the logical IP address, so a host must be able to give one from the other. ARP maps the logical address to a physical address: each time a server or router needs the physical address of another host or router, it broadcasts an ARP query packet containing the IP address, all devices on the network receive it and check the address, and the device that owns it replies with an ARP response packet carrying its IP and physical address, after which the sender can send everything addressed to that receiver. The second ARP slide adds the cache: the device checks its ARP cache first, broadcasts only on a miss, and stores the reply so later traffic needs no new request. RARP does the reverse, assigning the physical address to a logical address: a device starts and reads the physical address of its NIC, creates a RARP request packet and transmits it, and another device working as a server, which holds all the IP addresses, answers with a RARP response packet containing the sender's IP address.",
            "keyPoints": [
              "Physical address is local; reaching another network needs both addresses",
              "ARP: broadcast query with the IP address, unicast reply with the MAC address",
              "ARP cache checked first, updated from the reply",
              "RARP: request from a device that has just booted, answered by a server holding the address table"
            ],
            "difficulty": "Medium",
            "topic": "ARP and RARP",
            "source": "Chapter 5, slides 108 to 110 and 121 to 122"
          },
          {
            "id": "ORAL-003",
            "question": "Describe the UDP header and explain what UDP does not provide.",
            "modelAnswer": "UDP is a transport layer connectionless protocol that uses port numbers to make process-to-process communication available. Its user datagram is an eight-byte header plus the data, and the header holds the source port number (16 bits), the destination port number (16 bits), the total length (16 bits) and the checksum (16 bits). UDP supports smaller process units, and if it detects errors in a data unit that unit is dropped. Datagrams are sent independently and are unrelated to each other even when they come from the same application code and arrive at the same destination. It has no windowing, no sequencing and no acknowledgements, which reduces overhead traffic; it uses IP as its transport and sits at layer 4. On the receiving side the destination port number identifies the application or service, and the datagrams are passed up independently without any guarantee of order or reliability, which suits applications that prioritise low latency and real-time data, such as audio and video streaming or online gaming. The slide's note is that TCP and UDP both carry source and destination port numbers and a checksum field.",
            "keyPoints": [
              "Eight-byte header: two ports, total length, checksum",
              "Connectionless, no windowing, no sequencing, no acknowledgements",
              "Datagrams independent of each other, dropped on error",
              "Port numbers do process-to-process multiplexing",
              "Fits low-latency real-time traffic"
            ],
            "difficulty": "Medium",
            "topic": "UDP",
            "source": "Chapter 5, slides 112 to 114"
          },
          {
            "id": "ORAL-004",
            "question": "Explain DHCP and the DORA exchange, and say what else besides an address a client gets.",
            "modelAnswer": "DHCP, the Dynamic Host Configuration Protocol, is a set of rules used by a communication device such as a router adapter or a computer on a network that allows the device to request and obtain an IP address from a server. It gives the device an IP address and other settings: a gateway, DNS and the subnet mask. DHCP ensures that all IP addresses are unique and that address management is done centrally, and the allocation of addresses expires after a determined time. It works in four phases known as DORA: the client sends a DHCP DISCOVER, which the figure labels an IP address request; the server answers with a DHCP OFFER, an IP address offer; the client sends a DHCP REQUEST, an IP address selection; and the server closes with a DHCP ACK, an IP address acknowledgement. The figure shows the exchange on one LAN segment, a server and a client joined by a hub, with a sniffer attached, which is possible because the early messages are broadcast.",
            "keyPoints": [
              "DHCP hands out an address plus gateway, DNS and subnet mask",
              "Addresses are unique and centrally managed, and leases expire",
              "Four messages: DISCOVER, OFFER, REQUEST, ACK",
              "The client asks, the server offers, the client chooses, the server confirms"
            ],
            "difficulty": "Medium",
            "topic": "DHCP",
            "source": "Chapter 5, slides 133 and 134"
          },
          {
            "id": "ORAL-005",
            "question": "Compare the Ethernet and Token Ring frame specifications as the slides present them.",
            "modelAnswer": "The two main frame types are Ethernet and Token Ring, and there are four different types of Ethernet frames, the most popular being the one described in the IEEE 802.3 standards. The Ethernet frame is a preamble of 8 bytes, of which the last byte is the start-of-frame delimiter, a 6-byte destination address, a 6-byte source address, a 2-byte field that is a type in older Ethernet standards or a length in 802.3, 46 to 1500 bytes of data, and a 4-byte frame check sequence. In the 802.3 form an 802.2 LLC header of 3 or 8 bytes follows the addresses, carrying information about the protocols framed by the packet, which is not present in older Ethernet packets. Token Ring is IEEE standard 802.5: data rates of 4 and 16 Mbps, up to 260 stations per segment on shielded twisted pair or 250 on unshielded, star topology, twisted pair medium, baseband signalling, token passing as the access method, and differential Manchester encoding.",
            "keyPoints": [
              "Ethernet and Token Ring are the two frame families",
              "Ethernet frame: preamble, addresses, type or length, data, FCS",
              "802.3 replaces the type field's role with a length and adds an 802.2 LLC header",
              "Token Ring is 802.5: token passing, 4 and 16 Mbps, star on twisted pair, differential Manchester"
            ],
            "difficulty": "Hard",
            "topic": "Frame specifications",
            "source": "Chapter 5, slides 145 to 147"
          },
          {
            "id": "ORAL-006",
            "question": "How does the TCP/IP suite relate to the OSI model, and how does a message travel through TCP/IP?",
            "modelAnswer": "TCP/IP is considered an enhanced mode for the OSI model, but OSI has a standard of seven layers and TCP/IP has four. OSI provides layer functioning and defines the functions of all the layers, while TCP/IP is more based on protocols and its protocols are not flexible with other layers; OSI's transport layer guarantees delivery while TCP/IP's does not; OSI follows a horizontal approach and TCP/IP a vertical one; OSI has a separate presentation layer and TCP/IP does not; OSI is a general model and TCP/IP cannot be used in any other application; OSI's network layer gives both connection-oriented and connectionless service while TCP/IP's gives connectionless; OSI has the problem of fitting protocols into the model while TCP/IP does not fit any protocol; protocols are hidden in OSI and easily replaced while in TCP/IP replacing a protocol is not easy; and OSI separates services, interfaces and protocols clearly while TCP/IP does not. Inside TCP/IP, the top layer, TCP, manages assembling a message or file, breaks it into smaller packets for transmission and reassembles the received packets into the original message; the lower layer, IP, handles the address part of each packet so it reaches the right destination, and each gateway checks that address to decide where to forward the message. Packets of the same message may be routed differently, but all reassembly happens at the destination. The suite's application layer holds Telnet, FTP, SMTP, DNS, RIP and SNMP, the transport layer holds TCP, UDP, IGMP and ICMP, the internet layer holds IP and IPSEC, and the network interface layer holds Ethernet, Token Ring, Frame Relay and ATM.",
            "keyPoints": [
              "Seven layers against four, with presentation and session folded in",
              "OSI is a general model; TCP/IP is protocol-based and hard to change",
              "TCP segments and reassembles; IP addresses and routes",
              "Packets may take different paths, reassembly at the destination",
              "The suite's four layers and the protocols in each"
            ],
            "difficulty": "Hard",
            "topic": "TCP/IP and OSI",
            "source": "Chapter 5, slides 148 to 157"
          }
        ]
      },
      "lecture-06": {
        "lectureId": "lecture-06",
        "index": 5,
        "title": "IP Addressing: Classes, Masks, Subnets, NAT and IPv6",
        "demo": false,
        "source": "questions/computer-networks/lecture-06.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "What does the first three bytes of an Ethernet MAC address hold?",
            "options": [
              {
                "label": "A",
                "text": "The vendor-assigned serial number"
              },
              {
                "label": "B",
                "text": "The 24-bit OUI that identifies the manufacturer"
              },
              {
                "label": "C",
                "text": "The host's IP address"
              },
              {
                "label": "D",
                "text": "The subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "The OUI is a 24-bit number that uniquely identifies a supplier or manufacturer, bought from the IEEE authority. In a MAC address it is combined with a 24-bit vendor-assigned number, and the first three bytes are the OUI.",
            "difficulty": "Easy",
            "topic": "MAC addresses",
            "source": "Chapter 7, slide 178"
          },
          {
            "id": "MCQ-002",
            "question": "Which part of an IP address identifies the network a computer is connected to?",
            "options": [
              {
                "label": "A",
                "text": "The suffix"
              },
              {
                "label": "B",
                "text": "The prefix"
              },
              {
                "label": "C",
                "text": "The checksum"
              },
              {
                "label": "D",
                "text": "The port number"
              }
            ],
            "answer": "B",
            "explanation": "An IP address consists of a prefix and a suffix: the prefix identifies the network to which the computer is connected, and the suffix identifies the computer within that network.",
            "difficulty": "Easy",
            "topic": "IP address structure",
            "source": "Chapter 7, slide 179"
          },
          {
            "id": "MCQ-003",
            "question": "What class is the address 193.131.27.255?",
            "options": [
              {
                "label": "A",
                "text": "Class A"
              },
              {
                "label": "B",
                "text": "Class B"
              },
              {
                "label": "C",
                "text": "Class C"
              },
              {
                "label": "D",
                "text": "Class D"
              }
            ],
            "answer": "C",
            "explanation": "The class comes from the first dotted decimal number: 0 to 127 is A, 128 to 191 is B, 192 to 223 is C, 224 to 239 is D and 240 to 255 is E. 193 falls in the class C range.",
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slides 184 and 191"
          },
          {
            "id": "MCQ-004",
            "question": "What does an address with a network prefix and an all-1s suffix mean?",
            "options": [
              {
                "label": "A",
                "text": "This computer, used during bootstrap"
              },
              {
                "label": "B",
                "text": "The network itself"
              },
              {
                "label": "C",
                "text": "A directed broadcast on the specified network"
              },
              {
                "label": "D",
                "text": "Loopback, used for testing"
              }
            ],
            "answer": "C",
            "explanation": "The special address table gives: network prefix with all-1s suffix is a directed broadcast on the specified network, while all-1s prefix with all-1s suffix is the limited broadcast on the local network.",
            "difficulty": "Easy",
            "topic": "Special addresses",
            "source": "Chapter 7, slide 185"
          },
          {
            "id": "MCQ-005",
            "question": "A router is connected to three networks. How many IP addresses does it have?",
            "options": [
              {
                "label": "A",
                "text": "One, the address of the box"
              },
              {
                "label": "B",
                "text": "One per interface, so three"
              },
              {
                "label": "C",
                "text": "One per host on each network"
              },
              {
                "label": "D",
                "text": "None, routers are addressed by MAC only"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that an IP address specifies an interface or network attachment point, not a computer, and a router has multiple IP addresses, one for each interface. The figure shows one router with 131.108.99.5, 223.240.129.17 and 78.0.0.17.",
            "difficulty": "Medium",
            "topic": "Routers and addressing",
            "source": "Chapter 7, slide 186"
          },
          {
            "id": "MCQ-006",
            "question": "What is the default mask of a class B network, and what CIDR prefix does it correspond to?",
            "options": [
              {
                "label": "A",
                "text": "255.0.0.0, /8"
              },
              {
                "label": "B",
                "text": "255.255.0.0, /16"
              },
              {
                "label": "C",
                "text": "255.255.255.0, /24"
              },
              {
                "label": "D",
                "text": "255.255.255.255, /32"
              }
            ],
            "answer": "B",
            "explanation": "The slide's structure table gives class A as 255.0.0.0 with /8, class B as 255.255.0.0 with /16 and class C as 255.255.255.0 with /24.",
            "difficulty": "Easy",
            "topic": "Masks",
            "source": "Chapter 7, slide 188"
          },
          {
            "id": "MCQ-007",
            "question": "Which of these addresses is written incorrectly?",
            "options": [
              {
                "label": "A",
                "text": "111.56.45.78"
              },
              {
                "label": "B",
                "text": "221.34.7.8.20"
              },
              {
                "label": "C",
                "text": "75.45.301.14"
              },
              {
                "label": "D",
                "text": "14.23.120.8"
              }
            ],
            "answer": "B",
            "explanation": "An address has at most four numbers, so 221.34.7.8.20 is malformed. The other errors the slide names are a leading zero (111.56.045.78), a number above 255 (75.45.301.14) and mixing binary with dotted decimal.",
            "difficulty": "Medium",
            "topic": "Dotted decimal notation",
            "source": "Chapter 7, slide 190"
          },
          {
            "id": "MCQ-008",
            "question": "For the block 205.16.37.39/28, what is the last address?",
            "options": [
              {
                "label": "A",
                "text": "205.16.37.32"
              },
              {
                "label": "B",
                "text": "205.16.37.47"
              },
              {
                "label": "C",
                "text": "205.16.37.63"
              },
              {
                "label": "D",
                "text": "205.16.37.255"
              }
            ],
            "answer": "B",
            "explanation": "Setting the rightmost 32 - 28 = 4 bits to 1 gives 11001101 00010000 00100101 00101111, which is 205.16.37.47. The first address, with those bits set to 0, is 205.16.37.32.",
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slides 196 and 197"
          },
          {
            "id": "MCQ-009",
            "question": "In the ISP example, the block 190.100.0.0/16 is divided among three groups. How many addresses are still available afterwards?",
            "options": [
              {
                "label": "A",
                "text": "8,192"
              },
              {
                "label": "B",
                "text": "16,384"
              },
              {
                "label": "C",
                "text": "24,576"
              },
              {
                "label": "D",
                "text": "40,960"
              }
            ],
            "answer": "C",
            "explanation": "The three groups take 16,384, 16,384 and 8,192 addresses, which is 40,960 allocated. Of the 65,536 granted, 65,536 minus 40,960 leaves 24,576 available.",
            "difficulty": "Hard",
            "topic": "Subnet design",
            "source": "Chapter 7, slides 198 to 200"
          },
          {
            "id": "MCQ-010",
            "question": "Why does a NAT translation table need the transport port as well as the addresses?",
            "options": [
              {
                "label": "A",
                "text": "To encrypt the payload"
              },
              {
                "label": "B",
                "text": "To tell apart two internal hosts that share the same external address"
              },
              {
                "label": "C",
                "text": "To give each host a MAC address"
              },
              {
                "label": "D",
                "text": "To choose the subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "The table has private address, private port, external address, external port and protocol, and the slide's two rows map 172.18.3.1:1400 and 172.18.3.2:1401 to the same external address and port. Without the port the router could not know which internal host a reply belongs to.",
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 7, slide 202"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Host addresses cannot be reused on different networks, because every host address must be globally unique.",
            "answer": false,
            "correction": "Host addresses can be reused on different networks; it is the combination of network number prefix and host address suffix that is unique, and host allocation can be managed locally.",
            "explanation": "The properties slide lists network numbers as globally coordinated and host addresses as locally managed, precisely because the prefix makes the whole address unique.",
            "difficulty": "Easy",
            "topic": "IP address properties",
            "source": "Chapter 7, slide 180"
          },
          {
            "id": "TF-002",
            "statement": "Class D addresses are used for multicast, where routers deliver a single packet from the source to all members of the group.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide describes class D as multicast, a limited form of broadcast: internet hosts join a multicast group, packets are delivered to all members, and routers manage the delivery of a single packet to all members.",
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slide 182"
          },
          {
            "id": "TF-003",
            "statement": "A classless block must have a number of addresses that is a power of 2, and its first address must be evenly divisible by that number.",
            "answer": true,
            "correction": "N/A",
            "explanation": "Those are two of the three restrictions the slide gives, the third being that the addresses in the block must be contiguous.",
            "difficulty": "Easy",
            "topic": "Classless addressing",
            "source": "Chapter 7, slide 195"
          },
          {
            "id": "TF-004",
            "statement": "The first address of a classless block is found by ORing the given address with the mask.",
            "answer": false,
            "correction": "The first address is found by ANDing the address with the mask; the last address is found by ORing the address with the complement of the mask.",
            "explanation": "The slide works both: address AND mask gives 205.16.37.32, address OR mask complement gives 205.16.37.47 for the block 205.16.37.39/28.",
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slide 197"
          },
          {
            "id": "TF-005",
            "statement": "IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives 128 bits as 16 bytes or 32 hex digits, and hexadecimal colon notation as eight groups separated by colons, with leading zeros droppable and one run of zero groups replaceable by a double colon.",
            "difficulty": "Easy",
            "topic": "IPv6",
            "source": "Chapter 7, slide 203"
          },
          {
            "id": "TF-006",
            "statement": "In classful addressing the address space is divided into five classes, and the class is identified by the first four bits.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says the class of an address is identified by the first four bits, and that classful addressing divides the space into classes A, B, C, D and E.",
            "difficulty": "Easy",
            "topic": "Classful addressing",
            "source": "Chapter 7, slides 181 and 189"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the structure of an IP address and why the designers split the 32 bits into classes.",
            "modelAnswer": "An IP address is a 32-bit number assigned to each host and unique throughout the internet. It consists of a prefix and a suffix: the prefix identifies the network the computer is connected to, and the suffix identifies the computer within that network, which is what makes routing efficient. Each network has a unique number and each host on that network has a unique number; network numbers must be coordinated globally, while host addresses can be reused on different networks and managed locally, because the prefix and suffix together are what has to be unique. The designers chose 32 bits and then had to allocate some to the prefix and some to the suffix: a large prefix with a small suffix gives many networks with few hosts each, and a small prefix with a large suffix gives few networks with many hosts each. Because a variety of technologies needed both large and small networks, they chose a compromise of multiple address formats, the classes A, B and C, with class D for multicast and class E reserved.",
            "keyPoints": [
              "32 bits, unique throughout the internet",
              "Prefix names the network, suffix names the host",
              "Network numbers coordinated globally, host addresses managed locally",
              "Big prefix means many small networks, small prefix means few large ones",
              "Classes are the compromise, identified by the first four bits"
            ],
            "difficulty": "Medium",
            "topic": "IP address structure",
            "source": "Chapter 7, slides 179 to 182"
          },
          {
            "id": "ORAL-002",
            "question": "How do you find the class of an address, and what is each class used for?",
            "modelAnswer": "The class is identified by the first four bits: class A starts with 0, class B with 10, class C with 110, class D with 1110 and class E with 1111. In dotted decimal it is enough to look at the first number: 0 through 127 is class A, 128 through 191 is B, 192 through 223 is C, 224 through 239 is D and 240 through 255 is E. Classes A, B and C are the primary classes, used for ordinary host addressing, and they break between prefix and suffix on a byte boundary: one byte of network in A, two in B, three in C. Class D is used for multicast, a limited form of broadcast in which hosts join a multicast group, packets go to all members, and routers manage the delivery of a single packet from the source to all members. Class E is reserved.",
            "keyPoints": [
              "First four bits, or the first dotted decimal number",
              "A 0 to 127, B 128 to 191, C 192 to 223, D 224 to 239, E 240 to 255",
              "A, B and C are primary classes with byte-boundary splits",
              "D is multicast, E is reserved"
            ],
            "difficulty": "Easy",
            "topic": "Address classes",
            "source": "Chapter 7, slides 181, 182 and 184"
          },
          {
            "id": "ORAL-003",
            "question": "What do the special IP addresses mean?",
            "modelAnswer": "Five combinations of prefix and suffix are reserved. An all-0s prefix with an all-0s suffix means this computer, and is used during bootstrap. A network prefix with an all-0s suffix identifies a network. A network prefix with an all-1s suffix is a directed broadcast, broadcast on the specified network. An all-1s prefix with an all-1s suffix is the limited broadcast, broadcast on the local network. A prefix of 127 with any suffix is loopback, used for testing. The difference between the two broadcasts is reach: the directed broadcast names one network and goes to every host on it, while the limited broadcast stays on the local network.",
            "keyPoints": [
              "All-0s, all-0s: this computer, bootstrap",
              "Network, all-0s: the network itself",
              "Network, all-1s: directed broadcast on that network",
              "All-1s, all-1s: limited broadcast, local only",
              "127 with any suffix: loopback"
            ],
            "difficulty": "Easy",
            "topic": "Special addresses",
            "source": "Chapter 7, slide 185"
          },
          {
            "id": "ORAL-004",
            "question": "Work through the block 205.16.37.39/28: give the mask, the first address, the last address and the number of addresses.",
            "modelAnswer": "A /28 mask is 28 consecutive 1s followed by 4 zeros, which is 11111111 11111111 11111111 11110000, or 255.255.255.240. The first address is the given address ANDed with the mask: 11001101 00010000 00100101 00100111 AND the mask gives 11001101 00010000 00100101 00100000, which is 205.16.37.32. The last address is the given address ORed with the complement of the mask, 00000000 00000000 00000000 00001111, giving 11001101 00010000 00100101 00101111, which is 205.16.37.47. The number of addresses is the complement read as a decimal plus 1, so 15 plus 1, which is 16, the same as 2 to the power 32 minus 28. The block therefore runs from 205.16.37.32 to 205.16.37.47 and holds 16 addresses.",
            "keyPoints": [
              "/28 mask is 255.255.255.240",
              "First address: address AND mask gives 205.16.37.32",
              "Last address: address OR mask complement gives 205.16.37.47",
              "Number of addresses: 2^4 = 16, or complement plus 1",
              "The three classless restrictions: contiguous, power of two, first address divisible by the size"
            ],
            "difficulty": "Medium",
            "topic": "Classless addressing",
            "source": "Chapter 7, slides 195 to 198"
          },
          {
            "id": "ORAL-005",
            "question": "Explain NAT and the translation table.",
            "modelAnswer": "Network Address Translation lets a site use private addresses internally and a single address externally. Its benefits are that one IP address can be shared among many devices in a network, and that a home user can share a dynamic IP address. The private ranges are 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255 and 192.168.0.0 to 192.168.255.255. In the slide's figure, hosts at 172.18.3.1, 172.18.3.2 and 172.18.3.20 sit behind a NAT router whose inside address is 172.18.3.30 and whose outside address is 200.24.5.8: a packet leaving the site has its source translated to the public address, and the reply has its destination translated back. The translation table has five columns, private address, private port, external address, external port and transport protocol, and the port is what distinguishes two internal hosts that are both talking to the same external address and port.",
            "keyPoints": [
              "One public address for many private hosts",
              "Private ranges 10/8, 172.16/12, 192.168/16",
              "Source rewritten on the way out, destination on the way back",
              "Five-column table: private address and port, external address and port, protocol"
            ],
            "difficulty": "Medium",
            "topic": "NAT",
            "source": "Chapter 7, slides 200 to 202"
          }
        ]
      },
      "lecture-07": {
        "lectureId": "lecture-07",
        "index": 6,
        "title": "Routing: Delivery Schemes, Distance Vector, Link State and Path Vector",
        "demo": false,
        "source": "questions/computer-networks/lecture-07.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which delivery scheme sends a message to a single specific node?",
            "options": [
              {
                "label": "A",
                "text": "Anycast"
              },
              {
                "label": "B",
                "text": "Unicast"
              },
              {
                "label": "C",
                "text": "Multicast"
              },
              {
                "label": "D",
                "text": "Geocast"
              }
            ],
            "answer": "B",
            "explanation": "The slide lists unicast as delivery to a single specific node, anycast to anyone out of a group, multicast to a group that has expressed interest, geocast to a geographic area and broadcast to all nodes. Unicast is the dominant form on the Internet.",
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "MCQ-002",
            "question": "Which algorithm does distance vector routing use?",
            "options": [
              {
                "label": "A",
                "text": "Dijkstra's shortest path"
              },
              {
                "label": "B",
                "text": "Bellman-Ford"
              },
              {
                "label": "C",
                "text": "A* search"
              },
              {
                "label": "D",
                "text": "Valiant's paradigm"
              }
            ],
            "answer": "B",
            "explanation": "The slide states that the distance vector algorithm uses the Bellman-Ford algorithm, assigning a cost number to each link and sending information along the route with the lowest total cost.",
            "difficulty": "Easy",
            "topic": "Distance vector",
            "source": "Chapter 8, slide 209"
          },
          {
            "id": "MCQ-003",
            "question": "In link state routing, what does each node build before computing paths?",
            "options": [
              {
                "label": "A",
                "text": "A vector of distances from its neighbours"
              },
              {
                "label": "B",
                "text": "A graphical map of the network from flooded link information"
              },
              {
                "label": "C",
                "text": "An administrative distance table"
              },
              {
                "label": "D",
                "text": "A path attribute listing routing domains"
              }
            ],
            "answer": "B",
            "explanation": "Each node floods the network with information about its neighbouring nodes and each node independently constructs a map from that information, then runs a shortest path algorithm such as Dijkstra's on it.",
            "difficulty": "Easy",
            "topic": "Link state",
            "source": "Chapter 8, slide 213"
          },
          {
            "id": "MCQ-004",
            "question": "What does OLSR use to detect 2-hop neighbour information and select multipoint relays?",
            "options": [
              {
                "label": "A",
                "text": "Hello messages"
              },
              {
                "label": "B",
                "text": "Dijkstra's algorithm"
              },
              {
                "label": "C",
                "text": "Routing table broadcasts"
              },
              {
                "label": "D",
                "text": "Path attributes"
              }
            ],
            "answer": "A",
            "explanation": "Using hello messages, each node detects 2-hop neighbour information and selects a series of multipoint relays, and MPR is what distinguishes OLSR from other link-state routing protocols. TC messages propagate the link state.",
            "difficulty": "Medium",
            "topic": "OLSR",
            "source": "Chapter 8, slides 213 and 214"
          },
          {
            "id": "MCQ-005",
            "question": "Why are distance vector and link state routing not used between autonomous systems?",
            "options": [
              {
                "label": "A",
                "text": "They cannot carry IP addresses"
              },
              {
                "label": "B",
                "text": "Distance vector is unstable beyond a few hops and link state needs huge resources and floods traffic"
              },
              {
                "label": "C",
                "text": "They only work on circuit-switched networks"
              },
              {
                "label": "D",
                "text": "They have no metrics"
              }
            ],
            "answer": "B",
            "explanation": "The slide says both are cumbersome on large networks: distance vector routing is unstable if there are more than a few jumps in the domain, and link state routing requires huge resources to calculate the routing table, with more traffic from flooding. Path vector routing is used for interdomain routing instead.",
            "difficulty": "Medium",
            "topic": "Path vector",
            "source": "Chapter 8, slide 214"
          },
          {
            "id": "MCQ-006",
            "question": "In path vector routing, what does a speaker node advertise to neighbouring autonomous systems?",
            "options": [
              {
                "label": "A",
                "text": "The metric to each node inside its system"
              },
              {
                "label": "B",
                "text": "Its route, as a destination with the path of domains it crossed"
              },
              {
                "label": "C",
                "text": "The full topology map"
              },
              {
                "label": "D",
                "text": "The MAC addresses of its border routers"
              }
            ],
            "answer": "B",
            "explanation": "The speaker node announces its route, not the metric of a node, and the advertisement is a destination address with a route description: the sequence of routing domains the reachability information passed through, carried in a path attribute.",
            "difficulty": "Medium",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "MCQ-007",
            "question": "Two routes to the same destination differ in prefix length. Which one is preferred?",
            "options": [
              {
                "label": "A",
                "text": "The one with the shorter prefix"
              },
              {
                "label": "B",
                "text": "The one with the longer prefix"
              },
              {
                "label": "C",
                "text": "The one with the lower administrative distance"
              },
              {
                "label": "D",
                "text": "The one learned most recently"
              }
            ],
            "answer": "B",
            "explanation": "The slide gives prefix length as the first selection factor: the long subnet mask takes precedence, regardless of whether the routes are within one routing protocol or another.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "MCQ-008",
            "question": "What is administrative distance used for?",
            "options": [
              {
                "label": "A",
                "text": "Comparing metrics inside one routing protocol"
              },
              {
                "label": "B",
                "text": "Choosing between routes learned from different routing protocols"
              },
              {
                "label": "C",
                "text": "Counting hops in a distance vector table"
              },
              {
                "label": "D",
                "text": "Measuring the length of a subnet mask"
              }
            ],
            "answer": "B",
            "explanation": "Administrative distance is valid only between different routing protocols: routes learned from more reliable protocols have priority, and on Cisco routers the lower the administrative distance the more the route is trusted. Metric comparison is valid only within one protocol.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "MCQ-009",
            "question": "What does convergence mean?",
            "options": [
              {
                "label": "A",
                "text": "Two routers using the same metric"
              },
              {
                "label": "B",
                "text": "Routers agreeing on the best path and updating their tables after a change"
              },
              {
                "label": "C",
                "text": "A network using both static and dynamic routing"
              },
              {
                "label": "D",
                "text": "The moment a routing loop forms"
              }
            ],
            "answer": "B",
            "explanation": "The twenty-line summary defines convergence as routers agreeing on the best path and updating their routing tables after a network change or failure.",
            "difficulty": "Easy",
            "topic": "Routing concepts",
            "source": "Chapter 8, slide 212"
          },
          {
            "id": "MCQ-010",
            "question": "Why do large-scale systems use hop-by-hop routing?",
            "options": [
              {
                "label": "A",
                "text": "Because a central device can compute every path quickly"
              },
              {
                "label": "B",
                "text": "Because there are too many connections, changing too often, to know how all devices are connected"
              },
              {
                "label": "C",
                "text": "Because hop-by-hop routing needs no routing table"
              },
              {
                "label": "D",
                "text": "Because circuit switching is cheaper"
              }
            ],
            "answer": "B",
            "explanation": "The slide says that in a large-scale system there are too many connections between devices, and they change frequently, so it is impossible to know how all the devices are connected; these systems generally use hop-by-hop routing.",
            "difficulty": "Medium",
            "topic": "Routing models",
            "source": "Chapter 8, slides 217 and 218"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "Multicast delivers a message to all nodes in the network.",
            "answer": false,
            "correction": "Multicast delivers to a group of nodes that have expressed interest in receiving the message; broadcast delivers to all nodes in the network.",
            "explanation": "The slide separates the two: multicast is for a group that asked for the traffic, broadcast is everyone.",
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "TF-002",
            "statement": "Dynamic routing builds the routing table automatically from information carried by routing protocols, and it dominates the Internet.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says dynamic routing automatically constructs the routing table from the information carried by the routing protocols, keeps the network running almost autonomously to avoid faults and blocks, and dominates the Internet, with examples RIP, OSPF and EIGRP.",
            "difficulty": "Easy",
            "topic": "Static and dynamic routing",
            "source": "Chapter 8, slides 208 and 209"
          },
          {
            "id": "TF-003",
            "statement": "In link state routing, the result of the shortest path computation is a tree rooted at the current node.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says the result is a tree graph with the current node as the root, and the path through the tree from the root to another node is the minimum cost path to that node, used to build the routing table.",
            "difficulty": "Easy",
            "topic": "Link state",
            "source": "Chapter 8, slide 213"
          },
          {
            "id": "TF-004",
            "statement": "Path vector routing is described in RFC 1322 and is used for intradomain routing.",
            "answer": false,
            "correction": "Path vector routing is used for interdomain routing; the slide says it is described in RFC 1322.",
            "explanation": "The slide introduces path vector precisely because distance vector and link state are intradomain protocols that cannot be used between autonomous systems.",
            "difficulty": "Easy",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "TF-005",
            "statement": "Metric comparison between routes is valid only within the same routing protocol.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide marks the metric factor as valid only within the same routing protocol, and says that because a metric is specific to its protocol, a multiprotocol router must use external heuristics such as administrative distance to choose between protocols.",
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slide 216"
          },
          {
            "id": "TF-006",
            "statement": "A deterministic routing algorithm always selects the same route to a given endpoint until it learns that another route is superior.",
            "answer": true,
            "correction": "N/A",
            "explanation": "That is the slide's description of deterministic dynamic routing, contrasted with randomised algorithms such as Valiant's paradigm that route through randomly chosen intermediate targets to avoid hotspots.",
            "difficulty": "Easy",
            "topic": "Routing models",
            "source": "Chapter 8, slide 218"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain routing, packet forwarding and the routing table.",
            "modelAnswer": "Routing is choosing the traffic route within a network or across multiple networks, and it happens in circuit-switched networks such as the PSTN, in computer networks such as the Internet, and in transport networks. In a packet-switched network, routing is the high-level decision to forward packets from a source to a destination through an intermediate network node using a specific packet-forwarding mechanism. Packet forwarding is the narrower act of transferring logically directed packets from one network interface to another. The intermediate nodes are network hardware devices such as routers, bridges, gateways, firewalls and switches, and a general-purpose computer can also transfer packets and route without specialised hardware. Routing directs packets according to a routing table that tracks routes to multiple network destinations, which is why constructing and maintaining the table in the router's memory matters for efficient routing. Routing is often contrasted with bridging, on the assumption that network addresses are structured and that similar addresses mean proximity, and a structured address lets one table entry represent a route to a group of devices.",
            "keyPoints": [
              "Routing chooses the route, forwarding moves the packet between interfaces",
              "Intermediate nodes: routers, bridges, gateways, firewalls, switches",
              "The routing table in the router's memory drives the decision",
              "Structured addresses let one entry stand for many devices, which is why routing beats bridging in large networks"
            ],
            "difficulty": "Medium",
            "topic": "Routing basics",
            "source": "Chapter 8, slides 207 and 208"
          },
          {
            "id": "ORAL-002",
            "question": "Describe the five delivery schemes and say which one the Internet uses most.",
            "modelAnswer": "Routing schemes differ in how they deliver messages. Unicast delivers a message to a single specific node. Anycast delivers a message to anyone out of a group of nodes, typically the one nearest to the source. Multicast delivers to a group of nodes that have expressed interest in receiving the message. Geocast delivers to a geographic area. Broadcast delivers to all nodes in the network. Unicast is the dominant form of message delivery on the Internet, and the chapter's routing algorithms are unicast algorithms.",
            "keyPoints": [
              "Unicast: one specific node",
              "Anycast: one of a group, typically the nearest",
              "Multicast: a group that expressed interest",
              "Geocast: a geographic area",
              "Broadcast: all nodes; unicast dominates the Internet"
            ],
            "difficulty": "Easy",
            "topic": "Delivery schemes",
            "source": "Chapter 8, slide 208"
          },
          {
            "id": "ORAL-003",
            "question": "Compare distance vector and link state routing.",
            "modelAnswer": "Distance vector routing uses the Bellman-Ford algorithm: it assigns a cost number to each link, and a node sends information through the route that gives the lowest total cost. A node starts knowing only its immediate neighbours and the direct cost of reaching them, and holds a distance table of destination, total cost and next hop; each node regularly evaluates its cost against what its neighbours send, keeps the information only when it is an improvement, and over time every node learns the best next hop and lowest cost to every destination. When a node goes down, the node that used it as a next hop discards the entry and propagates the update. Link state routing works differently: each node floods the entire network with information about its neighbouring nodes, every node independently builds a graphical map of the network, and each router runs a standard shortest path algorithm such as Dijkstra's to find its minimum cost path to all other nodes, producing a tree rooted at that node, which is used to build the routing table. So distance vector exchanges vectors of distances with neighbours, while link state distributes the topology and computes from the map.",
            "keyPoints": [
              "Distance vector: Bellman-Ford, distance vectors from neighbours, next hop and total cost",
              "Link state: flood link information, build a map, run Dijkstra, get a shortest path tree",
              "Distance vector knows only what neighbours claim; link state knows the whole topology",
              "Link state costs more resources and floods more traffic"
            ],
            "difficulty": "Hard",
            "topic": "Routing algorithms",
            "source": "Chapter 8, slides 209 to 213"
          },
          {
            "id": "ORAL-004",
            "question": "Why does interdomain routing use path vector, and how does it work?",
            "modelAnswer": "Distance vector and link state are both intradomain routing protocols: they are used within an autonomous system and are not used between autonomous systems, and both are cumbersome on large networks. Distance vector routing is unstable if there are more than a few hops in the domain, and link state routing requires huge resources to calculate the routing table and adds traffic through flooding. Path vector routing is used for interdomain routing. It is similar to distance vector routing, but assumes that one node, possibly several, in each autonomous system operates on behalf of the whole system: the speaker node. The speaker node creates a routing table and advertises it to speaker nodes in neighbouring autonomous systems, so only speaker nodes communicate with each other, and a speaker announces its route rather than a metric. The advertisement is a destination address plus a route description, the sequence of routing domains the reachability information has crossed, carried in a path attribute. Path vector routing is described in RFC 1322.",
            "keyPoints": [
              "Distance vector and link state are intradomain and do not scale to interdomain",
              "One speaker node per autonomous system advertises on its behalf",
              "What is advertised is a destination with a path of domains, not a metric",
              "Described in RFC 1322"
            ],
            "difficulty": "Hard",
            "topic": "Path vector",
            "source": "Chapter 8, slides 214 and 215"
          },
          {
            "id": "ORAL-005",
            "question": "In what order are overlapping routes selected?",
            "modelAnswer": "To select a route you apply routing metrics to several routes and pick the best. Metrics are calculated by the routing algorithms and can include bandwidth, network delay, number of hops, path cost, load, MTU, reliability and cost of communication; the routing table stores only the best route, while the link-state database can hold all the information. For overlapping or equivalent routes the algorithm considers three factors in order. First, prefix length: the longer subnet mask takes precedence, whether the routes are within one routing protocol or from different ones. Second, metric: the lower metric or cost has priority, and this is valid only within the same routing protocol. Third, administrative distance: routes learned from more reliable routing protocols have priority, valid only between different routing protocols. Because a metric is specific to its protocol, a multiprotocol router needs external heuristics, and on Cisco routers an administrative distance is assigned to each route, where lower means more trusted.",
            "keyPoints": [
              "Prefix length first, longer mask wins, within or across protocols",
              "Metric second, lower wins, only within one protocol",
              "Administrative distance third, only between protocols, lower is more trusted",
              "Metrics include bandwidth, delay, hop count, cost, load, MTU, reliability"
            ],
            "difficulty": "Medium",
            "topic": "Path selection",
            "source": "Chapter 8, slides 215 and 216"
          }
        ]
      },
      "lecture-08": {
        "lectureId": "lecture-08",
        "index": 7,
        "title": "Ethernet Technologies: CSMA/CD, Fast Ethernet and Gigabit Ethernet",
        "demo": false,
        "source": "questions/computer-networks/lecture-08.md",
        "counts": {
          "mcq": 10,
          "tf": 6,
          "oral": 5,
          "total": 21
        },
        "mcq": [
          {
            "id": "MCQ-001",
            "question": "Which IEEE standard defines Ethernet?",
            "options": [
              {
                "label": "A",
                "text": "802.3"
              },
              {
                "label": "B",
                "text": "802.5"
              },
              {
                "label": "C",
                "text": "802.11"
              },
              {
                "label": "D",
                "text": "802.2"
              }
            ],
            "answer": "A",
            "explanation": "The slide says Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5, and that IEEE 802.3 LANs are now the dominant LAN type.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "MCQ-002",
            "question": "Which two media access control methods does the slide name?",
            "options": [
              {
                "label": "A",
                "text": "CSMA/CD and token passing"
              },
              {
                "label": "B",
                "text": "TDMA and FDMA"
              },
              {
                "label": "C",
                "text": "CSMA/CA and ALOHA"
              },
              {
                "label": "D",
                "text": "Polling and priority queuing"
              }
            ],
            "answer": "A",
            "explanation": "To share bandwidth equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing.",
            "difficulty": "Easy",
            "topic": "Media access control",
            "source": "Chapter 9, slide 220"
          },
          {
            "id": "MCQ-003",
            "question": "Why does the slide say IEEE 802.3 LANs became the dominant LAN type?",
            "options": [
              {
                "label": "A",
                "text": "Because they need no addressing"
              },
              {
                "label": "B",
                "text": "Because CSMA/CD can operate at much higher bit rates"
              },
              {
                "label": "C",
                "text": "Because they use only fibre optic cable"
              },
              {
                "label": "D",
                "text": "Because they use a central controller"
              }
            ],
            "answer": "B",
            "explanation": "The slide says 802.3 LANs are now dominant mainly because the CSMA/CD MAC method can operate at much higher bit rates, which became possible thanks to advances in transmission technology.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "MCQ-004",
            "question": "How does an Ethernet network coordinate transmission?",
            "options": [
              {
                "label": "A",
                "text": "A central controller grants turns to each station"
              },
              {
                "label": "B",
                "text": "All stations participate in a distributed scheme called CSMA"
              },
              {
                "label": "C",
                "text": "Each station has a fixed time slot"
              },
              {
                "label": "D",
                "text": "A token circulates around the cable"
              }
            ],
            "answer": "B",
            "explanation": "An Ethernet network does not have a centralised controller that tells each station how to take its turn. Instead all computers connected to the network participate in a distributed coordinated scheme called Carrier Sense Multiple Access.",
            "difficulty": "Easy",
            "topic": "CSMA",
            "source": "Chapter 9, slides 222 and 223"
          },
          {
            "id": "MCQ-005",
            "question": "In the CSMA/CD flowchart, what does a station do when it detects a collision?",
            "options": [
              {
                "label": "A",
                "text": "Finishes the current frame and stops"
              },
              {
                "label": "B",
                "text": "Sends a jam signal, then waits according to the backoff strategy"
              },
              {
                "label": "C",
                "text": "Switches to the token method"
              },
              {
                "label": "D",
                "text": "Increases its transmission speed"
              }
            ],
            "answer": "B",
            "explanation": "On the collision branch the station sends a jam signal, then waits according to the backoff strategy and returns to checking whether the medium is free.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slide 225"
          },
          {
            "id": "MCQ-006",
            "question": "What happens to data when two stations transmit at the same time on a shared Ethernet medium?",
            "options": [
              {
                "label": "A",
                "text": "The frames are queued and both are delivered"
              },
              {
                "label": "B",
                "text": "They collide and are destroyed, so the data must be retransmitted"
              },
              {
                "label": "C",
                "text": "The later frame is discarded and the earlier one delivered"
              },
              {
                "label": "D",
                "text": "The medium switches to full duplex"
              }
            ],
            "answer": "B",
            "explanation": "The slide says that if two sets of data are placed on the environment at the same time they will collide, destroying data, and if data are destroyed during transmission they must be retransmitted; after the collision each host waits a short time interval and broadcasts again.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "MCQ-007",
            "question": "What transmission speed does Fast Ethernet support?",
            "options": [
              {
                "label": "A",
                "text": "10 Mbps"
              },
              {
                "label": "B",
                "text": "100 Mbps"
              },
              {
                "label": "C",
                "text": "1 Gbps"
              },
              {
                "label": "D",
                "text": "155 Mbps"
              }
            ],
            "answer": "B",
            "explanation": "The Ethernet protocol gained a new standard supporting 100 Mbps, commonly called Fast Ethernet, which requires more expensive concentrators and hubs as well as network interface cards.",
            "difficulty": "Easy",
            "topic": "Fast Ethernet",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "MCQ-008",
            "question": "What is Gigabit Ethernet mainly used for at the time of the slide?",
            "options": [
              {
                "label": "A",
                "text": "Connections to workstations"
              },
              {
                "label": "B",
                "text": "Backbones on a network"
              },
              {
                "label": "C",
                "text": "Wireless access points"
              },
              {
                "label": "D",
                "text": "Telephone lines"
              }
            ],
            "answer": "B",
            "explanation": "Gigabit Ethernet, at 1 Gbps, is mainly used for backbones on a network at this time, and in the future it is likely to be used for connections to workstations and servers.",
            "difficulty": "Easy",
            "topic": "Gigabit Ethernet",
            "source": "Chapter 9, slide 226"
          },
          {
            "id": "MCQ-009",
            "question": "Which wireless LAN standard does the slide say is compatible with IEEE 802.3 LANs?",
            "options": [
              {
                "label": "A",
                "text": "IEEE 802.11"
              },
              {
                "label": "B",
                "text": "IEEE 802.5"
              },
              {
                "label": "C",
                "text": "IEEE 802.2"
              },
              {
                "label": "D",
                "text": "IEEE 802.1Q"
              }
            ],
            "answer": "A",
            "explanation": "The slide says several wireless LANs have been developed and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.",
            "difficulty": "Easy",
            "topic": "Wireless LANs",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "MCQ-010",
            "question": "Why is a LAN usually built from several segments rather than one shared cable?",
            "options": [
              {
                "label": "A",
                "text": "Because each MAC method fixes a maximum number of stations and a maximum medium length"
              },
              {
                "label": "B",
                "text": "Because segments are cheaper than cable"
              },
              {
                "label": "C",
                "text": "Because routing requires multiple segments"
              },
              {
                "label": "D",
                "text": "Because Ethernet cannot use repeaters"
              }
            ],
            "answer": "A",
            "explanation": "Both MAC methods have a defined maximum number of connected stations and a maximum length of the transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple segments interconnected by repeaters, bridges or high-speed switches.",
            "difficulty": "Medium",
            "topic": "LAN structure",
            "source": "Chapter 9, slide 220"
          }
        ],
        "tf": [
          {
            "id": "TF-001",
            "statement": "An Ethernet network has a centralised controller that decides which station transmits next.",
            "answer": false,
            "correction": "An Ethernet network does not have a centralised controller; all computers participate in a distributed coordinated scheme called Carrier Sense Multiple Access.",
            "explanation": "The slide makes the absence of a central controller the interesting part of Ethernet's coordination mechanism.",
            "difficulty": "Easy",
            "topic": "CSMA",
            "source": "Chapter 9, slides 222 and 223"
          },
          {
            "id": "TF-002",
            "statement": "Token Ring LANs are defined in IEEE 802.5.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide states that Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5.",
            "difficulty": "Easy",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 221"
          },
          {
            "id": "TF-003",
            "statement": "All IEEE 802.3 LANs use fixed wiring, such as coaxial cable, twisted pair or optical fibre.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide says all IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and that wireless LANs were developed separately, with 802.11 compatible with 802.3.",
            "difficulty": "Easy",
            "topic": "Media",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "TF-004",
            "statement": "After a collision, a station sends a jam signal before waiting according to the backoff strategy.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The flowchart's collision branch goes to Send Jam signal and then to Wait according to Backoff strategy, before the station tests the medium again.",
            "difficulty": "Easy",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slide 225"
          },
          {
            "id": "TF-005",
            "statement": "Gigabit Ethernet supports 1 Gbps and can run over both fibre optic cable and copper.",
            "answer": true,
            "correction": "N/A",
            "explanation": "The slide gives 1 Gbps for Gigabit Ethernet and says it can be used with fibre optic cables and copper, naming 1000BaseTX as the copper wire whose formal standard was expected in 1999.",
            "difficulty": "Easy",
            "topic": "Gigabit Ethernet",
            "source": "Chapter 9, slide 226"
          },
          {
            "id": "TF-006",
            "statement": "Fast Ethernet requires cheaper hubs and network interface cards than earlier Ethernet.",
            "answer": false,
            "correction": "Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards.",
            "explanation": "The slide's point is that the tenfold speed increase was bought with new, more expensive hardware at both the hub and the network card.",
            "difficulty": "Easy",
            "topic": "Fast Ethernet",
            "source": "Chapter 9, slides 225 and 226"
          }
        ],
        "oral": [
          {
            "id": "ORAL-001",
            "question": "Explain the IEEE 802 series and how bandwidth is shared on a LAN.",
            "modelAnswer": "The body responsible for international LAN standards is the IEEE, and all the different types of LAN are part of the IEEE 802 series. They operate over one network of high-speed shared transmission of bits, with all stations and their associated information frames sharing the transmission sessions. To ensure the transmission bandwidth is shared equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing. Both have a defined maximum number of connected stations and a maximum length of the associated transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type comprise multiple LAN segments interconnected by devices such as repeaters or bridges and high-speed switches.",
            "keyPoints": [
              "IEEE sets the LAN standards, all in the 802 series",
              "One shared high-speed medium, bandwidth shared among stations",
              "Two MAC methods: CSMA/CD and token passing",
              "Each method fixes a maximum station count and medium length",
              "Therefore LANs are multiple segments joined by repeaters, bridges or switches"
            ],
            "difficulty": "Medium",
            "topic": "LAN standards",
            "source": "Chapter 9, slide 220"
          },
          {
            "id": "ORAL-002",
            "question": "Compare IEEE 802.3 and IEEE 802.5, and explain why one became dominant.",
            "modelAnswer": "Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5. The 802.3 family uses the CSMA/CD media access method, while the 802.5 family uses token control. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates, which have become possible thanks to advances in transmission technology in recent years. All IEEE 802.3 LANs use fixed wiring such as coaxial cable, twisted pair and, most recently, optical fibre, and the wireless standard compatible with 802.3 is defined in IEEE 802.11.",
            "keyPoints": [
              "802.3 is Ethernet with CSMA/CD, 802.5 is Token Ring with a token",
              "802.3 dominates because CSMA/CD scales to higher bit rates",
              "802.3 media: coax, twisted pair, fibre",
              "802.11 is the compatible wireless standard"
            ],
            "difficulty": "Medium",
            "topic": "LAN standards",
            "source": "Chapter 9, slides 221 and 222"
          },
          {
            "id": "ORAL-003",
            "question": "Explain CSMA and then CSMA/CD, including what happens after a collision.",
            "modelAnswer": "CSMA is Carrier Sense Multiple Access. The most interesting aspect of Ethernet is the mechanism used to coordinate transmission: there is no centralised controller telling each station how to take its turn on the shared cable, and instead all computers connected to the network participate in a distributed coordinated scheme. Carrier sense means a station listens to the medium before sending; multiple access means every station is attached to the same medium and can transmit on it. CSMA/CD adds collision detection: a node ready to transmit asks whether the medium is free, waits according to a backoff strategy if it is not, and starts sending if it is. While sending it checks for a collision; if two sets of data were placed on the environment at the same time they collide and are destroyed, so the station sends a jam signal, waits according to the backoff strategy, and tries again. If there is no collision it waits for the end of transmission, and network access is finished. After a collision each host waits a short time interval and broadcasts the data again.",
            "keyPoints": [
              "No central controller, a distributed scheme",
              "Carrier sense: listen before sending; multiple access: everyone on the medium",
              "Collision detection: two transmissions destroy each other",
              "Jam signal, then backoff, then retry",
              "Data destroyed in a collision must be retransmitted"
            ],
            "difficulty": "Medium",
            "topic": "CSMA/CD",
            "source": "Chapter 9, slides 222 to 226"
          },
          {
            "id": "ORAL-004",
            "question": "Describe Fast Ethernet and Gigabit Ethernet and what each one requires.",
            "modelAnswer": "The Ethernet protocol gained a new standard that supports 100 Mbps, developed to enable a higher transmission speed, commonly called Fast Ethernet. Fast Ethernet requires other, more expensive network concentrators and hubs, as well as network interface cards, and the slide adds a requirement about the cable. The latest development in the Ethernet standard is a protocol with a transmission speed of 1 Gbps, Gigabit Ethernet, which is mainly used for backbones on a network at this time and is likely in future to be used for connections to workstations and servers. It can be used with fibre optic cables and copper, and the 1000BaseTX copper wire used for Gigabit Ethernet expects its formal standard in 1999. In both cases the MAC method stays the same and the hardware and medium change.",
            "keyPoints": [
              "Fast Ethernet: 100 Mbps, needs more expensive hubs, concentrators and NICs",
              "Gigabit Ethernet: 1 Gbps, used for backbones, fibre or copper",
              "1000BaseTX is the copper standard, expected in 1999",
              "Same MAC method, faster hardware underneath"
            ],
            "difficulty": "Medium",
            "topic": "Ethernet speeds",
            "source": "Chapter 9, slides 225 and 226"
          },
          {
            "id": "ORAL-005",
            "question": "What does the slide say about wireless LANs and their relation to Ethernet?",
            "modelAnswer": "All IEEE 802.3 LANs use fixed wiring as a transmission medium: coaxial cable, twisted pair, and, most recently, optical fibre. However, the advent of sophisticated palmtops and laptops means that in addition to operating as handheld devices they often need to communicate with computers connected to a wired LAN, so several wireless LANs have been developed, and the one compatible with IEEE 802.3 LANs is defined in IEEE 802.11.",
            "keyPoints": [
              "802.3 is wired: coax, twisted pair, fibre",
              "Laptops and palmtops need to reach the wired LAN",
              "Several wireless LANs were developed",
              "802.11 is the one compatible with 802.3"
            ],
            "difficulty": "Easy",
            "topic": "Wireless LANs",
            "source": "Chapter 9, slides 221 and 222"
          }
        ]
      }
    }
  }
});
