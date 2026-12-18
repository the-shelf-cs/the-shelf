## METADATA

- subject_slug: `computer-networks`
- subject_code: `CS`
- subject_name: `Computer Networks`
- lecture_id: `lecture-07`
- lecture_title: `Routing: Delivery Schemes, Distance Vector, Link State and Path Vector`

---

## MCQ

### MCQ-001

**Question:**
Which delivery scheme sends a message to a single specific node?

**Options:**
- A) Anycast
- B) Unicast
- C) Multicast
- D) Geocast

**Correct answer:** B

**Explanation:**
The slide lists unicast as delivery to a single specific node, anycast to anyone out of a group, multicast to a group that has expressed interest, geocast to a geographic area and broadcast to all nodes. Unicast is the dominant form on the Internet.

**Difficulty:** Easy

**Topic:** Delivery schemes

**Source:** Chapter 8, slide 208

---

### MCQ-002

**Question:**
Which algorithm does distance vector routing use?

**Options:**
- A) Dijkstra's shortest path
- B) Bellman-Ford
- C) A* search
- D) Valiant's paradigm

**Correct answer:** B

**Explanation:**
The slide states that the distance vector algorithm uses the Bellman-Ford algorithm, assigning a cost number to each link and sending information along the route with the lowest total cost.

**Difficulty:** Easy

**Topic:** Distance vector

**Source:** Chapter 8, slide 209

---

### MCQ-003

**Question:**
In link state routing, what does each node build before computing paths?

**Options:**
- A) A vector of distances from its neighbours
- B) A graphical map of the network from flooded link information
- C) An administrative distance table
- D) A path attribute listing routing domains

**Correct answer:** B

**Explanation:**
Each node floods the network with information about its neighbouring nodes and each node independently constructs a map from that information, then runs a shortest path algorithm such as Dijkstra's on it.

**Difficulty:** Easy

**Topic:** Link state

**Source:** Chapter 8, slide 213

---

### MCQ-004

**Question:**
What does OLSR use to detect 2-hop neighbour information and select multipoint relays?

**Options:**
- A) Hello messages
- B) Dijkstra's algorithm
- C) Routing table broadcasts
- D) Path attributes

**Correct answer:** A

**Explanation:**
Using hello messages, each node detects 2-hop neighbour information and selects a series of multipoint relays, and MPR is what distinguishes OLSR from other link-state routing protocols. TC messages propagate the link state.

**Difficulty:** Medium

**Topic:** OLSR

**Source:** Chapter 8, slides 213 and 214

---

### MCQ-005

**Question:**
Why are distance vector and link state routing not used between autonomous systems?

**Options:**
- A) They cannot carry IP addresses
- B) Distance vector is unstable beyond a few hops and link state needs huge resources and floods traffic
- C) They only work on circuit-switched networks
- D) They have no metrics

**Correct answer:** B

**Explanation:**
The slide says both are cumbersome on large networks: distance vector routing is unstable if there are more than a few jumps in the domain, and link state routing requires huge resources to calculate the routing table, with more traffic from flooding. Path vector routing is used for interdomain routing instead.

**Difficulty:** Medium

**Topic:** Path vector

**Source:** Chapter 8, slide 214

---

### MCQ-006

**Question:**
In path vector routing, what does a speaker node advertise to neighbouring autonomous systems?

**Options:**
- A) The metric to each node inside its system
- B) Its route, as a destination with the path of domains it crossed
- C) The full topology map
- D) The MAC addresses of its border routers

**Correct answer:** B

**Explanation:**
The speaker node announces its route, not the metric of a node, and the advertisement is a destination address with a route description: the sequence of routing domains the reachability information passed through, carried in a path attribute.

**Difficulty:** Medium

**Topic:** Path vector

**Source:** Chapter 8, slides 214 and 215

---

### MCQ-007

**Question:**
Two routes to the same destination differ in prefix length. Which one is preferred?

**Options:**
- A) The one with the shorter prefix
- B) The one with the longer prefix
- C) The one with the lower administrative distance
- D) The one learned most recently

**Correct answer:** B

**Explanation:**
The slide gives prefix length as the first selection factor: the long subnet mask takes precedence, regardless of whether the routes are within one routing protocol or another.

**Difficulty:** Medium

**Topic:** Path selection

**Source:** Chapter 8, slide 216

---

### MCQ-008

**Question:**
What is administrative distance used for?

**Options:**
- A) Comparing metrics inside one routing protocol
- B) Choosing between routes learned from different routing protocols
- C) Counting hops in a distance vector table
- D) Measuring the length of a subnet mask

**Correct answer:** B

**Explanation:**
Administrative distance is valid only between different routing protocols: routes learned from more reliable protocols have priority, and on Cisco routers the lower the administrative distance the more the route is trusted. Metric comparison is valid only within one protocol.

**Difficulty:** Medium

**Topic:** Path selection

**Source:** Chapter 8, slide 216

---

### MCQ-009

**Question:**
What does convergence mean?

**Options:**
- A) Two routers using the same metric
- B) Routers agreeing on the best path and updating their tables after a change
- C) A network using both static and dynamic routing
- D) The moment a routing loop forms

**Correct answer:** B

**Explanation:**
The twenty-line summary defines convergence as routers agreeing on the best path and updating their routing tables after a network change or failure.

**Difficulty:** Easy

**Topic:** Routing concepts

**Source:** Chapter 8, slide 212

---

### MCQ-010

**Question:**
Why do large-scale systems use hop-by-hop routing?

**Options:**
- A) Because a central device can compute every path quickly
- B) Because there are too many connections, changing too often, to know how all devices are connected
- C) Because hop-by-hop routing needs no routing table
- D) Because circuit switching is cheaper

**Correct answer:** B

**Explanation:**
The slide says that in a large-scale system there are too many connections between devices, and they change frequently, so it is impossible to know how all the devices are connected; these systems generally use hop-by-hop routing.

**Difficulty:** Medium

**Topic:** Routing models

**Source:** Chapter 8, slides 217 and 218

---

## TRUE_FALSE

### TF-001

**Statement:**
Multicast delivers a message to all nodes in the network.

**Correct answer:** False

**Correction:**
Multicast delivers to a group of nodes that have expressed interest in receiving the message; broadcast delivers to all nodes in the network.

**Explanation:**
The slide separates the two: multicast is for a group that asked for the traffic, broadcast is everyone.

**Difficulty:** Easy

**Topic:** Delivery schemes

**Source:** Chapter 8, slide 208

---

### TF-002

**Statement:**
Dynamic routing builds the routing table automatically from information carried by routing protocols, and it dominates the Internet.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide says dynamic routing automatically constructs the routing table from the information carried by the routing protocols, keeps the network running almost autonomously to avoid faults and blocks, and dominates the Internet, with examples RIP, OSPF and EIGRP.

**Difficulty:** Easy

**Topic:** Static and dynamic routing

**Source:** Chapter 8, slides 208 and 209

---

### TF-003

**Statement:**
In link state routing, the result of the shortest path computation is a tree rooted at the current node.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide says the result is a tree graph with the current node as the root, and the path through the tree from the root to another node is the minimum cost path to that node, used to build the routing table.

**Difficulty:** Easy

**Topic:** Link state

**Source:** Chapter 8, slide 213

---

### TF-004

**Statement:**
Path vector routing is described in RFC 1322 and is used for intradomain routing.

**Correct answer:** False

**Correction:**
Path vector routing is used for interdomain routing; the slide says it is described in RFC 1322.

**Explanation:**
The slide introduces path vector precisely because distance vector and link state are intradomain protocols that cannot be used between autonomous systems.

**Difficulty:** Easy

**Topic:** Path vector

**Source:** Chapter 8, slides 214 and 215

---

### TF-005

**Statement:**
Metric comparison between routes is valid only within the same routing protocol.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
The slide marks the metric factor as valid only within the same routing protocol, and says that because a metric is specific to its protocol, a multiprotocol router must use external heuristics such as administrative distance to choose between protocols.

**Difficulty:** Medium

**Topic:** Path selection

**Source:** Chapter 8, slide 216

---

### TF-006

**Statement:**
A deterministic routing algorithm always selects the same route to a given endpoint until it learns that another route is superior.

**Correct answer:** True

**Correction:** N/A

**Explanation:**
That is the slide's description of deterministic dynamic routing, contrasted with randomised algorithms such as Valiant's paradigm that route through randomly chosen intermediate targets to avoid hotspots.

**Difficulty:** Easy

**Topic:** Routing models

**Source:** Chapter 8, slide 218

---

## ORAL_ESSAY

### ORAL-001

**Question:**
Explain routing, packet forwarding and the routing table.

**Model answer:**
Routing is choosing the traffic route within a network or across multiple networks, and it happens in circuit-switched networks such as the PSTN, in computer networks such as the Internet, and in transport networks. In a packet-switched network, routing is the high-level decision to forward packets from a source to a destination through an intermediate network node using a specific packet-forwarding mechanism. Packet forwarding is the narrower act of transferring logically directed packets from one network interface to another. The intermediate nodes are network hardware devices such as routers, bridges, gateways, firewalls and switches, and a general-purpose computer can also transfer packets and route without specialised hardware. Routing directs packets according to a routing table that tracks routes to multiple network destinations, which is why constructing and maintaining the table in the router's memory matters for efficient routing. Routing is often contrasted with bridging, on the assumption that network addresses are structured and that similar addresses mean proximity, and a structured address lets one table entry represent a route to a group of devices.

**Key points:**
- Routing chooses the route, forwarding moves the packet between interfaces
- Intermediate nodes: routers, bridges, gateways, firewalls, switches
- The routing table in the router's memory drives the decision
- Structured addresses let one entry stand for many devices, which is why routing beats bridging in large networks

**Difficulty:** Medium

**Topic:** Routing basics

**Source:** Chapter 8, slides 207 and 208

---

### ORAL-002

**Question:**
Describe the five delivery schemes and say which one the Internet uses most.

**Model answer:**
Routing schemes differ in how they deliver messages. Unicast delivers a message to a single specific node. Anycast delivers a message to anyone out of a group of nodes, typically the one nearest to the source. Multicast delivers to a group of nodes that have expressed interest in receiving the message. Geocast delivers to a geographic area. Broadcast delivers to all nodes in the network. Unicast is the dominant form of message delivery on the Internet, and the chapter's routing algorithms are unicast algorithms.

**Key points:**
- Unicast: one specific node
- Anycast: one of a group, typically the nearest
- Multicast: a group that expressed interest
- Geocast: a geographic area
- Broadcast: all nodes; unicast dominates the Internet

**Difficulty:** Easy

**Topic:** Delivery schemes

**Source:** Chapter 8, slide 208

---

### ORAL-003

**Question:**
Compare distance vector and link state routing.

**Model answer:**
Distance vector routing uses the Bellman-Ford algorithm: it assigns a cost number to each link, and a node sends information through the route that gives the lowest total cost. A node starts knowing only its immediate neighbours and the direct cost of reaching them, and holds a distance table of destination, total cost and next hop; each node regularly evaluates its cost against what its neighbours send, keeps the information only when it is an improvement, and over time every node learns the best next hop and lowest cost to every destination. When a node goes down, the node that used it as a next hop discards the entry and propagates the update. Link state routing works differently: each node floods the entire network with information about its neighbouring nodes, every node independently builds a graphical map of the network, and each router runs a standard shortest path algorithm such as Dijkstra's to find its minimum cost path to all other nodes, producing a tree rooted at that node, which is used to build the routing table. So distance vector exchanges vectors of distances with neighbours, while link state distributes the topology and computes from the map.

**Key points:**
- Distance vector: Bellman-Ford, distance vectors from neighbours, next hop and total cost
- Link state: flood link information, build a map, run Dijkstra, get a shortest path tree
- Distance vector knows only what neighbours claim; link state knows the whole topology
- Link state costs more resources and floods more traffic

**Difficulty:** Hard

**Topic:** Routing algorithms

**Source:** Chapter 8, slides 209 to 213

---

### ORAL-004

**Question:**
Why does interdomain routing use path vector, and how does it work?

**Model answer:**
Distance vector and link state are both intradomain routing protocols: they are used within an autonomous system and are not used between autonomous systems, and both are cumbersome on large networks. Distance vector routing is unstable if there are more than a few hops in the domain, and link state routing requires huge resources to calculate the routing table and adds traffic through flooding. Path vector routing is used for interdomain routing. It is similar to distance vector routing, but assumes that one node, possibly several, in each autonomous system operates on behalf of the whole system: the speaker node. The speaker node creates a routing table and advertises it to speaker nodes in neighbouring autonomous systems, so only speaker nodes communicate with each other, and a speaker announces its route rather than a metric. The advertisement is a destination address plus a route description, the sequence of routing domains the reachability information has crossed, carried in a path attribute. Path vector routing is described in RFC 1322.

**Key points:**
- Distance vector and link state are intradomain and do not scale to interdomain
- One speaker node per autonomous system advertises on its behalf
- What is advertised is a destination with a path of domains, not a metric
- Described in RFC 1322

**Difficulty:** Hard

**Topic:** Path vector

**Source:** Chapter 8, slides 214 and 215

---

### ORAL-005

**Question:**
In what order are overlapping routes selected?

**Model answer:**
To select a route you apply routing metrics to several routes and pick the best. Metrics are calculated by the routing algorithms and can include bandwidth, network delay, number of hops, path cost, load, MTU, reliability and cost of communication; the routing table stores only the best route, while the link-state database can hold all the information. For overlapping or equivalent routes the algorithm considers three factors in order. First, prefix length: the longer subnet mask takes precedence, whether the routes are within one routing protocol or from different ones. Second, metric: the lower metric or cost has priority, and this is valid only within the same routing protocol. Third, administrative distance: routes learned from more reliable routing protocols have priority, valid only between different routing protocols. Because a metric is specific to its protocol, a multiprotocol router needs external heuristics, and on Cisco routers an administrative distance is assigned to each route, where lower means more trusted.

**Key points:**
- Prefix length first, longer mask wins, within or across protocols
- Metric second, lower wins, only within one protocol
- Administrative distance third, only between protocols, lower is more trusted
- Metrics include bandwidth, delay, hop count, cost, load, MTU, reliability

**Difficulty:** Medium

**Topic:** Path selection

**Source:** Chapter 8, slides 215 and 216

---

## AUTHOR NOTES (OPTIONAL)

- Slide numbers are the printed page numbers of the chapter handout, 206 to 218.
- This deck is text only, so every table in the lecture and every question here comes from the slides' prose.
