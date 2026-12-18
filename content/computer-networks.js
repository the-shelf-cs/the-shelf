window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["computer-networks"] = {
 "slug": "computer-networks",
 "title": "Computer Networks",
 "subtitle": "Top-down: the Internet's parts, then each layer in turn.",
 "kicker": "Third year · CS",
 "accent": "#2b6b64",
 "description": "Eight lectures from two professors, in teaching order: the introduction and the transport layer from Dr. Mohammed Mahfouz, then the lectures of Dr. Ahmed Atwan. Every lecture follows the same four-step explanation, keeps the professor's questions in his own words, and marks what the slides leave unclear.",
 "order": 1,
 "lectures": [
  {
   "title": "What the Internet Is: Nuts and Bolts, Protocols, Delay and Layering",
   "summary": "The whole first chapter in one pass: what the Internet is made of, what a protocol is, how packets move and wait, and how layers hold it together.",
   "bigPicture": "This lecture is the map of the whole course. It answers four questions in order: what the Internet is built from (hosts, links, packet switches, ISPs), what a protocol is, how packets actually travel and where they get delayed or lost, and how the whole mess is organised into layers. Everything later in the course (transport, network, link) is one layer of this picture opened up, so the vocabulary introduced here is used in every lecture that follows.",
   "sections": [
    {
     "heading": "The Internet: a \"nuts and bolts\" view",
     "define": "From the hardware side, the Internet is **billions of connected computing devices** called **hosts** or **end systems** running network applications at the edge, joined by **packet switches** (routers and switches) that forward **packets**, and by **communication links** of fibre, copper, radio and satellite, each with a **transmission rate** (bandwidth). A **network** is a collection of devices, routers and links managed by one organisation.",
     "explain": "Read the list as a hierarchy of parts. At the edge sit the machines you actually use; in the middle sit the switches that pass traffic along; between them sit the links that carry bits. Each part is owned and run by somebody: a home network, an enterprise network, a mobile network, a local or regional ISP, a national or global ISP, a content provider network or a datacenter network.",
     "example": "Your phone on WiFi is a host in a home network. The WiFi router is a packet switch inside that home network. The home network connects to a local ISP, which connects upward to a national ISP. When you open a video, the packets also pass through a content provider network that has placed servers close to you.",
     "connect": "This is the picture the rest of the lecture fills in: the edge (next section), the access networks that attach it, and the core that connects everything.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The nuts-and-bolts picture: hosts at the edge, packet switches and links in between, and the ISPs that own them.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 3",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-01.png\" alt=\"Diagram of the Internet's parts: mobile, home and enterprise networks at the edge, local and regional ISPs, national and global ISPs, a content provider network and a datacenter network, all joined by routers and links\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "The Internet: a \"services\" view",
     "define": "From the software side, the Internet is **infrastructure that provides services to applications**: Web, streaming video, multimedia teleconferencing, email, games, e-commerce, social media and connected appliances. It offers a **programming interface** to distributed applications, the hooks that let a sending program connect to and use the Internet's transport service.",
     "explain": "The same Internet can be described without mentioning a single router. In this view it is a service platform, and the service it sells to applications is the ability to send and receive data between programs on different machines, with a small set of options for how that data is carried.",
     "example": "A video app on your phone does not talk to a router. It asks the operating system to open a connection to a server and hands over bytes; the Internet's transport service carries them. The app chooses between the service options the Internet exposes, which is why the next lecture can talk about TCP and UDP as services rather than as hardware.",
     "connect": "The nuts-and-bolts view explains what carries the bits; the services view explains why anyone cares. The link between the two is the protocol, defined next."
    },
    {
     "heading": "What is a protocol?",
     "define": "**Protocols define the format and order of messages sent and received among network entities, and the actions taken on message transmission and on receipt of a message or other event.**",
     "explain": "A protocol is a rulebook with three parts: what a message looks like, who sends what and in which order, and what each side does when a message arrives. Human conversation follows the same shape, which is why the slides open with a human exchange before the network one.",
     "example": "In the slide's human protocol, one person says \"Hi\", the other answers \"Hi\", the first asks \"Got the time?\" and the second answers \"2:00\". In the network protocol beside it, a client sends a TCP connection request, the server answers with a TCP connection response, the client sends `GET http://gaia.cs.umass.edu/kurose_ross` and the server returns the file. Change the order and neither conversation makes sense.",
     "connect": "All communication activity in the Internet is governed by protocols, so the two views above are joined here: the hardware exists to carry protocol messages, and the services are implemented by protocols.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The same protocol shape in two forms: messages, order, and actions taken on receipt.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 8",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-02.png\" alt=\"Two exchanges side by side: a human greeting, question and answer over time, and a computer exchange of TCP connection request, TCP connection response, an HTTP GET and the returned file\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "note",
       "title": "Two definitions worth keeping apart",
       "text": "A **service** is what a layer offers upward (for example, reliable transfer). A **protocol** is the set of messages and rules that implement that service between peers. The same service can be built by different protocols."
      }
     ]
    },
    {
     "heading": "Network edge: hosts, access networks, physical media",
     "define": "The **network edge** holds the hosts, clients and servers; servers are often in data centres. Hosts reach the first router through an **access network**: residential, institutional (school, company) or mobile (WiFi, 4G/5G). The **physical media** are the wired or wireless links that carry the signal.",
     "explain": "The edge is everything you can touch or log into; the core is everything in between. The question that organises this part of the chapter is how an end system gets attached to an edge router, and the answer differs by setting: a home, a campus, a company or a moving phone.",
     "example": "The same laptop may attach through a home cable modem at night, a campus Ethernet switch in the morning, and a 4G base station on the way, and in each case it is the same host at the edge of a different access network.",
     "connect": "Having named the edge, the lecture goes through the access technologies one by one, starting with cable."
    },
    {
     "heading": "Access networks: cable, DSL, home, wireless, enterprise, data centre",
     "define": "**Cable access** uses a **hybrid fibre coax (HFC)** network: homes share the cable distribution network up to a **cable headend**, with a **CMTS** (cable modem termination system) at the headend, and **frequency division multiplexing** puts different channels in different frequency bands. **DSL** reuses the existing telephone line to a **DSLAM** in the central office, with voice and data at different frequencies on a dedicated line. A **home network** combines a WiFi access point, a router with firewall and NAT, and a cable or DSL modem, often in one box. **Wireless** access uses a base station (access point): WLANs cover a building at 11, 54 or 450 Mbps, wide-area cellular covers tens of kilometres. **Enterprise** networks mix Ethernet at 100 Mbps, 1 Gbps and 10 Gbps with WiFi. **Data centre** networks use links of tens to hundreds of Gbps to connect hundreds or thousands of servers.",
     "explain": "The differences are not cosmetic. Cable is a shared medium, so neighbours share the bandwidth to the headend; DSL is a dedicated line to the central office, so the rate is yours alone. Cable is asymmetric, with far more downstream than upstream (up to 40 Mbps to 1.2 Gbps down, 30 to 100 Mbps up), while DSL offers 24 to 52 Mbps down and 3.5 to 16 Mbps up. Wireless adds the shared, half-duplex radio medium on top.",
     "example": "Two houses on the same street with cable service draw from the same coax and the same headend, so a busy evening slows both. Two houses with DSL each have their own pair of copper to the central office, so neither feels the other.",
     "connect": "All of these are just ways of reaching an edge router. Once the host is attached, the next question is what the host does with a message, which is the packet.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Cable access: a shared HFC distribution network up to the headend, with channels separated by frequency.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 15",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-03.png\" alt=\"Cable access network: homes with cable modems and splitters share a coax distribution network to a cable headend with a CMTS, which connects to an ISP\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "DSL access: a dedicated line to the central office DSLAM, voice and data separated by frequency.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 16",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-04.png\" alt=\"DSL access network: a home with a DSL modem and splitter connects over a dedicated telephone line to a DSLAM in the central office, which separates voice to the telephone network and data to the ISP\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "table",
       "head": [
        "Access type",
        "Medium",
        "Typical downstream",
        "Typical upstream",
        "Shared or dedicated"
       ],
       "rows": [
        [
         "Cable (HFC)",
         "coax plus fibre to the headend",
         "40 Mbps to 1.2 Gbps",
         "30 to 100 Mbps",
         "shared to the headend"
        ],
        [
         "DSL",
         "existing telephone line",
         "24 to 52 Mbps",
         "3.5 to 16 Mbps",
         "dedicated to the central office"
        ],
        [
         "Home WiFi (802.11b/g/n)",
         "radio",
         "11, 54, 450 Mbps",
         "same link, shared",
         "shared in the home"
        ],
        [
         "Cellular 4G/5G",
         "radio, tens of km",
         "tens of Mbps",
         "tens of Mbps",
         "shared cell"
        ],
        [
         "Enterprise Ethernet",
         "twisted pair or fibre",
         "100 Mbps, 1 Gbps, 10 Gbps",
         "same",
         "switched"
        ]
       ],
       "caption": "The rates the slides give for each access technology.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slides 15 to 20"
      }
     ]
    },
    {
     "heading": "Host: sends packets of data",
     "define": "The host takes an application message, breaks it into smaller chunks called **packets** of length **L bits**, and transmits each packet into the access network at the **link transmission rate R** (also called link capacity or link bandwidth). The **packet transmission delay** is the time needed to push an L-bit packet into a link of rate R: **L / R** seconds.",
     "explain": "R is a rate in bits per second, L is a size in bits, so L divided by R is a time. The delay is not how long the bit takes to travel down the wire; it is how long the host is busy putting the packet onto the wire. A slow link with a big packet means a long transmission delay even if the wire is short.",
     "example": "A 10 Kbit packet onto a 100 Mbps link: 10 000 / 100 000 000 = 0.0001 s, which is 0.1 ms. The same packet onto a 1 Mbps link takes 10 ms, a hundred times longer.",
     "connect": "This L/R is the first of the four delay terms in the next part of the lecture, and it is also the reason a router can only start forwarding a packet once it has fully arrived (store-and-forward).",
     "blocks": [
      {
       "type": "formula",
       "formula": "d_trans = L / R",
       "title": "Packet transmission delay",
       "symbols": [
        {
         "symbol": "L",
         "meaning": "Packet length in bits."
        },
        {
         "symbol": "R",
         "meaning": "Link transmission rate in bits per second."
        },
        {
         "symbol": "d_trans",
         "meaning": "Time to push the whole packet onto the link, in seconds."
        }
       ],
       "measures": "How long the sender is busy placing the packet on the link.",
       "when": "Every time a packet is put on a link, at the host or at a router.",
       "example": {
        "steps": [
         {
          "text": "Take the slide's one-hop example: L = 10 Kbit, R = 100 Mbps.",
          "math": "L = 10 000 bit, R = 100 000 000 bit/s"
         },
         {
          "text": "Divide length by rate.",
          "math": "d_trans = 10 000 / 100 000 000 = 0.0001 s"
         }
        ],
        "result": "d_trans = 0.1 ms"
       },
       "source": "lecture",
       "sourceNote": "Chapter 1, slides 21 and 30"
      },
      {
       "type": "figure",
       "caption": "Store-and-forward: each packet is pushed onto the link at rate R, so it takes L/R seconds.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 30",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-05.png\" alt=\"A source host pushing three packets onto a link at R bits per second, through a router, to a destination host, with L bits per packet labelled\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Links: physical media",
     "define": "A **bit** propagates between transmitter and receiver pairs over a **physical link**. **Guided media** are solid: twisted pair (Category 5 at 100 Mbps and 1 Gbps, Category 6 at 10 Gbps), coaxial cable (two concentric copper conductors, bidirectional, broadband with multiple frequency channels at hundreds of Mbps each) and fibre (glass carrying light pulses, each pulse a bit, tens to hundreds of Gbps, low error rate, immune to electromagnetic noise). **Unguided media** propagate freely: radio in various bands, with no wire.",
     "explain": "Guided media confine the signal to the material; unguided media broadcast it into space, so they suffer reflection, obstruction and interference. Radio is also half-duplex: a sender transmits to a receiver, and the two directions share the medium rather than running at once.",
     "example": "Radio link types in the slides: WiFi at 10 to 100s of Mbps over tens of metres, 4G at tens of Mbps over about 10 km, Bluetooth as a cable replacement at short distance and limited rate, terrestrial microwave at 45 Mbps point to point, and satellite with up to under 100 Mbps downlink (Starlink) and about 270 ms end-to-end delay for geostationary satellites.",
     "connect": "The medium sets the rate R used in L/R and the speed s used in the propagation delay, so this section supplies the numbers the delay formulas need."
    },
    {
     "heading": "The network core: forwarding and routing",
     "define": "The **network core** is a **mesh of interconnected routers**. Hosts break application messages into packets and the network forwards those packets from one router to the next along links on the path from source to destination. Two functions do this: **forwarding** (switching), the local action of moving an arriving packet from a router's input link to the appropriate output link using the destination address in the packet's header; and **routing**, the global action of determining the source-to-destination paths taken by packets, computed by routing algorithms.",
     "explain": "Forwarding is what one router does in nanoseconds: look at the header, look up the forwarding table, send the packet out of one port. Routing is what the network does over seconds: run algorithms that fill those tables. The forwarding table is the meeting point, since routing writes it and forwarding reads it.",
     "example": "A packet arrives with header value `0100`. The forwarding table says output link 3, so the packet leaves on link 3. Nothing in that decision knows or cares about the rest of the path; the path was decided earlier by routing.",
     "connect": "With the two core functions named, the lecture compares the two ways of allocating the core's capacity: packet switching and circuit switching.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Forwarding",
        "Routing"
       ],
       "rows": [
        [
         "Scope",
         "local, one router",
         "global, the whole path"
        ],
        [
         "Timescale",
         "per packet, nanoseconds",
         "table updates, seconds or slower"
        ],
        [
         "Input",
         "destination address in the header",
         "network topology and policy"
        ],
        [
         "Output",
         "one output link",
         "the forwarding tables of many routers"
        ]
       ],
       "caption": "The distinction the slides draw between the two core functions.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 27"
      }
     ]
    },
    {
     "heading": "Packet switching: store-and-forward and queueing",
     "define": "In **packet switching** the network forwards packets independently. **Store-and-forward** means an entire packet must arrive at a router before it can be transmitted on the next link. **Queueing** happens when packets arrive at an output link faster than they can be transmitted: they wait in a buffer, and if the buffer fills, arriving packets are **dropped** (lost).",
     "explain": "Store-and-forward is why a packet's journey is a sequence of full-packet hops rather than a continuous stream. Queueing is the consequence of sharing: the output link is one resource and packets from several inputs want it at once. Loss is queueing taken to its limit.",
     "example": "On the slide's figure, host A sends at 100 Mb/s into a router whose outgoing link to C runs at 1.5 Mb/s. Work arrives faster than it can be served, so a queue builds in front of that link. If the queue's memory fills, the next packet is dropped.",
     "connect": "Queueing and loss are the price of sharing the core, which is exactly what the next comparison with circuit switching is about.",
     "blocks": [
      {
       "type": "note",
       "title": "Packet queuing and loss",
       "text": "If the arrival rate in bits per second to a link exceeds the link's transmission rate for some period of time, packets queue waiting for the output link, and packets can be dropped if the router's memory (buffer) fills up.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 32"
      }
     ]
    },
    {
     "heading": "Circuit switching: FDM and TDM",
     "define": "**Circuit switching** allocates end-to-end resources to, and reserves them for, a call between source and destination. Each link is divided into circuits, and a call gets one circuit on every link it uses. **Frequency division multiplexing (FDM)** divides the link's frequencies into narrow bands, one per call; **time division multiplexing (TDM)** divides time into slots, and each call gets periodic slots.",
     "explain": "The reserved circuit means no sharing: performance is guaranteed and circuit-like, but a circuit segment sits idle when its call sends nothing. FDM gives each call a slice of frequency all the time; TDM gives each call all the frequency for a slice of time. Both are ways of carving one link into independent channels.",
     "example": "In the slide's figure each link has four circuits; the call takes the second circuit on the top link and the first circuit on the right link. Those two circuits are now unavailable to anyone else for the duration of the call, even during silence.",
     "connect": "Circuit switching is the alternative to the packet switching just described, and the comparison is the next section.",
     "blocks": [
      {
       "type": "figure",
       "caption": "A call reserves one circuit on every link it crosses; the reserved segments cannot be used by anyone else.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 33",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-06.png\" alt=\"Circuit switching: four routers in a square, with one call drawn as a thick red path reserving one circuit on each link it crosses\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "FDM divides frequency into bands; TDM divides time into slots.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 34",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-07.png\" alt=\"Two graphs of frequency against time: FDM shows four users in four horizontal frequency bands running continuously, TDM shows the same four users taking turns in vertical time slots\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Packet switching versus circuit switching",
     "define": "Packet switching is **great for bursty data**, because resources are shared, there is no call setup, and it is simpler. It can suffer **excessive congestion**: packet delay and loss from buffer overflow, which is why protocols for reliable transfer and congestion control are needed. Circuit switching guarantees performance but wastes capacity when a call is idle.",
     "explain": "The slide's numerical comparison makes the trade-off concrete. On a 1 Gb/s link where each user needs 100 Mb/s when active and is active 10% of the time, circuit switching serves 10 users, because 10 circuits of 100 Mb/s fill the link. Packet switching serves 35 users with a probability below 0.0004 that more than 10 are active at the same time.",
     "example": "That is the whole argument in one number: 10 users guaranteed, or 35 users with a small chance of overload. The price of the extra users is that overload is possible at all.",
     "connect": "So packet switching is not a free win. The rest of the course studies the techniques that try to make packet switching behave as close to circuit-like as possible, which is where congestion control and reliable transfer come from.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Circuit switching",
        "Packet switching"
       ],
       "rows": [
        [
         "Capacity",
         "reserved per call",
         "shared on demand"
        ],
        [
         "Setup",
         "call setup required",
         "none"
        ],
        [
         "Guarantee",
         "circuit-like performance",
         "none; delay and loss possible"
        ],
        [
         "Good for",
         "steady, continuous traffic",
         "bursty data"
        ],
        [
         "Weakness",
         "idle circuits waste capacity",
         "congestion, delay, loss"
        ]
       ],
       "caption": "The comparison the slides draw, including the 10-user versus 35-user example.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slides 35 and 36"
      }
     ]
    },
    {
     "heading": "Internet structure: a network of networks",
     "define": "Hosts connect to the Internet through **access ISPs**, and access ISPs must themselves be interconnected so that any two hosts anywhere can exchange packets. The result is a **network of networks**, and its shape is driven by economics and national policy as much as by technology. At the centre sit a small number of well-connected large networks: **tier-1 commercial ISPs** (Level 3, Sprint, AT&T, NTT) with national and international coverage, and **content provider networks** (Google, Facebook) that connect their own data centres and often bypass tier-1 and regional ISPs.",
     "explain": "The slides build the structure step by step, and each step is forced by a problem with the previous one. Connecting every access ISP directly to every other needs O(N squared) links, which does not scale. Connecting each to one global transit ISP works, until competitors appear. Competitors need to interconnect, so **Internet exchange points (IXPs)** and **peering links** appear. Regional ISPs then arise to aggregate access networks, and content providers build their own networks to sit close to users.",
     "example": "Two access ISPs in the same city may peer at a local IXP, exchanging their own customers' traffic without paying a transit provider. Traffic to a distant continent still goes up through a regional ISP to a tier-1 provider, and back down.",
     "connect": "This explains why the delay and loss studied next depend on the path: a packet crosses several independently owned networks, each with its own capacity and its own congestion.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The structure the slides arrive at: tier-1 ISPs, IXPs, regional ISPs, content provider networks and access ISPs.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 45",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-08.png\" alt=\"Tier-1 ISPs at the top connected through IXPs to regional ISPs, a content provider network labelled Google, and access ISPs at the bottom\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Packet delay: four sources",
     "define": "The total nodal delay at a router is the sum of four terms: **d_nodal = d_proc + d_queue + d_trans + d_prop**. **d_proc** is nodal processing (checking bit errors, determining the output link, typically under a microsecond); **d_queue** is the time waiting at the output link for transmission, which depends on congestion; **d_trans** is transmission delay, L/R; **d_prop** is propagation delay, d/s, where d is the length of the physical link and s the propagation speed, about 2 times 10 to the 8 metres per second.",
     "explain": "Transmission and propagation are different things and the slides stress it. Transmission delay is how long the sender is busy pushing the packet onto the link; it depends on the packet size and the link rate. Propagation delay is how long a bit takes to cross the link; it depends on the distance and the speed in the medium, and not at all on the packet size. A short link at a slow rate can have a huge transmission delay and a tiny propagation delay.",
     "example": "A 1 000 bit packet on a 1 Mbps link takes 1 ms to transmit. A 1 000 km link at 2 times 10 to the 8 m/s has a propagation delay of 5 ms, whatever the packet size.",
     "connect": "Of the four terms, queueing is the one that varies from moment to moment and the one that produces both delay and loss, so the lecture examines it separately.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The four delay terms and where each one happens.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 48",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-09.png\" alt=\"Two hosts A and B sending through a router: a packet being transmitted, a packet propagating on the link, a queue of packets at the router, and the formula d_nodal equals d_proc plus d_queue plus d_trans plus d_prop\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "formula",
       "formula": "d_prop = d / s",
       "title": "Propagation delay",
       "symbols": [
        {
         "symbol": "d",
         "meaning": "Length of the physical link, in metres."
        },
        {
         "symbol": "s",
         "meaning": "Propagation speed in the medium, about 2 x 10^8 m/s."
        },
        {
         "symbol": "d_prop",
         "meaning": "Time for a bit to cross the link, in seconds."
        }
       ],
       "measures": "How long a signal takes to travel the length of the link.",
       "when": "On every link, independent of packet size and of the link rate.",
       "example": {
        "steps": [
         {
          "text": "Take a 2 000 km link, so d = 2 000 000 m.",
          "math": "d = 2 x 10^6 m"
         },
         {
          "text": "Divide by the propagation speed.",
          "math": "d_prop = 2 x 10^6 / 2 x 10^8 = 0.01 s"
         }
        ],
        "result": "d_prop = 10 ms"
       },
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 49"
      }
     ]
    },
    {
     "heading": "Queueing delay and traffic intensity",
     "define": "With **a** the average packet arrival rate, **L** the packet length and **R** the link rate, the ratio **L times a over R** is the **traffic intensity**: the arrival rate of bits divided by the service rate of bits. When La/R is near 0 the average queueing delay is small; as La/R approaches 1 it becomes large; when La/R exceeds 1, more work arrives than can be served and the average delay is infinite.",
     "explain": "Traffic intensity is a load measure, and the curve it produces is the reason networks are engineered to stay below 1. Near the limit, a small increase in load produces a large increase in waiting, because the queue has no idle time left to absorb bursts.",
     "example": "L = 1 500 bytes is 12 000 bits. At a = 1 000 packets per second and R = 100 Mbps, La/R = 12 000 000 / 100 000 000 = 0.12, a lightly loaded link. At a = 8 000 packets per second the same link has La/R = 0.96, and queueing delay explodes.",
     "connect": "This is the quantitative form of the queueing described earlier, and it is why the packet-switching versus circuit-switching argument has a cost on the packet-switching side.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Average queueing delay against traffic intensity, with the two photographs the slide uses for the two ends of the curve.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 52",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-10.png\" alt=\"Graph of average queueing delay against traffic intensity: nearly flat near zero, rising steeply as traffic intensity approaches 1, with photos of an empty road at low load and a traffic jam at high load\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Real Internet delays and routes: traceroute",
     "define": "**traceroute** measures delay from a source to each router along the end-to-end path towards a destination. For each hop i it sends three packets with a time-to-live field of i; router i returns packets to the sender, and the sender measures the interval between transmission and reply.",
     "explain": "The three probes per hop explain why each line shows three times: they are three separate measurements of the same hop, so their spread shows the variation. A `*` means no response: the probe was lost or the router did not reply. The lecture's example also shows delays that appear to decrease along the path, which happens when later routers take a different route back or are less loaded than earlier ones.",
     "example": "In the slide's run from gaia.cs.umass.edu to www.eurecom.fr, hop 1 is 1 ms, hop 7 is 22 ms, the trans-oceanic hop 8 jumps to 104 to 109 ms, and hop 19, the destination, is 132 ms. The jump at hop 8 is the ocean crossing; the rest of the path adds only tens of milliseconds.",
     "connect": "traceroute is the four delays made visible: each hop adds processing, transmission and propagation, and the variation between probes is queueing.",
     "blocks": [
      {
       "type": "code",
       "lang": "text",
       "title": "traceroute from gaia.cs.umass.edu to www.eurecom.fr",
       "code": "1  cs-gw (128.119.240.254) 1 ms 1 ms 2 ms\n2  border1-rt-fa5-1-0.gw.umass.edu (128.119.3.145) 1 ms 1 ms 2 ms\n3  cht-vbns.gw.umass.edu (128.119.3.130) 6 ms 5 ms 5 ms\n4  jn1-at1-0-0-19.wor.vbns.net (204.147.132.129) 16 ms 11 ms 13 ms\n5  jn1-so7-0-0-0.wae.vbns.net (204.147.136.136) 21 ms 18 ms 18 ms\n6  abilene-vbns.abilene.ucaid.edu (198.32.11.9) 22 ms 18 ms 22 ms\n7  nycm-wash.abilene.ucaid.edu (198.32.8.46) 22 ms 22 ms 22 ms\n8  62.40.103.253 (62.40.103.253) 104 ms 109 ms 106 ms\n9  de2-1.de1.de.geant.net (62.40.96.129) 109 ms 102 ms 104 ms\n10 de.fr1.fr.geant.net (62.40.96.50) 113 ms 121 ms 114 ms\n11 renater-gw.fr1.fr.geant.net (62.40.103.54) 112 ms 114 ms 112 ms\n12 nio-n2.cssi.renater.fr (193.51.206.13) 111 ms 114 ms 116 ms\n13 nice.cssi.renater.fr (195.220.98.102) 123 ms 125 ms 124 ms\n14 r3t2-nice.cssi.renater.fr (195.220.98.110) 126 ms 126 ms 124 ms\n15 eurecom-valbonne.r3t2.ft.net (193.48.50.54) 135 ms 128 ms 133 ms\n16 194.214.211.25 (194.214.211.25) 126 ms 128 ms 126 ms\n17 * * *\n18 * * *\n19 fantasia.eurecom.fr (193.55.113.142) 132 ms 128 ms 136 ms",
       "purpose": "Show what real end-to-end delay and loss look like, hop by hop, between a university in Massachusetts and one in the south of France.",
       "keyPoints": [
        {
         "code": "1  cs-gw (128.119.240.254) 1 ms 1 ms 2 ms",
         "text": "Hop 1 is the first router: three probes, three times, all about 1 to 2 ms."
        },
        {
         "code": "8  62.40.103.253 (62.40.103.253) 104 ms 109 ms 106 ms",
         "text": "The trans-oceanic hop: delay jumps from 22 ms to about 105 ms."
        },
        {
         "code": "17 * * *",
         "text": "A star means no response: the probe was lost or the router does not reply."
        }
       ],
       "trace": [
        {
         "step": "The sender sets time-to-live to 1 and sends three probes.",
         "vars": "hop 1, 1 ms 1 ms 2 ms"
        },
        {
         "step": "Each router that expires a probe replies, so the time measured is the round trip to that hop.",
         "vars": "hop 7, 22 ms 22 ms 22 ms"
        },
        {
         "step": "The probe that crosses the ocean collects the extra propagation delay of the long link.",
         "vars": "hop 8, 104 ms 109 ms 106 ms"
        },
        {
         "step": "Two routers do not answer at all.",
         "vars": "hops 17 and 18, * * *"
        },
        {
         "step": "The destination answers.",
         "vars": "hop 19, 132 ms 128 ms 136 ms"
        }
       ],
       "output": "Nineteen hops, about 130 ms end to end, with two silent routers.",
       "why": "The delay per hop is the sum of processing, transmission, propagation and queueing at that hop; the large step at hop 8 is propagation across the ocean, and the spread between the three probes at each hop is queueing and scheduling variation.",
       "caption": "The slide's own traceroute output, copied verbatim, with a walk through what each line is measuring.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 54"
      }
     ]
    },
    {
     "heading": "Packet loss",
     "define": "The queue, or buffer, in front of a link has **finite capacity**. A packet arriving at a full queue is **dropped**, also called **lost**. A lost packet may be retransmitted by the previous node, by the source end system, or not at all.",
     "explain": "Loss is not an error in the bits; it is the absence of space. That is why it correlates with load: the fuller the queue, the more likely an arrival finds no room. Who recovers the packet, and whether anyone does, is a design choice of the protocols above.",
     "example": "A router with a 1 MB buffer holding 400 packets of 2 500 bytes is full; the 401st packet arriving on the input link is discarded there and then, even though it is perfectly valid.",
     "connect": "Loss and queueing delay are two faces of the same buffer, and both are the reasons reliable transfer is a topic at all."
    },
    {
     "heading": "Throughput",
     "define": "**Throughput** is the rate, in bits per time unit, at which bits are sent from sender to receiver: **instantaneous** throughput is the rate at a given instant, **average** throughput is the rate over a longer period. On a path with a server link of rate Rs and a client link of rate Rc, the average end-to-end throughput is **min(Rs, Rc)**: the **bottleneck link** is the link on the end-to-end path that constrains end-to-end throughput.",
     "explain": "Throughput is a rate of delivery, not a rate of transmission, so it cannot exceed the slowest link on the path. The slide's fluid analogy makes this clear: pipes of different diameters in series carry only as much fluid as the narrowest pipe allows, whatever the others can take.",
     "example": "Rs = 100 Mbps and Rc = 10 Mbps gives an average end-to-end throughput of 10 Mbps. With ten connections sharing a backbone of rate R, each connection gets about min(Rc, Rs, R/10); in practice Rc or Rs is usually the bottleneck.",
     "connect": "Delay and throughput are the two performance measures of the chapter: delay says how long one packet takes, throughput says how much data actually gets through per second.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Throughput as pipes in series: the narrowest link decides.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 57",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-13.png\" alt=\"Two pipes in series between a server and a client, labelled Rs bits per second and Rc bits per second, with questions about the average end-to-end throughput for Rs less than Rc and Rs greater than Rc\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Network security: attacks and lines of defence",
     "define": "The Internet was not designed with much security in mind. Three attacks the slides name: **packet sniffing**, reading all packets passing on a broadcast medium with a promiscuous network interface; **IP spoofing**, injecting a packet with a false source address; and **denial of service (DoS)**, making resources unavailable to legitimate traffic by overwhelming them with bogus traffic, typically from compromised hosts in a botnet. The lines of defence are **authentication**, **confidentiality** through encryption, **integrity checks** through digital signatures, **access restrictions** such as password-protected VPNs, and **firewalls**, middleboxes that filter incoming packets and react to DoS attacks.",
     "explain": "Each attack breaks a different assumption. Sniffing breaks the assumption that the medium is private, spoofing breaks the assumption that the source address means something, and DoS breaks the assumption that a service has capacity to spare. Each defence restores one assumption rather than all of them.",
     "example": "On an open WiFi network, a machine running Wireshark in promiscuous mode can record every packet, including passwords sent in clear text. Encryption is what makes that recording useless.",
     "connect": "Security is a thread through every layer rather than a layer of its own, which is why it appears again in the layering discussion that follows."
    },
    {
     "heading": "Protocol layers and the Internet protocol stack",
     "define": "**Layering** organises a complex system as a series of steps, each layer implementing a service through its own internal actions and relying on the services of the layer below. The Internet stack has five layers: **application** (supporting network applications: HTTP, IMAP, SMTP, DNS), **transport** (process-to-process data transfer: TCP, UDP), **network** (routing of datagrams from source to destination: IP and routing protocols), **link** (data transfer between neighbouring network elements: Ethernet, 802.11, PPP) and **physical** (bits on the wire).",
     "explain": "The air-travel example shows why: ticketing, baggage, gates, runway and routing are separate services, and changing the gate procedure does not change the baggage system. Layering gives explicit structure, so the pieces can be identified and related, and modularity, so a change inside one layer is transparent to the others.",
     "example": "Replacing Ethernet with WiFi at the link layer changes nothing in the transport layer above it: TCP still sees a reliable-looking path and still does its job. That is the modularity the slides are describing.",
     "connect": "The layers are the frame for the rest of the course: the next chapter is the application layer, then transport, then network, then link."
    },
    {
     "heading": "Encapsulation",
     "define": "Each layer adds its own header to what it receives: the transport layer encapsulates the application **message** M with a transport header Ht to make a **segment**; the network layer encapsulates the segment with a network header Hn to make a **datagram**; the link layer encapsulates the datagram with a link header Hl to make a **frame**. On the receiving side each layer strips its own header and passes the rest upward.",
     "explain": "Encapsulation is what makes layering work in practice: each layer's payload is opaque to the layer below, which only adds its own envelope. The slides use Matryoshka dolls for exactly this image, one doll inside another.",
     "example": "A short HTTP message becomes Ht | M at the transport layer, Hn | Ht | M at the network layer, and Hl | Hn | Ht | M on the wire. The switch in the middle reads only Hl; the router reads Hn; the destination's transport layer finally reads Ht.",
     "connect": "This is the concrete form of the stack just defined, and it explains why a switch and a router need to understand different headers.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Encapsulation layer by layer, as the slide draws it.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 75",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-12.png\" alt=\"Five stacked layers on the source and destination sides, showing the message M, the segment Ht M, the datagram Hn Ht M and the frame Hl Hn Ht M, with the nesting drawn as envelopes\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "The ISO/OSI reference model",
     "define": "The **ISO/OSI reference model** has seven layers. Two of them are not in the Internet protocol stack: **presentation**, which lets applications interpret the meaning of data (encryption, compression, machine-specific conventions), and **session**, which handles synchronisation, checkpointing and recovery of data exchange.",
     "explain": "The Internet stack is missing these two layers, so if an application needs those services it must implement them itself. The slides ask whether that is needed, and leave it as a design question rather than a defect.",
     "example": "TLS, which adds encryption above TCP, is an application-layer answer to the missing presentation layer: the service exists, it is just not a layer of the Internet stack.",
     "connect": "This closes the layering discussion by showing that the five-layer stack is a choice, not the only possible organisation.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The seven-layer OSI model; presentation and session are the two the Internet stack leaves out.",
       "source": "lecture",
       "sourceNote": "Chapter 1, slide 77",
       "html": "<img src=\"assets/computer-networks/lecture-01/fig-13.png\" alt=\"The seven-layer OSI stack drawn as a column: application, presentation, session, transport, network, link, physical, with the caption The seven layer OSI/ISO reference model\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Internet history",
     "define": "The slides date the Internet's development in five periods. **1961 to 1972**: Kleinrock shows the effectiveness of packet switching with queueing theory (1961), Baran applies packet switching to military nets (1964), ARPAnet is conceived (1967) and its first node goes operational (1969); by 1972 there is an ARPAnet public demo, NCP as the first host-to-host protocol, the first email program and 15 nodes. **1972 to 1980**: internetworking, with ALOHAnet (1970), Cerf and Kahn's architecture for interconnecting networks (1974), Ethernet at Xerox PARC (1976) and proprietary architectures (DECnet, SNA, XNA). **1980 to 1990**: TCP/IP deployed (1983), SMTP (1982), DNS (1983), FTP (1985), TCP congestion control (1988). **1990s to 2000s**: commercialisation, the Web (HTML and HTTP by Berners-Lee, Mosaic in 1994), and more killer apps. **2005 to present**: scale, software-defined networking (2008), mobility, cloud, and about 15 billion devices in 2023.",
     "explain": "The history is not decoration: each period explains a design decision still visible today. Cerf and Kahn's principles (minimalism, autonomy, best-effort service, stateless routing, decentralised control) are why the Internet's network layer is simple and why intelligence sits at the edges.",
     "example": "Best-effort service, decided in the 1970s, is the reason packet switching can lose packets at all, which is why every reliable transfer mechanism in this course exists above IP rather than inside it.",
     "connect": "This closes the chapter by showing where the vocabulary and the design choices came from."
    }
   ],
   "keyTerms": [
    {
     "term": "Host (end system)",
     "definition": "A computing device at the Internet's edge running a network application."
    },
    {
     "term": "Packet switch",
     "definition": "A router or switch that forwards packets from an input link to an output link."
    },
    {
     "term": "Packet",
     "definition": "A chunk of an application message, of length L bits, sent independently through the network."
    },
    {
     "term": "Transmission rate (bandwidth)",
     "definition": "The rate R in bits per second at which a link can push bits."
    },
    {
     "term": "Protocol",
     "definition": "The format and order of messages exchanged among network entities, and the actions taken on sending and on receipt."
    },
    {
     "term": "Access network",
     "definition": "The network that connects an end system to its first (edge) router."
    },
    {
     "term": "HFC (hybrid fibre coax)",
     "definition": "The cable access architecture: fibre to a neighbourhood, coax to the home, shared to the headend."
    },
    {
     "term": "DSLAM",
     "definition": "The DSL access multiplexer in the telephone central office that separates voice and data."
    },
    {
     "term": "Store-and-forward",
     "definition": "A switch waits for an entire packet to arrive before transmitting it on the next link."
    },
    {
     "term": "Queueing delay",
     "definition": "The time a packet waits in a router's buffer for its turn on the output link."
    },
    {
     "term": "Forwarding",
     "definition": "The local action of moving a packet from an input link to the right output link using the header."
    },
    {
     "term": "Routing",
     "definition": "The global action of determining the source-to-destination paths packets take."
    },
    {
     "term": "Circuit switching",
     "definition": "A switching mode that reserves end-to-end resources for the duration of a call."
    },
    {
     "term": "FDM",
     "definition": "Frequency division multiplexing: each call gets its own frequency band on the link."
    },
    {
     "term": "TDM",
     "definition": "Time division multiplexing: each call gets periodic time slots on the link."
    },
    {
     "term": "Traffic intensity",
     "definition": "La/R, the ratio of the bit arrival rate to the link's bit service rate."
    },
    {
     "term": "Propagation delay",
     "definition": "The time for a bit to travel the length of a link: d/s."
    },
    {
     "term": "Traceroute",
     "definition": "A program that measures delay to each router along the path to a destination, three probes per hop."
    },
    {
     "term": "Throughput",
     "definition": "The rate at which bits are actually delivered from sender to receiver."
    },
    {
     "term": "Bottleneck link",
     "definition": "The link on the end-to-end path that constrains end-to-end throughput."
    },
    {
     "term": "Encapsulation",
     "definition": "Each layer wrapping the layer above's data in its own header."
    },
    {
     "term": "IXP",
     "definition": "Internet exchange point, where ISPs interconnect and peer."
    }
   ],
   "oral": [
    {
     "concept": "What is a protocol?",
     "answer": "A protocol defines the format and the order of the messages that two network entities exchange, and the actions each side takes when it sends a message or receives one. Without an agreed format and order, the two sides cannot interpret each other's bytes. All communication in the Internet is governed by protocols, for example TCP for reliable transport and HTTP for the Web."
    },
    {
     "concept": "What is the difference between forwarding and routing?",
     "answer": "Forwarding is the local action inside one router: it takes the destination address from an arriving packet's header, looks it up in the forwarding table, and moves the packet to the appropriate output link. Routing is the global action: routing algorithms compute the paths from source to destination and fill those forwarding tables. So routing decides the path and forwarding follows it, packet by packet."
    },
    {
     "concept": "Explain the four sources of packet delay.",
     "answer": "The nodal delay is the sum of four terms. Processing delay is the time to check for bit errors and determine the output link, usually under a microsecond. Queueing delay is the time the packet waits in the buffer for the output link, and it depends on congestion. Transmission delay is L over R, the time to push the whole packet onto the link. Propagation delay is d over s, the time for the signal to travel the length of the link at the speed of the medium."
    },
    {
     "concept": "Why can packet switching serve more users than circuit switching?",
     "answer": "Because circuit switching reserves capacity that a bursty user is not using. On a 1 Gb/s link where each user needs 100 Mb/s when active and is active only 10 percent of the time, circuit switching gives 10 users a permanent 100 Mb/s each. Packet switching shares the link on demand, so 35 users can share it with a probability below 0.0004 that more than 10 are active at the same time. The price is that congestion, delay and loss become possible."
    },
    {
     "concept": "What is encapsulation and why does it matter?",
     "answer": "Encapsulation is each layer adding its own header to the data it receives from the layer above. The application message becomes a transport segment with header Ht, the segment becomes a network datagram with header Hn, and the datagram becomes a link frame with header Hl. It matters because each layer's payload stays opaque to the layer below, which is what lets one layer be replaced without changing the others, and it explains why a switch reads only the link header while a router reads the network header."
    },
    {
     "concept": "What does the traffic intensity La/R tell you?",
     "answer": "It compares the rate at which bits arrive at a link with the rate at which the link can serve them. When La/R is close to zero the average queueing delay is small; as it approaches one the delay grows very large; and when it exceeds one, work arrives faster than it can be served and the average delay becomes infinite. That is why a network is designed to keep traffic intensity safely below one."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: other human protocols?",
     "answer": "The slides give one human protocol (a greeting, a question, an answer) and ask for others. A classroom exchange follows the same shape: the lecturer asks a question, a student raises a hand, the lecturer names the student, the student answers. A telephone call also has a protocol: greeting, identification, the conversation, then a closing."
    },
    {
     "question": "Q: how many users can use this network under circuit-switching and packet switching?",
     "answer": "On the slide's 1 Gb/s link, with each user needing 100 Mb/s when active and active 10 percent of the time: circuit switching serves 10 users, because 10 circuits of 100 Mb/s fill the link. Packet switching serves 35 users, with a probability less than 0.0004 that more than 10 are active at the same time."
    },
    {
     "question": "Q: how did we get value 0.0004?",
     "answer": "The slides do not derive it. They mark the calculation as a homework problem for students who have taken a course in probability: it is the probability that more than 10 of the 35 users are active simultaneously, when each is active with probability 0.1."
    },
    {
     "question": "Q: How to provide circuit-like behavior with packet-switching?",
     "answer": "The slide's answer is \"It's complicated\", and it says the course will study various techniques that try to make packet switching as circuit-like as possible. Those techniques appear later as reliable data transfer and congestion control."
    },
    {
     "question": "Q: human analogies of reserved resources (circuit switching) versus on-demand allocation (packet switching)?",
     "answer": "The slides pose the question without answering it. The comparison they do give is that circuit switching reserves resources for a call while packet switching allocates them on demand, so the analogy has to be a reserved versus on-demand resource of some kind."
    },
    {
     "question": "Q: How long until caravan is lined up before 2nd toll booth?",
     "answer": "62 minutes. Ten cars take 12 seconds each to be serviced, so 120 seconds to push the whole caravan through the first booth, and the last car then propagates 100 km at 100 km per hour, which is one hour. 120 seconds plus 60 minutes is 62 minutes."
    },
    {
     "question": "Q: Will cars arrive to 2nd booth before all cars serviced at first booth?",
     "answer": "Yes. If cars propagate at 1 000 km per hour and the booth takes one minute per car, after 7 minutes the first car has been serviced and has arrived at the second booth, while three cars are still waiting at the first booth."
    },
    {
     "question": "Q: How to connect end systems to edge router?",
     "answer": "Through access networks: residential access networks, institutional access networks such as a school or a company, and mobile access networks such as WiFi and 4G/5G."
    },
    {
     "question": "Q: is there any hope of organizing structure of network?",
     "answer": "Yes, through layering. The slides answer with the layered reference model and the five-layer Internet protocol stack, where each layer implements a service using the services of the layer below."
    },
    {
     "question": "Q: needed?",
     "answer": "The answer is not available in the provided lecture materials. The slide asks whether the presentation and session services are needed, having said that the Internet stack omits those layers and that they must be implemented in the application if required."
    }
   ],
   "professorNote": "These are the questions printed on the slides, kept in their own wording. Where a slide poses a question without answering it, the answer above says so rather than inventing one.",
   "needsChecking": [
    {
     "text": "The probability 0.0004 on the packet-switching versus circuit-switching slide is stated without a derivation; the slide itself defers it to a homework problem in probability.",
     "where": "Chapter 1, slide 35"
    },
    {
     "text": "Two slides in the sequence (routing and forwarding) contain only an animation, with no text beyond the single word on the slide. There is nothing to explain from them beyond the definitions given on slide 27.",
     "where": "Chapter 1, slides 28 and 29"
    },
    {
     "text": "The throughput slide for the multi-connection scenario writes the per-connection throughput as min(Rc, Rs, R/10) without stating the assumption behind the fair share of the backbone link.",
     "where": "Chapter 1, slide 58"
    },
    {
     "text": "The satellite figure quotes up to under 100 Mbps downlink (Starlink) and 270 ms end-to-end delay for geostationary satellites; the two figures refer to different systems, and the slide does not separate them.",
     "where": "Chapter 1, slide 24"
    },
    {
     "text": "The TDM diagram shows a fixed number of slots per frame but the slide does not state the frame size or the number of slots, so no numerical example can be built from the diagram alone.",
     "where": "Chapter 1, slide 34"
    }
   ],
   "recap": [
    "Nuts and bolts: hosts at the edge, packet switches and links in the core, networks owned by ISPs.",
    "Services view: the Internet is infrastructure plus a programming interface for applications.",
    "A protocol defines message format, order, and the actions taken on send and on receipt.",
    "Access networks differ in sharing: cable is shared to the headend, DSL is dedicated to the central office.",
    "Transmission delay is L/R; propagation delay is d/s; they are different delays.",
    "d_nodal = d_proc + d_queue + d_trans + d_prop; queueing grows without bound as La/R approaches 1.",
    "Circuit switching reserves capacity and wastes it when idle; packet switching shares it and can congest.",
    "Throughput end to end is min(Rs, Rc); the bottleneck link decides.",
    "Layering gives structure and modularity; encapsulation wraps each layer's data in the next header."
   ]
  },
  {
   "title": "Applications on the Internet: HTTP, Cookies, DNS, P2P and Sockets",
   "summary": "How programs talk to each other across the network: the principles, then HTTP, e-mail, DNS, peer-to-peer and sockets in code.",
   "bigPicture": "This lecture moves up to the top of the stack, to the programs people actually use. It first sets out the principles that every network application shares: two architectures, processes and sockets, addressing by IP and port, and the transport service an application needs. It then reads five real application-layer protocols in detail, HTTP, SMTP, DNS, BitTorrent and the streaming systems built on HTTP, and finishes by writing two small client and server programs against the socket interface. Everything here runs on top of the transport layer that the next lecture opens up.",
   "sections": [
    {
     "heading": "Creating a network app",
     "define": "A network application is written as **programs that run on different end systems and communicate over the network**. There is no need to write software for network-core devices: routers and switches do not run user applications.",
     "explain": "All the application logic lives at the edge, in the two hosts. The core only moves packets. The slides draw the stack twice, once on each host, with the application at the top and the physical layer at the bottom, and nothing application-shaped in the routers between them.",
     "example": "Web server software on one machine talks to browser software on another. Neither the home router nor the ISP's routers knows what a web page is; they forward the packets that carry it.",
     "connect": "Because applications live only on end systems, application development is fast: you can change your program without asking any network operator to change anything."
    },
    {
     "heading": "Client-server and peer-to-peer architectures",
     "define": "In the **client-server** architecture there is an always-on server with a permanent IP address, often in a data centre for scaling; clients contact and communicate with the server, may be intermittently connected, may have dynamic IP addresses, and do not communicate directly with each other. In the **peer-to-peer** architecture there is no always-on server: arbitrary end systems communicate directly, each peer requesting service from other peers and providing service in return.",
     "explain": "The difference is where the capacity comes from. A server's capacity is fixed and must be paid for; in P2P each new peer brings new demand and new capacity at the same time, which the slides call self scalability. The price of P2P is management: peers are intermittently connected and change IP addresses.",
     "example": "HTTP, IMAP and FTP are client-server: your browser always finds the same server address. BitTorrent is peer-to-peer: the peers you download from are simply whoever else is in the torrent right now.",
     "connect": "Both architectures are built from the same primitive, two processes on two hosts exchanging messages, which is the next section."
    },
    {
     "heading": "Processes, sockets and addressing",
     "define": "A **process** is a program running within a host. Processes on different hosts communicate by exchanging messages. A process sends and receives messages through its **socket**, the door between the application process and the transport protocol below it: the application developer controls the socket side, the operating system controls the transport side. To receive messages a process needs an identifier that includes **both the IP address of the host and a port number**, for example port 80 for an HTTP server and port 25 for a mail server.",
     "explain": "The socket is the boundary of responsibility. Above it is your program; below it is the transport service the operating system provides. The address needs two parts because an IP address only identifies the host, and many processes can run on the same host, so the port says which one.",
     "example": "To send an HTTP message to gaia.cs.umass.edu you need its IP address, 128.119.245.12, and port 80. Two parts, not one.",
     "connect": "With processes and sockets defined, the next question is what rules the two processes follow when they exchange messages, which is the application-layer protocol.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The socket is the door between the application process and the transport service; there is one on each side.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 9",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-01.png\" alt=\"Two hosts side by side, each with application, transport, network, link and physical layers, joined through the Internet cloud by a socket at the application layer on each side\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "What an application-layer protocol defines",
     "define": "An application-layer protocol defines the **types of messages exchanged** (for example request and response), the **message syntax** (which fields a message has and how the fields are delineated), the **message semantics** (the meaning of the information in the fields), and the **rules for when and how processes send and respond to messages**.",
     "explain": "Those four items are the whole protocol. Types say what can be sent, syntax says what it looks like, semantics says what it means, and the rules say who speaks when. A protocol is **open** when it is defined in an RFC that everyone can read, which allows interoperability, as with HTTP and SMTP; it is **proprietary** when it is not, as with Skype and Zoom.",
     "example": "HTTP defines GET and POST as message types, the exact header lines as syntax, the meaning of a 404 as semantics, and the rule that a client sends a request and waits for exactly one response.",
     "connect": "The four items are what the rest of the lecture examines protocol by protocol, starting with the transport service an application needs underneath."
    },
    {
     "heading": "What transport service does an application need?",
     "define": "Applications differ along four axes: **data integrity** (some require 100% reliable transfer, others tolerate loss), **throughput** (some need a minimum rate to be effective, elastic applications take whatever they get), **timing** (some need low delay to be effective) and **security** (encryption, data integrity).",
     "explain": "The table on the slides is the practical form of this. File transfer, e-mail and web documents want no loss, are elastic and are not time sensitive. Real-time audio and video tolerate loss but need a rate between 5 Kbps and 1 Mbps for audio and 10 Kbps to 5 Mbps for video, and need delay in the tens of milliseconds. Streaming is loss tolerant and needs a few seconds, not milliseconds. Interactive games need tens of milliseconds. Text messaging wants no loss and is elastic, and the slide marks it as yes and no for time sensitivity.",
     "example": "A file download that loses one packet and retransmits it is fine. A voice call that loses one packet and waits for the retransmission is not, which is why the two applications choose different transport protocols.",
     "connect": "These requirements are what the transport layer is asked to satisfy, and the Internet offers only two transport services to choose between.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Application",
        "Data loss",
        "Throughput",
        "Time sensitive?"
       ],
       "rows": [
        [
         "File transfer/download",
         "no loss",
         "elastic",
         "no"
        ],
        [
         "E-mail",
         "no loss",
         "elastic",
         "no"
        ],
        [
         "Web documents",
         "no loss",
         "elastic",
         "no"
        ],
        [
         "Real-time audio/video",
         "loss-tolerant",
         "audio 5 Kbps to 1 Mbps; video 10 Kbps to 5 Mbps",
         "yes, tens of msec"
        ],
        [
         "Streaming audio/video",
         "loss-tolerant",
         "same as above",
         "yes, few secs"
        ],
        [
         "Interactive games",
         "loss-tolerant",
         "Kbps and up",
         "yes, tens of msec"
        ],
        [
         "Text messaging",
         "no loss",
         "elastic",
         "yes and no"
        ]
       ],
       "caption": "The transport requirements of common applications, as the slide tabulates them.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 13"
      }
     ]
    },
    {
     "heading": "Internet transport services: TCP, UDP and TLS",
     "define": "**TCP** offers reliable transport between sending and receiving processes, flow control (the sender will not overwhelm the receiver), congestion control (the sender is throttled when the network is overloaded), and is connection-oriented, so a setup is required between client and server. It does not provide timing, minimum throughput guarantee or security. **UDP** offers unreliable data transfer and provides none of reliability, flow control, congestion control, timing, throughput guarantee, security or connection setup.",
     "explain": "The two services are a menu, and each application picks from it. TCP gives you the guarantees that make a file arrive intact; UDP gives you nothing but the message and no delay from setup. Since neither offers encryption, **TLS** is implemented in the application layer: applications use TLS libraries that use TCP in turn, so the cleartext goes into the TLS library and only ciphertext goes into the socket.",
     "example": "The slide's table pairs each application with its protocol: file transfer uses FTP over TCP, e-mail SMTP over TCP, web HTTP over TCP, Internet telephony SIP and RTP over TCP or UDP, streaming HTTP and DASH over TCP, and interactive games UDP or TCP.",
     "connect": "That table is the bridge from principles to the protocols themselves, starting with HTTP."
    },
    {
     "heading": "Web and HTTP: objects, TCP and statelessness",
     "define": "A web page consists of **objects**, each of which can be stored on a different web server; an object can be an HTML file, a JPEG image, an applet or an audio file. The page consists of a **base HTML file** that references the other objects, each addressable by a URL such as `www.someschool.edu/someDept/pic.gif`, where the part before the first slash is the host name and the rest is the path name. **HTTP** is the Web's application-layer protocol, following the client-server model: the browser requests, receives and displays objects, and the server sends objects in response.",
     "explain": "HTTP uses TCP: the client initiates a TCP connection to the server on port 80, the server accepts, HTTP messages are exchanged over that connection, and the connection is closed. HTTP is **stateless**: the server keeps no information about past client requests. The slides note that protocols which maintain state are complex, because past history must be kept and reconciled when either side crashes.",
     "example": "Loading one page with ten images means one base HTML object plus ten image objects, and each object is fetched separately by an HTTP request.",
     "connect": "How those objects are fetched, one connection each or many over one connection, is the next design choice."
    },
    {
     "heading": "Non-persistent and persistent HTTP",
     "define": "In **non-persistent HTTP** a TCP connection is opened, at most one object is sent over it, and the connection is closed, so downloading multiple objects requires multiple connections. In **persistent HTTP** (HTTP 1.1) the server leaves the connection open after sending a response, so multiple objects can be sent over a single TCP connection between client and server.",
     "explain": "The cost of non-persistent HTTP is measured in round-trip times. **RTT** is the time for a small packet to travel from client to server and back. Each object costs one RTT to initiate the TCP connection and one RTT for the HTTP request and the first bytes of the response, plus the file transmission time, so the response time per object is **2 RTT + file transmission time**. Persistent HTTP can bring the referenced objects down in as little as one RTT in total, cutting response time roughly in half, and it avoids the operating-system overhead of a connection per object.",
     "example": "A page with ten small images: non-persistent HTTP pays twenty RTTs before the images are all in, persistent HTTP pays about one.",
     "connect": "Both connection types carry the same messages, so the next two sections read the messages themselves.",
     "blocks": [
      {
       "type": "formula",
       "formula": "T = 2 RTT + F / R",
       "title": "Non-persistent HTTP response time for one object",
       "symbols": [
        {
         "symbol": "RTT",
         "meaning": "Round-trip time: a small packet from client to server and back."
        },
        {
         "symbol": "F",
         "meaning": "Size of the object in bits."
        },
        {
         "symbol": "R",
         "meaning": "Transmission rate of the link carrying the object."
        },
        {
         "symbol": "T",
         "meaning": "Time from requesting the object to having it."
        }
       ],
       "measures": "How long one object takes under non-persistent HTTP.",
       "when": "Every object fetched on its own TCP connection.",
       "example": {
        "steps": [
         {
          "text": "One RTT to open the TCP connection.",
          "math": "RTT"
         },
         {
          "text": "One RTT for the request and the first bytes of the response.",
          "math": "RTT"
         },
         {
          "text": "Then the file itself is transmitted.",
          "math": "F / R"
         }
        ],
        "result": "T = 2 RTT + F/R"
       },
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 24"
      }
     ]
    },
    {
     "heading": "HTTP request messages",
     "define": "An HTTP request message is ASCII and human-readable. It has a **request line** (method, URL, version, ending in carriage return and line feed), then **header lines** of name and value, then a blank line, then optionally an entity body. The methods named on the slides are GET, POST, HEAD and PUT: POST sends user input from a form in the entity body, GET can send data in the URL after a question mark, HEAD requests only the headers that a GET would return, and PUT uploads a new object to the server, completely replacing the file at that URL.",
     "explain": "The blank line is not decoration: the carriage return and line feed at the start of a line mark the end of the header lines. Everything after that blank line is the body. Reading a request by hand is therefore just reading lines until the blank one.",
     "example": "The slide's request begins `GET /index.html HTTP/1.1`, followed by `Host:`, `User-Agent:`, `Accept:`, `Accept-Language:`, `Accept-Encoding:` and `Connection: keep-alive`, then a blank line.",
     "connect": "The same line-based structure comes back in the response, with a status line instead of a request line.",
     "blocks": [
      {
       "type": "code",
       "lang": "text",
       "title": "A complete GET typed by hand with netcat",
       "code": "GET /kurose_ross/interactive/index.php HTTP/1.1\nHost: gaia.cs.umass.edu",
       "purpose": "Send a minimal but complete HTTP request to a real web server without a browser.",
       "keyPoints": [
        {
         "code": "nc -c -v gaia.cs.umass.edu 80",
         "text": "Opens a TCP connection to port 80, the default HTTP server port."
        },
        {
         "code": "GET /kurose_ross/interactive/index.php HTTP/1.1",
         "text": "The request line: method, path, version."
        },
        {
         "code": "Host: gaia.cs.umass.edu",
         "text": "The only header needed for this server to know which site is wanted."
        }
       ],
       "trace": [
        {
         "step": "netcat opens the TCP connection to port 80.",
         "vars": "connected to gaia.cs.umass.edu:80"
        },
        {
         "step": "The GET line is typed and sent.",
         "vars": "request line delivered"
        },
        {
         "step": "The Host header is typed, then carriage return twice.",
         "vars": "blank line ends the headers"
        },
        {
         "step": "The server's response message comes back on the same connection.",
         "vars": "status line, headers, data"
        }
       ],
       "output": "The HTTP response message printed in the terminal, starting with the status line.",
       "why": "The blank line tells the server the request is complete, so it can answer. Nothing else is needed for a valid HTTP/1.1 request.",
       "caption": "The slide's own instructions for trying HTTP by hand.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 31"
      }
     ]
    },
    {
     "heading": "HTTP response messages and status codes",
     "define": "A response message has a **status line** (protocol version, status code, status phrase), header lines such as `Date:`, `Server:`, `Last-Modified:`, `ETag:`, `Content-Length:` and `Content-Type:`, a blank line, then the data. The status code appears in the first line: **200 OK** means the request succeeded and the object is later in the message, **301 Moved Permanently** means the object moved and the new location is in the Location field, **400 Bad Request** means the server did not understand the request, **404 Not Found** means the document is not on this server, and **505 HTTP Version Not Supported** means the version is not supported.",
     "explain": "The first digit of the code carries the family: 2xx success, 3xx redirection, 4xx client error, 5xx server-side limitation. That is enough to know whether to retry, follow a new address, or fix the request.",
     "example": "Requesting a page that has been moved returns 301 with a Location header, and the browser silently requests the new URL.",
     "connect": "None of these messages remembers anything about the client, which is exactly the problem cookies were invented to solve."
    },
    {
     "heading": "Cookies: keeping state",
     "define": "A **cookie** has four components: a cookie header line in the HTTP response message, a cookie header line in the next HTTP request message, a cookie file kept on the user's host and managed by the browser, and a back-end database at the web site. The site creates a unique ID on the first request, stores an entry for it, and every later request from that client carries the ID.",
     "explain": "Cookies are how a stateless protocol supports multi-step transactions: the state is carried in the messages rather than held at the protocol endpoints. They are used for authorization, shopping carts, recommendations and user session state such as web mail.",
     "example": "The slide's exchange: the browser sends a usual HTTP request to Amazon, Amazon creates ID 1678 and replies with `set-cookie: 1678`, the browser stores it in its cookie file next to ebay's 8734, and every later request carries `cookie: 1678` so Amazon can perform a cookie-specific action.",
     "connect": "The same mechanism becomes a privacy problem when the cookie comes from a site you never chose to visit, which is the third-party cookie.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The four components of a cookie, as the slide draws them.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 34",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-02.png\" alt=\"A client with a cookie file exchanging HTTP requests and responses with an Amazon server that creates ID 1678, stores an entry in a backend database, and performs cookie-specific actions on later requests\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Third-party cookies, tracking and the GDPR",
     "define": "A **first-party cookie** comes from the website you chose to visit and provides the base HTML file. A **third-party cookie** comes from a website you did not choose to visit, typically an advertising network embedded in the page, and it allows a common identity to be tracked across multiple websites.",
     "explain": "The slides walk a single browsing session. Visiting the New York Times sports page sets a first-party cookie 1634 on nytimes.com, and the embedded ad from AdX sets a third-party cookie 7493 with the Referer showing where you came from. Visiting socks.com later, the same AdX cookie 7493 goes along with the request, so AdX now knows that the same browser read the sports page and shopped for socks, and can return a targeted ad for socks. The tracking can be invisible: an invisible link is enough, no displayed ad required.",
     "example": "The final slide of the sequence returns an ad for socks on the news site, purely from the third-party cookie's history.",
     "connect": "This is why cookies are treated as personal data under the GDPR, whose recital 30 says online identifiers such as IP addresses and cookie identifiers may leave traces that, combined with other information, can be used to create profiles and identify natural persons.",
     "blocks": [
      {
       "type": "note",
       "title": "Where browsers stand, on the slides",
       "text": "Third-party tracking via cookies is disabled by default in Firefox and Safari, and the slide says it is to be disabled in Chrome in 2023.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 40"
      }
     ]
    },
    {
     "heading": "Web caches and the caching example",
     "define": "A **web cache** (proxy server) satisfies client requests without involving the origin server. The browser points at the cache; if the object is in the cache the cache returns it, and if not the cache requests it from the origin server, caches the received object, then returns it to the client. A cache acts as both client and server: server to the requesting client, client to the origin server.",
     "explain": "The slide's numbers make the case. An access link of 1.54 Mbps, an RTT of 2 seconds from the institutional router to the server, objects of 100 Kbit and 15 requests per second give an average data rate of 1.50 Mbps, so the access link runs at 0.97 utilisation. That is the problem: at high utilisation queueing delays grow, and the end-to-end delay becomes 2 seconds plus minutes plus microseconds.",
     "example": "Option 1 is to buy a faster access link: at 154 Mbps utilisation falls to 0.0097 and the delay drops to milliseconds, but the link is expensive. Option 2 is to install a cache, which is cheap. With a hit rate of 0.4, only 60% of requests reach the origin, so the rate over the access link is 0.6 times 1.50 = 0.9 Mbps, utilisation is 0.9/1.54 = 0.58, and the average end-to-end delay is 0.6 times 2.01 plus 0.4 times about a millisecond, roughly 1.2 seconds, which is better than the fast link and cheaper.",
     "connect": "Caching works because content repeats. The same idea, taken to the scale of a continent, is what a CDN does later in the lecture.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The cache sits between client and origin server and answers from its own copy when it can.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 42",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-03.png\" alt=\"A client sending an HTTP request to a web cache, which either returns the cached object or forwards the request to the origin server and caches the reply\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Conditional GET",
     "define": "A **conditional GET** avoids sending an object the browser already has. The client sends a request with the header `If-modified-since: <date>`; if the cached copy is up to date the server answers **304 Not Modified** with no object, and if the object has changed the server answers **200 OK** with the data.",
     "explain": "The saving is the object transmission delay and the network resources it would use, while still guaranteeing freshness. The date in the request is the date of the browser's cached copy, so the server only has to compare it with the object's modification time.",
     "example": "A page cached yesterday is requested with If-modified-since set to yesterday; the server replies 304 and the browser renders its own copy.",
     "connect": "Conditional GET is caching at the browser, the smallest possible cache, and it is the same trade of freshness against traffic."
    },
    {
     "heading": "HTTP/2 and HTTP/3",
     "define": "HTTP/1.1 introduced multiple pipelined GETs over a single TCP connection, with the server responding in order (first come, first served). With that order, a small object may have to wait behind a large one, which is **head-of-line (HOL) blocking**. **HTTP/2** keeps the methods, status codes and most header fields of 1.1 but increases the server's flexibility: objects are sent in an order based on a client-specified priority, the server can push unrequested objects, and objects are divided into frames that are scheduled to mitigate HOL blocking.",
     "explain": "Framing is the fix. In HTTP/1.1 the four objects requested arrive as O2, O3, O4 waiting behind O1. In HTTP/2 the frames of O2, O3 and O4 are interleaved with O1's, so the small objects are delivered quickly and O1 is only slightly delayed.",
     "example": "Requesting one video file and three small objects: with 1.1 the three small ones wait for the video; with 2 the small ones arrive almost at once.",
     "connect": "HTTP/2 still runs over a single TCP connection, so recovery from a lost packet stalls every object, and it has no security over vanilla TCP. **HTTP/3** answers both by adding security and per-object error and congestion control over UDP.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Head-of-line blocking under HTTP 1.1 and how HTTP/2's framing mitigates it.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 51",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-04.png\" alt=\"Two timelines: HTTP 1.1 delivering objects O1 to O4 in order, with the small objects waiting behind the large one, and the same requests in HTTP/2 interleaved\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "E-mail: SMTP, the message format and IMAP",
     "define": "E-mail has three components: **user agents** (mail readers such as Outlook or the iPhone mail client) that compose, edit and read messages, **mail servers** with a mailbox for incoming messages and a queue for outgoing ones, and **SMTP**, the Simple Mail Transfer Protocol of RFC 5321. SMTP uses TCP to transfer the message from the client (the sending mail server) to the server (the receiving mail server) on port 25, in three phases: handshaking, transfer of messages, and closure.",
     "explain": "SMTP is a push protocol: the sending server pushes to the receiving server, unlike HTTP where the client pulls. The interaction is command and response, like HTTP: commands are ASCII text and responses are a status code and a phrase. SMTP uses persistent connections, requires the message header and body to be in 7-bit ASCII, and uses CRLF.CRLF to mark the end of a message.",
     "example": "The slide's sample interaction runs: the server greets with 220, the client says HELO crepes.fr, the server answers 250, MAIL FROM and RCPT TO are accepted with 250, DATA is answered with 354, the body is sent and ended with a line containing a single dot, the server answers 250 Message accepted for delivery, and QUIT gets 221.",
     "connect": "Sending is SMTP, but retrieval is a different protocol: IMAP stores messages on the server and provides retrieval, deletion and folders, and web mail such as Gmail puts an HTTP interface on top of SMTP for sending and IMAP or POP for retrieving.",
     "blocks": [
      {
       "type": "code",
       "lang": "text",
       "title": "A sample SMTP interaction",
       "code": "S: 220 hamburger.edu\nC: HELO crepes.fr\nS: 250 Hello crepes.fr, pleased to meet you\nC: MAIL FROM: <alice@crepes.fr>\nS: 250 alice@crepes.fr... Sender ok\nC: RCPT TO: <bob@hamburger.edu>\nS: 250 bob@hamburger.edu ... Recipient ok\nC: DATA\nS: 354 Enter mail, end with \".\" on a line by itself\nC: Do you like ketchup?\nC: How about pickles?\nC: .\nS: 250 Message accepted for delivery\nC: QUIT\nS: 221 hamburger.edu closing connection",
       "purpose": "Show the whole SMTP conversation for one short message, including the handshake, the envelope, the body and the close.",
       "keyPoints": [
        {
         "code": "S: 220 hamburger.edu",
         "text": "The server's greeting: it is ready."
        },
        {
         "code": "C: HELO crepes.fr",
         "text": "The client identifies itself; the server answers 250."
        },
        {
         "code": "C: MAIL FROM: <alice@crepes.fr>",
         "text": "The envelope sender, separate from the From: header inside the message."
        },
        {
         "code": "C: RCPT TO: <bob@hamburger.edu>",
         "text": "The envelope recipient."
        },
        {
         "code": "C: DATA",
         "text": "Starts the message body; the server answers 354 and waits for the terminating dot."
        },
        {
         "code": "C: .",
         "text": "A line with a single dot ends the message."
        }
       ],
       "trace": [
        {
         "step": "The client connects and the server greets.",
         "vars": "220 hamburger.edu"
        },
        {
         "step": "The client introduces itself.",
         "vars": "HELO crepes.fr -> 250"
        },
        {
         "step": "The envelope sender is declared.",
         "vars": "MAIL FROM -> 250"
        },
        {
         "step": "The envelope recipient is declared.",
         "vars": "RCPT TO -> 250"
        },
        {
         "step": "The body is sent and terminated by a single dot.",
         "vars": "DATA -> 354, then body, then . -> 250"
        },
        {
         "step": "The client closes the session.",
         "vars": "QUIT -> 221"
        }
       ],
       "output": "250 Message accepted for delivery, then 221 closing connection.",
       "why": "Each command gets its own reply code, and the dot on a line by itself is the only thing that tells the server the body has ended.",
       "caption": "The slide's own SMTP transcript, kept verbatim.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 59"
      },
      {
       "type": "figure",
       "caption": "The SMTP conversation on a time axis: connection setup, handshake, then transfer.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 57",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-05.png\" alt=\"A timing diagram between an SMTP client and an SMTP server: TCP connection setup with one RTT, then the SMTP handshake exchanging 220, HELO and 250 Hello, then the SMTP transfer phase\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "DNS: services and hierarchy",
     "define": "The **Domain Name System** is a distributed database implemented in a hierarchy of many name servers, and an application-layer protocol through which hosts and DNS servers communicate to resolve names, translating between host names and IP addresses. Its services are hostname-to-IP-address translation, host aliasing (canonical and alias names), mail server aliasing, and load distribution across replicated web servers.",
     "explain": "DNS is a core Internet function implemented at the edge, which is why the slides call it complexity at the network's edge. Centralising it does not work: a single server would be a single point of failure, would carry all the traffic, would be distant from most users and hard to maintain. The numbers given are 600 billion DNS queries a day for Comcast's servers alone and 2.2 trillion for Akamai's.",
     "example": "When you open www.amazon.com, your host asks a local DNS server, which may ask a root server for the .com servers, then a .com server for amazon.com's authoritative server, then that server for the IP address.",
     "connect": "That chain of questions is the hierarchy itself: root servers, top-level domain servers, and authoritative servers, reached through a local DNS server.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The three levels of the DNS hierarchy: root, top-level domain and authoritative.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 67",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-06.png\" alt=\"The DNS hierarchy drawn as a tree: root DNS servers at the top, then .com, .org and .edu DNS servers, then yahoo.com, amazon.com, pbs.org, nyu.edu and umass.edu authoritative servers\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "DNS resolution: iterated and recursive queries, caching and records",
     "define": "In an **iterated query** the contacted server replies with the name of the next server to contact: \"I don't know this name, but ask this server\". In a **recursive query** the burden of resolution is placed on the contacted name server, which goes and finds the answer itself. A **resource record** is a tuple (name, value, type, ttl): type **A** maps a hostname to an IP address, **NS** maps a domain to the hostname of its authoritative name server, **CNAME** maps an alias to a canonical name, and **MX** names the SMTP mail server for a name.",
     "explain": "The slides trace the same example twice, a host at engineering.nyu.edu wanting the address of gaia.cs.umass.edu. In the iterated version the local DNS server does the asking, one server at a time, eight steps; in the recursive version the root server is asked to do the work, which puts the load on the upper levels of the hierarchy. Caching is what keeps either version fast: once any name server learns a mapping it caches it, and entries expire after their TTL, so a cached entry can be out of date until the TTL runs out.",
     "example": "Registering the new domain networkutopia.com means giving the registrar the names and IP addresses of the authoritative servers, which inserts an NS record and an A record into the .com TLD servers, and then creating the authoritative server locally with an A record for www and an MX record for mail.",
     "connect": "Records are what the protocol messages carry, and DNS messages have a fixed header with identification, flags and counts of questions, answer records, authority records and additional records.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Iterated query: each server returns the name of the next one to ask.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 72",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-07.png\" alt=\"Iterated DNS resolution: a host at engineering.nyu.edu asks its local DNS server, which queries the root, TLD and authoritative servers in turn, eight numbered steps\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "Recursive query: the contacted server takes on the work of resolution.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 73",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-08.png\" alt=\"Recursive DNS resolution: the local DNS server asks the root server, which resolves the name through the TLD and authoritative servers on its behalf, numbered steps one to eight\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "DNS security",
     "define": "Two attack families are named. **DDoS attacks** bombard root servers or TLD servers with traffic; the root attacks have not succeeded to date, because of traffic filtering and because local DNS servers cache the IPs of TLD servers and can bypass the root. **Spoofing attacks** intercept DNS queries and return bogus replies, including DNS cache poisoning; RFC 4033 defines DNSSEC authentication services against them.",
     "explain": "The defences are architectural as much as cryptographic: caching means an outage at the top does not stop every lookup, and DNSSEC adds authentication and message integrity so a forged reply can be detected.",
     "example": "A poisoned cache is worse than a single forged reply, because every client that asks that server afterwards gets the wrong address until the entry expires.",
     "connect": "DNS closes the client-server part of the lecture; the next part removes the server altogether."
    },
    {
     "heading": "Peer-to-peer file distribution and BitTorrent",
     "define": "In **client-server** distribution of a file of size F to N peers, the server must send N copies sequentially, so the distribution time is at least max{NF/us, F/dmin}. In **P2P** the server uploads at least one copy, each peer must download the whole file, and the peers together must download NF bits, limited by the total upload capacity us plus the sum of the peers' upload rates, so the time is at least max{F/us, F/dmin, NF/(us + sum ui)}.",
     "explain": "The difference is what grows with N. In client-server the time grows linearly in N because one server does all the uploading. In P2P the NF term also grows with N, but the denominator grows with N too, because each peer brings its own upload capacity, so the time stays nearly flat. The slide's graph shows exactly that, with client-server time rising linearly and P2P time levelling off.",
     "example": "With client upload rate u, F/u = 1 hour, us = 10u and dmin at least us, the P2P curve stays near one hour while the client-server curve passes three hours by N = 35.",
     "connect": "BitTorrent is the protocol that realises this. A file is divided into 256 Kbit chunks, a tracker tracks the peers in the torrent, and a joining peer registers with the tracker, gets a list of peers, and exchanges chunks with a subset of them.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Distribution time against N: linear for client-server, nearly flat for P2P.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 85",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-09.png\" alt=\"A graph of minimum distribution time against the number of peers N, with the client-server line rising linearly and the P2P line staying nearly flat\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "BitTorrent: requesting chunks and tit-for-tat",
     "define": "Peers request **chunks** they are missing, rarest first, after periodically asking each peer for the list of chunks it has. Sending is **tit-for-tat**: a peer sends chunks to the four peers currently sending it chunks at the highest rate, and chokes the others. The top four are re-evaluated every 10 seconds, and every 30 seconds a peer randomly selects one more peer and starts sending to it, optimistically unchoking it.",
     "explain": "The incentive is the point. A peer that uploads faster is chosen as a trading partner by more peers, so it gets its own file faster. The optimistic unchoke gives new peers a chance to join the top four, so the system does not freeze around an established set.",
     "example": "Alice optimistically unchokes Bob; Alice becomes one of Bob's top-four providers, Bob reciprocates, and Bob becomes one of Alice's top four. Both now trade at a higher rate.",
     "connect": "Churn is the cost: peers come and go, change IP addresses, and may leave as soon as they have the whole file, which is why the tracker and the neighbour set have to be maintained continuously."
    },
    {
     "heading": "Video streaming and content distribution networks",
     "define": "Video is a sequence of images displayed at a constant rate, such as 24 images per second, where each image is an array of pixels and each pixel is represented by bits. **Coding** removes redundancy within an image (spatial) and between images (temporal). **CBR** is constant bit rate encoding, **VBR** is variable bit rate. Streaming stored video faces a **continuous playout constraint**: playout timing must match the original timing, but network delays vary, so the client buffers and delays playout to absorb the jitter.",
     "explain": "The client-side buffer is the whole trick. The server sends at the encoded rate, the network delivers with variable delay, and the client plays out at the encoded rate after an initial delay, so the buffer converts variable delay into smooth playback as long as it never empties.",
     "example": "DASH divides the video into chunks, encodes each chunk at several rates, and stores them in different files replicated across CDN nodes. The client estimates its bandwidth, reads the manifest, and requests one chunk at a time at the highest rate it can sustain, deciding when, at what rate and from which server.",
     "connect": "At scale the single mega-server fails, on failure, congestion and distance, so content is served from a **CDN**: either enter deep, with servers pushed into many access networks (Akamai's 240 000 servers in more than 120 countries in 2015), or bring home, with a few dozen larger clusters in points of presence near access networks (Limelight). Netflix stores copies at its OpenConnect CDN nodes and returns a manifest so the client can pick the highest supportable rate.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Playout buffering: the client delays playout so the buffer can absorb variable network delay.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 97",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-10.png\" alt=\"A graph of cumulative data against time showing constant bit rate video transmission as a staircase, variable network delay, client video reception, buffered video and constant bit rate playout at the client, with the client playout delay marked\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Socket programming with UDP and TCP",
     "define": "**Socket programming** builds client/server applications that communicate through sockets. There are two socket types, one per transport service: **UDP**, unreliable datagram, and **TCP**, reliable byte-stream. With UDP there is no connection: the sender explicitly attaches the destination IP address and port to every packet, and the receiver extracts the sender's address and port from the received packet. With TCP the client contacts the server, the server must already have created a welcoming socket, and when contacted the server creates a new socket for that particular client.",
     "explain": "The difference shows up in the code. The UDP client attaches the server address to every send and receives the sender's address with every receive. The TCP client connects once and then just sends and receives bytes; the server accepts a connection, which returns a new socket used for that client alone, which is how one server talks to many clients.",
     "example": "The lecture's example application converts a line of characters to uppercase: the client reads a line from the keyboard and sends it, the server converts it and sends it back, and the client displays it.",
     "connect": "These two programs are the smallest complete network applications, and they use exactly the services the transport layer offers, which is where the course goes next.",
     "blocks": [
      {
       "type": "code",
       "lang": "python",
       "title": "UDP client and server",
       "code": "# UDP client\nfrom socket import *\nserverName = 'hostname'\nserverPort = 12000\nclientSocket = socket(AF_INET, SOCK_DGRAM)\nmessage = input('Input lowercase sentence:')\nclientSocket.sendto(message.encode(), (serverName, serverPort))\nmodifiedMessage, serverAddress = clientSocket.recvfrom(2048)\nprint(modifiedMessage.decode())\nclientSocket.close()\n\n# UDP server\nfrom socket import *\nserverPort = 12000\nserverSocket = socket(AF_INET, SOCK_DGRAM)\nserverSocket.bind(('', serverPort))\nprint('The server is ready to receive')\nwhile True:\n    message, clientAddress = serverSocket.recvfrom(2048)\n    modifiedMessage = message.decode().upper()\n    serverSocket.sendto(modifiedMessage.encode(), clientAddress)",
       "purpose": "A client that sends one line to a server and prints the reply, and a server that uppercases whatever it receives and sends it back.",
       "keyPoints": [
        {
         "code": "socket(AF_INET, SOCK_DGRAM)",
         "text": "Creates a UDP socket, not a TCP one."
        },
        {
         "code": "serverSocket.bind(('', serverPort))",
         "text": "The server binds to port 12000 on all its interfaces."
        },
        {
         "code": "clientSocket.sendto(message.encode(), (serverName, serverPort))",
         "text": "The client attaches the server name and port to the datagram, every time."
        },
        {
         "code": "message, clientAddress = serverSocket.recvfrom(2048)",
         "text": "The server learns the client's address from the datagram it just received."
        },
        {
         "code": "serverSocket.sendto(modifiedMessage.encode(), clientAddress)",
         "text": "The reply goes back to that address."
        }
       ],
       "trace": [
        {
         "step": "The server creates a socket, binds it to 12000 and waits.",
         "vars": "serverSocket bound to 12000"
        },
        {
         "step": "The client creates a socket and reads a line.",
         "vars": "message = 'hello world'"
        },
        {
         "step": "The client sends the encoded line to the server.",
         "vars": "datagram to (serverName, 12000)"
        },
        {
         "step": "The server receives it and learns the client's address.",
         "vars": "clientAddress = (client IP, client port)"
        },
        {
         "step": "The server uppercases and sends back.",
         "vars": "modifiedMessage = 'HELLO WORLD'"
        },
        {
         "step": "The client receives, prints and closes.",
         "vars": "prints HELLO WORLD"
        }
       ],
       "output": "HELLO WORLD",
       "why": "The server uppercases the decoded bytes before sending them back, and the client prints the decoded reply.",
       "caption": "The slide's Python 3 versions of the UDP client and server.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slides 110 and 111"
      },
      {
       "type": "figure",
       "caption": "The UDP interaction as a sequence of socket calls.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slide 109",
       "html": "<img src=\"assets/computer-networks/lecture-02/fig-11.png\" alt=\"A two-column diagram of the UDP client and server calls: the server creates a socket on port x and reads datagrams, while the client creates a socket, sends a datagram with the server address, reads the reply and closes\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "code",
       "lang": "python",
       "title": "TCP client and server",
       "code": "# TCP client\nfrom socket import *\nserverName = 'servername'\nserverPort = 12000\nclientSocket = socket(AF_INET, SOCK_STREAM)\nclientSocket.connect((serverName, serverPort))\nsentence = input('Input lowercase sentence:')\nclientSocket.send(sentence.encode())\nmodifiedSentence = clientSocket.recv(1024)\nprint('From Server:', modifiedSentence.decode())\nclientSocket.close()\n\n# TCP server\nfrom socket import *\nserverPort = 12000\nserverSocket = socket(AF_INET, SOCK_STREAM)\nserverSocket.bind(('', serverPort))\nserverSocket.listen(1)\nprint('The server is ready to receive')\nwhile True:\n    connectionSocket, addr = serverSocket.accept()\n    sentence = connectionSocket.recv(1024).decode()\n    capitalizedSentence = sentence.upper()\n    connectionSocket.send(capitalizedSentence.encode())\n    connectionSocket.close()",
       "purpose": "The same uppercase application over TCP, where the connection replaces the per-message address.",
       "keyPoints": [
        {
         "code": "socket(AF_INET, SOCK_STREAM)",
         "text": "SOCK_STREAM makes it a TCP socket."
        },
        {
         "code": "clientSocket.connect((serverName, serverPort))",
         "text": "The connection is established once, before any data."
        },
        {
         "code": "serverSocket.listen(1)",
         "text": "The welcoming socket waits for incoming connection requests."
        },
        {
         "code": "connectionSocket, addr = serverSocket.accept()",
         "text": "accept returns a new socket for this client, so the welcoming socket stays free."
        },
        {
         "code": "clientSocket.send(sentence.encode())",
         "text": "No address attached: the connection already knows the destination."
        }
       ],
       "trace": [
        {
         "step": "The server creates the welcoming socket, binds and listens.",
         "vars": "serverSocket on 12000, listening"
        },
        {
         "step": "The client creates a socket and connects.",
         "vars": "TCP connection established"
        },
        {
         "step": "The server's accept returns a new socket for this client.",
         "vars": "connectionSocket, addr"
        },
        {
         "step": "The client sends the line as bytes.",
         "vars": "sentence = 'hello world'"
        },
        {
         "step": "The server reads, uppercases and replies on the same connection.",
         "vars": "capitalizedSentence = 'HELLO WORLD'"
        },
        {
         "step": "The server closes this client's socket; the welcoming socket stays open.",
         "vars": "connectionSocket.close()"
        }
       ],
       "output": "From Server: HELLO WORLD",
       "why": "TCP is a byte stream in both directions, so the reply arrives as bytes on the same connection and is decoded and printed.",
       "caption": "The slide's Python 3 versions of the TCP client and server.",
       "source": "lecture",
       "sourceNote": "Chapter 2, slides 114 and 115"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "Process",
     "definition": "A program running within a host; processes on different hosts communicate by exchanging messages."
    },
    {
     "term": "Socket",
     "definition": "The door between an application process and the transport protocol, controlled by the application on one side and the OS on the other."
    },
    {
     "term": "Port number",
     "definition": "The part of a process identifier that names the process on a host, e.g. 80 for HTTP."
    },
    {
     "term": "Client-server architecture",
     "definition": "An always-on server with a permanent address serves clients that may be intermittently connected."
    },
    {
     "term": "Peer-to-peer architecture",
     "definition": "End systems communicate directly, each requesting and providing service; no always-on server."
    },
    {
     "term": "Open protocol",
     "definition": "A protocol defined in a public RFC, which allows interoperability, e.g. HTTP."
    },
    {
     "term": "RTT",
     "definition": "Round-trip time: the time for a small packet to go from client to server and back."
    },
    {
     "term": "Persistent HTTP",
     "definition": "HTTP/1.1 behaviour where the TCP connection stays open for multiple objects."
    },
    {
     "term": "Stateless protocol",
     "definition": "A protocol in which the server keeps no information about past client requests."
    },
    {
     "term": "Cookie",
     "definition": "A small identifier stored by the browser and sent with later requests so a stateless protocol can carry state."
    },
    {
     "term": "Third-party cookie",
     "definition": "A cookie set by a site the user did not choose to visit, used to track across sites."
    },
    {
     "term": "Web cache (proxy server)",
     "definition": "A server that answers client requests from its own copy and only asks the origin server on a miss."
    },
    {
     "term": "Conditional GET",
     "definition": "A GET with If-modified-since, answered with 304 Not Modified when the cached copy is current."
    },
    {
     "term": "Head-of-line blocking",
     "definition": "A small object waiting behind a large one because responses are delivered in order."
    },
    {
     "term": "SMTP",
     "definition": "The push protocol that transfers e-mail from sending server to receiving server on port 25."
    },
    {
     "term": "IMAP",
     "definition": "A mail access protocol that keeps messages on the server and provides retrieval, deletion and folders."
    },
    {
     "term": "DNS",
     "definition": "A distributed hierarchical database and application-layer protocol that maps names to IP addresses."
    },
    {
     "term": "Resource record",
     "definition": "A DNS entry (name, value, type, ttl); types include A, NS, CNAME and MX."
    },
    {
     "term": "Iterated query",
     "definition": "A DNS query where the server replies with the name of the next server to contact."
    },
    {
     "term": "Recursive query",
     "definition": "A DNS query where the contacted server takes on the work of resolving the name."
    },
    {
     "term": "Tit-for-tat",
     "definition": "BitTorrent's rule of sending chunks to the peers that send to you at the highest rate."
    },
    {
     "term": "DASH",
     "definition": "Streaming over HTTP where the client picks a chunk and a rate from a manifest as bandwidth changes."
    },
    {
     "term": "CDN",
     "definition": "A content distribution network: many geographically distributed sites serving copies of content."
    }
   ],
   "oral": [
    {
     "concept": "What does an application-layer protocol define?",
     "answer": "It defines four things. The types of messages exchanged, such as request and response. The syntax of those messages, meaning which fields they contain and how the fields are delineated. The semantics, meaning what the information in each field means. And the rules for when and how processes send and respond to messages. HTTP and SMTP are open protocols defined in RFCs; Skype and Zoom are proprietary."
    },
    {
     "concept": "Why does an application need a port number as well as an IP address?",
     "answer": "Because the IP address identifies the host, not the process. Many processes can be running on the same host at the same time, so an arriving message has to be delivered to the right one. The identifier is therefore the pair of IP address and port number, for example 128.119.245.12 and port 80 for an HTTP server, or port 25 for a mail server."
    },
    {
     "concept": "Compare TCP and UDP as transport services.",
     "answer": "TCP provides reliable transport between the sending and receiving processes, flow control so the sender does not overwhelm the receiver, congestion control so the sender is throttled when the network is overloaded, and it is connection-oriented, so a setup is needed. It does not provide timing, a minimum throughput guarantee or security. UDP provides unreliable data transfer and none of those: no reliability, no flow or congestion control, no timing, no throughput guarantee, no security and no connection setup. Applications choose between them according to whether they need reliability or low delay."
    },
    {
     "concept": "How do cookies let a stateless protocol keep state?",
     "answer": "A cookie has four components: a Set-cookie header in the HTTP response, a cookie header in later HTTP requests, a cookie file on the user's host managed by the browser, and a database at the web site. On the first request the site creates a unique identifier, stores an entry for it, and sends it back in the response. The browser stores it and includes it in every later request to that site, so the server can recognise the client and perform a cookie-specific action. The state is carried in the messages rather than held at the protocol endpoints."
    },
    {
     "concept": "Explain iterated versus recursive DNS queries.",
     "answer": "In an iterated query the server you ask replies with the name of the next server to contact: it says it does not know the name, but tells you who to ask. The local DNS server then does the asking one server at a time, from the root to the top-level domain to the authoritative server. In a recursive query the burden is placed on the contacted name server, which resolves the name itself and returns the final answer, which puts a heavy load on the upper levels of the hierarchy. Caching shortens both, because once any name server learns a mapping it caches it until the TTL expires."
    },
    {
     "concept": "Why is peer-to-peer distribution faster than client-server as the number of peers grows?",
     "answer": "Because in client-server one server uploads every copy, so the distribution time is at least NF over us, which grows linearly with the number of peers. In P2P the server only has to upload one copy, and the peers together must download NF bits but also together provide upload capacity, so the time is at least NF over us plus the sum of the peers' upload rates. The numerator grows with N, but so does the denominator, because every new peer brings capacity as well as demand, which is what the slides call self scalability. The result is that the P2P time stays nearly flat as N grows."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: your favorites?",
     "answer": "The slides list the network applications they count as familiar: social networking, the Web, text messaging, e-mail, multi-user network games, streaming stored video such as YouTube, Hulu and Netflix, P2P file sharing, voice over IP such as Skype, real-time video conferencing such as Zoom, Internet search and remote login, and then ask which ones are yours. The answer is personal, and the slide gives no list of its own beyond these."
    },
    {
     "question": "Q: does IP address of host on which process runs suffice for identifying the process?",
     "answer": "No. Many processes can be running on the same host, so the identifier must include both the IP address and the port numbers associated with the process on that host. The slide's own answer is \"no, many processes can be running on same host\"."
    },
    {
     "question": "Q: why bother? Why is there a UDP?",
     "answer": "The slides pose the question on the UDP slide without answering it there. What the slide does establish is what UDP omits: reliability, flow control, congestion control, timing, throughput guarantee, security and connection setup. The reason to use it, which the transport layer lecture develops, follows from that omission."
    },
    {
     "question": "Q: what happens if network connection or client crashes at t'?",
     "answer": "The slides ask this beside a stateful protocol diagram and do not answer it. The surrounding text says that protocols which maintain state are complex, because past history must be maintained and, if the server or client crashes, their views of the state may be inconsistent and must be reconciled."
    },
    {
     "question": "Q: Why not centralize DNS?",
     "answer": "Because it does not scale. A single DNS server would be a single point of failure, would carry all the traffic volume, would be a distant centralised database for most users, and would be hard to maintain. The slides give the traffic involved: Comcast's DNS servers alone handle 600 billion queries a day, and Akamai's 2.2 trillion."
    },
    {
     "question": "Q: how much time to distribute file (size F) from one server to N peers?",
     "answer": "For client-server, the time is at least max{NF/us, F/dmin}, because the server must send N copies sequentially and each client must download the whole file. For P2P, the time is at least max{F/us, F/dmin, NF/(us + sum of ui)}, because the server uploads at least one copy, each client downloads the whole file, and the peers together must download NF bits limited by the total upload capacity."
    },
    {
     "question": "Q: is TCP Fair?",
     "answer": "The answer is not available in the provided lecture materials. This question belongs to the transport-layer deck (Chapter 3) rather than this one, and the fairness discussion there is the place it is answered."
    }
   ],
   "professorNote": "These are the questions printed on the slides, in their own wording. Where a slide asks a question and does not answer it, the answer above says so instead of inventing one.",
   "needsChecking": [
    {
     "text": "The slide's non-persistent HTTP response-time figure is drawn on a different page from the formula, and the formula 2RTT + file transmission time counts the file transmission after the second RTT; the diagram's own arrows show the transmission starting at the same time as the second RTT's return, so the two are slightly out of step.",
     "where": "Chapter 2, slides 22 to 24"
    },
    {
     "text": "The caching example's end-to-end delay with a cache is written as 0.6 (2.01) + 0.4 (~msecs) = ~1.2 secs; the 2.01 is not derived on the slide (it is the 2 second RTT plus the access-link transmission), and the cache-hit delay is given only as '~msecs'.",
     "where": "Chapter 2, slide 47"
    },
    {
     "text": "The slide says third-party tracking cookies are 'to be disabled in Chrome browser in 2023'. That is a statement about a browser's future plan made when the deck was written, and it is not a fact about the slides' content.",
     "where": "Chapter 2, slide 40"
    },
    {
     "text": "The Akamai map slide (Chapter 2, slide 102) carries a page footer from the transport chapter ('Transport Layer: 3-102') and a source credit line but no readable data; it is described in the text rather than reproduced as a figure.",
     "where": "Chapter 2, slide 102"
    },
    {
     "text": "The DASH slides ask when to request a chunk, at what rate, and from where, but state the three questions without giving a scheduling rule; the answer given in this lecture is the slide's own summary line, 'streaming video = encoding + DASH + playout buffering'.",
     "where": "Chapter 2, slides 98 and 99"
    }
   ],
   "recap": [
    "Applications run only on end systems; the core forwards packets and runs no user code.",
    "A process is identified by IP address plus port number; the socket is the door to the transport layer.",
    "An application protocol defines message types, syntax, semantics and the rules of exchange.",
    "TCP gives reliability, flow and congestion control; UDP gives none of them but no setup either.",
    "Non-persistent HTTP costs 2 RTT plus transmission per object; persistent HTTP pays about one RTT in total.",
    "Cookies carry state in the messages; a web cache answers from its own copy and a conditional GET asks only for changed objects.",
    "SMTP pushes mail to the receiving server; IMAP retrieves it; DNS resolves names through root, TLD and authoritative servers with caching.",
    "P2P distribution time stays nearly flat as peers join; UDP sockets attach the address to every message, TCP sockets connect once and stream bytes."
   ]
  },
  {
   "title": "The Transport Layer: Multiplexing, Reliable Transfer, TCP and Congestion",
   "summary": "From one process's bytes to a reliable stream: UDP, the rdt protocols, TCP's timers and windows, and how the Internet handles congestion.",
   "bigPicture": "This is the longest chapter in the course and the one that explains reliability. It starts with the transport layer's job, delivering a message to the right process, and with the two ways of doing it in the Internet: UDP, which does almost nothing, and TCP, which does a great deal. The middle of the lecture builds reliable transfer from nothing, one protocol at a time, rdt1.0 through rdt3.0, then Go-Back-N and Selective Repeat, and every piece of that machinery reappears in TCP. The last third is TCP's own timers, windows and handshakes, and congestion control, the mechanism that decides how fast the whole Internet runs.",
   "sections": [
    {
     "heading": "Transport-layer services",
     "define": "The transport layer provides **logical communication between application processes running on different hosts**. Its actions happen in the end systems: the sender breaks application messages into **segments** and passes them to the network layer, and the receiver reassembles segments into messages and passes them to the application layer. The Internet offers two transport protocols, **TCP** and **UDP**.",
     "explain": "Logical communication means the processes behave as if they were directly connected, even though they are separated by many routers. The transport layer is the first layer that talks to a process rather than to a machine, and it is the last layer that runs only in the endpoints.",
     "example": "A browser and a web server exchange bytes; TCP on each host makes that exchange look like a pipe, and neither host knows or cares which routers carried the segments.",
     "connect": "The transport layer sits on the network layer's service, so the boundary between them is the next thing the lecture draws."
    },
    {
     "heading": "Transport layer versus network layer",
     "define": "The **transport layer** provides communication between **processes**; the **network layer** provides communication between **hosts**. The transport layer relies on, and can enhance, the network layer's services.",
     "explain": "The slides' household analogy makes the split concrete: two houses, twelve kids in each, each kid writing to a kid in the other house. The hosts are the houses, the processes are the kids, and the application messages are the letters. The postal service moves the letters between houses; inside each house, someone has to take each letter to the right kid.",
     "example": "The postal service (the network layer) delivers a bundle of letters to Bill's house. Whoever sorts them inside the house (the transport layer) is doing the demultiplexing, and that is a different job from carrying the bag.",
     "connect": "That sorting job has a name, multiplexing and demultiplexing, and it comes right after the two protocols are introduced."
    },
    {
     "heading": "The two principal Internet transport protocols",
     "define": "**TCP** (Transmission Control Protocol) provides reliable, in-order delivery, congestion control, flow control and connection setup. **UDP** (User Datagram Protocol) provides unreliable, unordered delivery, and is a no-frills extension of best-effort IP. Neither offers delay guarantees or bandwidth guarantees.",
     "explain": "The list is short on purpose. The Internet's transport layer offers exactly two services, one with everything and one with almost nothing, and the applications in the previous chapter pick between them. What is missing from both is any promise about delay or bandwidth, which is why real-time applications have to cope on their own.",
     "example": "A file transfer uses TCP because it needs the reliable, in-order stream. A DNS query uses UDP because one small question and one small answer do not justify a connection.",
     "connect": "Both protocols have to solve the same first problem, getting a segment to the right process, which is multiplexing and demultiplexing."
    },
    {
     "heading": "Multiplexing and demultiplexing",
     "define": "**Multiplexing** at the sender means handling data from multiple sockets and adding a transport header, which is later used for demultiplexing. **Demultiplexing** at the receiver means using header information to deliver received segments to the correct socket.",
     "explain": "Every segment carries a source port number and a destination port number in its header, and the receiving host uses those fields, together with the IP addresses, to decide which socket gets the payload. Without this, a host running a browser, a mail client and a video player could not tell which arriving bytes belong to which program.",
     "example": "One host runs P1, P2 and P3, another runs P4. The middle host multiplexes segments from P1, P2 and P3 into the network, and the receiving host demultiplexes each arriving segment to the socket of the process it belongs to.",
     "connect": "The details differ between UDP and TCP, and that difference is the next two sections.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Multiplexing at the sender and demultiplexing at the receiver, with sockets marked on each host.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 11",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-01.png\" alt=\"Three hosts with application processes P1, P2, P3 and P4, showing multiplexing at the sender collecting data from several sockets and demultiplexing at the receiver delivering segments to the correct socket\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Connectionless and connection-oriented demultiplexing",
     "define": "With **UDP**, demultiplexing uses the **destination port number only**: the receiving host checks the destination port in the segment and delivers to the socket bound to that port. With **TCP**, a socket is identified by the **4-tuple** of source IP address, source port number, destination IP address and destination port number, and demultiplexing uses all four values.",
     "explain": "The consequence of the UDP rule is that datagrams with the same destination port but different source addresses all go to the same socket. The consequence of the TCP rule is that a server can have many simultaneous sockets on the same port, one per client, each distinguished by the client's address and port. The slides show three segments all arriving at IP address B, port 80, demultiplexed to three different sockets.",
     "example": "A web server listening on port 80 has one socket per connection: a segment from client A and a segment from client B, both to port 80, are distinguished by their source addresses and ports and delivered to different sockets.",
     "connect": "Both rules read fields from the transport header, so the next step is the header itself, starting with the simpler one, UDP."
    },
    {
     "heading": "UDP: bare bones, and why it exists",
     "define": "UDP is a **no-frills, bare-bones** Internet transport protocol offering **best-effort service**: segments may be lost or delivered out of order to the application. It is **connectionless**, with no handshaking between sender and receiver, and each UDP segment is handled independently of the others.",
     "explain": "The slide's answer to \"why is there a UDP?\" is a list of what is saved: no connection establishment, which can add an RTT of delay; simplicity, with no connection state at sender or receiver; a small header size; and no congestion control, so UDP can send as fast as it likes and still functions when the network is congested.",
     "example": "UDP is used by streaming multimedia, which is loss tolerant and rate sensitive, by DNS, by SNMP and by HTTP/3. If reliable transfer is needed over UDP, the application has to add reliability and congestion control itself, which is exactly what HTTP/3 does.",
     "connect": "Everything UDP offers is in its 8-byte header, which is the next figure."
    },
    {
     "heading": "The UDP segment and its checksum",
     "define": "A UDP segment has a **source port**, a **destination port**, a **length** (in bytes, including the header) and a **checksum**, followed by the application data. The **checksum** detects flipped bits: the sender treats the segment contents, including header fields and IP addresses, as a sequence of 16-bit integers, adds them with one's complement sum, and puts the result in the checksum field; the receiver computes the same sum and compares.",
     "explain": "The addition is one's complement, so a carry out of the most significant bit wraps around and is added back in. The slide's example adds `1110011001100110` and `1101010101010101`: the raw sum wraps around, giving `1011101110111100`, and the checksum is its complement, `0100010001000011`.",
     "example": "The next slide shows the weakness: flip bits so that one number goes from 5 to 4 and another from 4 to 5, and the sum, and therefore the checksum, is unchanged. Two errors that cancel each other are invisible to this check.",
     "connect": "That is the whole of UDP's error handling, and it is why reliability has to be built above it, which is the long middle of this lecture.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The UDP segment: four 16-bit header fields and the application data.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 35",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-02.png\" alt=\"The UDP segment format: a 32-bit row with source port and destination port, a second row with length and checksum, and the application data below, with labels for the length field and the payload\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "note",
       "title": "The checksum is weak protection",
       "text": "The slides show two different sets of numbers producing the same checksum, so a pair of bit flips can pass undetected. The checksum catches many errors, not all of them.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 39"
      }
     ]
    },
    {
     "heading": "Principles of reliable data transfer",
     "define": "Reliable data transfer is implemented by a protocol on each side: the **sender side** takes data through `rdt_send()` and hands packets to the unreliable channel through `udt_send()`, and the **receiver side** takes packets from the channel through `rdt_rcv()` and delivers data upward through `deliver_data()`. The complexity of the protocol depends strongly on the characteristics of the unreliable channel: does it lose, corrupt or reorder data?",
     "explain": "The key difficulty is stated plainly on the slides: sender and receiver do not know the state of each other, for example whether a message was received, unless they communicate it with a message. Every mechanism in the rest of this lecture exists to communicate that state cheaply. The protocols are written as **finite state machines**: an event causes a transition, actions are taken on the transition, and the state determines what happens next.",
     "example": "The simplest case, **rdt1.0**, assumes a perfectly reliable channel with no bit errors and no loss. The sender just makes a packet and sends it, and the receiver just extracts the data and delivers it. There is nothing to recover from, so there is nothing to do.",
     "connect": "Once the channel can corrupt bits, the protocol needs feedback, and that is rdt2.0."
    },
    {
     "heading": "rdt2.0: ACKs, NAKs and a fatal flaw",
     "define": "In **rdt2.0** the channel may flip bits, so packets carry a checksum. The receiver replies with an **ACK** (positive acknowledgement) when a packet arrives correctly and a **NAK** (negative acknowledgement) when it is corrupted, and the sender retransmits on a NAK. The protocol is **stop-and-wait**: the sender sends one packet and then waits for the receiver's response.",
     "explain": "The flaw is that the ACK or NAK itself can be corrupted. If the sender receives a garbled acknowledgement it does not know what happened at the receiver, and it cannot simply retransmit, because that may duplicate a packet the receiver already delivered.",
     "example": "The slides ask how humans recover from errors in conversation, and the answer is the same shape: you say \"what?\" (a NAK) or \"ok\" (an ACK). If you did not hear the reply, you repeat yourself, which is exactly the duplication problem.",
     "connect": "The fix is a sequence number, which turns an ambiguous duplicate into a recognisable one."
    },
    {
     "heading": "rdt2.1 and rdt2.2: sequence numbers and going NAK-free",
     "define": "**rdt2.1** adds a **sequence number** to each packet and to each acknowledgement, and the receiver discards duplicates. Two sequence numbers, 0 and 1, are enough, because with stop-and-wait there is only ever one packet in flight. **rdt2.2** reaches the same functionality with **ACKs only**: instead of a NAK the receiver sends an ACK for the last packet received correctly, including its sequence number, and a duplicate ACK at the sender produces the same action as a NAK, a retransmission.",
     "explain": "The state doubles in rdt2.1 because the sender must remember whether the packet it is waiting for should carry sequence number 0 or 1, and the receiver must remember which sequence number it expects. The receiver still cannot know whether its last ACK arrived, which is why the sender may retransmit a packet the receiver has already accepted, and why the sequence number has to be checked on arrival.",
     "example": "The sender sends packet 0, the ACK is corrupted, so it resends packet 0. The receiver sees sequence number 0 again, recognises it as a duplicate, discards it, and re-sends ACK 0. Nothing is delivered twice.",
     "connect": "TCP uses exactly the NAK-free approach: it acknowledges the next byte expected and never sends a NAK."
    },
    {
     "heading": "rdt3.0: channels that also lose packets",
     "define": "**rdt3.0** assumes the channel can lose packets as well as corrupt them. The sender waits a **reasonable amount of time** for an ACK and **retransmits if no ACK arrives** before a timeout. If the packet or the ACK was merely delayed rather than lost, the retransmission is a duplicate, which the sequence numbers already handle.",
     "explain": "A timer is the only way to notice a loss, because silence is ambiguous: the packet may have been lost, the ACK may have been lost, or both may simply be slow. The cost of a timeout is that it must be long enough not to fire prematurely, which means it is also too long when a packet really is lost.",
     "example": "The slides run four scenarios: no loss, packet loss, ACK loss, and premature timeout with a delayed ACK. In the ACK-loss case the sender times out and resends, and the receiver detects the duplicate and re-acknowledges it. In the premature-timeout case the sender resends a packet that was merely slow, and the receiver again detects the duplicate.",
     "connect": "rdt3.0 is correct but slow, and the next two sections show why, and what to do about it.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The rdt3.0 sender: two states per sequence number, with a timer running for the outstanding packet.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 64",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-03.png\" alt=\"The rdt3.0 sender finite state machine, with four states, rdt_send from above, rdt_rcv from below, and timeout events that restart the timer and retransmit\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "rdt3.0 in action: with no loss, and with a lost packet recovered by a timeout.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 65",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-04.png\" alt=\"Two rdt3.0 timelines: no loss, where pkt0 and pkt1 are each sent and acknowledged once, and packet loss, where pkt1 is lost and resent after a timeout\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Stop-and-wait performance and pipelining",
     "define": "**Utilization** is the fraction of time the sender is busy sending. On a 1 Gbps link with a 15 ms propagation delay and 8000-bit packets, the transmission time is L/R = 8000/10^9 = 8 microseconds, but the sender must wait a full round trip before sending again, so utilization is about 0.008/30.008, roughly 0.027 percent.",
     "explain": "The arithmetic is brutal: the protocol is correct, but it leaves the link idle for almost all of the time. The slides' conclusion is that rdt3.0's performance \"stinks\" and that the protocol, not the infrastructure, is the limit. **Pipelining** fixes it: the sender is allowed multiple packets in flight, which requires a larger range of sequence numbers and buffering at the sender or receiver. Three-packet pipelining increases utilization by a factor of three.",
     "example": "On the same link, sending three packets back to back before waiting fills three times as much of the round trip with useful transmission.",
     "connect": "The two standard ways of doing pipelining reliably are Go-Back-N and Selective Repeat.",
     "blocks": [
      {
       "type": "formula",
       "formula": "U = (L / R) / (RTT + L / R)",
       "title": "Stop-and-wait utilization",
       "symbols": [
        {
         "symbol": "L",
         "meaning": "Packet length in bits."
        },
        {
         "symbol": "R",
         "meaning": "Link rate in bits per second."
        },
        {
         "symbol": "RTT",
         "meaning": "Round-trip time between sender and receiver."
        },
        {
         "symbol": "U",
         "meaning": "Fraction of time the sender is busy sending."
        }
       ],
       "measures": "How much of the link's capacity a stop-and-wait sender actually uses.",
       "when": "Whenever one packet must be acknowledged before the next is sent.",
       "example": {
        "steps": [
         {
          "text": "Transmission time for 8000 bits at 1 Gbps.",
          "math": "L/R = 8000 / 10^9 = 8 µs"
         },
         {
          "text": "Add the round trip: 30 ms is 30 000 µs.",
          "math": "RTT + L/R = 30 000 + 8 µs"
         },
         {
          "text": "Divide.",
          "math": "U = 8 / 30 008 = 0.00027"
         }
        ],
        "result": "U = 0.027 percent"
       },
       "source": "lecture",
       "sourceNote": "Chapter 3, slides 67 to 69"
      }
     ]
    },
    {
     "heading": "Go-Back-N",
     "define": "In **Go-Back-N** the sender keeps a **window** of up to N consecutive transmitted but unacknowledged packets, with a k-bit sequence number in the packet header. Acknowledgements are **cumulative**: ACK(n) acknowledges all packets up to and including sequence number n, and on receiving ACK(n) the sender moves the window forward to begin at n+1. There is **one timer, for the oldest in-flight packet**, and on timeout(n) the sender retransmits packet n and all higher sequence numbers in the window.",
     "explain": "The receiver is deliberately simple: it sends an ACK for the correctly received packet with the highest in-order sequence number, so it may generate duplicate ACKs, and it needs to remember only rcv_base. On an out-of-order packet it can either discard it or buffer it, an implementation decision, and it re-acknowledges the highest in-order packet either way.",
     "example": "The slides' trace with N = 4: pkt2 is lost, so pkts 3, 4 and 5 arrive out of order and are discarded, and each one triggers a duplicate ACK 1. When the timer for pkt2 fires, the sender resends 2, 3, 4 and 5, which is where the name comes from: it goes back N.",
     "connect": "Go-Back-N wastes bandwidth on packets the receiver already saw. Selective Repeat avoids that at the cost of more state."
    },
    {
     "heading": "Selective Repeat and its dilemma",
     "define": "**Selective Repeat** acknowledges each correctly received packet individually, buffers packets as needed for in-order delivery, keeps a timer for each unacknowledged packet, and retransmits only the packet whose timer expired, within a window of N consecutive sequence numbers.",
     "explain": "The receiver's rules are what make it selective: a packet in the window is acknowledged and buffered if out of order, or delivered if in order, together with any buffered packets that are now in order; a packet in the previous window is acknowledged again; anything else is ignored. The sender marks packets acknowledged and advances the base when the smallest unacknowledged packet is acknowledged.",
     "example": "The slide's trace with N = 4: pkt2 is lost but 3, 4 and 5 are buffered and individually acknowledged. When pkt2 finally arrives, the receiver delivers 2, 3, 4 and 5 together and sends ACK 2. The question on the slide is what happens when ACK 2 arrives: the sender advances its window past 2, 3, 4 and 5 at once.",
     "connect": "Selective Repeat has a subtle failure that Go-Back-N does not, and it is about the relationship between the sequence number space and the window size.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Selective Repeat in action: only the lost packet is resent, the rest are buffered.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 78",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-05.png\" alt=\"The Selective Repeat timeline with a window of four: pkt2 is lost, pkts 3, 4 and 5 are buffered and acknowledged, pkt2 is resent after a timeout, and then pkts 2 to 5 are delivered together\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "TCP overview and segment structure",
     "define": "TCP is **point-to-point** (one sender, one receiver), provides a **reliable, in-order byte stream** with no message boundaries, is **full duplex** (bi-directional data flow in the same connection), is **flow controlled** so the sender will not overwhelm the receiver, uses **cumulative ACKs**, **pipelines** with a window set by congestion and flow control, and is **connection-oriented**, with a handshake that initialises sender and receiver state before data flows. **MSS** is the maximum segment size.",
     "explain": "The header carries the fields that implement all of this: source and destination port, **sequence number** (the byte-stream number of the first data byte in the segment, counting bytes and not segments), **acknowledgement number** (the sequence number of the next byte expected, since ACKs are cumulative), a header length, a receive window for flow control, a checksum, an urgent pointer, options, and flags including ACK, RST, SYN and FIN for connection management, plus C and E bits for congestion notification.",
     "example": "The RFCs listed on the slide, 793, 1122, 2018, 5681 and 7323, are the original specification plus the updates for congestion control and later extensions.",
     "connect": "The sequence and acknowledgement numbers are the heart of TCP's reliability, so they get their own section.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The TCP segment header, with the fields the rest of the lecture uses.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 83",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-06.png\" alt=\"The TCP segment structure: a 32-bit grid with source and destination ports, sequence number, acknowledgement number, header length and flags, receive window, checksum and urgent pointer, then options and application data, with labels for the sequence number, the acknowledgement number and the receive window\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "TCP sequence numbers, ACKs and timeout",
     "define": "The **sequence number** of a segment is the byte-stream number of its first data byte. The **acknowledgement number** is the sequence number of the next byte the receiver expects, which makes acknowledgements cumulative. The receiver's handling of out-of-order segments is not specified: the slides' answer is that the TCP spec does not say, and it is up to the implementor.",
     "explain": "Because the numbering counts bytes, not segments, a host that sends 8 bytes starting at byte 92 and then 20 bytes starting at byte 100 is acknowledged with ACK 100 and then ACK 120. If an ACK is lost, the next cumulative ACK covers it. If a timeout fires prematurely, the retransmission is detected as a duplicate.",
     "example": "The slides' telnet scenario: Host A sends `Seq=42, ACK=79, data='C'`, Host B acknowledges receipt with `Seq=79, ACK=43, data='C'` (echoing the character), and Host A acknowledges the echo with `Seq=43, ACK=80`.",
     "connect": "A timeout needs a value, and setting it requires an estimate of the round-trip time, which is the next mechanism.",
     "blocks": [
      {
       "type": "figure",
       "caption": "TCP retransmission scenarios: lost ACKs, premature timeouts, and cumulative acknowledgements.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 91",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-07.png\" alt=\"Four TCP retransmission scenarios drawn as timelines between Host A and Host B: a lost ACK, a premature timeout, a cumulative ACK covering an earlier lost ACK, and a second premature timeout\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Estimating RTT and setting the timeout",
     "define": "**SampleRTT** is the measured time from a segment's transmission until its acknowledgement, ignoring retransmissions. Because SampleRTT varies, TCP keeps an **EstimatedRTT** as an exponential weighted moving average: EstimatedRTT = (1 - alpha) times EstimatedRTT + alpha times SampleRTT, with alpha typically 0.125. The timeout interval is EstimatedRTT plus a safety margin of four times **DevRTT**, where DevRTT is itself an EWMA of the deviation of SampleRTT from EstimatedRTT, with beta typically 0.25.",
     "explain": "The weighting makes the influence of past samples decrease exponentially fast, so the estimate follows the path without jumping at every sample. The safety margin grows with the variation: a path with wildly varying RTT gets a larger margin, so TCP does not retransmit prematurely.",
     "example": "If EstimatedRTT is 100 ms and DevRTT is 10 ms, the timeout interval is 100 + 4 times 10 = 140 ms.",
     "connect": "With an estimate in hand, the sender's behaviour can be stated as a set of events: data from above, a timeout, and an ACK.",
     "blocks": [
      {
       "type": "formula",
       "formula": "TimeoutInterval = EstimatedRTT + 4 · DevRTT",
       "title": "TCP timeout interval",
       "symbols": [
        {
         "symbol": "EstimatedRTT",
         "meaning": "Exponential weighted moving average of SampleRTT, with alpha = 0.125."
        },
        {
         "symbol": "DevRTT",
         "meaning": "EWMA of |SampleRTT - EstimatedRTT|, with beta = 0.25."
        },
        {
         "symbol": "TimeoutInterval",
         "meaning": "How long the sender waits for an ACK before retransmitting."
        }
       ],
       "measures": "The retransmission timeout TCP uses for the oldest unacknowledged segment.",
       "when": "Whenever a timer is started or restarted for an unacknowledged segment.",
       "example": {
        "steps": [
         {
          "text": "Take EstimatedRTT = 100 ms and DevRTT = 10 ms.",
          "math": "EstimatedRTT = 100 ms, DevRTT = 10 ms"
         },
         {
          "text": "Add four deviations as the safety margin.",
          "math": "100 + 4 x 10 = 140 ms"
         }
        ],
        "result": "TimeoutInterval = 140 ms"
       },
       "source": "lecture",
       "sourceNote": "Chapter 3, slides 86 to 88"
      }
     ]
    },
    {
     "heading": "The TCP sender and fast retransmit",
     "define": "The TCP sender reacts to three events. **Data from the application**: create a segment with the sequence number of its first data byte, and start a timer if one is not already running (the timer is thought of as belonging to the oldest unacknowledged segment, with interval TimeoutInterval). **Timeout**: retransmit the segment that caused the timeout and restart the timer. **ACK received**: if the ACK acknowledges previously unacknowledged data, update what is known to be acknowledged, and start a timer if unacknowledged segments remain. **Fast retransmit** adds a fourth trigger: if the sender receives three additional ACKs for the same data (triple duplicate ACKs), it resends the unacknowledged segment with the smallest sequence number without waiting for the timer.",
     "explain": "Three duplicate ACKs mean three later segments arrived while one was missing, so the missing segment was probably lost rather than delayed. Waiting for the full timeout would leave a hole in the stream for no reason.",
     "example": "The slide's scenario: Seq=100 with 20 bytes is lost, and the receiver keeps sending ACK 100 for each later segment. On the third duplicate the sender resends the missing segment immediately.",
     "connect": "All of this assumes the sender may send more data, and how much it may send is limited by two separate controls: flow control and congestion control."
    },
    {
     "heading": "TCP flow control",
     "define": "**Flow control** matches the sender's rate to the receiver's ability to process data. The TCP receiver advertises the free buffer space in the **rwnd** field of the TCP header; the sender limits the amount of unacknowledged in-flight data to the received rwnd, which guarantees the receive buffer will not overflow.",
     "explain": "The problem it solves is stated as a question on the slides: what happens if the network layer delivers data faster than the application removes it from the socket buffer? The buffer fills, and without flow control the next segment would be dropped even though the network delivered it correctly. The receiver's buffer size, RcvBuffer, is set via socket options, typically 4096 bytes by default, and many operating systems adjust it automatically.",
     "example": "A receiver with a 4096-byte buffer holding 3000 bytes advertises rwnd = 1096, and the sender keeps at most 1096 unacknowledged bytes in flight.",
     "connect": "Flow control protects one receiver from one sender. Congestion control protects the network from all senders, which is the last third of the lecture.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The receive buffer: rwnd is the free space the receiver advertises to the sender.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 99",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-08.png\" alt=\"The TCP receiver's buffer drawn as a box: RcvBuffer with buffered data in the upper part and free buffer space below, rwnd measuring the free space, and an arrow to the application process\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "TCP connection management",
     "define": "Before exchanging data, sender and receiver **handshake**: they agree to establish the connection, each knowing the other is willing, and they agree on connection parameters such as the starting sequence numbers. The **three-way handshake** is: the client sends a **SYN** segment with a chosen initial sequence number x (SYNbit = 1, Seq = x); the server replies with a **SYNACK**, its own initial sequence number y and ACKnum = x+1 (SYNbit = 1, ACKbit = 1); the client sends an ACK with ACKnum = y+1, and this segment may already carry client-to-server data. **Closing** is symmetric: each side sends a segment with FIN = 1, and each FIN is acknowledged, and a FIN can be combined with an ACK.",
     "explain": "The slides first show why two messages are not enough. With variable delays, retransmitted messages and reordering, a two-way handshake can leave a half-open connection, with the server holding state for a client that has gone, or can allow duplicate data to be accepted. The third message exists so that both sides know the other's initial sequence number has been received, and each side learns that the other is live.",
     "example": "The states on the slide: the client moves from LISTEN through SYNSENT to ESTAB on receiving SYNACK(x), and the server moves from LISTEN through SYN RCVD to ESTAB on receiving ACK(y).",
     "connect": "With the connection established and data flowing, the only thing left is how TCP decides its sending rate, which is congestion control.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The three-way handshake and the states each side passes through.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 106",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-09.png\" alt=\"The TCP three-way handshake as a timeline between client and server: SYN with Seq=x, SYNACK with Seq=y and ACKnum=x+1, then ACK with ACKnum=y+1, with the client states LISTEN, SYNSENT and ESTAB and the server states LISTEN, SYN RCVD and ESTAB\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Congestion: principles and costs",
     "define": "**Congestion** is informally \"too many sources sending too much data too fast for the network to handle\". Its manifestations are **long delays** from queueing in router buffers and **packet loss** from buffer overflow at routers. It is different from flow control: congestion control is about too many senders sending too fast, flow control is about one sender being too fast for one receiver.",
     "explain": "The slides build the cost in three scenarios. With one router and infinite buffers, delay grows as the arrival rate approaches capacity, but throughput still reaches R/2 per connection. With finite buffers and retransmissions, throughput falls below capacity because of wasted capacity on retransmissions, and unneeded duplicates waste more. With four senders and multi-hop paths, a packet dropped downstream wastes all the upstream transmission and buffering it already consumed.",
     "example": "The third scenario's answer on the slide: as the second flow's rate increases, all its arriving packets at the upper queue are dropped and its throughput goes to zero, while the first flow keeps the capacity.",
     "connect": "Those costs are what congestion control exists to limit, and there are two families of approach.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Cost",
        "Where it comes from"
       ],
       "rows": [
        [
         "Long delay",
         "queueing in router buffers as arrival rate approaches capacity"
        ],
        [
         "Packet loss",
         "buffer overflow at routers"
        ],
        [
         "Retransmission work",
         "the same data carried more than once for one delivery"
        ],
        [
         "Unneeded duplicates",
         "premature timeouts resending data that was not lost"
        ],
        [
         "Wasted upstream capacity",
         "a packet dropped downstream has already used capacity and buffers"
        ]
       ],
       "caption": "The costs of congestion the slides identify, in order.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slides 111 to 120"
      }
     ]
    },
    {
     "heading": "Approaches to congestion control, and TCP AIMD",
     "define": "**End-end congestion control** gives no explicit feedback from the network: congestion is inferred from observed loss or delay, and this is the approach TCP takes. **Network-assisted congestion control** has routers provide direct feedback to sending and receiving hosts, either indicating the congestion level or explicitly setting a sending rate, as in TCP ECN, ATM and DECbit.",
     "explain": "TCP's own approach is **AIMD**: senders increase their sending rate until packet loss occurs, then decrease on the loss event. The increase is **additive**, one maximum segment size every RTT until loss is detected, and the decrease is **multiplicative**, cutting the rate in half at each loss event. The resulting sawtooth is the slides' picture of probing for bandwidth.",
     "example": "The detail the slides give: cut in half when loss is detected by triple duplicate ACK (TCP Reno), and cut to 1 MSS when loss is detected by timeout (TCP Tahoe). AIMD, a distributed asynchronous algorithm, has been shown to optimise congested flow rates network-wide and to have desirable stability properties.",
     "connect": "AIMD describes the steady state. How a connection gets there, and what it does after a timeout, is the state machine of slow start and congestion avoidance.",
     "blocks": [
      {
       "type": "figure",
       "caption": "AIMD: additive increase, multiplicative decrease, and the sawtooth it produces.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 124",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-10.png\" alt=\"The AIMD sawtooth: sending rate rising linearly and dropping sharply at each loss event, with the Additive Increase and Multiplicative Decrease annotations\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "TCP slow start, congestion avoidance and CUBIC",
     "define": "**Slow start**: when a connection begins, cwnd = 1 MSS and doubles every RTT until the first loss event, which is exponential growth. **Congestion avoidance** takes over when cwnd reaches **ssthresh**, which is set to half of the cwnd value just before the loss event; from then on the increase is linear. The TCP sender limits transmission so that LastByteSent minus LastByteAcked is at most cwnd, which gives a rough rate of cwnd/RTT bytes per second.",
     "explain": "The state machine on the slide's summary page ties the events together: a new ACK adds MSS times MSS/cwnd to cwnd (linear), a duplicate ACK increments a counter, three duplicate ACKs set ssthresh to cwnd/2 and cwnd to ssthresh + 3 and retransmit, and a timeout sets ssthresh to cwnd/2 and cwnd to 1 MSS.",
     "example": "The graph on the slide: cwnd grows exponentially from 1 to 8 segments (ssthresh), then linearly, and at the loss marked X it drops. **TCP CUBIC** changes the shape: after a loss it ramps back toward the previous maximum Wmax faster, then approaches it more slowly, with the increase a function of the cube of the distance from the time K at which the window would reach Wmax. CUBIC is the default in Linux and the most popular TCP for web servers.",
     "connect": "Increasing the sending rate until loss is exactly what makes TCP fill the bottleneck link, which the next slide explains and the delay-based approaches try to avoid.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Slow start to congestion avoidance: exponential until ssthresh, then linear.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 128",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-11.png\" alt=\"A graph of congestion window in segments against transmission round: exponential growth from 1 to 8 segments at ssthresh, then linear growth to 12, with a loss marked X\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "The bottleneck link, delay-based control and ECN",
     "define": "TCP increases its sending rate until packet loss occurs at some router's output, the **bottleneck link**, which is almost always busy and whose queue almost never empties. **Delay-based congestion control** uses the minimum observed RTT, RTTmin, as the uncongested baseline: if the measured throughput is very close to cwnd/RTTmin the path is not congested and cwnd is increased linearly, and if it is far below, cwnd is reduced. **Explicit congestion notification (ECN)** uses two bits in the IP header's ToS field, marked by a router, carried to the destination, which then sets the ECE bit on the ACK to notify the sender.",
     "explain": "The insight behind delay-based control is that once the bottleneck is saturated, increasing the sending rate no longer increases end-to-end throughput; it only increases measured RTT, because the extra data sits in a queue. The goal is to keep the pipe just full but not fuller. ECN is network-assisted control in practice, and it involves both IP, for the marking, and TCP, for the C and E bits.",
     "example": "BBR, deployed on Google's internal backbone, is a delay-based approach; it avoids inducing loss to discover capacity.",
     "connect": "With every connection probing for bandwidth, the natural question is whether they end up sharing fairly."
    },
    {
     "heading": "TCP fairness",
     "define": "The fairness goal: if K TCP sessions share the same bottleneck link of bandwidth R, each should have an average rate of R/K. With two competing sessions, additive increase gives each a slope of 1 and multiplicative decrease reduces throughput proportionally, which drives the two rates toward the equal share line.",
     "explain": "The slides' answer to \"is TCP fair?\" is yes, under idealized assumptions: the same RTT for both sessions, and a fixed number of sessions, all in congestion avoidance. The assumptions matter. Applications can open multiple parallel TCP connections, so a browser with nine existing connections that opens one more gets a tenth of the link, while an application that opens eleven gets half. And multimedia applications that use UDP do not run congestion control at all: the slides note there is no \"Internet police\" policing its use.",
     "example": "On a link of rate R with nine existing connections, a new application asking for one TCP gets about R/10, while one asking for eleven TCPs gets about R/2.",
     "connect": "That is the last of TCP's mechanisms. The lecture closes with the protocols that are replacing parts of it."
    },
    {
     "heading": "Evolving transport: QUIC",
     "define": "**QUIC** is an application-layer protocol on top of UDP that increases the performance of HTTP. It adopts the approaches of this chapter for connection establishment, error control and congestion control: reliability, congestion control, authentication and encryption state are established in **one RTT**, and multiple application-level **streams** are multiplexed over a single QUIC connection with separate reliable data transfer and security but common congestion control.",
     "explain": "The comparison on the slides is about handshakes. HTTP over TCP needs a TCP handshake for transport, then a TLS handshake for security, two serial handshakes before data. QUIC does both in one handshake, and its streams avoid head-of-line blocking because a loss on one stream does not stall the others. The slides also list why TCP keeps being re-flavoured: long fat pipes, wireless loss, long-delay links and data-centre latency each break one of TCP's assumptions.",
     "example": "The QUIC specification is quoted on the slides: readers familiar with TCP's loss detection and congestion control will find algorithms here that parallel well-known TCP ones.",
     "connect": "This closes the chapter: the principles built up here, multiplexing, reliability, flow control and congestion control, are the vocabulary the network layer chapters assume.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Two serial handshakes for HTTP over TCP, one for QUIC.",
       "source": "lecture",
       "sourceNote": "Chapter 3, slide 144",
       "html": "<img src=\"assets/computer-networks/lecture-03/fig-12.png\" alt=\"Two handshake timelines: HTTP over TCP with a TCP handshake followed by a TLS handshake then data, and QUIC with a single handshake then data\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "Segment",
     "definition": "The transport layer's unit: application data plus a transport header."
    },
    {
     "term": "Multiplexing",
     "definition": "The sender collecting data from several sockets and adding a header that identifies the socket."
    },
    {
     "term": "Demultiplexing",
     "definition": "The receiver using header fields to deliver a segment to the right socket."
    },
    {
     "term": "4-tuple",
     "definition": "Source IP, source port, destination IP, destination port: the identity of a TCP socket."
    },
    {
     "term": "Checksum",
     "definition": "A one's complement sum of the segment's 16-bit words, used to detect flipped bits."
    },
    {
     "term": "rdt",
     "definition": "Reliable data transfer: the family of protocols built up in the lecture, rdt1.0 to rdt3.0."
    },
    {
     "term": "ACK / NAK",
     "definition": "Positive and negative acknowledgements from receiver to sender."
    },
    {
     "term": "Stop-and-wait",
     "definition": "A protocol that sends one packet and waits for its acknowledgement before sending the next."
    },
    {
     "term": "Sequence number",
     "definition": "A number carried in each packet so duplicates can be detected and order restored."
    },
    {
     "term": "Utilization",
     "definition": "The fraction of time the sender is busy sending."
    },
    {
     "term": "Pipelining",
     "definition": "Allowing multiple packets in flight, which raises utilization above stop-and-wait."
    },
    {
     "term": "Cumulative ACK",
     "definition": "An acknowledgement that covers all data up to and including a given sequence number."
    },
    {
     "term": "Window",
     "definition": "The range of consecutive sequence numbers a sender may have in flight."
    },
    {
     "term": "Go-Back-N",
     "definition": "Pipelining with cumulative ACKs and one timer, where a timeout resends the lost packet and everything after it."
    },
    {
     "term": "Selective Repeat",
     "definition": "Pipelining with individual ACKs, per-packet timers and buffering, where only the lost packet is resent."
    },
    {
     "term": "MSS",
     "definition": "Maximum segment size: the largest amount of application data in one TCP segment."
    },
    {
     "term": "rwnd",
     "definition": "The receive window a TCP receiver advertises, the free space in its buffer."
    },
    {
     "term": "EstimatedRTT / DevRTT",
     "definition": "The smoothed round-trip estimate and its variation, used to set the timeout interval."
    },
    {
     "term": "Fast retransmit",
     "definition": "Resending a segment after three duplicate ACKs, without waiting for a timeout."
    },
    {
     "term": "cwnd",
     "definition": "The congestion window, the sender's limit on unacknowledged data set by congestion control."
    },
    {
     "term": "AIMD",
     "definition": "Additive increase, multiplicative decrease: the sawtooth TCP uses to probe for bandwidth."
    },
    {
     "term": "ssthresh",
     "definition": "The threshold at which slow start switches to linear congestion avoidance."
    },
    {
     "term": "ECN",
     "definition": "Explicit congestion notification: routers mark congestion in the IP header and the receiver relays it in the ACK."
    },
    {
     "term": "QUIC",
     "definition": "An application-layer transport over UDP with one-RTT setup and independent streams."
    }
   ],
   "oral": [
    {
     "concept": "What does the transport layer add on top of the network layer?",
     "answer": "The network layer delivers between hosts; the transport layer delivers between processes. It does that by multiplexing data from several sockets into segments with port numbers, and demultiplexing at the receiver to the right socket. On top of that it can add services the network layer does not have: reliability and in-order delivery, flow control, congestion control and connection setup in TCP, or almost nothing in UDP. The transport layer relies on the network layer's service and can enhance it, but it cannot create bandwidth or delay guarantees the network does not offer."
    },
    {
     "concept": "How does UDP demultiplexing differ from TCP demultiplexing?",
     "answer": "UDP demultiplexes using the destination port number only, so datagrams with the same destination port but different sources all go to the same socket. TCP identifies a socket by the 4-tuple of source IP address, source port, destination IP address and destination port, and demultiplexes using all four values. That is why a server can have many simultaneous TCP sockets on the same port, one per client, while a UDP socket receives from everyone."
    },
    {
     "concept": "Explain the progression from rdt2.0 to rdt3.0.",
     "answer": "rdt2.0 assumes a channel that can corrupt bits: it adds a checksum and uses ACKs and NAKs with stop-and-wait, but it has a fatal flaw, because a corrupted ACK or NAK leaves the sender unable to tell what happened. rdt2.1 fixes that with a sequence number of 0 or 1 and duplicate detection, at the cost of twice as many states. rdt2.2 reaches the same result with ACKs only, acknowledging the sequence number of the packet received, so a duplicate ACK acts like a NAK. rdt3.0 then adds loss to the channel and introduces a timer: the sender retransmits if no ACK arrives in a reasonable time, and the sequence numbers handle the duplicates a premature timeout creates."
    },
    {
     "concept": "Why is stop-and-wait slow, and how does pipelining fix it?",
     "answer": "Because the sender waits a full round trip after every single packet. On a 1 Gbps link with 15 ms propagation and 8000-bit packets the transmission time is only 8 microseconds, but the sender waits about 30 milliseconds for the ACK, so utilization is about 0.027 percent. Pipelining lets the sender have multiple packets in flight, so the round trip is filled with useful transmissions instead of idle time. Three packets in flight increase utilization by a factor of three, and the cost is a larger sequence number space and buffering."
    },
    {
     "concept": "Compare Go-Back-N and Selective Repeat.",
     "answer": "Both use a window of N consecutive sequence numbers and both pipeline. Go-Back-N uses cumulative ACKs and a single timer for the oldest in-flight packet, and on a timeout it retransmits that packet and every higher one in the window; the receiver discards or buffers out-of-order packets but only acknowledges the highest in-order one. Selective Repeat acknowledges each packet individually, keeps a timer per packet and buffers out-of-order packets, so a timeout resends only the missing packet. Selective Repeat saves bandwidth but needs more state, and it requires the sequence number space to be larger than the window, otherwise a retransmitted packet can be mistaken for a new one."
    },
    {
     "concept": "How does TCP decide how fast to send?",
     "answer": "Two separate controls limit the sender. Flow control uses the receiver's advertised rwnd, the free space in its buffer, so the sender never overflows the receiver. Congestion control uses cwnd, which the sender adjusts from observed loss: it starts in slow start with cwnd = 1 MSS and doubles every RTT until ssthresh, then increases linearly, and on a loss event it cuts multiplicatively, halving on triple duplicate ACKs (Reno) or dropping to 1 MSS on timeout (Tahoe). The sender keeps at most cwnd bytes unacknowledged, which gives a rate of roughly cwnd over RTT."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: how did transport layer know to deliver message to Firefox browser process rather then Netflix process or Skype process?",
     "answer": "Because the transport header carries port numbers. The receiving host demultiplexes using the port numbers in the segment header, and for TCP it uses the whole 4-tuple of source and destination IP addresses and port numbers, so each connection is delivered to the socket of the process that owns it."
    },
    {
     "question": "How do humans recover from \"errors\" during conversation?",
     "answer": "The slides ask this on the rdt2.0 slide and answer it with the protocol that follows: by acknowledging. A human says \"what?\" when a message is garbled, which is a negative acknowledgement, and the speaker repeats it; a clear reply is a positive acknowledgement. rdt2.0 does the same with ACKs and NAKs."
    },
    {
     "question": "two seq. #s (0,1) will suffice. Why?",
     "answer": "Because the protocol is stop-and-wait: there is only ever one packet in flight, so the only thing the receiver must distinguish is whether an arriving packet is the one it expects or a duplicate of the previous one. Two sequence numbers are enough for that distinction; more would be needed only if more than one packet could be outstanding."
    },
    {
     "question": "Q: How do humans handle lost sender-to-receiver words in conversation?",
     "answer": "By waiting a reasonable amount of time and repeating themselves if no response comes. That is exactly the rdt3.0 approach: the sender starts a timer and retransmits if no ACK arrives before it expires."
    },
    {
     "question": "Q: what happens when ack2 arrives?",
     "answer": "The sender's window advances past the packets that ACK 2 covers. In the Selective Repeat trace, the sender had already recorded ACK 3 and ACK 4 arriving, and when ACK 2 arrives the window base moves forward past 2, 3, 4 and 5 at once."
    },
    {
     "question": "Q: what relationship is needed between sequence # size and window size to avoid problem in scenario (b)?",
     "answer": "The sequence number space must be larger than the window size, in fact at least twice the window size. The slide's example uses four sequence numbers (0 to 3) with a window of 3, and shows that a retransmitted packet 0 can then be accepted by the receiver as a new packet, because the receiver's view of the sequence numbers cannot distinguish the old packet 0 from a new one."
    },
    {
     "question": "Q: how receiver handles out-of-order segments",
     "answer": "The slide's answer is that the TCP spec doesn't say, and it is up to the implementor. The slides give the two possible behaviours: the receiver can discard out-of-order segments or buffer them."
    },
    {
     "question": "Q: will 2-way handshake always work in network?",
     "answer": "No. The slides give the reasons: variable delays, retransmitted messages because of loss, and message reordering, and the fact that neither side can see the other. The scenarios show a half-open connection, where the server keeps state for a client that has terminated, and a case where duplicate data is accepted. That is why TCP uses a three-way handshake."
    },
    {
     "question": "Q: What happens as arrival rate λin approaches R/2?",
     "answer": "The per-connection throughput approaches R/2, but the delay becomes large, because packets queue in the router's buffer as the arrival rate approaches capacity."
    },
    {
     "question": "Q: what happens as λin and λ'in increase?",
     "answer": "As the second flow's rate λ'in increases, all of its arriving packets at the upper queue are dropped, so its throughput goes to zero. That is the third cost of congestion: the upstream capacity and buffering already used for those packets is wasted."
    },
    {
     "question": "Q: when should the exponential increase switch to linear?",
     "answer": "When cwnd reaches one half of its value before the timeout, which is the value stored in ssthresh. On a loss event ssthresh is set to half of cwnd just before the loss event, and the exponential increase runs until cwnd reaches ssthresh, after which the increase is linear."
    },
    {
     "question": "Q: is TCP Fair?",
     "answer": "Yes, under idealized assumptions: the same RTT for the competing sessions, and a fixed number of sessions all in congestion avoidance. Additive increase gives each session a slope of 1 and multiplicative decrease cuts proportionally, which drives them toward the equal share. The slides also note where fairness breaks: applications can open parallel TCP connections, and UDP applications do not run congestion control at all."
    },
    {
     "question": "Q: What happens if network layer delivers data faster than application layer removes data from socket buffers?",
     "answer": "The socket buffer fills, and without flow control the next arriving segment would be dropped. TCP prevents that with flow control: the receiver advertises its free buffer space in rwnd, and the sender limits unacknowledged in-flight data to that value, which guarantees the receive buffer does not overflow."
    }
   ],
   "professorNote": "These are the questions printed on the slides, in their own wording, including the ones the slide answers in a box beside them. Where a slide asks and does not answer, the answer says so.",
   "needsChecking": [
    {
     "text": "This deck is a set of slide images with no text layer, so every label in this lecture was read from the rendered slides; where a diagram label was too small to read confidently it is described in general terms rather than quoted.",
     "where": "Whole deck"
    },
    {
     "text": "Slides 14 to 21 are an animation of demultiplexing with almost no text on the individual frames; only the frames that carry text are used here.",
     "where": "Chapter 3, slides 14 to 21"
    },
    {
     "text": "The TCP receiver ACK-generation table is printed as an image whose cells are not legible in the deck; the lecture therefore states the rule in words (cumulative ACK of the next byte expected) rather than reproducing the table.",
     "where": "Chapter 3, slide 90"
    },
    {
     "text": "The CUBIC slides print the page number as 3-13 twice, so the two slides cannot be told apart by footer; they are cited as slides 130 and 131 by position.",
     "where": "Chapter 3, slides 130 and 131"
    },
    {
     "text": "The ECN slide refers to an \"FCE bit\" set by the destination; the bit is the ECE bit in the TCP header (the slides' own TCP segment figure labels the field C, E). The lecture uses ECE.",
     "where": "Chapter 3, slide 136"
    },
    {
     "text": "The human three-way handshake slide contains a title and a picture but no text that explains the exchange, so it is not described in detail here.",
     "where": "Chapter 3, slide 107"
    }
   ],
   "recap": [
    "The transport layer delivers between processes; the network layer delivers between hosts.",
    "UDP demultiplexes on the destination port only; TCP uses the 4-tuple.",
    "UDP has an 8-byte header and a weak one's complement checksum.",
    "rdt2.0 adds ACK/NAK to stop-and-wait; a corrupted ACK is its fatal flaw.",
    "Sequence numbers fix duplicates; rdt2.2 removes the NAK; rdt3.0 adds timers for loss.",
    "Stop-and-wait uses about 0.027 percent of a 1 Gbps link; pipelining is the fix.",
    "Go-Back-N resends the lost packet and everything after it; Selective Repeat resends only the lost packet.",
    "TCP numbers bytes, acknowledges cumulatively, and sets its timeout from EstimatedRTT plus 4 DevRTT.",
    "Flow control uses rwnd; congestion control uses cwnd, AIMD and slow start with ssthresh.",
    "QUIC moves reliability, congestion control and security to one handshake over UDP."
   ]
  },
  {
   "title": "The Network Layer, Data Plane: Routers, IP, NAT and Generalized Forwarding",
   "summary": "What a router does with a datagram in nanoseconds: match a header, choose a port, queue, schedule, and the IP addressing that makes the match possible.",
   "bigPicture": "This lecture goes inside the router. It separates the data plane, the per-router job of moving a datagram from an input port to an output port, from the control plane, which decides the paths, and then takes the data plane apart: input ports and longest prefix matching, the switching fabric, the queues that form on both sides of it, and the scheduling that decides who goes next. The second half is IP itself, the datagram format, addressing and subnets, DHCP, NAT and IPv6, and it closes with the generalized match-plus-action forwarding that software-defined networks use, and with the architectural argument, the end-to-end principle, that explains why the Internet's middle is so simple.",
   "sections": [
    {
     "heading": "Network layer: services, data plane and control plane",
     "define": "The network layer transports a **segment from the sending host to the receiving host**: the sender encapsulates segments into **datagrams** and passes them to the link layer, and the receiver delivers the segments up to the transport layer. Network-layer protocols run in every Internet device, hosts and routers. Routers examine header fields in every IP datagram passing through, and move datagrams from input ports to output ports along the end-to-end path.",
     "explain": "The **data plane** is the local, per-router function: it determines how a datagram arriving on an input port is forwarded to an output port, using values in the packet header, and it works in nanoseconds. The **control plane** is the network-wide logic that determines how a datagram is routed among routers along the end-to-end path, and it works in milliseconds. Two approaches implement the control plane: traditional routing algorithms running inside each router, and software-defined networking, where a remote controller computes and installs the forwarding tables.",
     "example": "The slides' travel analogy: forwarding is getting through a single interchange, routing is planning the whole trip from source to destination.",
     "connect": "That split, local versus network-wide, is the frame for the whole chapter, and this lecture is the local half."
    },
    {
     "heading": "The network service model",
     "define": "A **service model** defines what the network promises for the \"channel\" carrying datagrams from sender to receiver. Possible services include guaranteed delivery, guaranteed delivery with less than 40 ms delay, in-order delivery, a guaranteed minimum bandwidth to a flow, and restrictions on changes in inter-packet spacing. The Internet's model is **best effort**: no guarantees on bandwidth, loss, order or timing.",
     "explain": "The table on the slides compares architectures: the Internet offers best effort with no bandwidth, loss, order or timing guarantees; ATM Constant Bit Rate guarantees a constant rate and yes to loss, order and timing; ATM Available Bit Rate guarantees a minimum but nothing else; Internet Intserv Guaranteed promises everything; Internet Diffserv marks everything as possible except timing.",
     "example": "A voice call over the Internet gets no timing guarantee at all, which is why the application adds its own buffering and why delay-based congestion control matters.",
     "connect": "The slides then defend best effort: its simplicity allowed the Internet to be widely deployed, bandwidth is provisioned well enough for most real-time applications most of the time, content is replicated close to users, and elastic services back off when congested.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Architecture",
        "Service model",
        "Bandwidth",
        "Loss",
        "Order",
        "Timing"
       ],
       "rows": [
        [
         "Internet",
         "best effort",
         "none",
         "no",
         "no",
         "no"
        ],
        [
         "ATM",
         "Constant Bit Rate",
         "constant rate",
         "yes",
         "yes",
         "yes"
        ],
        [
         "ATM",
         "Available Bit Rate",
         "guaranteed min",
         "no",
         "yes",
         "no"
        ],
        [
         "Internet",
         "Intserv Guaranteed",
         "yes",
         "yes",
         "yes",
         "yes"
        ],
        [
         "Internet",
         "Diffserv (RFC 2475)",
         "possible",
         "possibly",
         "possibly",
         "no"
        ]
       ],
       "caption": "The service models the slides compare, with the guarantees each one gives.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 11"
      }
     ]
    },
    {
     "heading": "Router architecture overview",
     "define": "A generic router has **input ports**, a **high-speed switching fabric**, **output ports**, and a **routing processor**. The routing processor and management run the control plane in software on a millisecond timescale; the input ports, fabric and output ports do the forwarding in hardware on a nanosecond timescale.",
     "explain": "The split of timescales explains the split of hardware. A forwarding decision has to be made for every packet at line rate, so it is done in dedicated hardware at the port; routing decisions happen when the topology changes, which is rare, so they can be software.",
     "example": "On a router with several 100 Gbps ports, a 1500-byte packet arrives every 120 nanoseconds per port, so there is no time to call software.",
     "connect": "The input port is where the decision actually happens, so it comes first.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The parts of a router and the timescale each part works on.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 14",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-01.png\" alt=\"Generic router architecture: input ports on the left, a high-speed switching fabric in the middle, output ports on the right, and a routing processor above, with the control plane in milliseconds and the data plane in nanoseconds\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Input port functions and destination-based forwarding",
     "define": "An input port does three things: **line termination** at the physical layer (bit-level reception), **link-layer protocol** processing (for example Ethernet), and **decentralized switching**, which uses header field values to look up the output port in the forwarding table held in the port's memory. This is the **match plus action** abstraction. **Destination-based forwarding** matches on the destination IP address only, which is the traditional form.",
     "explain": "The goal is to complete input port processing at line speed, so the lookup is done in hardware. If datagrams arrive faster than the fabric can take them, they queue at the input port, and input queues mean delay and loss from buffer overflow.",
     "example": "The slide's forwarding table maps destination address ranges to link interfaces: the range 11001000 00010111 00010000 00000000 through ...00000111 goes to interface 0, the next range to interface 3, the range 00011000 11111111 to 00011001 00000000 to interface 2, and everything else to interface 3.",
     "connect": "Those ranges do not divide up neatly, which is exactly the problem the next mechanism solves.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Destination-based forwarding: a table of address ranges and the link interface each one uses.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 18",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-02.png\" alt=\"A forwarding table with destination address ranges in binary and a link interface for each range, with four ranges and an otherwise entry\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Longest prefix matching",
     "define": "**Longest prefix matching** means that when looking for the forwarding table entry for a destination address, the router uses the **longest address prefix that matches** the destination address.",
     "explain": "It answers the question the previous slide leaves open: if ranges do not divide up neatly, you match on prefixes and prefer the most specific one. The entries can then be stored as prefixes rather than ranges, and the rule is unambiguous: the longest match wins, even if a shorter prefix also matches.",
     "example": "With entries for 11001000 00010111 00010 (interface 0), 11001000 00010111 00011000 (interface 1) and a default otherwise (interface 2), the address 11001000 00010111 00010110 10100001 matches only the first prefix, so it goes to interface 0; 11001000 00010111 00011000 10101010 matches both the first and the second, and the second is longer, so it goes to interface 1.",
     "connect": "The slides note the implementation: longest prefix matching is often done with **ternary content addressable memories**, which return an address in one clock cycle regardless of table size, with about a million entries in a Cisco Catalyst."
    },
    {
     "heading": "Switching fabrics",
     "define": "The **switching fabric** transfers a packet from an input link to the appropriate output link. The **switching rate** is the rate at which packets can be transferred from inputs to outputs, often measured as a multiple of the line rate; with N inputs, a switching rate of N times the line rate is desirable. The three major types are switching **via memory**, via a **bus**, and via an **interconnection network**.",
     "explain": "Switching via memory is the first generation: the packet is copied into the system's memory under CPU control, and speed is limited by memory bandwidth because there are two bus crossings per datagram. Switching via a bus shares one bus, so switching speed is limited by the bus bandwidth; a 32 Gbps bus, as in the Cisco 5600, is enough for access routers. Switching via an interconnection network uses a crossbar or a multistage switch built from smaller switches, fragmenting the datagram into fixed-length cells and reassembling it at the exit, and scales by using several switching planes in parallel, as in the Cisco CRS with eight planes and up to hundreds of Tbps.",
     "example": "A 3x3 crossbar can connect any input to any output at once, as long as no two inputs want the same output; a multistage switch gets the same effect from a network of smaller switches.",
     "connect": "Whatever the fabric, it can be slower than the ports around it, and that is where queues come from."
    },
    {
     "heading": "Input port queuing and head-of-line blocking",
     "define": "If the switch fabric is slower than the input ports combined, **queueing occurs at the input queues**, with queueing delay and loss from buffer overflow. **Head-of-the-line (HOL) blocking** is when a queued datagram at the front of the queue prevents others behind it from moving forward.",
     "explain": "The slide's figure shows it: two datagrams want the same output port, only one can be transferred, and the red packet at the head of its queue blocks the green packet behind it even though the green packet's output port is free. One packet time later the green packet is still stuck.",
     "example": "A switch whose fabric runs at half the aggregate input rate will build queues at the inputs whenever traffic is bursty, and a single slow destination then holds up traffic to every other destination behind it in the same queue.",
     "connect": "Queues also form on the output side, and the rules there are where scheduling enters.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Head-of-line blocking: the packet at the front of the queue holds up the ones behind it.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 30",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-03.png\" alt=\"Two router diagrams showing head-of-line blocking: at t, the red datagram at the head of an input queue is blocked by output port contention, and one packet time later the green datagram behind it is still blocked\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Output port queuing, buffering and buffer management",
     "define": "Buffering is required when datagrams arrive from the fabric faster than the output link's transmission rate. **Buffer management** decides which packet to drop when buffers are full, for example **tail drop** (drop the arriving packet) or **priority** (drop or remove on a priority basis), and **marking** signals congestion in the packet.",
     "explain": "How much buffering? The RFC 3439 rule of thumb is an average buffer equal to a typical RTT (say 250 ms) times the link capacity C, which for a 10 Gbps link is 2.5 Gbit. A more recent recommendation for N flows is RTT times C divided by the square root of N. But too much buffering increases delays, particularly in home routers: long RTTs hurt real-time applications and make TCP sluggish, which is why delay-based congestion control tries to keep the bottleneck link just full enough.",
     "example": "An output port with a 2.5 Gbit buffer absorbs a quarter second of a 10 Gbps link's traffic, which hides bursts but adds up to a quarter second of delay.",
     "connect": "When the buffer is full or the link is busy, someone has to choose who goes next, and that choice is scheduling.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Output port queuing when the fabric delivers faster than the output link transmits.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 32",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-04.png\" alt=\"Two router diagrams showing output port queuing: at t, packets arrive from the fabric faster than the output link can send them, and one packet time later a queue has formed in front of the link\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Packet scheduling and network neutrality",
     "define": "**Packet scheduling** decides which packet to send next on a link. **FCFS** (first come, first served, also first-in-first-out) transmits packets in order of arrival. **Priority scheduling** classifies arriving traffic into queues by priority, using any header fields, and always sends from the highest-priority non-empty queue, with FCFS inside a class. **Round robin** cycles through the classes, sending one complete packet from each in turn. **Weighted fair queueing** gives each class a weight wi and a share of the service in each cycle proportional to its weight, which gives a minimum bandwidth guarantee per traffic class.",
     "explain": "The scheduling discipline is where an ISP's policy becomes real, which is why the slides add a sidebar on network neutrality: technically it is about how an ISP shares and allocates its resources, through packet scheduling and buffer management, and socially and economically it is about protecting free speech and encouraging innovation and competition, enforced through legal rules that differ by country.",
     "example": "With three classes weighted 1, 2 and 3, weighted fair queueing sends one packet from the first class for every two from the second and three from the third, so each class gets its share even when the others are busy.",
     "connect": "Scheduling is the last piece of the router. The lecture now turns to what the router is forwarding, which is IP."
    },
    {
     "heading": "The IP datagram format",
     "define": "An IPv4 datagram has a **version** number, a **header length**, a **type of service** field, a **total length**, a **16-bit identifier**, **flags** and a **fragment offset** for fragmentation and reassembly, a **time to live** (TTL) that limits the maximum hops and is decremented at each router, an **upper-layer protocol** field, a **header checksum**, a **32-bit source IP address** and a **32-bit destination IP address**, then options and the payload. The maximum length is 64 Kbytes, typically 1500 bytes or less.",
     "explain": "The slides point out the overhead: 20 bytes of TCP header, 20 bytes of IP header, so 40 bytes plus application data is the IP overhead for TCP over IP. The TTL field is what makes traceroute work, because each router that decrements it to zero reports back.",
     "example": "A 1500-byte Ethernet frame carrying a TCP segment has 40 bytes of IP and TCP headers, leaving at most 1460 bytes of application data.",
     "connect": "The addresses in the header are the subject of the rest of the lecture, starting with what an address identifies.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The IPv4 datagram format, field by field.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 44",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-05.png\" alt=\"The IPv4 datagram format: the header fields in a 32-bit grid, with labels for the total length, the fragmentation fields, the header checksum, the 32-bit source and destination addresses, and the payload data, plus a note that the overhead is 20 bytes of TCP plus 20 bytes of IP\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "IP addressing: interfaces, dotted decimal and subnets",
     "define": "An **IP address** is a 32-bit identifier associated with each host or router **interface**. An **interface** is the connection between a host or router and its physical link. A router typically has multiple interfaces; a host typically has one or two, such as a wired Ethernet and a wireless 802.11 interface. The **subnet part** of an address is the common high-order bits shared by devices in the same subnet, and the **host part** is the remaining low-order bits.",
     "explain": "The recipe for defining subnets on the slides: detach each interface from its host or router, creating islands of isolated networks, and each isolated network is a subnet. The network in the figure consists of three subnets, with addresses 223.1.1.0/24, 223.1.2.0/24 and 223.1.3.0/24, and the **subnet mask** of /24 means the high-order 24 bits are the subnet part.",
     "example": "223.1.1.1 in dotted-decimal is 11011111 00000001 00000001 00000001 in binary; the first 24 bits identify the subnet and the last 8 identify the host.",
     "connect": "Addresses written as a.b.c.d/x are **CIDR**, classless interdomain routing, where x is the number of bits in the subnet portion and can be any length, which is the next definition.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Interfaces and addresses: one address per interface, written in dotted decimal.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 45",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-06.png\" alt=\"A network of three subnets with hosts and routers, showing IP addresses on each interface and the dotted-decimal notation 223.1.1.1 with its 32 bits broken into four octets\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "Detaching the interfaces leaves three subnets, each with its own /24 address.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 49",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-07.png\" alt=\"The subnet recipe applied to the same network: detaching each interface creates isolated networks, each labelled a subnet with its /24 address and the subnet mask explanation\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "CIDR and hierarchical addressing",
     "define": "**CIDR** (Classless InterDomain Routing, pronounced \"cider\") allows the subnet portion of an address to be of arbitrary length, written a.b.c.d/x where x is the number of bits in the subnet portion. For example 200.23.16.0/23 has a 23-bit subnet part.",
     "explain": "Hierarchical addressing allows efficient advertisement of routing information: an ISP holding 200.23.16.0/20 can allocate it in eight /23 blocks to organisations, and the outside world needs one route, \"send me anything beginning 200.23.16.0/20\", instead of eight. If one organisation moves to a different ISP, that ISP advertises a more specific route for it, 200.23.18.0/23, and longest prefix matching sends its traffic the new way.",
     "example": "Organisation 1 moving from Fly-By-Night-ISP to ISPs-R-Us is handled entirely by ISPs-R-Us advertising the more specific /23; no other router needs to change its table.",
     "connect": "That is how a network gets its address block. How a host gets its own address is DHCP, and how the blocks are handed out at the top is ICANN."
    },
    {
     "heading": "DHCP and how addresses are allocated",
     "define": "A host can get its IP address hard-coded by an administrator in a configuration file, or dynamically through **DHCP**, the Dynamic Host Configuration Protocol, which is plug-and-play. DHCP lets a host obtain an address from a server when it joins the network, renew its lease, allows addresses to be reused because they are held only while connected, and supports mobile users.",
     "explain": "The DHCP exchange has four steps: the host broadcasts a **DHCP discover**, the server responds with a **DHCP offer**, the host sends a **DHCP request** for the offered address, and the server sends a **DHCP ack**. The first two are optional if a client remembers and wants to reuse a previously allocated address, per RFC 2131. DHCP can return more than an address: the address of the first-hop router, the name and IP address of a DNS server, and the network mask.",
     "example": "The slides' example: a laptop's DHCP REQUEST is carried in UDP, in IP, in an Ethernet frame broadcast to FF:FF:FF:FF:FF:FF on the LAN; the router's DHCP server receives it, de-multiplexes it up the stack, and replies with an ACK carrying the laptop's address, the router's address and the DNS server.",
     "connect": "Above the level of the host, ICANN allocates addresses through five regional registries, and the last IPv4 block was allocated in 2011, which is why NAT and IPv6 exist."
    },
    {
     "heading": "NAT: network address translation",
     "define": "**NAT** lets all devices in a local network share just one IPv4 address as far as the outside world is concerned. Devices inside use 32-bit addresses in a private space (the 10/8, 172.16/12 and 192.168/16 prefixes) that can only be used locally. The NAT router replaces the (source IP address, port number) of every outgoing datagram with (NAT IP address, new port number), remembers the pair in a translation table, and on incoming datagrams replaces the destination fields back.",
     "explain": "The advantages are on the slides: one IP address from the ISP serves every device, internal addresses can change without telling the outside world, the ISP can change without changing internal addresses, and devices inside are not directly addressable from outside. The cost is that the router is now touching the transport header, which is a layer violation.",
     "example": "Host 10.0.0.1 sends from port 3345 to 128.119.40.186:80. The router rewrites the source to 138.76.29.7:5001 and records the pair. When the reply arrives addressed to 138.76.29.7:5001, the router rewrites the destination back to 10.0.0.1:3345.",
     "connect": "NAT is also why the slides call it controversial: it violates the end-to-end argument and makes connecting to a server behind NAT a problem. But it is used everywhere, including 4G and 5G cellular networks.",
     "blocks": [
      {
       "type": "figure",
       "caption": "NAT: one public address for a whole local network, distinguished by port number.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 65",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-08.png\" alt=\"A NAT router between the rest of the Internet at 138.76.29.7 and a local network 10.0.0/24, showing that all datagrams leaving have the same source NAT address but different source port numbers\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "The translation table and the rewrite in both directions.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 68",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-09.png\" alt=\"The NAT translation table and a four-step exchange: host 10.0.0.1 sends to 128.119.40.186:80, the router rewrites the source to 138.76.29.7:5001 and updates the table, the reply arrives at that address, and the router rewrites the destination back to 10.0.0.1:3345\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "IPv6",
     "define": "**IPv6** was motivated first by the exhaustion of the 32-bit IPv4 address space, and additionally by faster processing and forwarding with a **40-byte fixed-length header**, and by enabling different network-layer treatment of **flows**. Its datagram has a version field, a traffic class priority, a 20-bit flow label, a payload length, a next header, a hop limit, 128-bit source and destination addresses, and the payload. Compared with IPv4 it has **no checksum** (to speed processing at routers), **no fragmentation and reassembly**, and **no options**, which are available as an upper-layer next-header protocol.",
     "explain": "The transition could not be a flag day, because not all routers can be upgraded at once. **Tunneling** carries an IPv6 datagram as the payload of an IPv4 datagram among IPv4 routers, a packet within a packet, and the slides note that tunnelling is used extensively in other contexts such as 4G and 5G.",
     "example": "Two IPv6 routers connected through an IPv4 network: the IPv6 datagram is placed inside an IPv4 datagram with IPv4 source and destination addresses for the tunnel endpoints, and the IPv6 addresses inside are untouched.",
     "connect": "Adoption has been slow: about 40 percent of Google's clients used IPv6 in 2023, a third of US government domains were IPv6 capable, and the slides note 25 years and counting, against the speed of application-level change in the same period.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The IPv6 header and what it drops from IPv4.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 71",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-10.png\" alt=\"The IPv6 datagram format: version, traffic class priority and a 20-bit flow label, payload length, next header and hop limit, 128-bit source and destination addresses, and the payload, with a list of what is missing compared with IPv4\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "figure",
       "caption": "Tunneling: an IPv6 datagram inside an IPv4 datagram.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 72",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-11.png\" alt=\"IPv4 datagram carrying an IPv6 datagram as its payload: the outer IPv4 header has IPv4 source and destination addresses, and the inner IPv6 datagram has its own IPv6 header and the UDP or TCP payload\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Generalized forwarding: match plus action",
     "define": "**Generalized forwarding** generalises the router's forwarding table into a **flow table** with three parts: **match** (pattern values in packet header fields), **action** (drop, forward, modify, or send the matched packet to a controller), and **priority** to disambiguate overlapping patterns, plus **counters** of bytes and packets. A **flow** is defined by header field values in the link, network and transport layers.",
     "explain": "The same abstraction describes several kinds of device: a router matches on the longest destination IP prefix and forwards out a link; a firewall matches on IP addresses and TCP/UDP port numbers and permits or denies; a switch matches on the destination MAC address and forwards or floods; NAT matches on IP address and port and rewrites them. That is why the slides call it a simple form of network programmability.",
     "example": "An OpenFlow entry with `src = *.*.*.*, dest = 3.4.*.*` forwards to port 2, an entry with `src = 1.2.*.*, dest = *.*.*.*` drops, and an entry with `src = 10.1.2.3, dest = *.*.*.*` sends to the controller, with `*` as the wildcard. The slide's examples block all datagrams to TCP port 22 and all datagrams from 128.119.1.1.",
     "connect": "OpenFlow tables installed by a controller are the SDN control plane from the start of the lecture, applied to individual flows rather than destinations.",
     "blocks": [
      {
       "type": "figure",
       "caption": "An OpenFlow entry: the match fields, the action, and the counters.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 82",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-12.png\" alt=\"An OpenFlow flow table entry: match fields from the link, network and transport layers (ingress port, MAC addresses, Ethernet type, VLAN, IP addresses, protocol, ToS, TCP/UDP ports), the action, and packet and byte counters\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Middleboxes and the IP hourglass",
     "define": "A **middlebox** is, in the words of RFC 3234 on the slides, \"any intermediary box performing functions apart from normal, standard functions of an IP router on the data path between a source host and destination host\". Middleboxes include firewalls and intrusion detection systems, NAT, load balancers, caches and application-specific boxes, and they appear in corporate networks, ISPs, data centres, mobile networks and homes.",
     "explain": "The slides' history: middleboxes started as proprietary closed hardware, and are moving toward whitebox hardware with open APIs, programmable local actions through match plus action, software-defined networking with logically centralized control, and network functions virtualization, which runs programmable services over whitebox computing, storage and networking.",
     "example": "The **IP hourglass** has IP as its thin waist: many protocols above, many link technologies below, and every Internet-connected device must implement IP. At \"middle age\" the hourglass has grown \"love handles\", the middleboxes sitting inside the network beside the narrow waist.",
     "connect": "Those middleboxes are exactly what the end-to-end argument warns about, and the lecture closes with that argument.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The IP hourglass: one network protocol, many protocols above and below.",
       "source": "lecture",
       "sourceNote": "Chapter 4, slide 93",
       "html": "<img src=\"assets/computer-networks/lecture-04/fig-13.png\" alt=\"The IP hourglass: many application protocols at the top, TCP and UDP below them, IP as the narrow waist, and Ethernet, PPP, WiFi and other link technologies below, with copper, radio and fibre at the bottom\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Architectural principles and the end-to-end argument",
     "define": "RFC 1958 describes the Internet's architecture in three cornerstone beliefs: **simple connectivity**, the **IP protocol as the narrow waist**, and **intelligence and complexity at the network edge**. The **end-to-end argument** states that a function such as reliable data transfer can be implemented completely and correctly only with the knowledge and help of the applications at the endpoints, so providing it inside the network is not possible; an incomplete version inside the network may still be useful as a performance enhancement.",
     "explain": "The argument explains the design decisions in this lecture. The network layer is best effort because reliability is a job for the endpoints, which is why TCP exists in the transport layer and why middleboxes that touch transport headers are controversial. The slides ask where the intelligence is, and the answer they give is at the edge, with the network kept simple.",
     "example": "Reliable data transfer is implemented in TCP at the endpoints, not in the routers; a router that retransmitted would need to know the application's needs and would duplicate work the endpoints must do anyway.",
     "connect": "That closes the data plane chapter. The next chapter opens the control plane, where the paths these routers follow are computed."
    }
   ],
   "keyTerms": [
    {
     "term": "Data plane",
     "definition": "The per-router, local function that forwards a datagram from an input port to an output port, in nanoseconds."
    },
    {
     "term": "Control plane",
     "definition": "The network-wide logic that determines the paths datagrams take, in milliseconds."
    },
    {
     "term": "SDN",
     "definition": "Software-defined networking: a remote controller computes and installs forwarding tables in routers."
    },
    {
     "term": "Best-effort service",
     "definition": "The Internet's model: no guarantees on bandwidth, loss, order or timing."
    },
    {
     "term": "Forwarding table",
     "definition": "The table in an input port that maps header values to output ports."
    },
    {
     "term": "Match plus action",
     "definition": "The abstraction of matching header fields and taking an action such as forward, drop or modify."
    },
    {
     "term": "Longest prefix matching",
     "definition": "Using the longest address prefix that matches the destination address."
    },
    {
     "term": "TCAM",
     "definition": "Ternary content addressable memory, used to do longest prefix matching in one clock cycle."
    },
    {
     "term": "Switching fabric",
     "definition": "The part of a router that moves packets from input ports to output ports."
    },
    {
     "term": "Head-of-line blocking",
     "definition": "A queued datagram at the front of a queue preventing those behind it from moving."
    },
    {
     "term": "Tail drop",
     "definition": "A buffer policy that drops the arriving packet when the buffer is full."
    },
    {
     "term": "FCFS / FIFO",
     "definition": "Scheduling that transmits packets in order of arrival."
    },
    {
     "term": "Weighted fair queueing",
     "definition": "Scheduling that gives each class a share of service proportional to its weight."
    },
    {
     "term": "TTL",
     "definition": "Time to live: a hop limit decremented at each router, used by traceroute."
    },
    {
     "term": "Interface",
     "definition": "The connection between a host or router and a physical link; each interface has an IP address."
    },
    {
     "term": "Subnet",
     "definition": "The set of device interfaces that can reach each other without passing through a router."
    },
    {
     "term": "Subnet mask",
     "definition": "The number of high-order bits that identify the subnet, as in /24."
    },
    {
     "term": "CIDR",
     "definition": "Classless interdomain routing: a.b.c.d/x with an arbitrary-length subnet portion."
    },
    {
     "term": "DHCP",
     "definition": "The protocol by which a host dynamically obtains an IP address, router and DNS server."
    },
    {
     "term": "NAT",
     "definition": "Network address translation: many private addresses share one public address, distinguished by port."
    },
    {
     "term": "Tunneling",
     "definition": "Carrying one network-layer datagram as the payload of another, as IPv6 inside IPv4."
    },
    {
     "term": "Middlebox",
     "definition": "An intermediary performing functions beyond normal IP routing, such as a firewall or NAT."
    },
    {
     "term": "End-to-end argument",
     "definition": "A function can be implemented correctly only with the knowledge of the endpoints, so keep it out of the network."
    }
   ],
   "oral": [
    {
     "concept": "What is the difference between the data plane and the control plane?",
     "answer": "The data plane is the local, per-router function: it decides, for each datagram arriving on an input port, which output port it goes to, using values in the packet header, and it runs in nanoseconds in hardware. The control plane is the network-wide logic: it decides how datagrams are routed among routers along the end-to-end path, and it runs in milliseconds. There are two control-plane approaches, traditional routing algorithms inside each router, and software-defined networking, where a remote controller computes and installs the forwarding tables."
    },
    {
     "concept": "Explain destination-based forwarding and longest prefix matching.",
     "answer": "Destination-based forwarding means the router forwards using only the destination IP address, looking it up in a forwarding table that maps address ranges or prefixes to link interfaces. When the ranges do not divide up neatly, the router uses longest prefix matching: among all the table entries whose prefix matches the destination address, it chooses the longest, most specific one. That rule is what makes hierarchical addressing work, because a more specific route for one organisation can be advertised without changing any other router's table."
    },
    {
     "concept": "What are the three switching fabric types, and what limits each?",
     "answer": "Switching via memory copies the packet into system memory under CPU control, and its speed is limited by memory bandwidth, because each datagram crosses the bus twice. Switching via a bus moves the datagram over a shared bus, and its speed is limited by the bus bandwidth and by contention, with a 32 Gbps bus sufficient for access routers. Switching via an interconnection network uses a crossbar or a multistage switch built from smaller switches, fragmenting datagrams into fixed-length cells and reassembling them at the exit, and it scales by running several switching planes in parallel, up to hundreds of terabits per second."
    },
    {
     "concept": "What causes queueing in a router, and what is head-of-line blocking?",
     "answer": "Queueing happens whenever packets arrive faster than they can be served. At the input ports it happens when the switching fabric is slower than the input ports combined, and at the output ports when datagrams arrive from the fabric faster than the output link can transmit them. Both cause delay and loss from buffer overflow. Head-of-line blocking is a specific input-side problem: a datagram at the front of a queue is waiting for an output port that is busy, and it blocks the datagrams behind it even when their own output ports are free."
    },
    {
     "concept": "How does NAT work, and why is it controversial?",
     "answer": "All devices in the local network use private addresses, and the NAT router replaces the source IP address and port of every outgoing datagram with its own public address and a new port number, recording the pair in a translation table. Incoming datagrams addressed to that public address and port have their destination fields rewritten back to the internal address and port. It saves addresses and hides the internal network, but it is controversial because the router is modifying transport-layer fields, which violates the layer boundary and the end-to-end argument, and because a client outside cannot easily connect to a server behind NAT."
    },
    {
     "concept": "What is the end-to-end argument, and what does it explain about the Internet?",
     "answer": "It says that a function can be implemented completely and correctly only with the knowledge and help of the applications at the endpoints, so providing it inside the network is not possible, although an incomplete version inside the network may be useful as a performance enhancement. It explains why the Internet's network layer is best effort: reliability, ordering and congestion response are implemented in the endpoints, in TCP, rather than in routers. It also explains why middleboxes that inspect and modify transport headers are considered a departure from the architecture, even though they are everywhere."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: What service model for \"channel\" transporting datagrams from sender to receiver?",
     "answer": "The Internet's answer is the best-effort service model: no guarantees on successful datagram delivery to the destination, no guarantees on timing or order of delivery, and no guarantee of bandwidth available to an end-to-end flow. The slides list the alternatives other architectures offer, such as guaranteed delivery, guaranteed delivery with less than 40 msec delay, in-order delivery, guaranteed minimum bandwidth, and restrictions on changes in inter-packet spacing."
    },
    {
     "question": "Q: but what happens if ranges don't divide up so nicely?",
     "answer": "The router uses longest prefix matching: it stores prefixes rather than neat ranges, and for a given destination address it uses the longest address prefix that matches. That removes the need for the ranges to tile the address space exactly."
    },
    {
     "question": "Q: how are interfaces actually connected?",
     "answer": "The slides answer with wired Ethernet interfaces connected by Ethernet switches, and wireless WiFi interfaces connected by a WiFi base station, and say not to worry about how one interface is connected to another without an intervening router for now, because that is in chapters 6 and 7."
    },
    {
     "question": "Q: What's a subnet?",
     "answer": "Device interfaces that can physically reach each other without passing through an intervening router. The recipe is to detach each interface from its host or router, creating islands of isolated networks, and each isolated network is a subnet."
    },
    {
     "question": "Q: where are the subnets? Q: what are the /24 subnet addresses?",
     "answer": "Detaching the interfaces of the slide's network leaves subnets 223.1.1.0/24, 223.1.2.0/24 and 223.1.3.0/24. The /24 means the high-order 24 bits are the subnet part of the address."
    },
    {
     "question": "1.Q: How does a host get IP address within its network (host part of address)?",
     "answer": "Either hard-coded by a system administrator in a configuration file, for example /etc/rc.config in UNIX, or dynamically through DHCP, the Dynamic Host Configuration Protocol, which the slides call plug-and-play."
    },
    {
     "question": "2.Q: How does a network get IP address for itself (network part of address)",
     "answer": "The network gets an allocated portion of its provider ISP's address space. The slide's example: the ISP's block 200.23.16.0/20 is allocated out in eight /23 blocks, from 200.23.16.0/23 to 200.23.30.0/23."
    },
    {
     "question": "Q: how does an ISP get block of addresses?",
     "answer": "From ICANN, the Internet Corporation for Assigned Names and Numbers, which allocates IP addresses through five regional registries, who may then allocate to local registries, and which also manages the DNS root zone including delegation of individual top-level domains such as .com and .edu."
    },
    {
     "question": "Q: are there enough 32-bit IP addresses?",
     "answer": "No. ICANN allocated the last chunk of IPv4 addresses to the regional registries in 2011, NAT helps with IPv4 address space exhaustion, and IPv6 has a 128-bit address space. The slide quotes Vint Cerf reflecting on the decision to make IPv4 addresses 32 bits long: \"who the hell knew how much address space we needed?\""
    },
    {
     "question": "Q: what happens if arrival rate via switch exceeds output line speed?",
     "answer": "Buffering is required, because datagrams arrive from the fabric faster than the link's transmission rate. The result is queueing delay and loss due to output port buffer overflow, and the router's drop policy and scheduling discipline decide which datagrams are affected."
    }
   ],
   "professorNote": "These are the questions printed on the slides, in their own wording. Where the slide answers in a box beside the question, the answer above is the slide's.",
   "needsChecking": [
    {
     "text": "This deck is a set of slide images with no text layer, and several slides in the addressing sequence carry only a diagram; every label in this lecture was read from the rendered slides.",
     "where": "Whole deck"
    },
    {
     "text": "The buffer-sizing slide prints the recent recommendation as RTT times C divided by the square root of N, but the formula is set as a stacked fraction that OCRs badly; the lecture states it in words rather than reproducing the layout.",
     "where": "Chapter 4, slide 33"
    },
    {
     "text": "Two consecutive slides both print the footer 4-3 (input port queuing and output port queuing), so they cannot be told apart by footer; they are cited as slides 30 and 31 by position.",
     "where": "Chapter 4, slides 30 and 31"
    },
    {
     "text": "Slides 40, 41 and 43 to 50 have no text layer at all; the subnet and addressing figures on them were read from the rendered pages.",
     "where": "Chapter 4, slides 40 to 50"
    },
    {
     "text": "The DHCP slide's four-message exchange marks the discover and offer messages as optional, citing RFC 2131 for skipping them when a client reuses a previous address; the slides do not say when a client is allowed to skip only the offer.",
     "where": "Chapter 4, slide 55"
    }
   ],
   "recap": [
    "The data plane forwards locally in nanoseconds; the control plane computes paths in milliseconds.",
    "The Internet's network service model is best effort: no bandwidth, loss, order or timing guarantees.",
    "An input port matches header fields to an output port; destination-based forwarding matches the destination IP.",
    "Longest prefix matching picks the most specific matching prefix and makes hierarchical routing possible.",
    "Switching is via memory, a bus, or an interconnection network; each is limited by a different resource.",
    "Queues form at input and output ports; head-of-line blocking is an input-side problem.",
    "Scheduling is FCFS, priority, round robin or weighted fair queueing, and it is where policy becomes real.",
    "An IP address belongs to an interface; subnets are interfaces that reach each other without a router.",
    "CIDR allows an arbitrary prefix length; DHCP gives a host its address; NAT shares one public address.",
    "IPv6 has 128-bit addresses, a fixed 40-byte header, and no checksum or fragmentation."
   ]
  },
  {
   "title": "Network Protocols in Practice: ARP to TCP/IP and the LAN Standards",
   "summary": "A tour of the protocols a working network is built from: what each one is for, the fields it puts on the wire, and which layer it belongs to.",
   "bigPicture": "This chapter is a catalogue, and the catalogue is the point. Where the earlier lectures explained one layer at a time, this one walks through the protocols themselves, roughly in the order a packet meets them: a protocol is first defined as rules for syntax, semantics and timing, and as a stack of layers with interfaces between them. From there the deck goes protocol by protocol, ARP and RARP for addresses, ICMP for errors, UDP for connectionless transport, IPX/SPX and DLC from the older LAN world, then the application protocols, HTTP, POP3, SMTP, IMAP and FTP, then IP and DHCP for addressing, then the network technologies, ARCNET, FDDI, X.25, TFTP, SNMP, PPTP and ATM. It closes on the two frame families, Ethernet and Token Ring, and on the TCP/IP suite itself, how its four layers compare with the seven of OSI, and how CSMA/CD shares a cable. Read it as a map to keep beside the layer lectures: each protocol here belongs to one of those layers, and the last sections put them back on the map.",
   "sections": [
    {
     "heading": "What a protocol is: syntax, semantics and timing",
     "define": "A **protocol** is a set of rules for communication between computers on a network. Those rules regulate the characteristics of a network: the allowed physical topologies, the access method, and the cable type. The essential elements of a protocol are **semantics**, **syntax** and **timing**.",
     "explain": "**Syntax** is the data structure or format, and the order in which the parts occur: a simple protocol might expect the first eight bits to be the sender's address, the second eight bits the destination address, and the rest of the stream to be the message itself. **Semantics** is the meaning of each bit section, how a pattern is interpreted and what action follows from that interpretation.",
     "example": "The slide's own test question for semantics: is an address there to identify the way forward, or the message's final destination? Same bits, two different meanings, and the protocol has to say which.",
     "connect": "Both elements are needed before timing can mean anything: a format with no agreed meaning is just bytes, and a meaning with no agreed format cannot be found in the stream."
    },
    {
     "heading": "Protocol stacks and the interfaces between layers",
     "define": "Hosts connected to a network run utility programs that give users applications such as email, file transfer and access to web applications. Those application programs invoke standard network software libraries to reach the network. That software builds and receives the network traffic, constructing and issuing packets, down to the hardware level, which sets the voltages. A **protocol stack** is a collection of protocols defining the various interfaces between all the layers.",
     "explain": "The slide draws the stack as a ladder: at each level a layer talks to its peer across the network through that layer's protocol, and talks to the layer above or below through an **interface**. The interfaces are named for the layers they join, the layer 5 protocol sits above the layer 4/5 interface, the layer 4 protocol above the layer 3/4 interface, and so on down to the layer 1/2 interface and the physical medium.",
     "example": "When you open a page, the application layer's protocol is not talking to the server's application directly; it is handing data down through four interfaces, across the medium, and up through four interfaces on the other side.",
     "connect": "Keeping the interfaces explicit is what makes a stack swappable: replace one layer's protocol and the layers above only need the interface to stay the same.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Interface",
        "What passes through it"
       ],
       "rows": [
        [
         "Layer 5 / layer 4",
         "Data from the application down to the transport protocol"
        ],
        [
         "Layer 4 / layer 3",
         "Segments handed to the network layer"
        ],
        [
         "Layer 3 / layer 2",
         "Datagrams handed to the data link layer"
        ],
        [
         "Layer 2 / layer 1",
         "Frames handed to the physical medium"
        ]
       ],
       "caption": "The interfaces the slide's stack diagram names, top to bottom.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 106"
      }
     ]
    },
    {
     "heading": "The OSI model beside the TCP/IP model",
     "define": "The slide puts the seven OSI layers next to the four TCP/IP layers. TCP/IP has application, transport, internet and host-to-network; OSI splits the top into application, presentation and session, and the bottom into data link and physical.",
     "explain": "The mapping is not one to one. OSI's application, presentation and session layers all fall inside TCP/IP's single application layer, and the slide marks presentation and session as **not present in the model**. At the bottom, OSI's data link and physical layers both fall inside host-to-network.",
     "example": "So a protocol that OSI would file under \"presentation\", such as a data-format or encryption convention, has no layer of its own in TCP/IP and is carried by the application layer instead.",
     "connect": "That compression from seven layers to four is the single fact the comparison sections at the end of the chapter keep returning to.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "OSI layer",
        "TCP/IP layer"
       ],
       "rows": [
        [
         "7 Application",
         "Application"
        ],
        [
         "6 Presentation",
         "Application (no separate layer)"
        ],
        [
         "5 Session",
         "Application (no separate layer)"
        ],
        [
         "4 Transport",
         "Transport"
        ],
        [
         "3 Network",
         "Internet"
        ],
        [
         "2 Data link",
         "Host-to-network"
        ],
        [
         "1 Physical",
         "Host-to-network"
        ]
       ],
       "caption": "The layer mapping drawn on the slide: seven layers on the left, four on the right.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 107"
      }
     ]
    },
    {
     "heading": "Types of protocols, and why a standard protocol matters",
     "define": "There are many standard protocols, and standard protocols have advantages and disadvantages: some are reliable, some are faster and easier than others. From the user's point of view the only thing that matters is that the computer or device supports the right protocol for the communication it is asked to do. Protocols are implemented in either hardware or software.",
     "explain": "The deck's list of popular protocols is the contents page for the rest of the lecture: ARP, RARP, ICMP, UDP, IPX/SPX, DLC, HTTP, POP3, SMTP, FTP, IP, DHCP, IMAP, ARCNET, FDDI, X.25, TFTP, SNMP, PPTP, ATM, the frame specifications, TCP/IP.",
     "example": "Two machines can both be on the Internet and still fail to exchange a file if one speaks only FTP and the other only HTTP; the network delivers bits, the protocol makes them mean something.",
     "connect": "The catalogue starts at the bottom, with the two protocols whose whole job is to turn one kind of address into the other.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Protocol",
        "Layer it belongs to on the slides"
       ],
       "rows": [
        [
         "ARP, RARP",
         "Data link, address resolution on a local network"
        ],
        [
         "ICMP",
         "Network, carried inside IP datagrams"
        ],
        [
         "UDP, TCP",
         "Transport"
        ],
        [
         "IP, IPX",
         "Network"
        ],
        [
         "HDLC, SDLC, Ethernet, Token Ring, ATM, FDDI, ARCNET, X.25",
         "Data link and physical technologies"
        ],
        [
         "HTTP, POP3, SMTP, IMAP, FTP, TFTP, SNMP, DHCP, PPTP",
         "Application"
        ]
       ],
       "caption": "The protocols the chapter names, placed by the layer the slides give each one.",
       "source": "interpretation",
       "sourceNote": "Collected from the individual protocol slides in Chapter 5, slides 108 to 162"
      }
     ]
    },
    {
     "heading": "ARP: finding the physical address behind an IP address",
     "define": "Data packets travel through different physical networks to reach the destination. On the physical level, routers and hosts are identified by their **physical address**, which is a local address that can reach a target only on the same network. Communication between different networks needs both a physical (MAC) address and a logical (IP) address, so a host must be able to give one from the other. **ARP** maps the logical address to a physical address; **RARP** assigns the physical address to a logical one.",
     "explain": "ARP contacts a physical address with its IP address. Each time a server or router needs the physical address of another host or router on the network, it broadcasts an **ARP query** packet containing the IP address it is looking for. All devices on the network receive the packet and check the IP address; the one that owns it replies with an **ARP response** packet carrying its IP and physical address, and the sender can then send everything addressed to that receiver.",
     "example": "The slide's own sequence adds the cache: the device first checks its **ARP cache**, a table of IP-to-MAC mappings; only on a miss does it broadcast the request, and the reply updates the cache so later traffic needs no new request.",
     "connect": "One request, one reply, one cached entry: that is the whole protocol, and every frame a host sends on its own LAN depends on it having happened.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Step",
        "What happens"
       ],
       "rows": [
        [
         "1",
         "The device checks its ARP cache for an IP-to-MAC mapping"
        ],
        [
         "2",
         "On a miss it broadcasts an ARP request for that IP address"
        ],
        [
         "3",
         "The device that owns the address replies with its MAC address"
        ],
        [
         "4",
         "The requester stores the mapping and sends its traffic"
        ]
       ],
       "caption": "The ARP sequence as the slide describes it, including the cache.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 109 and 121 to 122"
      }
     ]
    },
    {
     "heading": "RARP: finding a logical address from a physical one",
     "define": "Every device and router is assigned a single logical address, which is needed to create the IP datagram. That address is usually kept in a configuration file stored on the hard disk. **RARP** determines the logical address when the physical address is known.",
     "explain": "The slide's sequence: a device starts up and reads the physical address of its **NIC**; it creates an **RARP request** packet and transmits it on the network; another device acting as a **server**, which holds the table of IP addresses, answers with a **RARP response** packet containing the sender's IP address.",
     "example": "A diskless workstation is the classic case: it has a network card with a burned-in address and no disk to read a configuration file from, so it has to ask the network what its IP address is.",
     "connect": "RARP answers the bootstrap question, but it only carries an IP address; the next protocol in the deck carries errors and control instead.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "ARP",
        "RARP"
       ],
       "rows": [
        [
         "Direction",
         "logical address to physical address",
         "physical address to logical address"
        ],
        [
         "Who asks",
         "any host or router needing a MAC address",
         "a device that has just booted"
        ],
        [
         "Who answers",
         "the device that owns the IP address",
         "a server holding the address table"
        ],
        [
         "What the answer carries",
         "the IP and the physical address",
         "the sender's IP address"
        ]
       ],
       "caption": "The two address-resolution protocols side by side.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 108 to 110"
      }
     ]
    },
    {
     "heading": "ICMP: error and control messages inside IP",
     "define": "**ICMP** is an extension of the Internet Protocol that carries packets containing error messages, control and information. It is the method used for communicating errors and other transmission information between the IP software on one machine and the IP software on another. There are two kinds of ICMP message: **ICMP request** messages and **error reporting** messages.",
     "explain": "ICMP messages travel inside IP datagrams, in the datagram's data area. Because of that, datagrams carrying ICMP are routed exactly like datagrams carrying user data, so they can be lost or discarded too. The one difference the slide marks: a lost ICMP message will not generate another ICMP message.",
     "example": "The slide's header picture shows the ICMP message sitting inside the IP packet after the IP header: version, header length, type of service, packet length, identifier, flags, fragment offset, TTL, checksum, source and destination address.",
     "connect": "ICMP is why a network can report that a destination is unreachable without any transport protocol being involved, and it is the reason the deck's next protocol, UDP, can stay as thin as it is.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Message kind",
        "What it is for"
       ],
       "rows": [
        [
         "ICMP request",
         "A query that asks another host or router for information"
        ],
        [
         "Error reporting",
         "A report that a datagram could not be delivered or was discarded"
        ]
       ],
       "caption": "The two kinds of ICMP message the slide names.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 111"
      }
     ]
    },
    {
     "heading": "UDP: connectionless transport with an eight-byte header",
     "define": "**UDP** is a transport layer connectionless protocol that uses port numbers to give process-to-process communication. Its header is **8 bytes**: source port number (16 bits), destination port number (16 bits), total length (16 bits) and checksum (16 bits), followed by the data. The data unit is called a **user datagram**.",
     "explain": "UDP supports smaller process units and sends data to the receiver; if UDP detects errors in a data unit, that unit is dropped. Datagrams are sent independently and are unrelated to each other, even when they come from the same application code and arrive at the same destination. There is no windowing, no sequencing and no acknowledgement, which reduces overhead traffic. UDP uses IP as its transport and sits at the transport layer, layer 4.",
     "example": "The slide's eight-line walk-through of a UDP exchange ends on the consequence: on the receiving side the destination port number in the header identifies the application or service, the datagrams are passed up independently without any guarantee of order or reliability, and that suits applications that put low latency first, such as audio and video streaming or online gaming.",
     "connect": "The note on the slide is the fact to remember: TCP and UDP both carry source and destination port numbers and a checksum field, so the port numbers are what multiplex the two protocols onto the same host.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "UDP header field",
        "Size"
       ],
       "rows": [
        [
         "Source port number",
         "16 bits"
        ],
        [
         "Destination port number",
         "16 bits"
        ],
        [
         "Total length",
         "16 bits"
        ],
        [
         "Checksum",
         "16 bits"
        ]
       ],
       "caption": "The eight-byte UDP header as drawn on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 112 to 114"
      }
     ]
    },
    {
     "heading": "IPX/SPX: Novell NetWare's stack",
     "define": "**IPX/SPX** is the communication protocol of the Novell NetWare operating system, used by client and server to transfer data within networks. **IPX**, Internetwork Packet Exchange, is the network layer protocol used for connectionless delivery; **SPX**, Sequenced Packet Exchange, is the transport protocol above it.",
     "explain": "The slide's IPX packet structure lists the fields in order: checksum (2 bytes), packet length (2 bytes), transport control (1 byte), packet type (1 byte), destination network (4 bytes), destination node (6 bytes), destination socket (2 bytes), source network (4 bytes), source node (6 bytes), source socket (2 bytes), then the data.",
     "example": "The stack diagram places IPX at layer 3 with RIP beside it, SPX at layer 4, SAP at layers 5 to 7 with NCP, and the physical network standards underneath at layers 1 and 2.",
     "connect": "It is worth seeing the shape rather than the details: a proprietary stack with its own network and transport protocols, which is exactly what the TCP/IP suite replaced.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "IPX packet field",
        "Size"
       ],
       "rows": [
        [
         "Checksum",
         "2 bytes"
        ],
        [
         "Packet length",
         "2 bytes"
        ],
        [
         "Transport control",
         "1 byte"
        ],
        [
         "Packet type",
         "1 byte"
        ],
        [
         "Destination network",
         "4 bytes"
        ],
        [
         "Destination node",
         "6 bytes"
        ],
        [
         "Destination socket",
         "2 bytes"
        ],
        [
         "Source network",
         "4 bytes"
        ],
        [
         "Source node",
         "6 bytes"
        ],
        [
         "Source socket",
         "2 bytes"
        ]
       ],
       "caption": "The IPX packet structure field by field, as printed on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 116"
      }
     ]
    },
    {
     "heading": "Data link control: HDLC and SDLC",
     "define": "**Data link control** protocols are transfer protocols used in the data link layer, and DLC is both synchronous and asynchronous. Asynchronous protocols do not allow synchronisation between transmitter and receiver during transmission; a synchronous transmission package includes control information for synchronisation.",
     "explain": "The slide names two synchronous protocols: **HDLC**, high-level data link control, and **SDLC**, synchronous data link control. Both are bit-oriented, meaning the data frame is interpreted as a series of bits. HDLC provides a mechanism for data transmission in the data link layer, can run in half-duplex and full-duplex, and ensures the data is received in the correct order without error losses. The SDLC frame format is identical to HDLC's.",
     "example": "The slide's history: SDLC was used to connect computers to mainframes, and Hewlett-Packard's DLC protocol for network printers was supported by every version of Windows including XP, though only older printers need it.",
     "connect": "Frame formats and bit-oriented framing are the data link layer's own subject, so this is the deck's one look below the network layer's addressing.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "HDLC",
        "SDLC"
       ],
       "rows": [
        [
         "Orientation",
         "bit-oriented",
         "bit-oriented"
        ],
        [
         "Frame format",
         "the reference format",
         "identical to HDLC"
        ],
        [
         "Duplex",
         "half-duplex and full-duplex",
         "not stated on the slide"
        ],
        [
         "Typical use on the slide",
         "data transmission in the data link layer",
         "connecting computers to mainframes"
        ]
       ],
       "caption": "The two synchronous data link protocols the slide compares.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 117 to 118"
      }
     ]
    },
    {
     "heading": "HTTP: the request and the response",
     "define": "**HTTP**, the Hypertext Transfer Protocol, is the algorithm for transferring data on the Web: it publishes and retrieves pages on the World Wide Web and is the language the browser and the web server use to talk. The information can be audio, video, text, images or hypertext. An HTTP client asks to establish a **TCP connection** to a specific port on the remote host, usually **80 or 8080**; the server listens on that port, receives the request, and returns a **200 OK** message, the requested data, an error, or another message.",
     "explain": "HTTP follows the client-server model and a request-response pattern. It uses **URIs**, more commonly called URLs, to identify resources; it supports methods or verbs such as **GET, POST, PUT and DELETE**; it is **stateless**, each request independent of the last; and it adds **cookies**, small data stored on the client and sent with each later request, to keep session information. **HTTPS** adds encryption through SSL/TLS. Headers carry content type, caching directives and authentication credentials, and the protocol supports caching and redirection.",
     "example": "The slide's captured response shows the shape: a status line `HTTP/1.1 200 OK`, then Date, Server, Last-Modified, ETag, Accept-Ranges, Content-Length, Connection and Content-Type headers, then the HTML of the page.",
     "connect": "Statelessness here is the same fact the TCP/IP sections call the applications being stateless, and it is why the cookie exists at all.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "HTTP method",
        "What it asks the server to do"
       ],
       "rows": [
        [
         "GET",
         "Return the resource named in the request"
        ],
        [
         "POST",
         "Submit data to the server"
        ],
        [
         "PUT",
         "Store the submitted representation at the URL"
        ],
        [
         "DELETE",
         "Remove the resource at the URL"
        ]
       ],
       "caption": "The methods the slide lists.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 119 to 125"
      }
     ]
    },
    {
     "heading": "SMTP: sending mail",
     "define": "**SMTP**, the Simple Mail Transfer Protocol, is the protocol for sending email messages between servers. Most email systems and clients use it to send a message from one server to another. It is simple and text-based, it specifies one or more recipients, and it uses **TCP port 25** by default.",
     "explain": "The slide's diagram puts the sender's SMTP on the left and the receiver's SMTP on the right, exchanging **commands, replies and mail**, with the receiving side writing into a file system. In configuring an email application the user has to set up POP, SMTP and IMAP. The slide adds that the Telnet utility easily verifies an SMTP connection.",
     "example": "The mail path on the POP3 slide is the fuller picture: the sender's ISP resolves the domain to a mail server, SMTP carries the message to that server, the server stores it in a mail store, and the recipient's client collects it with POP3.",
     "connect": "Sending and collecting are two different protocols doing two different jobs, which is why the deck treats SMTP, POP3 and IMAP separately.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Protocol",
        "Job",
        "Default port on the slides"
       ],
       "rows": [
        [
         "SMTP",
         "send mail between servers",
         "TCP 25"
        ],
        [
         "POP3",
         "collect mail from the server",
         "not stated on the slides"
        ],
        [
         "IMAP",
         "read mail that stays on the server",
         "not stated on the slides"
        ],
        [
         "HTTP",
         "publish and retrieve web pages",
         "80 or 8080"
        ]
       ],
       "caption": "The mail and web protocols of this chapter with the ports the slides give.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 119 to 135"
      }
     ]
    },
    {
     "heading": "POP3 and IMAP: two ways to collect mail",
     "define": "**POP3**, the Post Office Protocol 3, is a standard protocol for receiving email, a client-server protocol in which an internet server receives the mail. Periodically the user can check the mailbox on the server and download any mail, probably with POP3. The protocol is built into popular email products such as Eudora and Outlook Express, and was incorporated into the Netscape and Internet Explorer browsers.",
     "explain": "**IMAP**, the Internet Message Access Protocol, works at the application layer and is used to access email on remote servers. POP3 and IMAP are the two most common email protocols. With IMAP the mail is usually stored on the mail server, and users read it through a web browser or an email client; IMAP lets users access their messages immediately on their own systems.",
     "example": "The difference the slides draw: POP3 downloads the mail to the client, IMAP keeps it on the server and reads it from wherever the user is, which is what the webmail picture on the next slide shows, the same mailbox reached from a browser, from a phone, from work and on the road.",
     "connect": "The two protocols answer the same question, where the mailbox lives, in opposite ways, and that choice is what decides whether the same mail appears on a phone and on a laptop.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "POP3",
        "IMAP"
       ],
       "rows": [
        [
         "Purpose",
         "receive email",
         "access email on a remote server"
        ],
        [
         "Where the mail lives",
         "downloaded to the client",
         "stored on the mail server"
        ],
        [
         "How the user reads it",
         "in an email client",
         "web browser or email client"
        ],
        [
         "Layer on the slides",
         "application",
         "application"
        ]
       ],
       "caption": "POP3 and IMAP as the two slides describe them.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 126, 127 and 135"
      }
     ]
    },
    {
     "heading": "FTP: two channels for one transfer",
     "define": "**FTP**, the File Transfer Protocol, transfers data, upload and download, from one computer to another over the internet or a network. Two computers are involved, a server and a client: the client software connects to the remote computer, and after a successful connection it can download and upload files, rename and delete files, and create folders.",
     "explain": "FTP uses **two separate channels**: a **control channel** that handles commands and responses between client and server, and a **data channel** that carries the actual files. It supports username and password authentication and anonymous access for public repositories, ASCII and binary transfer modes, and directory listing, renaming and deletion. The slide warns that FTP sends data in plain text, and recommends **FTPS** or **SFTP** for encrypted transfers.",
     "example": "The slide's diagram labels the two connections over the internet separately, the control connection kept open for commands while the data connection carries the file, with the local file system on the client side and the remote file system on the server side.",
     "connect": "Two channels is the design decision worth remembering: commands and file contents have different requirements, so FTP gives them different connections.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "FTP channel",
        "Carries"
       ],
       "rows": [
        [
         "Control channel",
         "commands and responses between client and server"
        ],
        [
         "Data channel",
         "the file being transferred"
        ]
       ],
       "caption": "The two FTP channels the slide names.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 129 to 131"
      }
     ]
    },
    {
     "heading": "IP: the address every device needs",
     "define": "An **Internet Protocol address** is the unique identifier or address of each computer or communications device on the internet. Every participating device, a router, a computer, a printer, a fax machine, an internet switch, can have its own unique IP address, and every internet domain must have a unique IP address or a shared one.",
     "explain": "The slide shows the Windows IPv4 properties dialog where that address is set: either obtained automatically, which is DHCP doing the work, or entered by hand together with a subnet mask and a default gateway, plus a DNS server address.",
     "example": "The values on the slide are a typical private configuration: address 192.168.10.1, subnet mask 255.255.255.0, and a gateway on the same subnet.",
     "connect": "Set by hand, the address is a static configuration; obtained automatically, it comes from the protocol in the next section, which is why DHCP exists.",
     "blocks": [
      {
       "type": "code",
       "lang": "text",
       "title": "The IPv4 settings shown in the slide's properties dialog",
       "code": "IP address      : 192.168.10.1\nSubnet mask     : 255.255.255.0\nDefault gateway : 192.168.10.x\nDNS server      : obtained automatically",
       "purpose": "Show the four values a host needs before it can use IP: its own address, the mask that says which part of the address is the network, the gateway to reach other networks, and a DNS server to resolve names.",
       "keyPoints": [
        {
         "code": "IP address      : 192.168.10.1",
         "text": "The host's own logical address, the one ARP will map to a MAC address on the local network."
        },
        {
         "code": "Subnet mask     : 255.255.255.0",
         "text": "The first three octets are the network, so every host with 192.168.10 in front is on the same local network."
        },
        {
         "code": "Default gateway : 192.168.10.x",
         "text": "The router a packet is sent to when the destination is not on the local network. The slide's dialog shows this field being filled in."
        },
        {
         "code": "DNS server      : obtained automatically",
         "text": "Where name resolution comes from; the slide's dialog has a separate automatic or manual choice for it."
        }
       ],
       "trace": [
        {
         "step": "The dialog opens on the General tab of Internet Protocol Version 4 (TCP/IPv4) Properties.",
         "vars": "two choices: obtain automatically, or use the following address"
        },
        {
         "step": "The manual choice is selected, so the three address fields become editable.",
         "vars": "IP address 192.168.10.1, subnet mask 255.255.255.0"
        },
        {
         "step": "A DNS choice is made separately from the IP choice.",
         "vars": "obtain DNS server address automatically"
        }
       ],
       "output": "A host configured with a fixed address on the 192.168.10.0/24 network, with a gateway to reach anything outside it.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 132"
      }
     ]
    },
    {
     "heading": "DHCP and the four DORA messages",
     "define": "**DHCP**, the Dynamic Host Configuration Protocol, is a set of rules that lets a device such as a router adapter or a computer on a network request and obtain an IP address from a server. It gives the device an IP address and other settings: a gateway, DNS and the subnet mask. DHCP ensures all IP addresses are unique, manages the addresses centrally, and its allocations **expire** after a set time.",
     "explain": "DHCP works in four phases, which the slide names **DORA**. On the figure, the client broadcasts a **DHCP DISCOVER** asking for an address, the server answers with a **DHCP OFFER** naming one, the client sends a **DHCP REQUEST** choosing it, and the server closes with a **DHCP ACK** acknowledging the assignment.",
     "example": "The figure's top half shows the same exchange on a small LAN, a DHCP server and a client on one segment joined by a hub, with a sniffer attached to the hub: because the first two messages are broadcasts, anything on the segment can see them.",
     "connect": "This is the protocol behind the \"obtain an IP address automatically\" option in the previous section, and its expiring leases are why an address can change between sessions.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The DORA exchange: discover, offer, request, acknowledgement, between the client on the left and the server on the right.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 134",
       "html": "<img src=\"assets/computer-networks/lecture-05/fig-01.png\" alt=\"The four DHCP messages between a DHCP client and a DHCP server: DHCP DISCOVER numbered 1, DHCP OFFER numbered 2, DHCP REQUEST numbered 3, and DHCP Ack numbered 4, each labelled with its meaning, IP address request, offer, selection and acknowledgement\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "table",
       "head": [
        "Message",
        "Direction",
        "Meaning on the figure"
       ],
       "rows": [
        [
         "DHCP DISCOVER",
         "client to server, broadcast",
         "IP address request"
        ],
        [
         "DHCP OFFER",
         "server to client",
         "IP address offer"
        ],
        [
         "DHCP REQUEST",
         "client to server",
         "IP address selection"
        ],
        [
         "DHCP ACK",
         "server to client",
         "IP address acknowledgement"
        ]
       ],
       "caption": "The four messages of DORA with the wording printed beside each arrow.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 134"
      }
     ]
    },
    {
     "heading": "ARCNET and FDDI: two ways to share a ring",
     "define": "**ARCNET** is a local area network technology with a **token bus** system to manage the trunk line between workstations. **FDDI**, the Fiber Distributed Data Interface, is a standard for data transmission in a local area network that can extend a range of 200 kilometres, built on the FDDI ring network protocol.",
     "explain": "On ARCNET the slide gives the token mechanics: a device that wants to send inserts a token set to 1, the target device reads the message, and the token is set to 0 so another device can use the frame. On FDDI the slide gives the numbers: an FDDI network contains **two token rings**, the main ring runs at **100 Mbit/s**, it is an ANSI standard, and it supports **500 stations at 2 kilometres**, while the network as a whole can cover a wide geographic area and a large number of users.",
     "example": "The two rings are the point of FDDI: a break in one ring can be closed by wrapping the traffic onto the other, which is why it was used as a backbone.",
     "connect": "Token passing on a ring is the alternative to the contention method the chapter ends with, CSMA/CD, and the two are worth keeping side by side.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "ARCNET",
        "FDDI"
       ],
       "rows": [
        [
         "Access method",
         "token bus",
         "token passing on a ring"
        ],
        [
         "Medium",
         "not stated on the slide",
         "fibre"
        ],
        [
         "Rings",
         "one bus",
         "two token rings"
        ],
        [
         "Speed",
         "not stated on the slide",
         "100 Mbit/s on the main ring"
        ],
        [
         "Scale on the slide",
         "workstations on a trunk line",
         "500 stations at 2 km, up to 200 km range"
        ]
       ],
       "caption": "ARCNET and FDDI as the two slides describe them.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 137"
      }
     ]
    },
    {
     "heading": "X.25: packet switching over telephone lines",
     "define": "**X.25** is a set of standard protocols for wide area networks using a telephone line or ISDN system. The standard was approved by **CCITT**, now ITU, in **1976**.",
     "explain": "The slides place it on the three bottom layers: layer 1 physical, layer 2 data link, layer 3 packet. The protocol-suite slide shows the stack under an OSI reference model: the packet layer at layer 3, LAPB and LAPD at layer 2, and the physical layer below with X.21, ISDN B/D channel drivers, or a LAN packet driver with PPP or SLIP. Beside it the slide shows X.28 and XOT, X.25 over TCP.",
     "example": "A terminal reaching a packet network over a dialled telephone line is the case X.25 was built for, which is why its lower layers are telephone layers.",
     "connect": "It is the deck's one wide-area protocol, and the reminder that the data link and physical layers were designed for carriers before they were designed for LANs.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "X.25 layer",
        "Protocol on the slide"
       ],
       "rows": [
        [
         "Layer 3, packet",
         "X.25 packet layer"
        ],
        [
         "Layer 2, data link",
         "LAPB, LAPD"
        ],
        [
         "Layer 1, physical",
         "X.21, ISDN B/D channel driver, or LAN packet driver with PPP or SLIP"
        ]
       ],
       "caption": "The X.25 stack as drawn on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 138 to 139"
      }
     ]
    },
    {
     "heading": "TFTP and SNMP: two small utilities",
     "define": "**TFTP** is an internet software utility for transferring files. It is easier than FTP but has less capability, and it is used where user authentication and directory visibility are not required. The slide shows it running over the **User Datagram Protocol** and the Transmission Control Protocol.",
     "explain": "**SNMP**, the Simple Network Management Protocol, belongs to the TCP/IP set and is used to manage networks of complex network-connected devices. Its parts on the slide: a **manager** and **agents** on the managed devices, a **MIB** on each device holding the managed objects, and the messages, **Get** to read the value of a MIB object, **GetNext** to read the rows of a table, **GetBulk**, **Get Response**, and **Trap** for an event notification.",
     "example": "The SNMP slides list what a manager can read from a server: software version, IP address, available hard disk space, routing tables, open sessions, open files and the ARP table.",
     "connect": "TFTP is the smallest file protocol here, and SNMP is the only protocol in the deck whose job is to ask other devices how they are doing.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "TFTP message",
        "What it does"
       ],
       "rows": [
        [
         "Request to read a file",
         "asks for a file from the peer"
        ],
        [
         "Request to write a file",
         "offers a file to the peer"
        ],
        [
         "DATA",
         "contains a block of file data"
        ],
        [
         "Acknowledgement",
         "used by the peer to acknowledge each block of DATA"
        ],
        [
         "Error",
         "used by the peer to indicate erroneous operations"
        ]
       ],
       "caption": "The TFTP message types the slide lists.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 140 to 142"
      }
     ]
    },
    {
     "heading": "PPTP and ATM: tunnelling and fixed cells",
     "define": "**PPTP**, the Point-to-Point Tunnelling Protocol, is used in virtual private networks: PPP works by ordinary PPP session, and PPTP is a method for implementing VPNs. **ATM**, Asynchronous Transfer Mode, is a network protocol that handles data at **155 Mbps** and transmits all data in small packets of a **fixed size**, where other protocols transfer variable-length packets. ATM is compatible with various media such as video, CD and image, and can run as a star topology over fibre optic and twisted pair.",
     "explain": "The PPTP slides show two shapes, client-to-LAN and LAN-to-LAN, both carried inside a PPTP tunnel, and the encapsulated frame: a PPP header, a GRE header, an encrypted PPP payload carrying an IP datagram, and the whole thing inside IP, with IP, IPX and NBF as the payload protocols.",
     "example": "The ATM slides show the layer stack at an endpoint, at a switch and at another endpoint: ATM adaptation layer, ATM layer, physical layer, over a physical medium, and the ATM cells crossing between switches. The ATM layer is drawn between a user plane, a control plane and a management plane.",
     "connect": "Fixed-size cells are the design decision: a small cell keeps delay and jitter low enough for voice, at the cost of overhead, which is the opposite trade to the variable-length frames the chapter ends with.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "PPTP",
        "ATM"
       ],
       "rows": [
        [
         "What it is",
         "a way to implement a VPN",
         "a cell-based network protocol"
        ],
        [
         "Unit",
         "PPP frame inside GRE inside IP",
         "fixed-size small packets"
        ],
        [
         "Speed on the slide",
         "not stated",
         "155 Mbps"
        ],
        [
         "Where it sits",
         "tunnelling over an existing network",
         "its own three-layer stack"
        ]
       ],
       "caption": "The two protocols of the deck's later slides.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 142 to 145"
      }
     ]
    },
    {
     "heading": "Frame specifications: Ethernet 802.3, 802.2 and Token Ring 802.5",
     "define": "The two main frame types are **Ethernet** and **Token Ring**. There are four different types of Ethernet frames, and the most popular form of Ethernet is the one the IEEE 802.3 standards describe.",
     "explain": "The Ethernet frame on the slide runs: preamble (8 bytes, of which the last byte is the start-of-frame delimiter), destination address (6 bytes), source address (6 bytes), then either a **type** field in older Ethernet standards, saying which protocol is framed, or a **length** field in 802.3, giving the length of the 802.2 header that follows, then 46 to 1500 bytes of data, then the 4-byte frame check sequence. The 802.3 form inserts an **802.2 LLC header** of 3 or 8 bytes, which carries information about the protocols framed by the packet and is absent from older Ethernet packets.",
     "example": "**Token Ring** is IEEE standard **802.5**. The slide's table gives its numbers beside an \"IBM Token Ring network\" column: data rates 4 and 16 Mbps, up to 260 stations per segment on shielded twisted pair or 250 on unshielded, star topology, twisted pair medium, baseband signalling, token passing access method, differential Manchester encoding.",
     "connect": "The same table is why the two families are not interchangeable: same idea, a frame on a shared medium, but different access method, encoding and station limits.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Field",
        "Ethernet",
        "IEEE 802.3"
       ],
       "rows": [
        [
         "Preamble",
         "8 bytes",
         "7 bytes plus 1 byte start-of-frame delimiter"
        ],
        [
         "Destination address",
         "6 bytes",
         "6 bytes"
        ],
        [
         "Source address",
         "6 bytes",
         "6 bytes"
        ],
        [
         "Type or length",
         "2 bytes, protocol type",
         "2 bytes, length of the 802.2 header"
        ],
        [
         "Data",
         "46 to 1500 bytes",
         "46 to 1500 bytes, 802.2 header and data"
        ],
        [
         "Frame check sequence",
         "4 bytes",
         "4 bytes"
        ]
       ],
       "caption": "The Ethernet and 802.3 frame layouts drawn on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 145 to 146"
      },
      {
       "type": "table",
       "head": [
        "Property",
        "IBM Token Ring",
        "IEEE 802.5"
       ],
       "rows": [
        [
         "Data rates",
         "4 and 16 Mbps",
         "4 and 16 Mbps"
        ],
        [
         "Stations per segment",
         "260 on shielded twisted pair, 250 on unshielded twisted pair",
         "not specified"
        ],
        [
         "Topology",
         "star",
         "not specified"
        ],
        [
         "Medium",
         "twisted pair",
         "not specified"
        ],
        [
         "Signalling",
         "baseband",
         "baseband"
        ],
        [
         "Access method",
         "token passing",
         "token passing"
        ],
        [
         "Encoding",
         "differential Manchester",
         "differential Manchester"
        ]
       ],
       "caption": "Token Ring beside the IEEE 802.5 column, as printed on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 147"
      }
     ]
    },
    {
     "heading": "The TCP/IP suite: four layers and how a packet moves",
     "define": "**TCP/IP**, Transmission Control Protocol over Internet Protocol, is the communication protocol of the Internet. It can be used on a private network, an internet or an extranet, and it performs multiplexing, error recovery, flow control, connection establishment, termination and segmentation.",
     "explain": "TCP/IP has two layers in the slide's short description. The top layer, **TCP**, manages assembling a message or file, breaks it into smaller packets for transmission, and reassembles the packets received into the original message. The lower layer, **IP**, handles the address part of each packet so that it reaches the right destination, and each gateway on the network checks that address to decide where to forward the message. Packets of the same message may be routed differently, but all reassembly happens at the destination.",
     "example": "The \"How TCP/IP works\" strip puts it in three steps: TCP breaks the data into packets; the packets travel from router to router over the internet according to IP; TCP reassembles the packets into the original whole.",
     "connect": "The fuller picture is the suite: Telnet, FTP, SMTP, DNS, RIP and SNMP at the application layer; TCP, UDP, IGMP and ICMP at the transport layer; IP and IPSEC below them; and Ethernet, Token Ring, Frame Relay and ATM at the network interface layer.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "TCP/IP layer",
        "Protocols on the slide"
       ],
       "rows": [
        [
         "Application",
         "Telnet, FTP, SMTP, DNS, RIP, SNMP"
        ],
        [
         "Transport",
         "TCP, UDP, IGMP, ICMP"
        ],
        [
         "Internet",
         "IP, IPSEC"
        ],
        [
         "Network interface",
         "Ethernet, Token Ring, Frame Relay, ATM"
        ]
       ],
       "caption": "The TCP/IP protocol suite as drawn on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 148 to 153"
      }
     ]
    },
    {
     "heading": "OSI and TCP/IP compared",
     "define": "TCP/IP is considered an enhanced mode for the OSI model, but the two are much different: OSI has a standard of seven layers, TCP/IP has four. The slide's own comparison table sets them side by side on ten points.",
     "explain": "The differences it lists: OSI provides layer functioning and defines the functions of all the layers, while TCP/IP is more based on protocols and its protocols are not flexible with other layers. In OSI the transport layer guarantees delivery of packets; in TCP/IP it does not. OSI follows a horizontal approach, TCP/IP a vertical one. OSI has a separate presentation layer; TCP/IP does not. OSI is a general model; TCP/IP cannot be used in any other application. OSI's network layer provides both connection-oriented and connectionless service; TCP/IP's provides connectionless service. OSI has the problem of fitting the protocols into the model; TCP/IP does not fit any protocol. Protocols are hidden in OSI and easily replaced as technology changes; in TCP/IP replacing a protocol is not easy. OSI defines services, interfaces and protocols very clearly and distinguishes between them; in TCP/IP they are not clearly separated.",
     "example": "The last slide of the comparison gives the four TCP/IP layers their jobs in one line each: application represents data to the user plus encoding and dialog control; transport supports communication between diverse devices across diverse networks; internet determines the best path through the network; network access controls the hardware devices and media.",
     "connect": "Read beside the earlier layer lectures, the list is a warning: the model you draw on an exam and the stack you actually program against are not the same shape.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Point",
        "OSI",
        "TCP/IP"
       ],
       "rows": [
        [
         "1",
         "provides layer functioning and defines the functions of all layers",
         "more based on protocols, which are not flexible with other layers"
        ],
        [
         "2",
         "transport layer guarantees delivery of packets",
         "transport layer does not guarantee delivery"
        ],
        [
         "3",
         "horizontal approach",
         "vertical approach"
        ],
        [
         "4",
         "separate presentation layer",
         "no separate presentation layer"
        ],
        [
         "5",
         "a general model",
         "cannot be used in any other application"
        ],
        [
         "6",
         "network layer gives connection-oriented and connectionless service",
         "network layer gives connectionless service"
        ],
        [
         "7",
         "has the problem of fitting protocols into the model",
         "does not fit any protocol"
        ],
        [
         "8",
         "protocols are hidden and easily replaced",
         "replacing a protocol is not easy"
        ],
        [
         "9",
         "services, interfaces and protocols clearly separated",
         "not clearly separated"
        ],
        [
         "10",
         "seven layers",
         "four layers"
        ]
       ],
       "caption": "The ten differences the slide tabulates between the OSI and TCP/IP reference models.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slides 156 to 157"
      }
     ]
    },
    {
     "heading": "The network access layer and CSMA/CD",
     "define": "The network access layer can be used for Ethernet, Token Ring, FDDI, X.25, Frame Relay and so on. The most popular LAN architecture is **Ethernet**, and Ethernet depends on an access method called **CSMA/CD**, Carrier Sense Multiple Access with Collision Detection, to access the media. An access method is about how a host places data into the environment.",
     "explain": "CSMA/CD in the slide's three words: **carrier sense**, a host listens before it sends; **multiple access**, every host has equal access to the medium and can send when it is free; **collision detection**, if two hosts put data on the medium at the same time the signals collide and destroy the data, so the data must be retransmitted. After a collision each host waits a short time interval and broadcasts again.",
     "example": "The flowchart runs the decision: a node ready to transmit asks whether the transmission medium is free; if no, it waits according to the backoff strategy; if yes, it starts sending. It then asks whether there was a collision; if yes, it sends a jam signal, waits according to the backoff strategy, and tries again. If no, it asks whether the transmission has ended, and when it has, network access is finished.",
     "connect": "This is the contention method the token protocols above avoid: on a ring a host waits for the token, on Ethernet it listens and hopes, which is why Ethernet needed a backoff strategy at all.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The CSMA/CD access method as a flowchart: listen, send, detect a collision, jam and back off.",
       "source": "lecture",
       "sourceNote": "Chapter 5, slide 160",
       "html": "<img src=\"assets/computer-networks/lecture-05/fig-02.png\" alt=\"The CSMA/CD flowchart: node ready to transmit, transmission medium free, start sending of data, collision, send jam signal, wait according to backoff strategy, end of transmission, network access finished, with no and yes branches labelled\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "Protocol",
     "definition": "A set of rules for communication between computers on a network, covering the allowed physical topologies, the access method and the cable type."
    },
    {
     "term": "Syntax",
     "definition": "The data structure or format of a protocol and the order in which its parts occur, for example the first eight bits being the sender's address."
    },
    {
     "term": "Semantics",
     "definition": "The meaning of each bit section and the action to take based on that interpretation."
    },
    {
     "term": "Timing",
     "definition": "The third essential element of a protocol, alongside syntax and semantics."
    },
    {
     "term": "Protocol stack",
     "definition": "A collection of protocols defining the various interfaces between all the layers."
    },
    {
     "term": "ARP",
     "definition": "Address Resolution Protocol: contacts a physical address with its IP address, mapping the logical address to a physical one on a local network."
    },
    {
     "term": "RARP",
     "definition": "Reverse Address Resolution Protocol: determines the logical address when the physical address is known."
    },
    {
     "term": "ARP cache",
     "definition": "A table on the device storing IP-to-MAC address mappings, checked before an ARP request is broadcast."
    },
    {
     "term": "ICMP",
     "definition": "An extension of IP that carries error, control and information messages, in two kinds: ICMP request messages and error reporting."
    },
    {
     "term": "UDP",
     "definition": "User Datagram Protocol: a connectionless transport layer protocol using port numbers for process-to-process communication, with an eight-byte header."
    },
    {
     "term": "User datagram",
     "definition": "The data unit UDP sends: an eight-byte header plus data, sent independently of every other datagram."
    },
    {
     "term": "IPX/SPX",
     "definition": "The communication protocol of the Novell NetWare operating system: IPX at the network layer for connectionless delivery, SPX at the transport layer."
    },
    {
     "term": "DLC",
     "definition": "Data link control protocols used in the data link layer, both synchronous and asynchronous, including HDLC and SDLC."
    },
    {
     "term": "HDLC",
     "definition": "High-level data link control: a bit-oriented synchronous protocol for the data link layer, running in half-duplex and full-duplex."
    },
    {
     "term": "SDLC",
     "definition": "Synchronous data link control: a bit-oriented protocol with a frame format identical to HDLC's, used to connect computers to mainframes."
    },
    {
     "term": "HTTP",
     "definition": "Hypertext Transfer Protocol: the client-server, stateless protocol that publishes and retrieves pages on the World Wide Web, usually on TCP port 80 or 8080."
    },
    {
     "term": "Cookie",
     "definition": "Small data stored on the client side and sent with each subsequent HTTP request to maintain session information on a stateless protocol."
    },
    {
     "term": "SMTP",
     "definition": "Simple Mail Transfer Protocol: a text-based protocol for sending email between servers, on TCP port 25 by default."
    },
    {
     "term": "POP3",
     "definition": "Post Office Protocol 3: a client-server protocol for receiving email, in which the user downloads mail from the server's mailbox."
    },
    {
     "term": "IMAP",
     "definition": "Internet Message Access Protocol: an application layer protocol for accessing email on remote servers, where the mail usually stays on the server."
    },
    {
     "term": "FTP",
     "definition": "File Transfer Protocol: transfers files between a client and a server using two channels, a control channel and a data channel."
    },
    {
     "term": "DHCP",
     "definition": "Dynamic Host Configuration Protocol: gives a device an IP address plus gateway, DNS and subnet mask settings, with allocations that expire."
    },
    {
     "term": "DORA",
     "definition": "The four DHCP phases: Discover, Offer, Request and Acknowledgement, as the four messages of the exchange are labelled on the slide."
    },
    {
     "term": "ARCNET",
     "definition": "A local area network technology using a token bus system to manage the trunk line between workstations."
    },
    {
     "term": "FDDI",
     "definition": "Fiber Distributed Data Interface: an ANSI standard ring network with two token rings, a 100 Mbit/s main ring and a range of up to 200 kilometres."
    },
    {
     "term": "X.25",
     "definition": "A set of standard protocols for wide area networks over telephone lines or ISDN, approved by CCITT in 1976."
    },
    {
     "term": "TFTP",
     "definition": "A small internet file transfer utility, easier than FTP but with less capability, used where authentication and directory visibility are not required."
    },
    {
     "term": "SNMP",
     "definition": "Simple Network Management Protocol: manages network-connected devices through a manager, agents on the devices, and a MIB of managed objects."
    },
    {
     "term": "MIB",
     "definition": "The management information base on a managed device, holding the objects an SNMP manager reads with Get, GetNext and GetBulk."
    },
    {
     "term": "PPTP",
     "definition": "Point-to-Point Tunnelling Protocol: a method for implementing virtual private networks, carrying PPP inside a tunnel."
    },
    {
     "term": "ATM",
     "definition": "Asynchronous Transfer Mode: a network protocol handling data at 155 Mbps in small fixed-size packets, compatible with video, CD and image."
    },
    {
     "term": "CSMA/CD",
     "definition": "Carrier Sense Multiple Access with Collision Detection: the Ethernet access method in which hosts listen, send when the medium is free, and back off after a collision."
    }
   ],
   "oral": [
    {
     "concept": "What are the essential elements of a protocol, and what does each one mean?",
     "answer": "The essential elements are semantics, syntax and timing. Syntax is the data structure or format and the order in which the parts occur: a simple protocol might expect the first eight bits of data to be the sender's address, the second eight bits to be the destination address, and the rest of the stream to be the message itself. Semantics is the semantic meaning of each bit section, how a pattern is interpreted and the actions to take based on that interpretation; the slide's example is whether an address identifies the way forward or the message's final destination. Timing is the third element, and it governs when the exchange happens. Together they are what makes a stream of bits a message."
    },
    {
     "concept": "What is the difference between ARP and RARP?",
     "answer": "ARP maps a logical address to a physical address: each time a server or router needs the physical address of another host or router on the network, it broadcasts an ARP query packet containing the IP address it wants, every device checks the address, and the one that owns it replies with an ARP response packet carrying its IP and physical address. RARP does the reverse: it determines the logical address when the physical address is known. A device boots, gets the physical address of its NIC, creates a RARP request packet and transmits it, and a device acting as a server, holding the IP address table, answers with a RARP response containing the sender's IP address."
    },
    {
     "concept": "Why is UDP called connectionless, and what does its header contain?",
     "answer": "UDP is connectionless because it sends each user datagram independently, with no dedicated connection established, no windowing, no sequencing and no acknowledgements, which reduces overhead traffic. Its header is eight bytes: source port number 16 bits, destination port number 16 bits, total length 16 bits, and checksum 16 bits, followed by the data. If UDP detects errors in a data unit, that unit is dropped. The receiving side reads the destination port number to identify the application or service, and passes the datagrams up independently without guaranteeing order or reliability, which suits audio and video streaming and online gaming where low latency matters more than delivery."
    },
    {
     "concept": "Walk through the four DHCP phases.",
     "answer": "DHCP works in four phases known as DORA. The client broadcasts a DHCP DISCOVER, which the slide labels an IP address request; the server answers with a DHCP OFFER naming an address, an IP address offer; the client sends a DHCP REQUEST choosing that address, an IP address selection; and the server finishes with a DHCP ACK, an IP address acknowledgement. DHCP gives the device not only the address but also the gateway, DNS and subnet mask, keeps the addresses unique, manages them centrally, and its allocations expire after a determined time."
    },
    {
     "concept": "How does CSMA/CD work?",
     "answer": "CSMA/CD is Carrier Sense Multiple Access with Collision Detection, the access method Ethernet uses to place data on the medium. Each host has equal access and can send when the medium is free: the host listens first, and if another host is using the medium it waits and sends when there is no traffic. If two hosts put data on the environment at the same time the signals collide and destroy the data, so the data must be retransmitted. After a collision each host waits a short time interval, according to a backoff strategy, and broadcasts again. The flowchart adds the jam signal that is sent to make sure every station knows a collision happened."
    },
    {
     "concept": "How does TCP/IP differ from the OSI reference model?",
     "answer": "OSI has seven layers and TCP/IP has four. OSI provides layer functioning and defines the functions of all the layers, while TCP/IP is more based on protocols, and those protocols are not flexible with other layers. In OSI the transport layer guarantees delivery of packets; in TCP/IP it does not. OSI follows a horizontal approach and TCP/IP a vertical one. OSI has a separate presentation layer and TCP/IP does not. OSI is a general model, while TCP/IP cannot be used in any other application. OSI's network layer provides both connection-oriented and connectionless service, TCP/IP's only connectionless. OSI has the problem of fitting protocols into the model, TCP/IP does not fit any protocol. Protocols are hidden in OSI and easily replaced, in TCP/IP replacing a protocol is not easy. OSI defines services, interfaces and protocols clearly and distinguishes between them, in TCP/IP they are not clearly separated."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: What are the essential elements of a protocol?",
     "answer": "The slide names three: semantics, syntax and timing. It then defines syntax as the data structure or format and the order in which the parts occur, and semantics as the meaning of each bit section and the action to take from that interpretation."
    },
    {
     "question": "Q: Is an address to identify the way forward or the message's final destination?",
     "answer": "That is the slide's own example of a semantic question. The answer depends on the protocol: the same field can mean the next hop or the final destination, and the protocol's semantics is what fixes which. The slide uses the question to show why syntax alone is not enough."
    },
    {
     "question": "Q: Which protocol maps a logical address to a physical address, and which does the reverse?",
     "answer": "ARP maps the logical address to a physical address, and RARP assigns the physical address to a logical address. Communication between different networks requires both the physical (MAC) address and the logical (IP) address, so the user should be able to give one from the other."
    },
    {
     "question": "Q: How many bytes does the UDP header take, and what are its fields?",
     "answer": "Eight bytes: source port number 16 bits, destination port number 16 bits, total length 16 bits, checksum 16 bits. The user datagram consists of that eight-byte header plus the data."
    },
    {
     "question": "Q: What are the four phases of DHCP?",
     "answer": "DORA: Discover, Offer, Request, Acknowledgement, as the four numbered messages on the DORA figure are labelled DHCP DISCOVER, DHCP OFFER, DHCP REQUEST and DHCP Ack."
    },
    {
     "question": "Q: What is the difference between the two main frame types?",
     "answer": "The two main frame types are Ethernet and Token Ring. Ethernet frames come in four types, the most popular being the one the IEEE 802.3 standards describe, with a preamble, destination and source addresses, a type or length field, 46 to 1500 bytes of data and a frame check sequence; 802.3 inserts an 802.2 LLC header where older Ethernet has a type field. Token Ring is IEEE 802.5, with token passing as its access method, 4 and 16 Mbps data rates, a star topology on twisted pair and differential Manchester encoding."
    }
   ],
   "professorNote": "This deck prints numbered descriptions rather than question-and-answer slides, so the questions above are the questions those numbered descriptions answer, and every answer is the slide's own wording.",
   "needsChecking": [
    {
     "text": "The DHCP slide lists the four phases as \"1. Discover 2. Observe 3. Request 4. Authorize\", but the figure on the next slide labels the four messages DHCP DISCOVER, DHCP OFFER, DHCP REQUEST and DHCP Ack. The standard expansion of DORA is Discover, Offer, Request, Acknowledge, so the words Observe and Authorize on the text slide do not match the figure.",
     "where": "Chapter 5, slides 133 and 134"
    },
    {
     "text": "The TFTP slide says TFTP \"uses the User Datagram Protocol (UDP) and Transmission Control Protocol (TCP)\"; TFTP is defined over UDP only, and the slide gives no source for the TCP claim.",
     "where": "Chapter 5, slide 140"
    },
    {
     "text": "Point 4 of the UDP description says the sender's IP address \"is also included in the datagram\"; the address is in the IP header that carries the datagram, not in the eight-byte UDP header the same slide draws. The two statements are only consistent if the datagram is read as the whole IP packet.",
     "where": "Chapter 5, slides 112 to 113"
    },
    {
     "text": "The ARP description on the second ARP slide says ARP \"operates at the data link layer\", while the same deck places address resolution between the network and data link layers and lists ARP in the network interface layer of the TCP/IP suite. The slide does not settle which layer owns it.",
     "where": "Chapter 5, slides 121 and 152"
    },
    {
     "text": "The FDDI slide gives both a range of 200 kilometres and a figure of 500 stations at 2 kilometres, without saying which limit applies to what; the two numbers are not explained together.",
     "where": "Chapter 5, slide 137"
    },
    {
     "text": "Several pages of this deck are scanned images with a poor text layer, and the OCR of the diagram labels is unreliable; every number in this lecture was checked against the rendered page, and where a label could not be read confidently it is described rather than quoted. The IPX, X.25 and ATM figures in particular carry labels too small to quote.",
     "where": "Whole deck"
    }
   ],
   "recap": [
    "A protocol is rules for syntax, semantics and timing; a stack is protocols plus the interfaces between the layers.",
    "OSI's seven layers map onto four TCP/IP layers, with presentation and session folded into the application layer.",
    "ARP goes from IP address to MAC address by broadcast and reply, and caches the answer; RARP goes the other way at boot.",
    "ICMP carries errors and control inside IP datagrams, and never answers its own lost messages.",
    "UDP is connectionless with an eight-byte header and no ordering, acknowledgements or windowing.",
    "HTTP is stateless over TCP port 80 or 8080 and uses cookies to keep session state; SMTP sends mail on port 25, POP3 downloads it, IMAP leaves it on the server, and FTP uses a control channel and a data channel.",
    "DHCP hands out addresses in the four DORA messages, and the lease expires; Ethernet and Token Ring are the two frame families, 802.3 and 802.5.",
    "Ethernet shares its cable by CSMA/CD: listen, send when free, jam and back off after a collision."
   ]
  },
  {
   "title": "IP Addressing: Classes, Masks, Subnets, NAT and IPv6",
   "summary": "How a 32-bit number is split into a network part and a host part, how the split is written down and calculated, and what runs out when there are not enough numbers.",
   "bigPicture": "This chapter is about the number every datagram carries. It starts below IP, with the 48-bit MAC address and the OUI that identifies a manufacturer, then moves to IPv4: 32 bits split into a prefix that names the network and a suffix that names the host, with the split chosen by class. From there it becomes arithmetic: dotted decimal notation, the first-byte ranges that give the class away, the special addresses that mean this network or every host, and the fact that a router has one address per interface rather than one per machine. The second half is what happens when classful allocation wastes space: classless addressing with a /n mask, where the first address is the mask ANDed with an address and the last is the mask's complement ORed in, worked through an ISP allocation of 65,536 addresses into three groups of customers. It closes with NAT, the translation table that lets a whole site hide behind one public address, and with IPv6's 128 bits and hexadecimal colon notation.",
   "sections": [
    {
     "heading": "MAC addresses and the OUI",
     "define": "The **Organizationally Unique Identifier** (OUI) is a 24-bit number that uniquely identifies a supplier, manufacturer or other organization worldwide. OUI values are bought from the IEEE authority, and they are used as the first part of identifiers for a particular piece of equipment, such as an Ethernet MAC address. In a MAC address the OUI is combined with another 24-bit number assigned by the vendor, so the address is 48 bits: the first three bytes are the OUI, the last three are the vendor's own.",
     "explain": "The slide's bit diagram labels the first two bits of the OUI specially, I/G and G/L, before the 24 bits of the identifier and the 24 vendor-assigned bits that follow.",
     "example": "Two cards from the same manufacturer share their first three bytes and differ in the last three, which is how a switch's address table can be read as a manufacturer plus a serial number.",
     "connect": "That is the physical address the previous lecture's ARP resolves an IP address to; this chapter is about the IP address itself.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Part of a MAC address",
        "Size",
        "Who assigns it"
       ],
       "rows": [
        [
         "OUI, first three bytes",
         "24 bits",
         "bought from the IEEE authority"
        ],
        [
         "Vendor-assigned part, last three bytes",
         "24 bits",
         "the manufacturer"
        ],
        [
         "Whole MAC address",
         "48 bits",
         "the two combined"
        ]
       ],
       "caption": "The split of an Ethernet MAC address as the slide draws it.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 178"
      }
     ]
    },
    {
     "heading": "What an IP address is, and the prefix and suffix",
     "define": "TCP/IP addressing is specific to the Internet Protocol. Each host is assigned a **32-bit number**, called the IP address or internet address, and it is unique throughout the internet. An IP address consists of a **prefix** and a **suffix**: the prefix identifies the network the computer is connected to, and the suffix identifies the computer within that network. The address is used for efficient routing.",
     "explain": "Each network has a unique number and each host on a specific network has a unique number. The host's IP address is the combination of the network number and the host address. The properties the slide lists: network numbers are unique; host addresses can be reused on different networks, because the combination of prefix and suffix is what has to be unique; assigning network numbers must be coordinated globally, while allocating host addresses can be managed locally.",
     "example": "A host at 128.122.140.98 is on network 128.122 and is host 140.98 within it, so the same host number can exist on thousands of networks without collision.",
     "connect": "The prefix-and-suffix split is the single idea the whole chapter is built on, and the next question is where the split falls.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Property",
        "Consequence"
       ],
       "rows": [
        [
         "Network numbers are unique",
         "coordinated globally"
        ],
        [
         "Host addresses can be reused on different networks",
         "the prefix and suffix together are what must be unique"
        ],
        [
         "Allocation of host addresses",
         "can be managed locally"
        ]
       ],
       "caption": "The properties of IP addresses the slide lists.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 179 and 180"
      }
     ]
    },
    {
     "heading": "Designing the split: why there are classes",
     "define": "The IP designers chose 32-bit addresses and had to decide how many bits go to the prefix and how many to the suffix. A large prefix with a small suffix gives many networks with few hosts each; a small prefix with a large suffix gives few networks with many hosts each. Because of a variety of technologies the design had to allow for both large and small networks, so they chose a compromise: multiple address formats, each called an **address class**.",
     "explain": "In class A the first byte is the network and the other three are the host; in class B the first two bytes are the network and the last two the host; in class C the first three are the network and the last one the host. Class D is multicast and class E is research. The class of an address is identified by its **first four bits**.",
     "example": "A /8 network like 10.0.0.0 can hold 16 million hosts and there are only 128 of them; a /24 network holds 256 hosts and there are two million of them. The class system is that trade made once, in advance, for every network.",
     "connect": "The first four bits are the key to reading any address, so the next section looks at them directly.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The class of an address from its first bits: 0, 10, 110, 1110, 1111.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 182",
       "html": "<img src=\"assets/computer-networks/lecture-06/fig-01.png\" alt=\"The five address classes drawn as bit fields: class A starts with 0 and gives one byte to the prefix, class B starts with 10 and gives two bytes, class C starts with 110 and gives three bytes, class D starts with 1110 and is a multicast address, class E starts with 1111 and is reserved for future use, with bit positions 0 to 31 marked along the top\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "table",
       "head": [
        "Class",
        "Prefix bits",
        "Network part",
        "Host part"
       ],
       "rows": [
        [
         "A",
         "0",
         "1 byte",
         "3 bytes"
        ],
        [
         "B",
         "10",
         "2 bytes",
         "2 bytes"
        ],
        [
         "C",
         "110",
         "3 bytes",
         "1 byte"
        ],
        [
         "D",
         "1110",
         "multicast address",
         "not split"
        ],
        [
         "E",
         "1111",
         "reserved for future use",
         "not split"
        ]
       ],
       "caption": "The five classes and where each one breaks between prefix and suffix.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 181 and 182"
      }
     ]
    },
    {
     "heading": "Using the classes: unicast, multicast and reserved",
     "define": "Classes A, B and C are the **primary classes**, used for ordinary host addressing. Class D is used for **multicast**, a limited form of broadcast: internet hosts join a multicast group, packets are delivered to all members of the group, and routers manage the delivery of a single packet from the source to all members. Class E is reserved.",
     "explain": "The multicast detail worth keeping is that the sender sends one packet and the network does the copying; the source does not address each member separately.",
     "example": "A live video stream to thousands of subscribers is the case multicast exists for, and it is why class D has no prefix and suffix of its own.",
     "connect": "Ordinary host addressing, the A, B and C case, is what the rest of the chapter works with.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Class",
        "Use",
        "Detail on the slide"
       ],
       "rows": [
        [
         "A, B, C",
         "primary classes, ordinary host addressing",
         "prefix and suffix split at a byte boundary"
        ],
        [
         "D",
         "multicast",
         "hosts join a group, packets go to all members, routers copy one packet"
        ],
        [
         "E",
         "reserved",
         "not for addressing"
        ]
       ],
       "caption": "What each class is for, as the slide explains it.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 182"
      }
     ]
    },
    {
     "heading": "Dotted decimal notation",
     "define": "Classes A, B and C all break between prefix and suffix on a **byte boundary**, which makes the address readable in bytes. **Dotted decimal notation** is the convention for writing a 32-bit address in decimal: convert each byte to decimal and separate the bytes with dots.",
     "explain": "The slide's example is NYU: a single class B network, 128.122.0.0; a block of class C addresses at 216.165.0.0/17; and 34 other class C addresses. Hosts on it include 128.122.140.98 (artg.cs.nyu.edu), 128.122.140.10 (webproxy.cs.nyu.edu) and 128.122.130.15 (SALES.STERN.NYU.EDU). The slide adds that the suffix bytes determine the local network and host.",
     "example": "Reading 128.122.140.98, the first byte 128 says class B, so the network is 128.122 and the host is 140.98.",
     "connect": "Because the notation is in bytes, the class is visible from the first number alone, which is the table in the next section.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Host at NYU",
        "Name"
       ],
       "rows": [
        [
         "128.122.140.98",
         "artg.cs.nyu.edu"
        ],
        [
         "128.122.140.10",
         "webproxy.cs.nyu.edu"
        ],
        [
         "128.122.130.15",
         "SALES.STERN.NYU.EDU"
        ]
       ],
       "caption": "The three NYU hosts the slide lists, on its class B network 128.122.0.0.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 183"
      }
     ]
    },
    {
     "heading": "Reading the class from the first dotted decimal number",
     "define": "Dotted decimal makes separating the network from the host easy, but determining the class is not so obvious. The rule on the slide: look at the **first dotted decimal number** and use the ranges. A is 0 through 127, B is 128 through 191, C is 192 through 223, D is 224 through 239, E is 240 through 255.",
     "explain": "The slide's procedure for designing an address plan: select the address class for each network depending on the expected number of hosts, assign network numbers from the appropriate classes, then assign host suffixes to form internet addresses for all hosts.",
     "example": "14.23.120.8 starts with 14, so class A; 252.15.111.x starts with 252, so class E; 193.131.27.255 starts with 193, so class C.",
     "connect": "That one table answers the commonest exam question in the chapter, so it is worth memorising as five ranges rather than five bit patterns.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Class",
        "Range of the first number"
       ],
       "rows": [
        [
         "A",
         "0 through 127"
        ],
        [
         "B",
         "128 through 191"
        ],
        [
         "C",
         "192 through 223"
        ],
        [
         "D",
         "224 through 239"
        ],
        [
         "E",
         "240 through 255"
        ]
       ],
       "caption": "The first-byte ranges that give the class away.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 184"
      }
     ]
    },
    {
     "heading": "Special IP addresses",
     "define": "Some combinations of prefix and suffix are reserved. All-0s prefix with all-0s suffix means **this computer**, used during bootstrap. A network prefix with an all-0s suffix identifies **a network**. A network prefix with an all-1s suffix is a **directed broadcast**, broadcast on the specified network. All-1s prefix with all-1s suffix is the **limited broadcast**, broadcast on the local network. A prefix of **127** with any suffix is **loopback**, used for testing.",
     "explain": "The distinction that matters is directed against limited: a directed broadcast names one network and is sent to every host on it, while the limited broadcast stays on the local network and is never forwarded by a router.",
     "example": "A ping to 127.0.0.1 never leaves the machine; it tests the local IP stack, not the network.",
     "connect": "These five rows are why a host's address is never the network address itself and never the broadcast address, which is the arithmetic the classless sections formalise.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Prefix",
        "Suffix",
        "Type of address",
        "Purpose"
       ],
       "rows": [
        [
         "all-0s network",
         "all-0s",
         "this computer",
         "used during bootstrap"
        ],
        [
         "network",
         "all-0s",
         "network",
         "identifies a network"
        ],
        [
         "network",
         "all-1s",
         "directed broadcast",
         "broadcast on the specified network"
        ],
        [
         "all-1s",
         "all-1s",
         "limited broadcast",
         "broadcast on the local network"
        ],
        [
         "127",
         "any",
         "loopback",
         "testing"
        ]
       ],
       "caption": "The special addresses as the slide tabulates them.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 185"
      }
     ]
    },
    {
     "heading": "Routers and multi-homed hosts: an address belongs to an interface",
     "define": "An IP address depends on the network address, which raises the question of a router connected to two networks. The answer on the slide: **an IP address specifies an interface or network attachment point, not a computer**. A router has multiple IP addresses, one for each interface. Hosts that do not forward packets can also connect to more than one network, and they too have an address for each interface, which can increase reliability and performance.",
     "explain": "The slide's figure shows a router joining three networks: an Ethernet at 131.108.0.0, a Token Ring at 223.240.129.0, and a WAN at 78.0.0.0. The router's addresses are 131.108.99.5 on the Ethernet, 223.240.129.17 on the Token Ring and 78.0.0.17 on the WAN.",
     "example": "Ask for the router's IP address and the honest answer is which interface; the three addresses are three different network attachments on one box.",
     "connect": "That is also why the class of each of the router's addresses can differ: each one belongs to the network it is plugged into.",
     "blocks": [
      {
       "type": "figure",
       "caption": "One router, three networks, three addresses: an IP address belongs to an interface.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 186",
       "html": "<img src=\"assets/computer-networks/lecture-06/fig-02.png\" alt=\"A multi-homed router joining three networks: an Ethernet labelled 131.108.0.0 with the address 131.108.99.5, a Token Ring labelled 223.240.129.0 with the address 223.240.129.17, and a WAN cloud labelled 78.0.0.0 with the address 78.0.0.17, all meeting at one router\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "IPv4 addresses: 32 bits, unique and universal",
     "define": "An **IPv4 address** is a 32-bit address that uniquely and universally defines the connection of a device, such as a computer or a router, to the internet. IPv4 addresses are unique and universal, the address is 32 bits long, and the address space is 2^32, which is 4,294,967,296 addresses.",
     "explain": "The slide gives two notations: **binary notation**, as 32 bits, and **dotted-decimal notation**, as four decimal numbers. Its example writes 10000000 00001011 00000011 00011111 and the same address as 128.11.3.31.",
     "example": "Converting 10000000 gives 128, 00001011 gives 11, 00000011 gives 3 and 00011111 gives 31, which is why the two forms above are the same address.",
     "connect": "The 2^32 figure is the number the rest of the chapter spends: classes waste it, and classless addressing and NAT exist to use it more carefully.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Notation",
        "Form of the example address"
       ],
       "rows": [
        [
         "Binary",
         "10000000 00001011 00000011 00011111"
        ],
        [
         "Dotted decimal",
         "128.11.3.31"
        ]
       ],
       "caption": "One address in the two notations the slide gives.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 187"
      }
     ]
    },
    {
     "heading": "Net ID, host ID and the mask",
     "define": "An IPv4 address consists of a **Net ID** and a **Host ID**. The **mask** is a 32-bit number of contiguous 1s followed by contiguous 0s, and its job is to help find the Net ID and the Host ID. The slide's table gives, for each class, the binary pattern, the default mask in dotted decimal and the CIDR prefix length: class A, 255.0.0.0, /8; class B, 255.255.0.0, /16; class C, 255.255.255.0, /24.",
     "explain": "The mask is applied with a bitwise AND: the bits where the mask has 1 belong to the network, and the bits where it has 0 belong to the host. Because the 1s are contiguous from the left, a single number, the prefix length, describes the whole mask.",
     "example": "255.255.255.0 as /24 says the first 24 bits are the network, so 192.168.10.37 is host 37 on network 192.168.10.0.",
     "connect": "The mask is the tool that makes the classful split explicit, and it is what classless addressing later lets you choose freely.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Class",
        "Default mask",
        "CIDR"
       ],
       "rows": [
        [
         "A",
         "255.0.0.0",
         "/8"
        ],
        [
         "B",
         "255.255.0.0",
         "/16"
        ],
        [
         "C",
         "255.255.255.0",
         "/24"
        ]
       ],
       "caption": "The default masks per class, as the slide's table gives them.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 188"
      }
     ]
    },
    {
     "heading": "What classful addressing wastes",
     "define": "In classful addressing the address space is divided into five classes, A to E, and a class is fixed by the first bits. The slide's blocks table gives the size of each class: 128 blocks of 16,777,216 addresses for class A, 16,384 blocks of 65,536 for class B, 2,097,152 blocks of 256 for class C, 268,435,456 for class D, and 268,435,456 reserved for class E.",
     "explain": "The slide states the consequence plainly: **classful addressing wastes a large part of the address space**. A site that needs 300 addresses must take a whole class B block of 65,536, and 65,236 of them are wasted; a site that needs 70,000 must take two class B blocks.",
     "example": "That mismatch, a block size chosen in advance against a need that is not a multiple of that size, is the reason classless addressing exists.",
     "connect": "The arithmetic examples in the next sections show how addresses are converted and counted before the class system is set aside.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Class",
        "Number of blocks",
        "Block size",
        "Application"
       ],
       "rows": [
        [
         "A",
         "128",
         "16,777,216",
         "unicast"
        ],
        [
         "B",
         "16,384",
         "65,536",
         "unicast"
        ],
        [
         "C",
         "2,097,152",
         "256",
         "unicast"
        ],
        [
         "D",
         "1",
         "268,435,456",
         "multicast"
        ],
        [
         "E",
         "1",
         "268,435,456",
         "reserved"
        ]
       ],
       "caption": "Blocks and block sizes per class, as printed on the slide.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 188"
      }
     ]
    },
    {
     "heading": "Converting between notations, and the errors to spot",
     "define": "The slide works conversions in both directions. Binary to dotted decimal: 10000001 00001011 00001011 11101111 becomes 129.11.11.239, and 11000001 10000011 00011011 11111111 becomes 193.131.27.255. Dotted decimal to binary: 111.56.45.78 becomes 01101111 00111000 00101101 01001110, and 221.34.7.82 becomes 11011101 00100010 00000111 01010010.",
     "explain": "It then asks for the error in four malformed addresses and names the rule each one breaks: 111.56.045.78 has a leading zero in 045; 221.34.7.8.20 has five numbers, and there can be no more than four; 75.45.301.14 has a number above 255; 11100010.23.14.67 mixes binary and dotted decimal in one address.",
     "example": "Finding the class follows from the first bits: 00000001 starts with 0, so class A; 11000001 starts with 110, so class C; 14.23.120.8 starts with 14, so class A; 252.15.111.x starts with 252, so class E.",
     "connect": "These are the checks to run before trusting any address you write down, and the same four rules catch most typos in a configuration file.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Malformed address",
        "The error"
       ],
       "rows": [
        [
         "111.56.045.78",
         "a leading zero in 045"
        ],
        [
         "221.34.7.8.20",
         "more than four numbers"
        ],
        [
         "75.45.301.14",
         "a number greater than 255"
        ],
        [
         "11100010.23.14.67",
         "binary and dotted decimal mixed in one address"
        ]
       ],
       "caption": "The four errors the slide's example asks the reader to find.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 189 to 191"
      }
     ]
    },
    {
     "heading": "Counting addresses in a range",
     "define": "Two worked examples fix the arithmetic. If the first address of a range is 146.102.29.0 and the last is 146.102.32.255, subtract the first from the last in base 256: the result is 0.0.3.255. Convert that to decimal, 3 times 256 plus 255, and add 1, giving **1024 addresses**.",
     "explain": "In the other direction, if the first address is 14.11.45.96 and the range holds 32 addresses, convert 32 minus 1, which is 31, to base 256 as 0.0.0.31, and add it in base 256 to the first address: the last address is **14.11.45.127**.",
     "example": "The plus one and the minus one are where marks are lost: a range of 32 addresses starting at .96 ends at .127, not at .128.",
     "connect": "Counting a range this way is the same arithmetic as counting the addresses in a classless block, which comes next.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Example",
        "Working",
        "Answer"
       ],
       "rows": [
        [
         "146.102.29.0 to 146.102.32.255",
         "(0 x 256^3) + (0 x 256^2) + (3 x 256) + 255, plus 1",
         "1024 addresses"
        ],
        [
         "14.11.45.96, 32 addresses",
         "14.11.45.96 + 0.0.0.31 in base 256",
         "last address 14.11.45.127"
        ]
       ],
       "caption": "The two counting examples with their working.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 191 and 192"
      }
     ]
    },
    {
     "heading": "The three bitwise operations the chapter uses",
     "define": "Three operations on 32-bit numbers do all the work: **NOT**, which flips each bit; **AND**, which gives 1 only when both bits are 1; and **OR**, which gives 0 only when both bits are 0. The slides demonstrate each on the same pair of numbers, 00010001 01111001 00001110 00100011 and 11111111 11111111 10001100 00000000.",
     "explain": "NOT of the first number is 11101110 10000110 11110001 11011100, which is 238.134.241.220 against the original 17.121.14.35. AND of the two numbers keeps only the bits set in both, giving 00010001 01111001 00001100 00000000, which is 17.121.12.0. OR sets every bit set in either, giving 11111111 11111111 10001110 00100011.",
     "example": "The slide's shortcut for the third byte: 14 is 8 + 4 + 2 and 140 is 128 + 8 + 4, so AND takes the smaller term in each pair, 8 + 4, giving 12, and OR takes the larger, 128 + 8 + 4, giving 140.",
     "connect": "Those two operations are exactly how the first and last address of a classless block are found, so they are the tools for the next section.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Operation",
        "Rule per bit",
        "What it is used for here"
       ],
       "rows": [
        [
         "NOT",
         "flip the bit",
         "the complement of a mask"
        ],
        [
         "AND",
         "1 only if both bits are 1",
         "address AND mask gives the first address"
        ],
        [
         "OR",
         "0 only if both bits are 0",
         "address OR mask complement gives the last address"
        ]
       ],
       "caption": "The three bitwise operations the slides demonstrate.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 192 to 194"
      }
     ]
    },
    {
     "heading": "Classless addressing and the /n mask",
     "define": "**Classless addressing** exists to overcome the depletion of the address space. Its restrictions: the addresses in a block must be **contiguous**, the number of addresses must be a **power of 2**, and the **first address must be evenly divisible by the number of addresses**. The mask consists of n consecutive 1s followed by 0s, where n can be anything from 0 to 32.",
     "explain": "A block is written x.y.z.t/n, where x.y.z.t is one of the addresses and /n is the mask. The slide's tips give three results: the first address is found by setting the rightmost 32 minus n bits to 0; the last address by setting the rightmost 32 minus n bits to 1; and the number of addresses by using the formula 2 to the power 32 minus n.",
     "example": "For 205.16.37.39/28, setting the last 4 bits to 0 gives 205.16.37.32 as the first address, and setting them to 1 gives 205.16.37.47 as the last, so the block holds 16 addresses.",
     "connect": "Choosing n freely is what removes the classful waste: a site that needs 300 addresses can be given a /23 instead of a whole class B.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Question about a block x.y.z.t/n",
        "How to answer it"
       ],
       "rows": [
        [
         "First address",
         "set the rightmost 32 - n bits to 0"
        ],
        [
         "Last address",
         "set the rightmost 32 - n bits to 1"
        ],
        [
         "Number of addresses",
         "2 to the power 32 - n"
        ],
        [
         "Mask",
         "n consecutive 1s followed by 32 - n 0s"
        ]
       ],
       "caption": "The classless block rules as the slide states them.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 195"
      }
     ]
    },
    {
     "heading": "Finding the first and last address with the mask",
     "define": "The same two results can be had by treating the mask as a 32-bit binary number, which is what a program would do. For /28 the mask is 11111111 11111111 11111111 11110000, twenty-eight 1s and four 0s.",
     "explain": "The **first address** is the given address ANDed with the mask: 11001101 00010000 00100101 00100111 AND 11111111 11111111 11111111 11110000 gives 11001101 00010000 00100101 00100000, which is 205.16.37.32. The **last address** is the given address ORed with the complement of the mask: with 00000000 00000000 00000000 00001111 it gives 11001101 00010000 00100101 00101111, which is 205.16.37.47. The **number of addresses** is the complement read as a decimal plus 1: 15 plus 1 is 16.",
     "example": "The complement of the mask is the host part: four 1 bits can count 0 to 15, so there are 16 addresses.",
     "connect": "One mask, three answers, no arithmetic beyond AND, OR and adding one, which is why the block notation is used everywhere in the rest of the chapter.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Step for 205.16.37.39/28",
        "Bits",
        "Dotted decimal"
       ],
       "rows": [
        [
         "Address",
         "11001101 00010000 00100101 00100111",
         "205.16.37.39"
        ],
        [
         "Mask /28",
         "11111111 11111111 11111111 11110000",
         "255.255.255.240"
        ],
        [
         "First address, address AND mask",
         "11001101 00010000 00100101 00100000",
         "205.16.37.32"
        ],
        [
         "Last address, address OR mask complement",
         "11001101 00010000 00100101 00101111",
         "205.16.37.47"
        ],
        [
         "Number of addresses, 15 + 1",
         "00000000 00000000 00000000 00001111",
         "16"
        ]
       ],
       "caption": "The worked example, step by step, in bits and in dotted decimal.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 195 to 198"
      }
     ]
    },
    {
     "heading": "Designing subblocks: the ISP allocation worked through",
     "define": "The slide's design example: an ISP is granted the block **190.100.0.0/16**, which is 65,536 addresses, and must distribute it to three groups. The first group has 64 customers each needing 256 addresses; the second has 128 customers each needing 128 addresses; the third has 128 customers each needing 64 addresses.",
     "explain": "For each group the working is the same: the number of host bits is log2 of the addresses per customer, so 8 bits for 256 addresses, 7 for 128 and 6 for 64; the prefix length is 32 minus that, so /24, /25 and /26. Group 1 takes 190.100.0.0/24 through 190.100.63.0/24, 64 blocks of 256, 16,384 addresses. Group 2 takes 190.100.64.0/25 through 190.100.127.128/25, 128 blocks of 128, another 16,384. Group 3 takes 190.100.128.0/26 through 190.100.159.192/26, 128 blocks of 64, 8,192 addresses.",
     "example": "The totals: 65,536 granted, 40,960 allocated, **24,576 still available**. Each group starts where the previous one ended, and the first address of every block is a multiple of the block size, which is the divisibility restriction in action.",
     "connect": "This is the calculation to be able to do by hand: pick the prefix from the host count, then stack the blocks end to end.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Group",
        "Customers",
        "Addresses each",
        "Prefix",
        "Range",
        "Total"
       ],
       "rows": [
        [
         "1",
         "64",
         "256",
         "/24",
         "190.100.0.0/24 to 190.100.63.255/24",
         "16,384"
        ],
        [
         "2",
         "128",
         "128",
         "/25",
         "190.100.64.0/25 to 190.100.127.255/25",
         "16,384"
        ],
        [
         "3",
         "128",
         "64",
         "/26",
         "190.100.128.0/26 to 190.100.159.255/26",
         "8,192"
        ],
        [
         "Allocated",
         "",
         "",
         "",
         "",
         "40,960"
        ],
        [
         "Available of 65,536",
         "",
         "",
         "",
         "",
         "24,576"
        ]
       ],
       "caption": "The ISP allocation of 190.100.0.0/16 into three groups, as the slide solves it.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 198 to 200"
      }
     ]
    },
    {
     "heading": "NAT: one public address for a whole site",
     "define": "**Network Address Translation** lets a site use private addresses internally and a single address externally. The slide's benefits: a single IP address shared among many devices in a network, and a dynamic IP address for the home user to share. The **private address** ranges it lists are 10.0.0.0 to 10.255.255.255, which is 2^24 addresses; 172.16.0.0 to 172.31.255.255, 2^20; and 192.168.0.0 to 192.168.255.255, 2^16.",
     "explain": "In the implementation figure, hosts at 172.18.3.1, 172.18.3.2 and 172.18.3.20 sit behind a NAT router whose inside address is 172.18.3.30 and whose outside address is 200.24.5.8. A packet leaving the site has its source changed from the private address to the public one, and the reply has its destination changed back.",
     "example": "The **translation table** is what makes it work, and the slide gives it five columns: private address, private port, external address, external port, transport protocol. Two entries, 172.18.3.1 port 1400 and 172.18.3.2 port 1401, both map to external address 25.8.3.2 on port 80 with TCP; the port is what tells the two connections apart.",
     "connect": "That last point is the whole trick: without the port in the table, two hosts behind one public address could not both hold a connection to the same server.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The NAT router rewrites the source on the way out and the destination on the way back.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 201",
       "html": "<img src=\"assets/computer-networks/lecture-06/fig-03.png\" alt=\"Two panels of the NAT implementation: above, a site using private addresses with hosts at 172.18.3.1, 172.18.3.2 and 172.18.3.20 behind a NAT router whose inside address is 172.18.3.30 and outside address is 200.24.5.8, connected to the Internet; below, one packet leaving with source 172.18.3.1 and arriving as source 200.24.5.8, and the reply arriving with destination 200.24.5.8 and being delivered to destination 172.18.3.1\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      },
      {
       "type": "table",
       "head": [
        "Private address",
        "Private port",
        "External address",
        "External port",
        "Protocol"
       ],
       "rows": [
        [
         "172.18.3.1",
         "1400",
         "25.8.3.2",
         "80",
         "TCP"
        ],
        [
         "172.18.3.2",
         "1401",
         "25.8.3.2",
         "80",
         "TCP"
        ]
       ],
       "caption": "The five-column translation table, with both hosts mapped to the same external address and port.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slide 202"
      }
     ]
    },
    {
     "heading": "IPv6: 128 bits and hexadecimal colon notation",
     "define": "An **IPv6** address is **128 bits** long, which is 16 bytes or 32 hexadecimal digits. It is written in **hexadecimal colon notation**: eight groups of four hex digits separated by colons, as in FDEC:0074:0000:0000:0000:B0FF:0000:FFFO.",
     "explain": "The slide's **abbreviation** rules: leading zeros in a group can be dropped, so 0074 becomes 74, and one run of all-zero groups can be replaced by a double colon. FDEC:0074:0000:0000:0000:B0FF:0000:FFFO abbreviates to FDEC:74:0:0:0:B0FF:0:FFFO and further to FDEC:74::B0FF:0:FFFO.",
     "example": "Expanding works the other way: 0:15::1:12:1213 has two groups on the left of the double colon and four on the right, so six of the eight groups are accounted for and the double colon stands for two all-zero groups, giving 0000:0015:0000:0000:0001:0012:1213 in full. The slide also lists the **type prefixes** that replace IPv4's classes: 010 for provider-based unicast addresses, 100 for geographic-based unicast, 1111 1110 10 for link local, 1111 1110 11 for site local, and 1111 1111 for multicast.",
     "connect": "128 bits is the answer to the depletion that classless addressing only postponed, and the type prefix is the class system's replacement.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "IPv6 type prefix",
        "Type"
       ],
       "rows": [
        [
         "010",
         "provider-based unicast addresses"
        ],
        [
         "100",
         "geographic-based unicast addresses"
        ],
        [
         "1111 1110 10",
         "link local addresses"
        ],
        [
         "1111 1110 11",
         "site local addresses"
        ],
        [
         "1111 1111",
         "multicast addresses"
        ],
        [
         "0000 0000",
         "reserved"
        ],
        [
         "0000 001",
         "ISO network addresses"
        ],
        [
         "0000 010",
         "IPX (Novell) network addresses"
        ]
       ],
       "caption": "The IPv6 type prefixes the slide lists, in place of IPv4's classes.",
       "source": "lecture",
       "sourceNote": "Chapter 7, slides 203 to 205"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "OUI",
     "definition": "Organizationally Unique Identifier: a 24-bit number, bought from the IEEE authority, that identifies a manufacturer and forms the first three bytes of a MAC address."
    },
    {
     "term": "IP address",
     "definition": "A 32-bit number assigned to a host, unique throughout the internet, made of a prefix that names the network and a suffix that names the host."
    },
    {
     "term": "Prefix",
     "definition": "The part of an IP address that identifies the network the computer is connected to."
    },
    {
     "term": "Suffix",
     "definition": "The part of an IP address that identifies the computer within its network."
    },
    {
     "term": "Address class",
     "definition": "One of the fixed address formats, A to E, that decides how the 32 bits split between prefix and suffix; the class is identified by the first four bits."
    },
    {
     "term": "Dotted decimal notation",
     "definition": "The convention for writing a 32-bit address as four decimal bytes separated by dots."
    },
    {
     "term": "Directed broadcast",
     "definition": "An address with a network prefix and an all-1s suffix, broadcast to every host on the specified network."
    },
    {
     "term": "Limited broadcast",
     "definition": "The all-1s prefix with all-1s suffix, broadcast on the local network only."
    },
    {
     "term": "Loopback",
     "definition": "An address with prefix 127 and any suffix, used for testing."
    },
    {
     "term": "Multi-homed host",
     "definition": "A host, which does not forward packets, connected to more than one network, with one address per interface."
    },
    {
     "term": "IPv4",
     "definition": "A 32-bit address that uniquely and universally defines the connection of a device to the internet; the address space is 2^32 addresses."
    },
    {
     "term": "Net ID",
     "definition": "The network part of an IPv4 address, found by ANDing the address with the mask."
    },
    {
     "term": "Host ID",
     "definition": "The host part of an IPv4 address, the bits the mask leaves as 0."
    },
    {
     "term": "Mask",
     "definition": "A 32-bit number of contiguous 1s followed by contiguous 0s, used to find the Net ID and the Host ID."
    },
    {
     "term": "CIDR prefix length",
     "definition": "The number of 1s in the mask, written after a slash: /8 for 255.0.0.0, /16 for 255.255.0.0, /24 for 255.255.255.0."
    },
    {
     "term": "Classful addressing",
     "definition": "Allocation in which the address space is divided into the five fixed classes, which wastes a large part of the space."
    },
    {
     "term": "Classless addressing",
     "definition": "Allocation in blocks of any power-of-two size written x.y.z.t/n, with the addresses contiguous and the first address divisible by the block size."
    },
    {
     "term": "Block",
     "definition": "A contiguous run of addresses of a power-of-two size whose first address is evenly divisible by that size, written x.y.z.t/n."
    },
    {
     "term": "NAT",
     "definition": "Network Address Translation: a site uses private addresses internally and one external address, rewriting addresses and ports through a translation table."
    },
    {
     "term": "Private address",
     "definition": "One of the ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16, used inside a site and not routed on the internet."
    },
    {
     "term": "Translation table",
     "definition": "The NAT table with five columns: private address, private port, external address, external port, transport protocol."
    },
    {
     "term": "IPv6",
     "definition": "A 128-bit address, 16 bytes or 32 hex digits, written in hexadecimal colon notation with eight groups of four digits."
    },
    {
     "term": "Hexadecimal colon notation",
     "definition": "The IPv6 writing convention: eight groups of four hexadecimal digits separated by colons, with leading zeros droppable and one run of zero groups replaceable by a double colon."
    },
    {
     "term": "Type prefix",
     "definition": "The leading bits of an IPv6 address that give its type, replacing IPv4's classes: 010 provider-based unicast, 1111 1110 10 link local, 1111 1111 multicast, and so on."
    }
   ],
   "oral": [
    {
     "concept": "What is an IP address made of, and why does the split matter?",
     "answer": "An IP address is a 32-bit number, unique throughout the internet, made of a prefix and a suffix. The prefix identifies the network the computer is connected to and the suffix identifies the computer within that network, so the address is used for efficient routing: a router can forward on the network part alone. Each network has a unique number and each host on a network has a unique number; network numbers are coordinated globally, while host addresses can be allocated locally, because a host address only has to be unique within its own network. The IP designers chose 32 bits and then had to decide how to divide them: a large prefix with a small suffix gives many networks with few hosts, a small prefix with a large suffix gives few networks with many hosts, so they chose multiple formats, the address classes."
    },
    {
     "concept": "How do you tell the class of an address, and what are the ranges?",
     "answer": "Look at the first four bits in binary, or at the first dotted decimal number. Class A starts with 0, class B with 10, class C with 110, class D with 1110 and class E with 1111. In dotted decimal the ranges are: A, 0 through 127; B, 128 through 191; C, 192 through 223; D, 224 through 239; E, 240 through 255. Classes A, B and C are the primary classes used for ordinary host addressing, D is multicast and E is reserved. The split follows the class: one byte of network in class A, two in B, three in C."
    },
    {
     "concept": "What do the special addresses mean?",
     "answer": "Five combinations are reserved. An all-0s prefix with an all-0s suffix means this computer and is used during bootstrap. A network prefix with an all-0s suffix identifies the network itself. A network prefix with an all-1s suffix is a directed broadcast, sent to every host on that specified network. The all-1s prefix with an all-1s suffix is the limited broadcast, which stays on the local network. A prefix of 127 with any suffix is loopback, used for testing the local stack."
    },
    {
     "concept": "How do you find the first address, the last address and the number of addresses of a classless block?",
     "answer": "A block is written x.y.z.t/n, where /n is the mask, n consecutive 1s followed by 0s. The first address is found by setting the rightmost 32 minus n bits to 0, which is the same as ANDing the address with the mask. The last address is found by setting the rightmost 32 minus n bits to 1, which is the same as ORing the address with the complement of the mask. The number of addresses is 2 to the power 32 minus n, which is also the mask's complement read as a decimal plus 1. For 205.16.37.39/28 the mask is 255.255.255.240, so the first address is 205.16.37.32, the last is 205.16.37.47 and the block holds 16 addresses. A block must also be contiguous, its size a power of two, and its first address divisible by its size."
    },
    {
     "concept": "How does NAT work, and what does the translation table hold?",
     "answer": "NAT lets a site use private addresses internally and a single external address for everything leaving the site. The benefits the slide gives are one IP address shared among many devices, and a dynamic address for a home user to share. The private ranges are 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255 and 192.168.0.0 to 192.168.255.255. On the way out the NAT router replaces the private source address with the public address, and on the way back it replaces the destination with the private address. The translation table has five columns: private address, private port, external address, external port and transport protocol. Two hosts behind the same public address are told apart by the port, which is why both an address and a port are in the table."
    },
    {
     "concept": "Why did classful addressing run out, and how do classless addressing and IPv6 answer it?",
     "answer": "Classful addressing wastes a large part of the address space: the block sizes are fixed at 16,777,216 addresses for class A, 65,536 for class B and 256 for class C, so a site that needs 300 addresses must take a whole class B block and waste the rest. Classless addressing removes the fixed classes: a block can be any power-of-two size, written x.y.z.t/n, with the restrictions that the addresses are contiguous and the first address is divisible by the block size. The ISP example shows the result, 190.100.0.0/16 split into /24, /25 and /26 blocks for three groups of customers, 40,960 allocated and 24,576 left. IPv6 answers the same problem from the other side, with 128-bit addresses, written as eight groups of hexadecimal digits in colon notation, where a run of zero groups can be replaced by a double colon, and type prefixes replace the classes."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: What is an OUI, and where does it appear in a MAC address?",
     "answer": "The Organizationally Unique Identifier is a 24-bit number that uniquely identifies a supplier, manufacturer or other organization worldwide, bought from the IEEE authority. It is combined with a 24-bit vendor-assigned number to form a MAC address, and the first three bytes of the address are the OUI."
    },
    {
     "question": "Q: Why did the IP designers choose classes instead of one fixed split?",
     "answer": "Because of a variety of technologies, the design had to allow for both large and small networks. A large prefix with a small suffix gives many networks with few hosts each, and a small prefix with a large suffix gives few networks with many hosts each, so the designers chose a compromise: multiple address formats, each called an address class."
    },
    {
     "question": "Q: What is the class of each address? 00000001 00001011 00001011 11101111, 11000001 10000011 00011011 11111111, 14.23.120.8, 252.15.111.x",
     "answer": "The first bit is 0, so the first is class A. The first bits are 110, so the second is class C. The first byte is 14, so the third is class A. The first byte is 252, so the fourth is class E."
    },
    {
     "question": "Q: Find the number of addresses in a range if the first address is 146.102.29.0 and the last address is 146.102.32.255.",
     "answer": "Subtract the first address from the last in base 256, giving 0.0.3.255; convert to base 10, 3 times 256 plus 255, and add 1. The number of addresses is 1024."
    },
    {
     "question": "Q: What are the restrictions on a classless block?",
     "answer": "The addresses in a block must be contiguous, the number of addresses in the block must be a power of 2, and the first address must be evenly divisible by the number of addresses. The mask consists of n consecutive 1s followed by 0s, with n any number between 0 and 32."
    },
    {
     "question": "Q: In the ISP example, how many addresses are still available after the three allocations?",
     "answer": "The ISP is granted 65,536 addresses in 190.100.0.0/16. Group 1 takes 64 blocks of 256, which is 16,384; group 2 takes 128 blocks of 128, 16,384; group 3 takes 128 blocks of 64, 8,192. Allocated is 40,960, so 24,576 addresses remain available."
    }
   ],
   "professorNote": "This deck prints numbered descriptions and worked examples rather than question-and-answer slides, so the questions above are the questions its own examples and statements answer, and every answer is the slide's working and wording.",
   "needsChecking": [
    {
     "text": "The private address table on the NAT slide is badly degraded in the scan: the three rows read 10.0.0.0 to 10.255.255.255 with 2^24, 172.16.0.0 to 172.31.255.255 with 2^20, and 192.168.0.0 to 192.168.255.255 with 2^16, but the printed totals in the right-hand column are partly unreadable and one reads 192.168.253.253 rather than 192.168.255.255.",
     "where": "Chapter 7, slide 201"
    },
    {
     "text": "The IPv6 abbreviation examples are printed in a font whose letter O and digit 0 are indistinguishable in the scan, so the groups shown as FFFO here may be FFF0 on the original slide.",
     "where": "Chapter 7, slides 203 and 204"
    },
    {
     "text": "The IPv6 expansion example 0:15::1:12:1213 is printed with a count of the missing groups that the scan renders as a garbled line; expanding it by the rule on the same slide gives two all-zero groups, which is what this lecture states.",
     "where": "Chapter 7, slide 204"
    },
    {
     "text": "The class D and class E rows of the blocks table give a single block of 268,435,456 addresses with no number-of-blocks value printed, so the table in this lecture shows 1 where the slide is blank.",
     "where": "Chapter 7, slide 188"
    },
    {
     "text": "The bitwise examples on slides 192 to 194 print the second operand and the results in a font that loses digits in the scan; the values used here were recomputed from the operation being demonstrated and agree with the dotted-decimal shortcuts the same slides give.",
     "where": "Chapter 7, slides 192 to 194"
    }
   ],
   "recap": [
    "A MAC address is 48 bits: a 24-bit OUI that names the manufacturer plus 24 vendor-assigned bits.",
    "An IP address is 32 bits split into a network prefix and a host suffix, and the class decides where the split falls.",
    "The class comes from the first four bits, or from the first number: A 0 to 127, B 128 to 191, C 192 to 223, D 224 to 239, E 240 to 255.",
    "Special addresses mean this computer, this network, directed broadcast, limited broadcast and loopback; an address belongs to an interface, so a router has one per network.",
    "The mask is contiguous 1s then 0s, and the prefix length /n counts them: /8, /16 and /24 are the classful defaults.",
    "Classful addressing wastes space; classless blocks are x.y.z.t/n with the size a power of two, the addresses contiguous and the first address divisible by the size.",
    "First address is address AND mask, last is address OR the mask's complement, and the count is 2 to the power 32 - n.",
    "NAT hides a site behind one address using a five-column table, and IPv6 replaces the classes with 128 bits and type prefixes."
   ]
  },
  {
   "title": "Routing: Delivery Schemes, Distance Vector, Link State and Path Vector",
   "summary": "How packets find a path: what a routing table is for, the two intradomain algorithm families, and the path-vector scheme that runs between networks.",
   "bigPicture": "This chapter is about the decision that comes before forwarding. Routing is choosing the route, in a circuit-switched telephone network as much as in the Internet, and it works from a routing table built either by hand or by a protocol. It opens with the five delivery schemes, unicast, anycast, multicast, geocast and broadcast, and says plainly that unicast dominates the Internet. Then it splits routing into static and dynamic, and the dynamic half into the two classic families: distance vector, which uses Bellman-Ford and only knows what its neighbours tell it, and link state, which floods the whole topology to every node and runs Dijkstra on the map it built. A twenty-line summary ties routing to routers, autonomous systems, IGPs and EGPs, metrics, VLANs, NAT, QoS, loops, the RIB, equal-cost multipath, convergence and traceroute. It closes with OLSR for mobile ad hoc networks, with path vector routing, which is what runs between autonomous systems and which BGP is described as, and with path selection: prefix length first, then metric, then administrative distance.",
   "sections": [
    {
     "heading": "What routing is",
     "define": "**Routing** is choosing the traffic route within a network or across multiple networks. It is done in many kinds of network: circuit-switched networks such as the public switched telephone network, computer networks such as the Internet, and transport networks with their roads and highways. In a **packet-switched network** routing is the high-level decision to forward packets from a source to a destination through an intermediate network node, using a specific packet-forwarding mechanism.",
     "explain": "**Packet forwarding** transfers logically directed packets from one network interface to another. The intermediate nodes are network hardware devices such as routers, bridges, gateways, firewalls and switches, though a general-purpose computer can also transfer packets and perform routing without hardware optimised for the task. The routing process directs packets according to a **routing table** that tracks routes to multiple network destinations, which is why constructing and maintaining that table in the router's memory matters. Most routing algorithms use one network path at a time; **multipath routing** allows several alternate routes.",
     "example": "Routing is often contrasted with bridging, on the assumption that network addresses are structured and that similar addresses mean proximity in the network. A structured address lets one routing table entry stand for a route to a group of devices.",
     "connect": "That contrast is the reason routing beats bridging in large networks: the table can be summarised by address structure, which is what the earlier lecture's prefix and suffix made possible.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Term",
        "What it means on the slide"
       ],
       "rows": [
        [
         "Routing",
         "the high-level decision to forward packets from a source to a destination through an intermediate node"
        ],
        [
         "Packet forwarding",
         "transferring a packet from one network interface to another"
        ],
        [
         "Routing table",
         "the table in the router's memory that tracks routes to network destinations"
        ],
        [
         "Multipath routing",
         "using multiple alternate routes instead of one path at a time"
        ]
       ],
       "caption": "The vocabulary the opening slide fixes.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slide 207"
      }
     ]
    },
    {
     "heading": "Delivery schemes: unicast, anycast, multicast, geocast, broadcast",
     "define": "Routing schemes differ in how they deliver messages. **Unicast** delivers a message to a single specific node. **Anycast** delivers to anyone out of a group of nodes, typically the one nearest to the source. **Multicast** delivers to a group of nodes that have expressed interest in receiving the message. **Geocast** delivers to a geographic area. **Broadcast** delivers to all nodes in the network.",
     "explain": "Unicast is the dominant form of message delivery on the Internet, and the slides say the chapter focuses on unicast routing algorithms.",
     "example": "The five are not five protocols but five contracts about the audience: one node, one of a group, all of a group, everyone in a place, or everyone.",
     "connect": "Because unicast dominates, the algorithms that follow are all described in unicast terms: one source, one destination, one best path.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Scheme",
        "Who receives the message"
       ],
       "rows": [
        [
         "Unicast",
         "a single specific node"
        ],
        [
         "Anycast",
         "anyone out of a group, typically the nearest to the source"
        ],
        [
         "Multicast",
         "a group of nodes that have expressed interest"
        ],
        [
         "Geocast",
         "a geographic area"
        ],
        [
         "Broadcast",
         "all nodes in the network"
        ]
       ],
       "caption": "The five delivery schemes the slide lists.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slide 208"
      }
     ]
    },
    {
     "heading": "Static and dynamic routing",
     "define": "**Static routing**, or non-dynamic routing, means a manually configured routing table, which works on a small network. On large networks it is impossible to build tables by hand, because complex topologies change rapidly. **Dynamic routing** solves this by building the routing table automatically from information carried by routing protocols, so that the network runs almost autonomously and avoids faults and blocks. Dynamic routing dominates the Internet.",
     "explain": "The slide's exception is worth keeping: most public switched telephone networks still use **pre-computed** routing tables with **backup routes**, in case the more direct routes are blocked.",
     "example": "A five-router lab can be configured by hand in an afternoon; a network that gains and loses links every minute cannot, which is the whole argument for a protocol.",
     "connect": "Dynamic routing splits into two algorithm families, and the chapter takes them in turn.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Static routing",
        "Dynamic routing"
       ],
       "rows": [
        [
         "Table built by",
         "hand, by the administrator",
         "the routing protocols, automatically"
        ],
        [
         "Fits",
         "small networks",
         "large networks whose topology changes"
        ],
        [
         "Examples on the slide",
         "manually configured tables, PSTN pre-computed tables with backups",
         "RIP, OSPF, EIGRP"
        ]
       ],
       "caption": "Static and dynamic routing as the slide contrasts them.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 208 to 209"
      }
     ]
    },
    {
     "heading": "Distance vector algorithms and Bellman-Ford",
     "define": "The **distance vector** algorithm uses the **Bellman-Ford** algorithm. It assigns a cost number to each link between each node in the network, and a node sends information from point A to point B through the route with the lowest cost, which is the sum of the costs of the links between the nodes.",
     "explain": "When a node first begins, it knows only its immediate neighbours and the direct cost of reaching them. That information, a destination list with the total cost and the next hop for each, is its routing or distance table. Each node regularly evaluates its current total cost to reach each destination against the information each neighbouring node sends it. Neighbours examine that information, compare it with what they already know, and insert it into their routing table if it is an improvement. Over time every node in the network learns the best next hop and the lowest total cost to every destination.",
     "example": "When a node goes down, the node that used it as a next hop discards that entry and creates new routing table information, which it sends to its neighbours; they pass the change on, and eventually every node has received the update and found new routes to every reachable destination.",
     "connect": "The word vector is literal: each node sends a vector of distances, one per destination, to its neighbours, and never the topology itself.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Step",
        "What the node does"
       ],
       "rows": [
        [
         "1",
         "Starts knowing only its immediate neighbours and the direct cost to each"
        ],
        [
         "2",
         "Holds a distance table of destination, total cost, next hop"
        ],
        [
         "3",
         "Receives each neighbour's distance vector and compares it with its own table"
        ],
        [
         "4",
         "Keeps the neighbour's entry only if it is an improvement"
        ],
        [
         "5",
         "On a link failure, discards the affected entry and sends the update on"
        ]
       ],
       "caption": "The distance vector exchange as the slide describes it.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 209 and 210"
      }
     ]
    },
    {
     "heading": "Routing in twenty lines: routers, protocols and metrics",
     "define": "The deck's twenty-line summary is the examinable core of the chapter. Routing is fundamental in computer networking, enabling efficient and reliable transmission across interconnected networks, and it is the selection of the best path for packets from a source device to a destination device. **Routers** examine the destination IP address of incoming packets and decide the next hop. **Routing algorithms** calculate the optimal path from factors including network topology, available bandwidth and network congestion, and **routing tables** in routers hold network addresses with their next hops.",
     "explain": "On protocol families: static routing configures routes by hand, while dynamic protocols exchange routing information to update tables automatically. **Interior Gateway Protocols** such as OSPF and RIP are used within an autonomous system, and **Exterior Gateway Protocols** such as BGP exchange information between autonomous systems. Routing protocols use **metrics** such as hop count, bandwidth or delay to choose the best path. The **Shortest Path First** algorithm, used in link-state protocols like OSPF, computes the shortest path tree from each router to all others, while distance vector protocols like RIP use Bellman-Ford and exchange routing tables periodically.",
     "example": "On the rest: VLANs divide a network into separate broadcast domains and need inter-VLAN routing; NAT translates private to public addresses so many devices share one public address; QoS mechanisms in routers prioritise traffic by rule; **routing loops** occur when information is wrong and packets circulate; TTL and hop count limits prevent loops; the **RIB** is the database of all routing information learned from every source; equal-cost multipath balances load across paths of the same cost; **convergence** is routers agreeing on the best path after a change; and administrators monitor and troubleshoot with tools such as traceroute.",
     "connect": "Read as a list, it is the chapter's contents page, and each line is one thing to be able to say in a sentence.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Term from the twenty lines",
        "One-line meaning"
       ],
       "rows": [
        [
         "IGP",
         "a routing protocol used inside one autonomous system, such as OSPF or RIP"
        ],
        [
         "EGP",
         "a routing protocol used between autonomous systems, such as BGP"
        ],
        [
         "Metric",
         "the value a protocol uses to compare paths: hop count, bandwidth, delay"
        ],
        [
         "RIB",
         "the database of all routing information a router has learned"
        ],
        [
         "ECMP",
         "equal-cost multipath, load balancing over paths of the same cost"
        ],
        [
         "Convergence",
         "routers agreeing on the best paths and updating their tables after a change"
        ]
       ],
       "caption": "Six of the twenty lines, with the meaning the slide gives each.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 210 to 213"
      }
     ]
    },
    {
     "heading": "Link state algorithms and Dijkstra",
     "define": "In a **link state** algorithm the primary data is a **graphical map of the network**, built by every node. Each node floods the entire network with information about its neighbouring nodes, and each node independently constructs the map from that information. Using the map, each router independently determines its minimum cost path to all other nodes with a standard shortest path algorithm, such as **Dijkstra's**.",
     "explain": "The result is a **tree** with the current node as its root, and the path through the tree from the root to any other node is the minimum cost path to that node. The tree is then used to build the routing table that gives the best next hop for each destination.",
     "example": "Every node has the same map but a different root, so every node computes a different tree from identical information.",
     "connect": "That is the deep difference from distance vector: here each node knows the whole topology and computes, where there each node only knows what its neighbours claim.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Distance vector",
        "Link state"
       ],
       "rows": [
        [
         "Algorithm",
         "Bellman-Ford",
         "Dijkstra, shortest path first"
        ],
        [
         "What is exchanged",
         "a vector of distances per destination, to neighbours",
         "link information, flooded to the whole network"
        ],
        [
         "What a node knows",
         "its neighbours' claimed distances",
         "the whole topology, as a map"
        ],
        [
         "Result",
         "next hop and total cost per destination",
         "a shortest path tree rooted at the node"
        ]
       ],
       "caption": "The two intradomain families side by side, from the slides' descriptions.",
       "source": "interpretation",
       "sourceNote": "Built from Chapter 8, slides 209, 210 and 213"
      }
     ]
    },
    {
     "heading": "OLSR: link state for mobile ad hoc networks",
     "define": "**OLSR**, the Optimized Link State Routing protocol, is an optimised link state algorithm for ad hoc mobile networks. It uses control traffic and **hello** and **topology control** (TC) messages to discover and propagate link state information through the ad hoc mobile network.",
     "explain": "Using hello messages, each node detects information about its **2-hop neighbours** and selects a set of **multipoint relays** (MPR). MPR is what distinguishes OLSR from other link-state protocols: only the relays chosen forward the topology information, which cuts the flooding.",
     "example": "A network of moving nodes with no fixed infrastructure is the case: the topology changes constantly, so flooding every change to everyone would swamp the links.",
     "connect": "It is the same link-state idea as OSPF, adapted to a network where bandwidth and battery are scarce.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "OLSR term",
        "Meaning on the slide"
       ],
       "rows": [
        [
         "Hello message",
         "lets a node detect its 2-hop neighbour information"
        ],
        [
         "TC message",
         "topology control, propagates link state through the network"
        ],
        [
         "MPR",
         "multipoint relay, the selected nodes that forward the information"
        ]
       ],
       "caption": "The OLSR terms the slide names.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 213 and 214"
      }
     ]
    },
    {
     "heading": "Path vector routing between autonomous systems",
     "define": "Distance vector and link state are both **intradomain** protocols: they are used inside an autonomous system and not between autonomous systems. Both are cumbersome on large networks. Distance vector routing is unstable if there are more than a few hops in the domain, and link state routing needs huge resources to compute the routing table and adds traffic through flooding. **Path vector routing** is used for interdomain routing.",
     "explain": "It is similar to distance vector, but assumes one node, possibly several, in each autonomous system acts on behalf of the whole system. That node is the **speaker node**: it creates a routing table and advertises it to the speaker nodes of neighbouring autonomous systems. The idea is the same as distance vector except that only speaker nodes communicate with each other, and a speaker announces its **route**, not a metric to a node. Path vector routing is described in **RFC 1322**.",
     "example": "The difference from distance vector is what is advertised: instead of a destination with a distance, the advertisement is a destination with a **path description**, the sequence of routing domains the reachability information has crossed, carried in a path attribute.",
     "connect": "That path is what lets the receiving network apply policy rather than just arithmetic, which is the reason interdomain routing works the way it does.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Distance vector",
        "Path vector"
       ],
       "rows": [
        [
         "Scope",
         "intradomain",
         "interdomain"
        ],
        [
         "Who speaks",
         "every node to its neighbours",
         "speaker nodes to neighbouring speaker nodes"
        ],
        [
         "What is advertised",
         "destination and distance",
         "destination and the path of domains"
        ],
        [
         "Defined in",
         "the slides' Bellman-Ford description",
         "RFC 1322"
        ]
       ],
       "caption": "Path vector against distance vector, as the slide distinguishes them.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 214 and 215"
      }
     ]
    },
    {
     "heading": "Path selection: prefix length, metric, administrative distance",
     "define": "To select a route you apply **routing metrics** to several routes and select, or predict, the best one. Metrics are calculated by the routing algorithms and can cover bandwidth, network delay, number of hops, path cost, load, MTU, reliability and cost of communication. The routing table stores only the best route, while the link-state topological database can store all the information.",
     "explain": "For overlapping or equivalent routes the algorithm applies three factors in order. **Prefix length** first: the longer subnet mask takes precedence, whether or not the routes come from the same routing protocol. **Metric** second: the lower metric or cost wins, valid only within the same routing protocol. **Administrative distance** third: routes learned from more reliable routing protocols win, valid only between different protocols. Because a metric is specific to its protocol, a multiprotocol router needs external heuristics to choose between protocols; on Cisco routers an administrative distance is assigned to each route, and the lower it is the more the route is trusted.",
     "example": "Two routes to 10.1.2.0, one a /16 learned by RIP and one a /24 learned by OSPF, are decided by prefix length first: the /24 wins before any metric is compared.",
     "connect": "That ordering explains why a more specific route from a less trusted protocol can still beat a summary route, and why administrators configure host routes for specific devices when they need tighter control.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Order",
        "Factor",
        "Rule",
        "Scope"
       ],
       "rows": [
        [
         "1",
         "Prefix length",
         "the longer subnet mask wins",
         "within and between protocols"
        ],
        [
         "2",
         "Metric",
         "the lower cost wins",
         "within one protocol only"
        ],
        [
         "3",
         "Administrative distance",
         "the more trusted protocol wins",
         "between protocols only"
        ]
       ],
       "caption": "The three selection factors, in the order the slide applies them.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 215 and 216"
      }
     ]
    },
    {
     "heading": "Centralised, source and hop-by-hop routing",
     "define": "On some small systems a single central device predetermines the complete path of each packet; on other small systems the complete path is predetermined depending on which edge device injects the packet. In both, the route planning device needs a great deal of information about which devices are connected and how, and can then find the best route with an algorithm such as A* search.",
     "explain": "In high-speed systems a single device cannot compute the full path for every packet, because too many are sent every second. The earlier high-speed systems solved this by setting up a circuit-switched relay channel for the first packet between a source and a destination, with later packets following the same route without recalculation until the channel is disconnected. Later high-speed systems inject packets into the network without computing the full path at that device. In a large-scale system there are too many connections, changing too often, to know how everything is connected, so these systems use **hop-by-hop routing**.",
     "example": "The progression is worth holding as a rule: the more packets and the more change, the less any one device can know, and the more the decision has to be pushed out to each hop.",
     "connect": "Hop-by-hop is the model the Internet uses, and it is why every router keeps its own table rather than being told the whole path.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "System size",
        "How the path is decided"
       ],
       "rows": [
        [
         "Small",
         "one central device predetermines the full path, or the edge device does"
        ],
        [
         "High speed, earlier",
         "a circuit-switched relay channel is set up for the first packet and reused"
        ],
        [
         "High speed, later",
         "packets are injected without computing the full path"
        ],
        [
         "Large scale",
         "hop-by-hop routing, each router decides the next hop"
        ]
       ],
       "caption": "The four cases the slide walks through.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slides 217 and 218"
      }
     ]
    },
    {
     "heading": "Deterministic and randomised routing",
     "define": "For most systems **deterministic dynamic routing** algorithms are used: when a device chooses a route to a specific endpoint it always selects the same route, until it receives information that another route is superior. Some algorithms instead use a **random** algorithm to choose intermediate targets, so that traffic avoids switching hotspots and congestion; the slide names **Valiant's paradigm** for this.",
     "explain": "On many early telephone switches the randomiser was used to select the start of a path through a multi-stage switch fabric.",
     "example": "A deterministic router sends every packet of a flow the same way, which is predictable and easy to debug; a randomised one spreads load, at the cost of order and of knowing where a packet went.",
     "connect": "That is the last design choice in the chapter, and it closes the loop back to the first slide's point that most routing algorithms use one path at a time while multipath routing does not.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "",
        "Deterministic routing",
        "Randomised routing"
       ],
       "rows": [
        [
         "Choice",
         "always the same route until better information arrives",
         "a randomly chosen intermediate target"
        ],
        [
         "Purpose",
         "predictable, stable paths",
         "avoid congestion and hotspots"
        ],
        [
         "Named on the slide",
         "deterministic dynamic routing algorithms",
         "Valiant's paradigm"
        ]
       ],
       "caption": "The two ways of choosing a path, as the slide contrasts them.",
       "source": "lecture",
       "sourceNote": "Chapter 8, slide 218"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "Routing",
     "definition": "Choosing the traffic route within a network or across multiple networks, the high-level decision to forward packets from a source to a destination through an intermediate node."
    },
    {
     "term": "Packet forwarding",
     "definition": "Transferring logically directed network packets from one network interface to another."
    },
    {
     "term": "Routing table",
     "definition": "The table in the router's memory that tracks routes to multiple network destinations and stores only the best route."
    },
    {
     "term": "Multipath routing",
     "definition": "A technique that lets a user take multiple alternate routes, where most routing algorithms use one path at a time."
    },
    {
     "term": "Unicast",
     "definition": "Delivery to a single specific node; the dominant form of delivery on the Internet."
    },
    {
     "term": "Anycast",
     "definition": "Delivery to anyone out of a group of nodes, typically the one nearest to the source."
    },
    {
     "term": "Multicast",
     "definition": "Delivery to a group of nodes that have expressed interest in receiving the message."
    },
    {
     "term": "Geocast",
     "definition": "Delivery to a geographic area."
    },
    {
     "term": "Broadcast",
     "definition": "Delivery to all nodes in the network."
    },
    {
     "term": "Static routing",
     "definition": "Routing with a manually configured table, practical on small networks."
    },
    {
     "term": "Dynamic routing",
     "definition": "Building the routing table automatically from information carried by routing protocols, so the network runs almost autonomously."
    },
    {
     "term": "Distance vector",
     "definition": "A routing algorithm family using Bellman-Ford, in which each node tells its neighbours the total cost it knows to each destination."
    },
    {
     "term": "Bellman-Ford",
     "definition": "The algorithm behind distance vector routing, assigning a cost to each link and choosing the route with the lowest sum of costs."
    },
    {
     "term": "Link state",
     "definition": "A routing algorithm family in which each node floods the network with its link information, builds a map, and runs a shortest path algorithm on it."
    },
    {
     "term": "Dijkstra",
     "definition": "The standard shortest path algorithm used in link state routing, producing a shortest path tree rooted at the computing node."
    },
    {
     "term": "IGP",
     "definition": "Interior Gateway Protocol, such as OSPF or RIP, used within an autonomous system to exchange routing information."
    },
    {
     "term": "EGP",
     "definition": "Exterior Gateway Protocol, such as BGP, used to exchange routing information between autonomous systems."
    },
    {
     "term": "Metric",
     "definition": "The value a routing protocol uses to compare paths, such as hop count, bandwidth or delay."
    },
    {
     "term": "RIB",
     "definition": "Routing Information Base: the database in a router holding all routing information learned from different sources."
    },
    {
     "term": "Administrative distance",
     "definition": "A value assigned to each route on Cisco routers so that routes from more reliable protocols are preferred; the lower the distance, the more trusted the route."
    },
    {
     "term": "Convergence",
     "definition": "Routers agreeing on the best paths and updating their routing tables after a network change or failure."
    },
    {
     "term": "ECMP",
     "definition": "Equal-cost multipath routing, load balancing across several paths of exactly the same cost."
    },
    {
     "term": "OLSR",
     "definition": "Optimized Link State Routing, a link state protocol for ad hoc mobile networks that uses hello and topology control messages and multipoint relays."
    },
    {
     "term": "MPR",
     "definition": "Multipoint relay: the nodes OLSR selects, using 2-hop neighbour information, to forward link state information."
    },
    {
     "term": "Path vector",
     "definition": "An interdomain routing scheme in which a speaker node of each autonomous system advertises routes, as a destination with the path of domains, to neighbouring speaker nodes; described in RFC 1322."
    },
    {
     "term": "Speaker node",
     "definition": "The node in an autonomous system that creates a routing table on behalf of the whole system and advertises it to neighbouring autonomous systems."
    },
    {
     "term": "Hop-by-hop routing",
     "definition": "Routing in large-scale systems where no device knows the full path and each router decides only the next hop."
    },
    {
     "term": "Valiant's paradigm",
     "definition": "A randomised routing approach that sends traffic to randomly chosen intermediate targets to avoid congestion and hotspots."
    }
   ],
   "oral": [
    {
     "concept": "What is routing, and how does it differ from packet forwarding?",
     "answer": "Routing is choosing the traffic route within a network or across multiple networks. In a packet-switched network it is the high-level decision to forward packets from a source to a destination through an intermediate network node, using a specific packet-forwarding mechanism. Packet forwarding is the narrower act: transferring logically directed packets from one network interface to another. The intermediate nodes are routers, bridges, gateways, firewalls and switches, and the routing process directs packets according to a routing table that tracks routes to network destinations, which is why building and maintaining that table in the router's memory matters. Routing is often contrasted with bridging on the assumption that addresses are structured and that similar addresses mean proximity, and a structured address lets one table entry represent a route to a group of devices, which is why routing dominates in large networks."
    },
    {
     "concept": "What are the five delivery schemes?",
     "answer": "Unicast delivers a message to a single specific node; anycast delivers to anyone out of a group of nodes, typically the one nearest to the source; multicast delivers to a group of nodes that have expressed interest in receiving the message; geocast delivers to a geographic area; and broadcast delivers to all nodes in the network. Unicast is the dominant form of message delivery on the Internet, and the chapter's algorithms are unicast algorithms."
    },
    {
     "concept": "How does a distance vector algorithm work?",
     "answer": "It uses the Bellman-Ford algorithm and assigns a cost number to each link between nodes, sending information from A to B along the route with the lowest total cost. A node starts knowing only its immediate neighbours and the direct cost of reaching them, and holds a distance table of destination, total cost and next hop. Each node regularly evaluates its cost to each destination against what its neighbours send, and neighbours compare that information with what they already know and insert it only if it is an improvement. Over time every node learns the best next hop and the lowest cost to every destination. When a node goes down, the node that used it as a next hop discards the entry, creates new table information, and tells its neighbours, and the update spreads until every node has found new routes."
    },
    {
     "concept": "How does a link state algorithm work, and how does it differ from distance vector?",
     "answer": "In a link state algorithm each node floods the entire network with information about its neighbouring nodes, and every node independently builds a graphical map of the network from that information. Using the map, each router runs a standard shortest path algorithm, such as Dijkstra's, to find its minimum cost path to every other node. The result is a tree rooted at the current node, and the tree is used to build the routing table that gives the best next hop to each destination. The difference from distance vector is what a node knows: in distance vector it knows only the distances its neighbours claim, while in link state it knows the whole topology and computes for itself. Link state needs more resources to compute and adds traffic from flooding, which is why it is not used for interdomain routing."
    },
    {
     "concept": "Why is path vector routing used between autonomous systems?",
     "answer": "Distance vector and link state are both intradomain protocols: they are used inside an autonomous system and not between autonomous systems, and both are cumbersome on large networks. Distance vector routing is unstable if there are more than a few hops in the domain, and link state needs huge resources to compute the routing table and adds traffic through flooding. Path vector routing is used for interdomain routing. It assumes that one node, possibly several, in each autonomous system acts on behalf of the whole system: the speaker node, which creates a routing table and advertises it to speaker nodes in neighbouring autonomous systems. Only speaker nodes communicate with each other, and a speaker announces its route rather than a metric. The advertisement is a destination plus the path of routing domains the information has crossed, carried in a path attribute, and the scheme is described in RFC 1322."
    },
    {
     "concept": "In what order are overlapping routes chosen, and why does the order matter?",
     "answer": "Three factors, in order. First prefix length: the longer subnet mask takes precedence, whether the routes come from the same routing protocol or not. Second metric: the lower metric or cost has priority, valid only within the same routing protocol. Third administrative distance: routes learned from more reliable routing protocols have priority, valid only between different routing protocols. The order matters because a metric is specific to its protocol, so it cannot be compared across protocols; administrative distance is the external heuristic a multiprotocol router uses instead, and on Cisco routers the lower the administrative distance the more the route is trusted. Prefix length comes first because a more specific route describes a smaller destination, so it beats a summary route regardless of which protocol learned it."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: What are the delivery schemes, and which one dominates the Internet?",
     "answer": "Unicast, anycast, multicast, geocast and broadcast. Unicast delivers to a single specific node, anycast to anyone out of a group of nodes, typically the nearest to the source, multicast to a group that has expressed interest, geocast to a geographic area and broadcast to all nodes in the network. Unicast is the dominant form of message delivery on the Internet."
    },
    {
     "question": "Q: Why is static routing impossible on large networks, and what is the alternative?",
     "answer": "With large networks it is impossible to manually construct routing tables, since complex topologies change rapidly. Dynamic routing solves this by automatically constructing the routing table from the information carried by routing protocols, so the network runs almost autonomously and avoids faults and blocks. Dynamic routing dominates the Internet, with protocols such as RIP, OSPF and EIGRP. The slide notes that most PSTNs use pre-computed routing tables and backup routes instead."
    },
    {
     "question": "Q: Which algorithm does distance vector routing use, and which does link state routing use?",
     "answer": "Distance vector routing uses the Bellman-Ford algorithm, assigning a cost to each link and choosing the route with the lowest total cost. Link state routing uses a standard shortest path algorithm such as Dijkstra's, run on a map of the network that each node builds from flooded link information, producing a tree rooted at that node."
    },
    {
     "question": "Q: What distinguishes OLSR from other link state protocols?",
     "answer": "Its use of multipoint relays (MPR). OLSR uses hello and topology control messages to discover and propagate link state information in an ad hoc mobile network, and using hello messages each node detects 2-hop neighbour information and selects a series of multipoint relays, which is what distinguishes OLSR from other link-state routing protocols."
    },
    {
     "question": "Q: What are the three factors used to select between overlapping routes?",
     "answer": "Prefix length first, where the longer subnet mask takes precedence, whether within a routing protocol or between protocols; metric second, where the lower metric or cost has priority, valid only within the same routing protocol; and administrative distance third, where routes learned from more reliable routing protocols have priority, valid only between different routing protocols."
    },
    {
     "question": "Q: How does a large-scale system route packets, and why?",
     "answer": "It uses hop-by-hop routing. In a large-scale system there are too many connections between devices, and they change frequently, so it is impossible to know how all the devices are connected. That is why a single device cannot predetermine the complete path of each packet, as a small system's central device can."
    }
   ],
   "professorNote": "This deck prints numbered descriptions rather than question-and-answer slides, so the questions above are the questions its own statements answer, and every answer is the slide's wording.",
   "needsChecking": [
    {
     "text": "This chapter's deck is text only: there is no topology diagram, no algorithm trace and no table of metrics anywhere in the 13 pages, so the tables in this lecture were built from the slides' prose rather than from a figure.",
     "where": "Whole deck"
    },
    {
     "text": "The text layer of this deck is badly degraded and several passages are not recoverable: the distance vector description of what a node sends is garbled in the middle (\"the node sends information from point A to point B through a route\"), and the twenty-line summary has whole lines whose numbers and words are missing (for example the line before \"Distance Vector protocols like RIP\"). The sense has been reconstructed from the surrounding sentences and is marked as interpretation where it is a reading rather than a quotation.",
     "where": "Chapter 8, slides 209, 211 and 214"
    },
    {
     "text": "The slide calls path vector routing \"trajectory vector routing\" in one paragraph and \"route vector routing\" in another; both are the same scheme, and the lecture uses path vector, the name the section heading gives.",
     "where": "Chapter 8, slides 214 and 215"
    },
    {
     "text": "The opening slide's list of network types ends in a garbled clause about roads and highways, and the sentence about bridges is cut off mid-word; the reading given here is the one the rest of the paragraph supports.",
     "where": "Chapter 8, slides 207 and 208"
    },
    {
     "text": "The deck mentions BGP as the exterior gateway protocol but never describes it, and the path vector section never names it; this lecture keeps to what the slides say rather than filling the gap.",
     "where": "Chapter 8, slides 211 and 215"
    }
   ],
   "recap": [
    "Routing is the high-level choice of route; forwarding is moving a packet from one interface to another, and both work from the routing table.",
    "Delivery is unicast, anycast, multicast, geocast or broadcast, and unicast is what the Internet mostly does.",
    "Static tables are built by hand and suit small networks; dynamic protocols build them automatically and dominate the Internet.",
    "Distance vector uses Bellman-Ford and tells neighbours a vector of distances; link state floods the topology and runs Dijkstra on the map.",
    "OLSR is link state for mobile ad hoc networks, using hello and TC messages and multipoint relays.",
    "Path vector runs between autonomous systems: speaker nodes advertise a destination with the path of domains it crossed, as RFC 1322 describes.",
    "Routes are chosen by prefix length first, then metric within a protocol, then administrative distance between protocols.",
    "Small systems can precompute a whole path; large ones cannot, so they route hop by hop, deterministically or with randomised intermediates."
   ]
  },
  {
   "title": "Ethernet Technologies: CSMA/CD, Fast Ethernet and Gigabit Ethernet",
   "summary": "The IEEE 802 family, the two ways to share a cable, and the three Ethernet speeds that followed from one MAC method.",
   "bigPicture": "This short chapter closes the subject by looking at the technology underneath everything else. The body that sets international LAN standards is the IEEE, and its LAN standards are the 802 series: one high-speed shared transmission medium, with the bandwidth shared among all connected stations by a media access control method, either CSMA/CD or token passing, each with a defined maximum number of stations and a maximum medium length. Ethernet is IEEE 802.3 and Token Ring is IEEE 802.5, and Ethernet won because CSMA/CD can run at much higher speeds. The chapter then takes CSMA apart: no central controller, every station participating in a distributed scheme, listening first, and, with collision detection added, jamming and backing off when two stations transmit at once. It ends with the speed ladder, Fast Ethernet at 100 Mbps and Gigabit Ethernet at 1 Gbps, both of which keep the same MAC method and change the hardware underneath.",
   "sections": [
    {
     "heading": "The IEEE 802 series and the MAC methods",
     "define": "The body responsible for international LAN standards is the **IEEE**, and all the different types of LAN are part of the **IEEE 802 series**. They operate over one network of high-speed shared transmission of bits, with all stations and their information frames sharing the transmission sessions. To ensure the bandwidth is shared equally among all connected stations, several **media access control** methods are used, including **CSMA/CD**, carrier sense multiple access with collision detection, and **token passing**.",
     "explain": "Each of those methods has a defined maximum number of connected stations and a maximum length of the transmission medium, and in practice the maximum distance is relatively small. That is why most local area networks of this type are made of multiple LAN **segments**, interconnected by devices such as repeaters or bridges and high-speed switches.",
     "example": "A single cable run can carry only so many stations over so many metres, so a building's network is a set of segments joined by devices that repeat or switch the frames.",
     "connect": "The two MAC methods are the fork in the road for the rest of the chapter: Ethernet takes CSMA/CD, Token Ring takes the token.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Term",
        "Meaning on the slide"
       ],
       "rows": [
        [
         "IEEE 802 series",
         "the family all LAN standards belong to"
        ],
        [
         "Media access control method",
         "how the shared bandwidth is divided among the stations"
        ],
        [
         "CSMA/CD",
         "one of the two methods the slide names"
        ],
        [
         "Token passing",
         "the other method the slide names"
        ],
        [
         "Segment",
         "one shared-medium piece of a LAN, joined to others by repeaters, bridges or switches"
        ]
       ],
       "caption": "The vocabulary the opening slide fixes.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slide 220"
      }
     ]
    },
    {
     "heading": "Ethernet and Token Ring: 802.3 against 802.5",
     "define": "**Ethernet** LANs are defined in **IEEE 802.3** and **Token Ring** LANs in **IEEE 802.5**. The slide's summary is that a LAN using the CSMA/CD method and one using a token-controlled MAC are the two classic shapes. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates, which became possible through advances in transmission technology.",
     "explain": "The reason given is worth keeping: the access method, not the cable, set the ceiling. CSMA/CD has no token to circulate, so as the medium got faster the method could keep up, while a token ring has to pass the token around the ring.",
     "example": "A modern building runs 802.3 to the desk and 802.11 to the phone, and 802.5 survives mostly as an exam question.",
     "connect": "Having named the two families, the chapter goes back to the shared cable they both sit on.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Standard",
        "LAN type",
        "Access method"
       ],
       "rows": [
        [
         "IEEE 802.3",
         "Ethernet",
         "CSMA/CD"
        ],
        [
         "IEEE 802.5",
         "Token Ring",
         "token passing"
        ]
       ],
       "caption": "The two standards the slide pairs with their access methods.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slides 220 and 221"
      }
     ]
    },
    {
     "heading": "Media: fixed wiring and wireless",
     "define": "All IEEE 802.3 LANs use **fixed wiring** as a transmission medium: coaxial cable, twisted pair, and most recently optical fibre. But the arrival of sophisticated palmtops and laptops means those devices often need to communicate with computers on a wired LAN as well as work as handheld devices, so several wireless LANs have been developed, and the one compatible with IEEE 802.3 LANs is defined in **IEEE 802.11**.",
     "explain": "The compatibility matters in one direction: a wireless station reaches the wired network through an access point, and the frames it carries are Ethernet frames, which is why 802.11 is described here as the wireless counterpart of 802.3 rather than a separate world.",
     "example": "A laptop on a lecture-hall Wi-Fi is talking to the same Ethernet network as the desktop in the lab, through one wireless hop and then copper.",
     "connect": "The medium is the one thing the speed ladder later changes, so it is worth fixing what the deck says the medium can be.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Medium",
        "On the slide"
       ],
       "rows": [
        [
         "Coaxial cable",
         "fixed wiring used by 802.3 LANs"
        ],
        [
         "Twisted pair",
         "fixed wiring used by 802.3 LANs"
        ],
        [
         "Optical fibre",
         "the most recent fixed wiring"
        ],
        [
         "IEEE 802.11",
         "the wireless LAN standard compatible with 802.3"
        ]
       ],
       "caption": "The media the slide lists for 802.3 and the wireless standard beside it.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slides 221 and 222"
      }
     ]
    },
    {
     "heading": "Ethernet in practice: one shared cable, one MAC method",
     "define": "Ethernet and IEEE 802.3 networks are widely used in technical and office environments. Ethernet has gone through many stages of development since its introduction, but in general it still uses the same primary MAC method.",
     "explain": "All frame transmissions between stations connected to the same LAN segment take place on a high-speed shared transmission cable, and the CSMA/CD MAC method is used to share the cable's transmission bandwidth **equitably** among the stations.",
     "example": "Equitable is the claim to examine: CSMA/CD gives every station an equal chance to send, but it gives no station a guaranteed share, which is why a busy segment slows everyone down together.",
     "connect": "That shared-cable picture is exactly what the next two sections take apart, first the carrier sense and then the collision detection.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Point",
        "What the slide says"
       ],
       "rows": [
        [
         "Where it is used",
         "technical and office environments"
        ],
        [
         "What changed over the versions",
         "the hardware and the speeds"
        ],
        [
         "What stayed the same",
         "the primary MAC method, CSMA/CD"
        ],
        [
         "What CSMA/CD provides",
         "equitable sharing of the cable's bandwidth"
        ]
       ],
       "caption": "What the slide says changed and what stayed the same in Ethernet.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slide 222"
      }
     ]
    },
    {
     "heading": "Carrier sense on a multi-access network",
     "define": "The most interesting aspect of Ethernet is the mechanism used to coordinate transmission. An Ethernet network has **no centralised controller** telling each station when to take its turn on the shared cable. Instead all computers connected to the network participate in a distributed coordinated scheme called **Carrier Sense Multiple Access** (CSMA).",
     "explain": "The figure puts the three words into pictures: **carrier sense** is one station listening on the cable before it sends, **multiple access** is every station attached to the same medium and able to transmit on it, and **collision detection** is what happens when two of them do so at once, drawn as two signals meeting on the cable.",
     "example": "Nobody grants permission on an Ethernet segment; each station listens and decides for itself, which is why the scheme is called distributed.",
     "connect": "Carrier sense alone cannot prevent two stations that both find the cable idle from starting at the same moment, which is the problem the next section solves.",
     "blocks": [
      {
       "type": "figure",
       "caption": "Carrier sense, multiple access and collision detection, drawn on one cable.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slide 223",
       "html": "<img src=\"assets/computer-networks/lecture-08/fig-01.png\" alt=\"Three stacked diagrams of stations on a shared cable: carrier sense shows one station listening with a downward arrow to the cable, multiple access shows three stations attached with two transmitting in opposite directions, and collision detection shows two transmissions meeting in the middle of the cable with a collision marked, labelled CSMA/CD\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "CSMA/CD: listen, send, detect, back off",
     "define": "**CSMA/CD** adds collision detection to carrier sense. A node ready to transmit asks whether the transmission medium is free: if it is not, it waits according to a **backoff strategy**; if it is, it starts sending data. While sending it keeps asking whether there has been a **collision**; if one happens it sends a **jam signal**, waits according to the backoff strategy and tries again. If no collision occurs, it checks whether the transmission has ended, and when it has, network access is finished.",
     "explain": "The slide's prose version: each host has equal access to the medium and can send when it is free, a host that wants to send checks whether another host is using the medium and waits if there is traffic, and if two sets of data are placed on the environment at the same time they collide and destroy the data, which must then be retransmitted. After a collision each host waits a short time interval and broadcasts the data again.",
     "example": "The jam signal is the part that is easy to miss: the colliding stations keep the cable busy long enough for every station to notice the collision, so nobody starts transmitting into the wreckage.",
     "connect": "This is the method the chapter says let Ethernet outrun Token Ring, so the flowchart is worth being able to redraw from memory.",
     "blocks": [
      {
       "type": "figure",
       "caption": "The CSMA/CD access method as the slide's flowchart draws it.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slide 225",
       "html": "<img src=\"assets/computer-networks/lecture-08/fig-02.png\" alt=\"The CSMA/CD flowchart: network access, node ready to transmit, transmission medium free with a no branch to wait according to backoff strategy and a yes branch to start sending of data, then collision with a yes branch to send jam signal and wait according to backoff strategy, and a no branch to end of transmission and network access finished\" loading=\"lazy\" style=\"display:block;width:100%;height:auto\">"
      }
     ]
    },
    {
     "heading": "Fast Ethernet: 100 Mbps",
     "define": "The Ethernet protocol gained a new standard supporting **100 Mbps**, developed to enable a higher transmission speed, and it is commonly called **Fast Ethernet**.",
     "explain": "Fast Ethernet requires other, more expensive network concentrators and hubs as well as network interface cards, and the slide adds a requirement about the cable, printed as five pairs of braided fibre optic cable.",
     "example": "The pattern is the one the rest of the chapter follows: a tenfold speed increase bought with new hardware at both ends and a better medium.",
     "connect": "Having moved from 10 to 100 Mbps, the last section takes the same step again.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Fast Ethernet on the slide",
        "Detail"
       ],
       "rows": [
        [
         "Speed",
         "100 Mbps"
        ],
        [
         "Also called",
         "Fast Ethernet"
        ],
        [
         "Needs",
         "more expensive concentrators and hubs, and network interface cards"
        ],
        [
         "Medium",
         "printed as five pairs of braided fibre optic cable"
        ]
       ],
       "caption": "Fast Ethernet as the slide describes it.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slides 225 and 226"
      }
     ]
    },
    {
     "heading": "Gigabit Ethernet: 1 Gbps",
     "define": "The latest development in the Ethernet standard is a protocol with a transmission speed of **1 Gbps**: **Gigabit Ethernet**. It is mainly used for **backbones** in a network at this time, and in the future it is likely to be used for connections to workstations and servers.",
     "explain": "It can be used with fibre optic cables and with copper. The **1000BaseTX** copper wire used for Gigabit Ethernet expects its formal standard in **1999**.",
     "example": "That prediction in the slide has since come true many times over: what was a backbone technology is now what a desktop machine plugs into.",
     "connect": "Backbone today, edge tomorrow is the shape of every Ethernet generation, and it is where the chapter, and the subject, stops.",
     "blocks": [
      {
       "type": "table",
       "head": [
        "Generation",
        "Speed",
        "Where it is used"
       ],
       "rows": [
        [
         "Ethernet",
         "10 Mbps",
         "the original shared-cable LAN"
        ],
        [
         "Fast Ethernet",
         "100 Mbps",
         "the standard the slide calls new"
        ],
        [
         "Gigabit Ethernet",
         "1 Gbps",
         "backbones now, workstations and servers later"
        ]
       ],
       "caption": "The three speeds the chapter names, with the use each one is given.",
       "source": "lecture",
       "sourceNote": "Chapter 9, slides 225 and 226"
      }
     ]
    }
   ],
   "keyTerms": [
    {
     "term": "IEEE",
     "definition": "The body responsible for international LAN standards."
    },
    {
     "term": "IEEE 802 series",
     "definition": "The family that all the different types of LAN belong to, sharing one high-speed transmission medium."
    },
    {
     "term": "Media access control method",
     "definition": "The method that shares the transmission bandwidth equally among all connected stations; CSMA/CD and token passing are the two the chapter names."
    },
    {
     "term": "CSMA/CD",
     "definition": "Carrier sense multiple access with collision detection: the Ethernet MAC method, in which stations listen before sending, detect collisions, send a jam signal and back off."
    },
    {
     "term": "Token passing",
     "definition": "A media access control method in which a token controls which station may transmit; the method Token Ring uses."
    },
    {
     "term": "LAN segment",
     "definition": "One shared-medium piece of a LAN, with a defined maximum number of stations and medium length, joined to others by repeaters, bridges or switches."
    },
    {
     "term": "IEEE 802.3",
     "definition": "The standard that defines Ethernet LANs, now the dominant LAN type."
    },
    {
     "term": "IEEE 802.5",
     "definition": "The standard that defines Token Ring LANs."
    },
    {
     "term": "IEEE 802.11",
     "definition": "The wireless LAN standard compatible with IEEE 802.3 LANs."
    },
    {
     "term": "CSMA",
     "definition": "Carrier Sense Multiple Access: the distributed coordination scheme in which every station listens to the shared cable before transmitting, with no centralised controller."
    },
    {
     "term": "Carrier sense",
     "definition": "The part of CSMA in which a station listens to the medium to see whether it is free before sending."
    },
    {
     "term": "Collision",
     "definition": "The event in which two stations transmit on the shared medium at the same time, destroying the data so that it must be retransmitted."
    },
    {
     "term": "Jam signal",
     "definition": "The signal a station sends after detecting a collision, before waiting according to the backoff strategy."
    },
    {
     "term": "Backoff strategy",
     "definition": "The rule by which a station waits a short time interval after a collision before trying to transmit again."
    },
    {
     "term": "Fast Ethernet",
     "definition": "The Ethernet standard supporting 100 Mbps, requiring more expensive concentrators, hubs and network interface cards."
    },
    {
     "term": "Gigabit Ethernet",
     "definition": "The Ethernet standard supporting 1 Gbps, used mainly for network backbones, over fibre optic cable or copper."
    },
    {
     "term": "1000BaseTX",
     "definition": "The copper wire used for Gigabit Ethernet, whose formal standard the slide expects in 1999."
    }
   ],
   "oral": [
    {
     "concept": "What is the IEEE 802 series, and how is bandwidth shared on a LAN?",
     "answer": "The body responsible for international LAN standards is the IEEE, and all the different types of LAN are part of the IEEE 802 series, operating over one network of high-speed shared transmission of bits, with all stations and their information frames sharing the transmission sessions. To ensure the bandwidth is shared equally among all connected stations, several media access control methods are used, including carrier sense multiple access with collision detection (CSMA/CD) and token passing. Both have a defined maximum number of connected stations and a maximum length of the transmission medium, and in practice the maximum distance is relatively small, so most LANs of this type are multiple segments interconnected by repeaters, bridges or high-speed switches."
    },
    {
     "concept": "What is the difference between IEEE 802.3 and IEEE 802.5, and why did one win?",
     "answer": "Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5. The 802.3 family uses the CSMA/CD MAC method and the 802.5 family uses token control. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates, which became possible through advances in transmission technology in recent years. The access method, rather than the cable, is what set the ceiling: with no token to circulate, CSMA/CD could keep up as the medium got faster."
    },
    {
     "concept": "What is CSMA, and what does the slide mean by carrier sense, multiple access and collision detection?",
     "answer": "CSMA is Carrier Sense Multiple Access, the distributed coordination scheme Ethernet uses. An Ethernet network does not have a centralised controller telling each station when to take its turn on the shared cable; instead all computers connected to the network participate in the scheme. Carrier sense is a station listening to the cable to see whether it is free before sending. Multiple access is every station attached to the same medium and able to transmit on it. Collision detection is what is added on top: when two stations transmit at the same time their signals collide and destroy the data, so the station detects the collision, sends a jam signal and backs off."
    },
    {
     "concept": "Walk through CSMA/CD as the flowchart draws it.",
     "answer": "A node is ready to transmit and asks whether the transmission medium is free. If it is not, it waits according to the backoff strategy and asks again. If it is free, it starts sending data. While sending, it asks whether there has been a collision: if yes, it sends a jam signal, waits according to the backoff strategy and returns to the question of whether the medium is free. If there was no collision, it asks whether the transmission has ended, and when it has, network access is finished. The slide's prose adds that each host has equal access to the medium, that a host with data to send checks whether another host is using the medium, and that after a collision each host waits a short time interval and broadcasts the data again."
    },
    {
     "concept": "What are Fast Ethernet and Gigabit Ethernet, and what does each need?",
     "answer": "Fast Ethernet is the Ethernet standard that supports 100 Mbps, developed to enable a higher transmission speed. It requires other, more expensive network concentrators and hubs as well as network interface cards, and the slide adds a requirement about the cable. Gigabit Ethernet is the latest development, with a transmission speed of 1 Gbps, used mainly for backbones on a network at this time and likely in future for connections to workstations and servers. It can be used with fibre optic cables and copper, and the 1000BaseTX copper wire used for Gigabit Ethernet expects its formal standard in 1999."
    },
    {
     "concept": "Why is a LAN usually made of several segments?",
     "answer": "Each media access control method has a defined maximum number of connected stations and a defined maximum length of the associated transmission medium, and in practice the maximum distance is relatively small. That is why most local area networks of this type comprise multiple LAN segments interconnected by devices such as repeaters or bridges and high-speed switches, rather than one long shared cable."
    }
   ],
   "professorQuestions": [
    {
     "question": "Q: Which standards define Ethernet and Token Ring?",
     "answer": "Ethernet LANs are defined in IEEE 802.3 and Token Ring LANs in IEEE 802.5. IEEE 802.3 LANs are now the dominant LAN type, mainly because the CSMA/CD MAC method can operate at much higher bit rates."
    },
    {
     "question": "Q: What coordinates transmission on an Ethernet network?",
     "answer": "There is no centralised controller telling each station how to take its turn on the shared cable. Instead all computers connected to the Ethernet participate in a distributed coordinated scheme called Carrier Sense Multiple Access, with collision detection added on top."
    },
    {
     "question": "Q: What happens when two stations transmit at the same time?",
     "answer": "Their data collide and are destroyed, so the data must be retransmitted. On the flowchart the station sends a jam signal, waits according to the backoff strategy, and then checks again whether the medium is free. After the collision each host waits a short time interval and broadcasts the data again."
    },
    {
     "question": "Q: Which wireless standard is compatible with IEEE 802.3 LANs?",
     "answer": "The one defined in IEEE 802.11. The slide introduces it because palmtops and laptops need to communicate with computers connected to a wired LAN as well as work as handheld devices."
    },
    {
     "question": "Q: What speeds do Fast Ethernet and Gigabit Ethernet support, and what is each used for?",
     "answer": "Fast Ethernet supports 100 Mbps and is the newer standard developed to enable a higher transmission speed, requiring more expensive concentrators, hubs and network interface cards. Gigabit Ethernet supports 1 Gbps and is mainly used for backbones on a network at this time, with workstation and server connections expected in future, over fibre optic cable or copper such as 1000BaseTX."
    }
   ],
   "professorNote": "This deck prints numbered descriptions rather than question-and-answer slides, so the questions above are the questions its own statements answer, and every answer is the slide's wording.",
   "needsChecking": [
    {
     "text": "The slide that introduces the two standards says \"An example of a LAN that operates using the CSMA / CD method and one Ethernet MAC operated by a control token is Token Ring\", which runs the two methods together. Token Ring uses token passing, not CSMA/CD; the sentence appears to be two clauses that lost their separation in the text layer.",
     "where": "Chapter 9, slide 221"
    },
    {
     "text": "One slide refers to Ethernet as \"Ethernet / IEEE 803.2\", which is a typo for 802.3.",
     "where": "Chapter 9, slide 222"
    },
    {
     "text": "The CSMA/CD flowchart is printed twice, once with Portuguese labels (\"O bus esta livre?\", \"Enviar e escutar 1 bit\", \"Abortar processo de envio\") and once in English. Only the English version is used as a figure here.",
     "where": "Chapter 9, slides 224 and 225"
    },
    {
     "text": "The Fast Ethernet slide's cable requirement is printed as \"the five pairs of braided fiber optic cable\", which does not match any standard fibre or copper Ethernet medium; the wording is reproduced rather than corrected, and the sentence about schools ends with an editorial remark (\"which is just weird\") that is not part of the technical content.",
     "where": "Chapter 9, slide 226"
    },
    {
     "text": "The Gigabit Ethernet slide says the 1000BaseTX formal standard is expected in 1999, which dates the deck; the slide gives no later standard, so the lecture does not add one.",
     "where": "Chapter 9, slide 226"
    },
    {
     "text": "The opening slide's description of the shared medium is badly degraded in the text layer (\"operate using one network of high-speed transmission of shared bits\") and has been read as one shared high-speed medium carrying the frames of all stations.",
     "where": "Chapter 9, slide 220"
    }
   ],
   "recap": [
    "The IEEE's 802 series holds all the LAN standards, and each MAC method fixes a maximum station count and a maximum medium length.",
    "Ethernet is 802.3 with CSMA/CD, Token Ring is 802.5 with token passing, and Ethernet won because CSMA/CD scales to higher bit rates.",
    "802.3 runs on coax, twisted pair and fibre, and 802.11 is its wireless counterpart.",
    "CSMA has no central controller: every station listens, and all of them share the cable equitably.",
    "CSMA/CD adds detection: listen, send, detect the collision, send a jam signal, wait out the backoff, try again.",
    "Fast Ethernet is 100 Mbps and needs better hubs, concentrators and network cards.",
    "Gigabit Ethernet is 1 Gbps, used for backbones over fibre or copper, with 1000BaseTX standardised around 1999.",
    "Every generation keeps the same MAC method and changes the hardware and the medium underneath it."
   ]
  }
 ]
};
