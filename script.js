// ============================================================================
// COMPUTER NETWORKS PYQ ANALYZER & EXAM PREDICTOR
// Verified Dataset from 9 PDFs (8 Unique Papers; WA0013-6 is duplicate of WA0011-8)
// Pure Vanilla JS — Zero External Dependencies
// ============================================================================

const PAPERS = [
  { id: "May 2022", code: "18CSC302J (24MF518CSC302J)", file: "DOC-20261126-WA0011-8.pdf (+ duplicate WA0013-6.pdf)", pattern: "25x1 + 5x10 (OR)", maxMarks: 75, year: 2022.4 },
  { id: "Jun 2023", code: "18CSC302J (14JF5-18CSC302J)", file: "DOC-20261126-WA0007-9.pdf", pattern: "20x1 + 5x4 (any 5/7) + 5x12 (OR)", maxMarks: 100, year: 2023.5 },
  { id: "Dec 2023", code: "21CSC302J (07DA5-21CSC302J)", file: "DOC-20261126-WA0017-2.pdf", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", maxMarks: 75, year: 2023.9 },
  { id: "Jan 2024", code: "21CSC302J (09DA-21CSC302J)", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", file: "DOC-20261126-WA0016-1.pdf", maxMarks: 75, year: 2024.1 },
  { id: "May 2024", code: "21CSC302J (13MF5-21CSC302J)", file: "DOC-20261126-WA0009-4.pdf", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", maxMarks: 75, year: 2024.4 },
  { id: "Nov 2024", code: "21CSC302J (27NA521CSC302J)", file: "DOC-20261126-WA0010-5.pdf", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", maxMarks: 75, year: 2024.9 },
  { id: "Nov 2025", code: "21CSC302J (28NA5,6-21CSC302J)", file: "DOC-20261126-WA0012-7.pdf", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", maxMarks: 75, year: 2025.9 },
  { id: "May 2026", code: "21CSC302J (29MF5&6-21CSC302J)", file: "DOC-20261126-WA0014-3.pdf", pattern: "20x1 + 5x8 (OR) + 1x15 (any 1/2)", maxMarks: 75, year: 2026.4 }
];

const UNITS = [
  {
    id: "Unit 1",
    title: "Network Fundamentals, OSI & TCP/IP Architecture",
    priority: "High",
    topics: [
      "Network Types (PAN, LAN, MAN, WAN)",
      "Network Topologies & Mesh Link Formula n(n-1)/2",
      "Transmission Media (Twisted Pair, Coaxial, Fiber Optic, Guided vs Unguided)",
      "Transmission Modes (Simplex, Half-Duplex, Full-Duplex)",
      "Circuit Switching vs Packet Switching",
      "OSI 7-Layer Reference Model & Layer Responsibilities",
      "TCP/IP Protocol Suite & Encapsulation",
      "Bandwidth, Latency & Components of Delay",
      "Network Devices (Hub, Repeater, Bridge, Switch, Router, Gateway)"
    ],
    keyConcepts: [
      "Process-to-process delivery is Transport Layer; frame/error detection is Data Link Layer; encryption/decryption is Presentation Layer.",
      "Mesh topology links = n(n-1)/2. For 6 devices = 15 links; for 12 devices = 66 links.",
      "Circuit switching reserves dedicated path during setup (no per-packet address in data transfer); Packet switching uses end-to-end addressing per packet.",
      "Optical fiber offers highest bandwidth/data rate and immunity to EMI."
    ],
    highWeightage: ["OSI vs TCP/IP Model", "Circuit vs Packet Switching", "Network Topologies & Media", "Network Devices"],
    diagrams: ["osi-model", "tcpip-flow", "topologies", "switching"],
    comparisons: ["OSI vs TCP/IP", "Circuit Switching vs Packet Switching", "Hub vs Switch vs Router", "Guided Media Comparison"],
    checklist: [
      "Memorize all 7 OSI layers, PDUs (Bits, Frames, Packets, Segments, Data), and functions.",
      "Practice n(n-1)/2 mesh link calculation and duplex/simplex examples.",
      "Prepare neat diagrams for TCP/IP data flow and Circuit vs Packet switching.",
      "Know layer mapping of Hub (L1), Bridge/Switch (L2), Router (L3), Gateway (All layers)."
    ]
  },
  {
    id: "Unit 2",
    title: "IPv4 Addressing, Subnetting, CIDR, NAT & IP/ICMP",
    priority: "Very High",
    topics: [
      "Classful IPv4 Addressing (Class A–E) & Binary-to-Decimal",
      "IPv4 Address Validation Rules",
      "Classless Addressing (CIDR) & Block Calculations (First/Last/Broadcast)",
      "Static Subnetting & VLSM Design (15-Mark Numericals)",
      "IPv4 Header Format, TTL, HLEN & IP Fragmentation",
      "Network Address Translation (NAT: Static, Dynamic, PAT/Overload)",
      "ARP & RARP, ICMP Error/Query Messages & Checksum"
    ],
    keyConcepts: [
      "Valid IPv4 octets must be 0–255 with no leading zeros (e.g., 045 or 256 is invalid).",
      "In CIDR /n: total addresses = 2^(32-n), usable hosts = 2^(32-n) - 2.",
      "VLSM allocates largest host requirement first (Engineering -> Finance -> Sales -> Guest -> Lab -> IoT).",
      "Fragment offset is measured in 8-byte units; HLEN is measured in 4-byte words.",
      "NAT router maintains translation table; PAT maps multiple private IPs using port numbers."
    ],
    highWeightage: ["VLSM & Subnetting Numericals", "CIDR First/Last/Broadcast Address", "NAT & PAT", "IPv4 Header & Fragmentation"],
    diagrams: ["ipv4-header", "vlsm-tree", "nat-flow"],
    comparisons: ["Classful vs Classless (CIDR)", "Static vs Dynamic NAT vs PAT", "ARP vs RARP", "ICMP Error vs Query Messages"],
    checklist: [
      "Master power-of-2 table (/24 to /30) for instant subnetting & usable host counts.",
      "Practice full VLSM allocation table (Network ID, Mask, First/Last Usable, Broadcast).",
      "Verify IPv4 header fields: TTL, Protocol, HLEN, Identification, Flags, Fragment Offset.",
      "Review NAT with pool of IPs vs IP + Port (PAT)."
    ]
  },
  {
    id: "Unit 3",
    title: "Routing Algorithms, Protocols & IPv6",
    priority: "Very High",
    topics: [
      "Distance Vector Routing (Bellman-Ford) & RIP (v1/v2, max hop 15/16)",
      "Count-to-Infinity Problem & Loop Prevention (Split Horizon, Poison Reverse)",
      "Link State Routing (Dijkstra's Algorithm) & OSPF",
      "Path Vector Routing (BGP & AS_Path)",
      "EIGRP Composite Metric (Bandwidth, Delay, Load, Reliability)",
      "IPv6 Addressing (128-bit, Abbreviation, Compression, Global Unicast 3-Level Hierarchy)",
      "IPv6 Header, Extension Headers & IPv4-to-IPv6 Transition (Dual Stack, Tunneling, Teredo)"
    ],
    keyConcepts: [
      "Dijkstra's algorithm is used in Link State Routing (OSPF) to build shortest path tree.",
      "Bellman-Ford is used in Distance Vector Routing (RIP); max valid hops = 15 (16 = unreachable).",
      "Split Horizon with Poison Reverse prevents routing loops in Distance Vector.",
      "BGP is Path Vector protocol using AS_Path attribute.",
      "IPv6 is 128-bit, supports Unicast, Multicast, Anycast (no Broadcast), auto-configuration, no header checksum."
    ],
    highWeightage: ["Dijkstra's Algorithm (15M)", "Bellman-Ford & Count-to-Infinity (15M)", "RIP vs OSPF", "IPv4 vs IPv6 & Abbreviation"],
    diagrams: ["dijkstra-graph", "bellman-ford", "ipv6-header", "global-unicast"],
    comparisons: ["Distance Vector vs Link State Routing", "RIP (v1/v2) vs OSPF", "IPv4 vs IPv6", "Dual Stack vs Tunneling"],
    checklist: [
      "Practice step-by-step Dijkstra iteration table & shortest path tree.",
      "Practice Bellman-Ford convergence table & Count-to-Infinity explanation.",
      "Know IPv6 zero-compression (:: used once) & leading-zero suppression rules.",
      "Compare RIP, OSPF, BGP, and EIGRP metrics and algorithms."
    ]
  },
  {
    id: "Unit 4",
    title: "Data Link Layer, Error Control, Flow Control & MAC",
    priority: "High",
    topics: [
      "Framing & HDLC (Bit-oriented, Flag 01111110, I/S/U Frames)",
      "PPP (LCP, NCP, Frame Format, State Transition)",
      "Error Detection & Correction (Parity, Hamming Distance, CRC Polynomial Division)",
      "Flow Control (Stop-and-Wait ARQ, Sliding Window, Go-Back-N, Selective Repeat)",
      "Random Access MAC (ALOHA, CSMA, CSMA/CD, CSMA/CA Collision Avoidance)",
      "Ethernet (Minimum 512 bits / 64 bytes, MAC Addressing) & IEEE 802.5 Token Ring",
      "ATM & DSL / DMT (in 18CSC302J & Dec 2023)"
    ],
    keyConcepts: [
      "CRC uses modulo-2 binary division; to detect odd bit errors, (1+x) must be a factor of G(x).",
      "Hamming distance between two binary strings = number of differing bit positions.",
      "Go-Back-N sender window = 2^n - 1; Selective Repeat max window = 2^(n-1).",
      "CSMA/CD detects collision & sends jamming signal + random backoff; CSMA/CA avoids collision (IFS, contention window, ACK).",
      "Standard Ethernet minimum frame size = 512 bits (64 bytes)."
    ],
    highWeightage: ["CRC Numericals (8M/15M)", "CSMA/CD & CSMA/CA", "Go-Back-N vs Selective Repeat", "HDLC & PPP"],
    diagrams: ["sliding-window", "csmacd-ca", "hdlc-ppp"],
    comparisons: ["Stop-and-Wait vs Sliding Window", "Go-Back-N vs Selective Repeat", "CSMA/CD vs CSMA/CA", "HDLC vs PPP"],
    checklist: [
      "Solve at least 3 CRC modulo-2 division problems (both polynomial and binary).",
      "Draw CSMA/CD and CSMA/CA flowcharts cleanly.",
      "Memorize window sizes: Stop-and-Wait (1), Go-Back-N (2^n-1), Selective Repeat (2^(n-1)).",
      "Review HDLC flag 01111110 and frame types (I, S, U)."
    ]
  },
  {
    id: "Unit 5",
    title: "Transport Layer (TCP/UDP/SCTP) & Application Layer",
    priority: "High",
    topics: [
      "UDP (Connectionless, 8-byte Header, Efficiency, Real-time RTP)",
      "TCP Segment Format, Sequence/ACK Numbers & Flags",
      "TCP 3-Way Connection Establishment & 4-Way Termination Handshake",
      "TCP Flow Control, Silly Window Syndrome (Clark's / Nagle's) & Congestion Control",
      "SCTP (Message-oriented, Multistreaming, Cookie/Verification Tag) & Byte Ordering",
      "DNS (Hierarchy, Root Server, Record Types: A, AAAA, MX, NS, CNAME, PTR)",
      "HTTP / HTTPS (Status Codes: 200 OK, Methods: GET/HEAD/POST, RTT)",
      "Email Architecture (SMTP Port 25, POP3 Port 110, IMAP, MIME) & Telnet/FTP (Port 20/21)"
    ],
    keyConcepts: [
      "TCP is reliable, connection-oriented, byte-stream; UDP is unreliable, connectionless, low-overhead.",
      "Well-known ports: FTP Data 20, FTP Control 21, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110.",
      "Silly Window Syndrome: Nagle's algorithm (sender side), Clark's solution / Delayed ACK (receiver side).",
      "Available window = min(rwnd, cwnd) - unacknowledged bytes.",
      "Email sending uses SMTP; retrieval uses POP3 or IMAP."
    ],
    highWeightage: ["TCP vs UDP (8M)", "TCP Header & 3/4-Way Handshake (8M)", "DNS & Record Types (8M)", "Email Architecture (SMTP/POP3/IMAP)"],
    diagrams: ["tcp-header", "tcp-handshake", "dns-hierarchy", "email-arch"],
    comparisons: ["TCP vs UDP", "3-Way vs 4-Way Handshake", "POP3 vs IMAP vs SMTP", "HTTP GET vs HEAD vs POST"],
    checklist: [
      "Draw TCP 20-byte header with all flags (URG, ACK, PSH, RST, SYN, FIN).",
      "Memorize all standard port numbers (20, 21, 23, 25, 53, 80, 110, 143, 443).",
      "Explain DNS resolution & record types (A, AAAA, NS, MX, CNAME, PTR).",
      "Draw Email architecture showing MUA, MTA (SMTP), MAA (POP3/IMAP)."
    ]
  }
];

// ============================================================================
// SECTION A: 1-MARK QUESTIONS (Extracted from all 8 unique papers)
// Normalized where repeated, preserving exact variations & paper tags
// ============================================================================
const Q_1MARK = [
  // UNIT 1
  { id: "A01", unit: "Unit 1", topic: "Mesh Topology Links", q: "Calculate the total number of links required to connect devices in a fully connected mesh network.", variations: ["Jan 2024 Q3: 12 devices in mesh -> 66", "Nov 2024 Q1: 6 devices in mesh -> 15", "May 2026 Q3: 12 devices in mesh -> 66"], options: ["n(n-1)/2 formula: 15 (for 6), 66 (for 12)"], ans: "66 (for 12 devices) / 15 (for 6 devices) using n(n-1)/2", papers: ["Jan 2024", "Nov 2024", "May 2026"], freq: 3, conf: 92 },
  { id: "A02", unit: "Unit 1", topic: "OSI Layer Responsibilities", q: "Which layer in the OSI model is responsible for process-to-process delivery of the entire message?", variations: ["May 2024 Q3: Process-to-process delivery -> Transport", "Nov 2025 Q3: OSI layer for process-to-process delivery -> Transport", "Jan 2024 Q1: Encryption and decryption -> Presentation", "May 2026 Q2: Error detection and framing -> Data Link Layer"], options: ["(A) Network", "(B) Transport", "(C) Application", "(D) Physical"], ans: "Transport Layer (process-to-process); Presentation (encryption); Data Link (framing & error detection)", papers: ["Jan 2024", "May 2024", "Nov 2025", "May 2026"], freq: 4, conf: 95 },
  { id: "A03", unit: "Unit 1", topic: "Transmission Media", q: "Which transmission medium uses light signals, provides the highest bandwidth/data rate, and is immune to EMI?", variations: ["May 2024 Q4: Primarily uses guided media -> Local telephone system", "Jan 2024 Q4: Frequency range of coaxial cable -> 100 KHz to 500 MHz", "Nov 2025 Q4: Uses light signals & highest bandwidth -> Fiber Optic Cable", "May 2026 Q4: Highest data rate & immune to EMI -> Fiber Optic Cable"], options: ["(A) Twisted Pair", "(B) Coaxial Cable", "(C) Microwave Link", "(D) Fiber Optic Cable"], ans: "Fiber Optic Cable (Coaxial range: 100 KHz–500 MHz; Guided media: Local telephone system)", papers: ["Jan 2024", "May 2024", "Nov 2025", "May 2026"], freq: 4, conf: 90 },
  { id: "A04", unit: "Unit 1", topic: "Network Types (PAN/LAN/MAN/WAN)", q: "Identify network types (LAN, MAN, WAN, PAN) by coverage and examples.", variations: ["May 2024 Q1: WAN interconnects connecting -> LANs", "Nov 2025 Q2: Example of MAN -> Cable TV Network", "May 2026 Q1: Typically used to connect devices within a home -> LAN / PAN (LAN in residential, PAN for personal)"], options: ["(A) WAN", "(B) LAN", "(C) MAN", "(D) PAN"], ans: "WAN interconnects LANs; Cable TV is MAN; Home devices = LAN (or PAN for personal Bluetooth)", papers: ["May 2024", "Nov 2025", "May 2026"], freq: 3, conf: 88 },
  { id: "A05", unit: "Unit 1", topic: "Network Topologies", q: "Questions on Mesh and Ring topologies (dedicated links vs tokens).", variations: ["Jan 2024 Q2: Topology that involves tokens -> Ring", "Nov 2025 Q1: Dedicated links between every pair of devices -> Mesh Topology"], options: ["(A) Star", "(B) Bus", "(C) Mesh", "(D) Ring"], ans: "Ring (tokens); Mesh (dedicated links between every pair)", papers: ["Jan 2024", "Nov 2025"], freq: 2, conf: 82 },
  { id: "A06", unit: "Unit 1", topic: "Transmission Modes", q: "Questions on Simplex, Half-Duplex, and Full-Duplex transmission channels.", variations: ["Jun 2023 Q1: Which is not a legitimate channel -> Double Duplex", "Nov 2024 Q2: Traditional monitor and computer -> Simplex"], options: ["(A) Simplex", "(B) Half Duplex", "(C) Full Duplex", "(D) Double Duplex"], ans: "Double Duplex is NOT legitimate; Monitor-to-computer is Simplex", papers: ["Jun 2023", "Nov 2024"], freq: 2, conf: 80 },
  { id: "A07", unit: "Unit 1", topic: "Switching Techniques", q: "A _____ is always available between two end systems which becomes active or inactive based on the switch.", variations: ["May 2024 Q2: Circuit-switched network"], options: ["(A) Packet switched network", "(B) Point-to-point WANs", "(C) Circuit-switched network", "(D) Networking devices"], ans: "(C) Circuit-switched network", papers: ["May 2024"], freq: 1, conf: 70 },
  { id: "A08", unit: "Unit 1", topic: "Internet Protocols & WWW", q: "Basic internet protocol & WWW definitions.", variations: ["Jun 2023 Q2: Most common internet protocol -> TCP/IP", "Jun 2023 Q3: Collection of hyperlinked documents -> World Wide Web (WWW)"], options: ["TCP/IP", "WWW"], ans: "TCP/IP; World Wide Web (WWW)", papers: ["Jun 2023"], freq: 1, conf: 65 },
  { id: "A09", unit: "Unit 1", topic: "Network Devices (Hub, Bridge, Switch, Router, Gateway)", q: "Match or identify networking devices with their OSI layers and functions.", variations: ["May 2024 Q5: Multiport repeater -> Hub", "Nov 2024 Q3: Match Router(L3), Hub(L1), Bridge(L2), Gateway(All)", "Nov 2024 Q8: 2-port device interconnecting two LANs -> Bridge", "Nov 2025 Q8: Operates only at physical layer -> Hub", "May 2026 Q8: True statement -> Router connects multiple subnets & forwards via routing table"], options: ["Hub (L1)", "Bridge/Switch (L2)", "Router (L3)", "Gateway (All Layers)"], ans: "Hub = Physical (multiport repeater); Bridge = 2-port L2; Router = L3 routing table; Gateway = All layers", papers: ["May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 4, conf: 95 },

  // UNIT 2
  { id: "A10", unit: "Unit 2", topic: "IPv4 Address Error Detection", q: "Find/Detect the error in the given IPv4 addresses (i. 11.56.045.78, ii. 221.34.7.8.20, iii. 75.45.256.14, iv. 10.23.14.01).", variations: ["Nov 2024 Q5 (exact same 4 IPs)", "May 2026 Q6 (exact same 4 IPs)"], options: ["(A) Only i, ii, iii have errors", "(B) Only ii, iii, iv", "(C) All 4 have errors", "(D) All 4 are correct"], ans: "(C) All 4 options have errors (leading zero in 045/01, 5 octets in ii, >255 in iii)", papers: ["Nov 2024", "May 2026"], freq: 2, conf: 90 },
  { id: "A11", unit: "Unit 2", topic: "Subnetting & Usable Hosts Numericals", q: "Calculate number of subnets, usable hosts, subnet mask, or subnet/broadcast address.", variations: ["Jan 2024 Q5: 193.103.20.0/24 needing 50 subnets -> 2 hosts, 64 subnets", "Jan 2024 Q7: 172.17.32.0/23 into /27 -> 16 subnets, 30 hosts", "Jan 2024 Q8: 12 subnets with Class C -> 255.255.255.240", "May 2024 Q6: 201.14.78.65 mask .224 -> 201.14.78.64", "Nov 2024 Q6: 132.168.16.4/20 broadcast -> 132.168.31.255", "Nov 2025 Q5: 192.168.1.0/24 broadcast -> 192.168.1.255", "Nov 2025 Q7: Usable hosts in /26 -> 62", "May 2026 Q5: 192.168.1.0/24 into 4 equal subnets -> 255.255.255.192"], options: ["Subnetting Formula: 2^s subnets, 2^h - 2 hosts"], ans: "2^s subnets & 2^h - 2 hosts; /26 = 62 hosts; 4 subnets = .192; 12 subnets = .240", papers: ["Jan 2024", "May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 5, conf: 98 },
  { id: "A12", unit: "Unit 2", topic: "IPv4 Classes & Subnetting Concepts", q: "Identify Classful IPv4 properties and purpose of subnetting.", variations: ["May 2024 Q7: Greatest hosts per network -> Class A", "Jan 2024 Q6: All subnets from same mask -> Static subnetting", "Dec 2023 Q16: Class A range -> 0.0.0.0 to 127.255.255.255", "Nov 2025 Q6: Purpose of subnetting -> Increase number of networks", "Jan 2024 Q12: Cisco command for 8 subnets -> ip subnet-zero"], options: ["Class A", "Static subnetting", "Increase networks"], ans: "Class A (0–127, max hosts); Static subnetting uses fixed mask; Subnetting increases number of networks", papers: ["Dec 2023", "Jan 2024", "May 2024", "Nov 2025"], freq: 4, conf: 88 },
  { id: "A13", unit: "Unit 2", topic: "NAT (Network Address Translation)", q: "Identify NAT device and NAT types (Static NAT vs Dynamic NAT vs PAT).", variations: ["May 2024 Q8: Device holding NAT translation table -> Router", "May 2026 Q7: 1 private IP to 1 public IP without changing port -> Static NAT", "May 2022 Q19: Home network without NAT -> Translating addresses does not provide security benefits"], options: ["(A) Dynamic NAT", "(B) Static NAT", "(C) PAT", "(D) NAT Overload"], ans: "Router holds NAT table; 1-to-1 without port change = Static NAT", papers: ["May 2022", "May 2024", "May 2026"], freq: 3, conf: 88 },
  { id: "A14", unit: "Unit 2", topic: "IPv4 Header, TTL & Fragmentation", q: "Questions on IPv4 header fields (TTL, Checksum, HLEN, Fragment Offset, Reassembly).", variations: ["Jun 2023 Q16: HLEN=5, Total=200, M=0 -> Offset 0 (or 200)", "Dec 2023 Q1: Checksum recalculated due to -> TTL, Options, Header length, Offset", "Dec 2023 Q2: Source routing options -> Loose/Strict source routing", "Dec 2023 Q3: 600B data, MTU 200B -> Offsets 0, 22, 44, 66", "Dec 2023 Q4: Reassembly fields -> Identifier, MF, Offset, IHL, Total Length", "Nov 2024 Q7: How long datagram can reside -> Time To Live (TTL)", "May 2022 Q1, Q3, Q4: Internet address = Logical; Redirect = Modifies routing table; IP datagram = Header only"], options: ["TTL", "Offsets 0, 22, 44, 66", "Identifier, MF, Offset"], ans: "TTL limits datagram lifetime; Fragment offsets in 8-byte units (0, 22, 44, 66); IP datagram has header", papers: ["May 2022", "Jun 2023", "Dec 2023", "Nov 2024"], freq: 4, conf: 90 },
  { id: "A15", unit: "Unit 2", topic: "ARP & ICMP", q: "Questions on ARP (IP to MAC) and ICMP (PING, Source Quench).", variations: ["Jan 2024 Q10: ARP is used for -> Finding MAC address from IP address", "May 2022 Q2: Congestion notification -> Source Quench", "May 2022 Q5: PING uses -> echo_request / echo_reply ICMP message"], options: ["ARP: IP -> MAC", "PING: echo_request / echo_reply"], ans: "ARP resolves IP to MAC; PING uses ICMP echo_request/echo_reply; Source Quench reports congestion", papers: ["May 2022", "Jan 2024"], freq: 2, conf: 82 },

  // UNIT 3
  { id: "A16", unit: "Unit 3", topic: "Distance Vector Routing & RIP", q: "Questions on Distance Vector Routing (Bellman-Ford), RIP hop limits, and loop prevention.", variations: ["May 2024 Q9: DVR receives info from -> Its neighbours only", "May 2024 Q10: Basic RIP update from A (2->5) -> 6", "Nov 2024 Q9: DVR prevents routing loops -> Split-Horizon rule", "Nov 2025 Q9: DVR uses -> Bellman-Ford Algorithm", "Nov 2025 Q11: RIP v2 supports -> Multicast 224.0.0.9 / Subnet info", "May 2026 Q11: RIP max hop count before unreachable -> 16 (15 valid)"], options: ["Bellman-Ford", "Split-Horizon", "Max hop 15/16"], ans: "DVR uses Bellman-Ford, exchanges with neighbors only, prevents loops via Split-Horizon; RIP max hop = 15 (16 = unreachable)", papers: ["May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 4, conf: 95 },
  { id: "A17", unit: "Unit 3", topic: "Link State Routing & Dijkstra", q: "Dijkstra's algorithm usage in Link State Routing.", variations: ["May 2024 Q11: Dijkstra's algorithm is used to -> Calculate the routing tables", "Nov 2024 Q10: LSR shortest path algorithm -> Dijkstra's algorithm"], options: ["(A) Floyd-Warshall", "(B) Bellman-Ford", "(C) A*", "(D) Dijkstra's algorithm"], ans: "Dijkstra's algorithm calculates shortest-path routing tables in Link State Routing", papers: ["May 2024", "Nov 2024"], freq: 2, conf: 88 },
  { id: "A18", unit: "Unit 3", topic: "Path Vector Routing (BGP) & EIGRP", q: "Identify Path Vector Routing (BGP), AS_Path attribute, and EIGRP metric.", variations: ["Nov 2024 Q11: Example of Path Vector -> BGP", "Nov 2024 Q12: BGP best path attribute -> AS_Path", "Nov 2025 Q10: Path Vector Routing protocol -> BGP", "May 2026 Q9: Characteristic of Path Vector (BGP) -> Exchanges best path & list of ASes traversed", "May 2026 Q10: EIGRP default composite metric -> Bandwidth and Delay"], options: ["BGP", "AS_Path", "Bandwidth and Delay"], ans: "BGP is Path Vector using AS_Path; EIGRP default metric uses Bandwidth and Delay", papers: ["Nov 2024", "Nov 2025", "May 2026"], freq: 3, conf: 92 },
  { id: "A19", unit: "Unit 3", topic: "IPv6 Addressing & Features", q: "Questions on IPv6 size (128-bit), addressing modes, compression, and IPv4 vs IPv6 features.", variations: ["Jun 2023 Q13: Global unicast -> Publicly routable addresses", "Jun 2023 Q14: Global unicast CIDR -> 2000::/3", "Jun 2023 Q15: EUI-64 interface ID", "Jun 2023 Q17: In IPv6 but not IPv4 -> Auto configuration", "Jun 2023 Q18: IPv6 size -> 128 bits", "Jun 2023 Q19: Multiple hosts -> Multicasting", "May 2022 Q16: 32 hex digits", "May 2022 Q18: Not in IPv6/IPv4", "Dec 2023 Q15: Link-local address", "Dec 2023 Q20: Shortest abbreviation DE80::100::123 (invalid double ::) -> DE80:0:0:100::123", "Nov 2025 Q12: True about IPv6 -> Unicast, multicast, and anycast", "May 2026 Q12: Valid compressed IPv6 -> Both 2001:db8::1 and 2001:db8:0:0:0:0:0:1"], options: ["128 bits (32 hex digits)", "Unicast, Multicast, Anycast", "Auto-configuration"], ans: "IPv6 = 128-bit (32 hex digits), supports Unicast/Multicast/Anycast (no broadcast), Auto-configuration, :: used at most once", papers: ["May 2022", "Jun 2023", "Dec 2023", "Nov 2025", "May 2026"], freq: 5, conf: 96 },
  { id: "A20", unit: "Unit 3", topic: "IPv6 Transition & Spanning Tree / Multicasting", q: "IPv6 tunneling (Teredo), Spanning Tree in bridges, and Multicasting.", variations: ["Dec 2023 Q13: IPv6 over IPv4 -> Tunneling", "Dec 2023 Q14: Teredo IPv4 bits -> 96 to 127", "Jan 2024 Q11: Spanning tree for bridges -> Avoid loops in routing paths", "May 2024 Q12: Not a multicasting application -> Train announcements"], options: ["Tunneling", "Avoid loops"], ans: "IPv6 over IPv4 uses Tunneling; Spanning Tree prevents bridge loops", papers: ["Dec 2023", "Jan 2024", "May 2024"], freq: 3, conf: 82 },

  // UNIT 4
  { id: "A21", unit: "Unit 4", topic: "HDLC & Framing", q: "Questions on HDLC (bit-oriented, acronym, flag 01111110) and Layer 2 framing.", variations: ["May 2024 Q16: HDLC acronym -> High-level data link control", "Nov 2024 Q4: Layer 2 chunks -> Frames", "Nov 2025 Q14: HDLC is a -> Bit-oriented protocol", "May 2026 Q15: HDLC flag (01111110) -> Marks beginning and end of a frame", "May 2022 Q21: Match PPP(Byte), HDLC(Bit)"], options: ["High-level data link control", "Bit-oriented", "Flag 01111110"], ans: "HDLC = High-Level Data Link Control, bit-oriented, flag 01111110 marks frame boundaries", papers: ["May 2022", "May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 5, conf: 95 },
  { id: "A22", unit: "Unit 4", topic: "CSMA, CSMA/CD & CSMA/CA", q: "Questions on CSMA principle, CSMA/CD collision handling, and collision-free MAC.", variations: ["May 2024 Q13: No collision -> Token passing", "Nov 2024 Q13: CSMA/CD collision -> Stops transmitting and sends jamming signal", "Nov 2025 Q13: CSMA principle -> Sense before transmit", "May 2026 Q13: CSMA/CD collision -> Abort transmission and wait random backoff time"], options: ["Sense before transmit", "Jamming signal & random backoff"], ans: "CSMA = Sense before transmit; CSMA/CD stops, sends jamming signal, waits random backoff; Token passing has no collision", papers: ["May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 4, conf: 94 },
  { id: "A23", unit: "Unit 4", topic: "Sliding Window & ARQ Protocols", q: "Questions on Stop-and-Wait vs Sliding Window ARQ, window sizes, and duplex mode.", variations: ["Jan 2024 Q13: Selective reject max window -> 2^(n-1)", "Jan 2024 Q14: Sliding window duplex -> Full duplex", "May 2024 Q14: Flow control prevents -> Overflow of receiver buffer", "May 2024 Q15: Sliding window size n-1 -> max n-1 unacknowledged", "Nov 2024 Q16: Sliding Window vs Stop-and-Wait -> Multiple packets before ACK", "May 2026 Q14: Sliding Window ARQ -> Sender can transmit multiple frames before waiting for ACK"], options: ["2^(n-1)", "Full duplex", "Multiple frames before ACK"], ans: "Sliding Window sends multiple frames before ACK (Full duplex); Selective Repeat max window = 2^(n-1); Flow control prevents receiver buffer overflow", papers: ["Jan 2024", "May 2024", "Nov 2024", "May 2026"], freq: 4, conf: 94 },
  { id: "A24", unit: "Unit 4", topic: "Error Detection (CRC, Hamming, Parity)", q: "Questions on CRC modulo-2 division, Hamming distance, and Parity error detection.", variations: ["Jan 2024 Q17: CRC detect odd bit errors -> 1+x is a factor of G(x)", "Nov 2024 Q15: Hamming distance between 101010 and 100100 -> 3", "Nov 2025 Q16: CRC is based on -> Modulo-2 binary division", "May 2026 Q16: 1011 even parity received as 1001 -> Receiver detects error due to wrong parity bit"], options: ["Modulo-2 binary division", "Hamming distance = 3", "1+x factor"], ans: "CRC = Modulo-2 binary division (1+x detects odd errors); Hamming(101010,100100)=3; Even parity detects 1-bit flip", papers: ["Jan 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 4, conf: 92 },
  { id: "A25", unit: "Unit 4", topic: "Ethernet, MAC Address & Token Ring", q: "Questions on Ethernet minimum frame size, MAC address function, and Token Ring delay.", variations: ["Nov 2024 Q14: MAC address function -> Identify source and destination within local network", "Nov 2025 Q15: Minimum Ethernet frame size -> 512 bits (64 bytes)", "Jan 2024 Q16: Token ring 10^7 bps, 200 m/us -> 1-bit delay = 20 meters of cable"], options: ["512 bits", "Local source/dest ID", "20 meters"], ans: "Ethernet min frame = 512 bits; MAC identifies local source/dest; 1-bit delay = 20m", papers: ["Jan 2024", "Nov 2024", "Nov 2025"], freq: 3, conf: 85 },
  { id: "A26", unit: "Unit 4", topic: "PPP, ATM, DSL & Token Bucket (Legacy/Mixed)", q: "Questions on PPP (LCP/NCP), ATM cells, ADSL, and Token Bucket.", variations: ["May 2022 Q22-25: ATM UNI, AAL 3/4, ADSL, FRAD", "Jun 2023 Q20: ATM cells follow same path", "Dec 2023 Q17: PPP uses Both LCP and NCP", "Dec 2023 Q18: Link dead phase", "Jan 2024 Q15: Token bucket 16Mb at 10Mbps filled at 2Mbps -> 2 Seconds"], options: ["LCP and NCP", "2 Seconds", "Same path"], ans: "PPP uses LCP & NCP (starts/ends in Link dead phase); Token bucket burst = 16/(10-2) = 2s", papers: ["May 2022", "Jun 2023", "Dec 2023", "Jan 2024"], freq: 4, conf: 72 },

  // UNIT 5
  { id: "A27", unit: "Unit 5", topic: "TCP vs UDP & Transport Protocols", q: "Identify connectionless transport protocol, UDP length/port, and TCP reliability.", variations: ["May 2022 Q6: UDP total length -> UDP header plus data", "May 2022 Q8: UDP/TCP process-to-process", "May 2024 Q17: UDP needs -> Port address", "May 2024 Q18: Server program -> Well-known port number", "Nov 2024 Q18: TCP reliability -> Retransmission of lost packets", "Nov 2025 Q17: Connectionless transport -> UDP", "Jan 2024 Q9: Packets routed differently -> TCP and UDP", "Jan 2024 Q18: Max app data to TCP -> Any size"], options: ["UDP", "Port number", "Retransmission"], ans: "UDP is connectionless (length = header+data, uses Port); TCP ensures reliability via retransmission", papers: ["May 2022", "Jan 2024", "May 2024", "Nov 2024", "Nov 2025"], freq: 5, conf: 96 },
  { id: "A28", unit: "Unit 5", topic: "RTP with UDP for Real-Time Apps", q: "Which protocol is commonly used with UDP for real-time applications?", variations: ["Nov 2024 Q17 (exact)", "May 2026 Q17 (exact)"], options: ["(A) HTTP", "(B) FTP", "(C) RTP (Real-time Transport Protocol)", "(D) SMTP"], ans: "Real-time Transport Protocol (RTP)", papers: ["Nov 2024", "May 2026"], freq: 2, conf: 90 },
  { id: "A29", unit: "Unit 5", topic: "Telnet & FTP Port Numbers", q: "Questions on Telnet (uses TCP, remote login) and FTP port numbers (20 data, 21 control).", variations: ["Jun 2023 Q10: Wrong statement about Telnet -> Can be used for file transfer", "Jun 2023 Q11: FTP data & control ports -> 20, 21", "Nov 2024 Q20: Telnet uses -> TCP", "Nov 2025 Q19: Telnet is used for -> Remote login", "May 2026 Q20: Telnet uses -> TCP"], options: ["Telnet: TCP, Remote login", "FTP: 20 (data), 21 (control)"], ans: "Telnet uses TCP for remote login (not file transfer); FTP uses port 20 (data) & 21 (control)", papers: ["Jun 2023", "Nov 2024", "Nov 2025", "May 2026"], freq: 4, conf: 95 },
  { id: "A30", unit: "Unit 5", topic: "Email Protocols (SMTP, POP3, IMAP)", q: "Questions on Email protocols: SMTP (Port 25, sending), POP3 (Port 110) / IMAP (retrieving).", variations: ["Jun 2023 Q4: Mail server sending mail -> SMTP client", "May 2022 Q15: Match IMAP, DNS(53), FTP(21), POP3(110), SMTP(25)", "Jan 2024 Q20: Transport for email -> TCP", "Nov 2025 Q20: Port 25 reserved for -> SMTP", "May 2026 Q18: Retrieve email sent via SMTP -> POP3 or IMAP"], options: ["SMTP (Port 25)", "POP3 (Port 110) / IMAP", "TCP"], ans: "SMTP (Port 25) sends mail; POP3 (110) / IMAP retrieves mail; uses TCP", papers: ["May 2022", "Jun 2023", "Jan 2024", "Nov 2025", "May 2026"], freq: 5, conf: 96 },
  { id: "A31", unit: "Unit 5", topic: "HTTP Status Codes & Methods", q: "Questions on HTTP 200 OK status code, HEAD method, and RTT.", variations: ["Jun 2023 Q7: HTTP request/response -> 1 RTT", "Dec 2023 Q10: 5 files same session -> 5 or 1", "Dec 2023 Q11: Leaves out requested object -> HEAD", "Nov 2024 Q19: HTTP status request successful -> 200 OK", "May 2026 Q19: HTTP status successful -> 200 OK"], options: ["(A) 200 OK", "(B) 404 Not Found", "(C) 500 Internal Server Error", "(D) 301 Moved Permanently"], ans: "200 OK = successful request; HEAD leaves out object body; 1 RTT per HTTP req/res", papers: ["Jun 2023", "Dec 2023", "Nov 2024", "May 2026"], freq: 4, conf: 92 },
  { id: "A32", unit: "Unit 5", topic: "DNS (Domain Name System)", q: "Questions on DNS hostname resolution, hierarchy levels, and Root Server.", variations: ["May 2022 Q13-14: Domain space sections (3); Whole tree server -> Root Server", "May 2024 Q20: srm.sco.ktr.univ level -> 5th", "Dec 2023 Q9: Accredited by -> ICANN", "Nov 2025 Q18: Resolves hostnames to IPs -> DNS"], options: ["DNS", "Root Server", "5th level"], ans: "DNS resolves hostnames to IPs; Root Server holds whole tree; srm.sco.ktr.univ is 5th level (root=1)", papers: ["May 2022", "Dec 2023", "May 2024", "Nov 2025"], freq: 4, conf: 90 },
  { id: "A33", unit: "Unit 5", topic: "TCP Flow/Congestion & Silly Window", q: "Questions on TCP FIN+ACK, cwnd/rwnd calculation, and Silly Window Syndrome.", variations: ["Jun 2023 Q9: FIN+ACK consumes -> 1 sequence number", "Jun 2023 Q12: cwnd=4000, rwnd=5000, unack=1000 -> 3000 more bytes", "May 2024 Q19: Prevent receiver Silly Window -> Clark's solution / Delayed ACK", "Jan 2024 Q19: connect() without accept() -> connect() succeeds (backlog)"], options: ["3000 bytes", "Clark's solution", "1 seq num"], ans: "min(4000,5000)-1000 = 3000 bytes; Receiver SWS = Clark's solution; FIN+ACK = 1 seq number", papers: ["Jun 2023", "Jan 2024", "May 2024"], freq: 3, conf: 82 },
  { id: "A34", unit: "Unit 5", topic: "SCTP, Byte Ordering & Sockets (Legacy/Mixed)", q: "Questions on SCTP, Little/Big Endian, htonl(), and RPC.", variations: ["Jun 2023 Q5, Q6, Q8: SCTP multistream, error -1, Intel Little Endian", "May 2022 Q7, Q9, Q10: RPC, SCTP message-oriented, Cookie & Verification Tag", "Dec 2023 Q5, Q6, Q7: Big-endian, htonl(), SCTP reliable message-oriented"], options: ["Little Endian (Intel)", "htonl()", "SCTP"], ans: "Intel = Little Endian; htonl() converts 32-bit host to network byte order; SCTP is reliable & message-oriented", papers: ["May 2022", "Jun 2023", "Dec 2023"], freq: 3, conf: 68 }
];

// ============================================================================
// SECTION B: 8-MARK QUESTIONS (Normalized from Part B across all 8 unique papers)
// ============================================================================
const Q_8MARK = [
  // UNIT 1
  {
    id: "B01", unit: "Unit 1", topic: "Circuit Switching vs Packet Switching",
    q: "Distinguish between Circuit Switching and Packet Switching techniques with neat diagrams, addressing, and resource allocation.",
    variations: [
      "May 2024 Q21b (8M): Why circuit-switched needs end-to-end addressing during setup/teardown vs packet switching during data transfer",
      "Nov 2024 Q21a (8M): Distinguish between Circuit Switching and Packet Switching techniques",
      "May 2026 Q21a (8M): Differentiate between packet switching and circuit switching with resource allocation & neat diagram"
    ],
    papers: ["May 2024", "Nov 2024", "May 2026"], freq: 3, conf: 92, type: "Comparison + Diagram",
    diagrams: ["Circuit Switching vs Packet Switching Timing/Path Diagram"],
    keywords: ["Dedicated path", "Setup/Data/Teardown phases", "Store-and-forward", "Statistical multiplexing", "Fixed delay vs Variable delay"],
    outline: [
      "Definition & core principle of Circuit Switching (dedicated physical path) vs Packet Switching (data divided into packets, store-and-forward).",
      "Three phases of Circuit Switching (Setup, Data Transfer, Teardown) and why addressing is only needed in setup/teardown.",
      "Packet Switching modes: Datagram (independent routing) vs Virtual Circuit.",
      "Neat side-by-side comparison table (Bandwidth utilization, Delay, Overhead, Fault tolerance, Examples: PSTN vs Internet).",
      "Labeled diagram showing dedicated circuit vs packet-switched store-and-forward routers."
    ]
  },
  {
    id: "B02", unit: "Unit 1", topic: "Network Devices (Hub, Bridge, Switch, Router, Gateway)",
    q: "Explain different network devices used in computer networks (Hub, Repeater, Bridge, Switch, Router, Gateway) and compare Switch filtering table vs Router routing table.",
    variations: [
      "May 2024 Q22b (8M): Switch uses filtering table; router uses routing table — explain difference in functionalities & features",
      "Nov 2024 Q21b (8M): Explain about different network devices used in the computer network"
    ],
    papers: ["May 2024", "Nov 2024"], freq: 2, conf: 82, type: "Theory + Comparison",
    diagrams: ["OSI Layer Mapping of Network Devices"],
    keywords: ["Physical Layer (Repeater/Hub)", "Data Link Layer (Bridge/Switch)", "MAC Filtering Table", "Network Layer (Router)", "Routing Table", "Collision & Broadcast Domains"],
    outline: [
      "Layer 1 devices: Repeater (regenerates signal) & Hub (multiport repeater, single collision/broadcast domain).",
      "Layer 2 devices: Bridge (2-port, MAC filtering) & Switch (multiport bridge, full-duplex, per-port collision domain).",
      "Layer 3 device: Router (connects different IP subnets, uses routing table, breaks broadcast domains).",
      "Gateway: Operates across all layers for protocol translation.",
      "Switch Filtering Table (MAC -> Port, flat) vs Router Routing Table (Network Prefix -> Next Hop/Metric, hierarchical)."
    ]
  },
  {
    id: "B03", unit: "Unit 1", topic: "Transmission Media & Network Types / Topologies / TCP-IP",
    q: "Compare Guided Transmission Media (Twisted Pair, Coaxial, Optical Fiber), Network Types (LAN/MAN/WAN/PAN), Topologies, and TCP/IP data flow.",
    variations: [
      "Jan 2024 Q21a (8M): What is topology? Describe various types of topologies with examples",
      "Jan 2024 Q21b (8M): Role of the network layer in the OSI model and its working",
      "May 2024 Q21a (8M): Show layers of TCP/IP protocol suite and flow of data between West/East coast hosts",
      "Nov 2025 Q21a (8M): Compare and contrast LAN, MAN, WAN, and PAN in terms of coverage, usage, examples",
      "Nov 2025 Q21b (8M): Define Bandwidth and Latency. Identify the different components of delay in data communication",
      "May 2026 Q21b (8M): Compare twisted pair, coaxial cable, and optical fiber (data rate, distance, noise immunity)"
    ],
    papers: ["Jan 2024", "May 2024", "Nov 2025", "May 2026"], freq: 4, conf: 88, type: "Theory + Diagram",
    diagrams: ["Network Topologies", "TCP/IP Encapsulation Flow"],
    keywords: ["Mesh/Star/Bus/Ring/Hybrid", "Transmission/Propagation/Queueing/Processing Delay", "UTP/STP", "Optical Fiber (EMI immunity)", "Encapsulation"],
    outline: [
      "Topologies: Mesh n(n-1)/2, Star (central hub/switch), Bus (backbone), Ring (token passing), Hybrid — pros/cons.",
      "Media comparison: Twisted Pair (UTP/STP, short range), Coaxial (shielded, 100KHz-500MHz), Fiber Optic (light, highest bandwidth, immune to EMI).",
      "Delay components: Total Delay = Transmission (L/R) + Propagation (d/s) + Processing + Queueing.",
      "TCP/IP 5-layer data flow: Encapsulation down at sender, routing at intermediate routers (L1-L3), decapsulation at receiver."
    ]
  },

  // UNIT 2
  {
    id: "B04", unit: "Unit 2", topic: "Classless Addressing (CIDR) & Subnetting Numericals",
    q: "Explain Classful vs Classless (CIDR) addressing and solve CIDR block / subnetting problems (number of addresses, first/last address, broadcast, subnet mask).",
    variations: [
      "Jan 2024 Q22a (8M): 190.100.0.0/16 ISP allocation to 3 customer groups (64x256, 128x128, 128x64) + remaining addresses",
      "Jan 2024 Q22b (8M): Divide 200.1.2.0 into 4 subnets (Network ID, total IPs, hosts, first/last, broadcast)",
      "May 2024 Q22a (8M): CIDR host count for 192.168.100.0/23 and 192.168.100.0/25",
      "May 2024 Q23a (8M): Brief about classful and classless subnetting with examples",
      "Nov 2024 Q22a (8M): Find first and last address for 14.12.72.8/24 and 200.107.16.17/18",
      "Nov 2025 Q22a (8M): 167.199.170.82/27 — find number of addresses, first and last address",
      "Nov 2025 Q22b (8M): Explain Classful and Classless IPv4 addressing and advantages of Classless",
      "May 2026 Q22a (8M): Convert 4 binary IP addresses to dotted-decimal and find their class",
      "May 2026 Q22b (8M): Explain how CIDR improves IP utilization + example of route aggregation"
    ],
    papers: ["Jan 2024", "May 2024", "Nov 2024", "Nov 2025", "May 2026"], freq: 5, conf: 98, type: "Numerical + Theory",
    diagrams: ["CIDR Prefix / Host Bit Split"],
    keywords: ["CIDR /n notation", "2^(32-n) addresses", "Bitwise AND (First Address)", "Bitwise OR with wildcard (Last Address)", "Route Aggregation / Supernetting"],
    outline: [
      "Classful limitations: Fixed boundaries (Class A /8, B /16, C /24) cause massive IP wastage.",
      "Classless (CIDR): Variable-length prefix /n; total addresses = 2^(32-n), usable = 2^(32-n) - 2.",
      "Step-by-step calculation: Keep first n bits unchanged; set remaining (32-n) bits to 0 for First Address (Network ID) and 1 for Last Address (Broadcast).",
      "Example (167.199.170.82/27): 2^5 = 32 addresses; 82 in binary = 01010010 -> mask .224 -> First = 167.199.170.64, Last = 167.199.170.95."
    ]
  },
  {
    id: "B05", unit: "Unit 2", topic: "Network Address Translation (NAT)",
    q: "Explain the implementation of Network Address Translation (NAT) using a pool of IP addresses and using both IP addresses and Port addresses (PAT).",
    variations: [
      "Jun 2023 Q25 (4M): Explain about Implementation of Network Address Translation",
      "Nov 2024 Q22b (8M): Discuss NAT in terms of (i) using a pool of IP addresses (ii) using both IP and Port addresses"
    ],
    papers: ["Jun 2023", "Nov 2024"], freq: 2, conf: 80, type: "Architecture + Theory",
    diagrams: ["NAT Translation Table & Router Flow"],
    keywords: ["Private IP (RFC 1918)", "Public IP", "Static NAT", "Dynamic NAT (Pool)", "PAT / NAPT (Port Overload)", "Translation Table"],
    outline: [
      "Purpose of NAT: Conserves public IPv4 addresses by mapping private internal IPs (10.x, 172.16.x, 192.168.x) to public IPs.",
      "Dynamic NAT with IP Pool: Router assigns an available public IP from a pool; 1-to-1 active mapping.",
      "PAT (IP + Port): Maps thousands of internal hosts to a single public IP by rewriting source port numbers.",
      "Show translation table (Private IP, Private Port, Public IP, Public Port, Protocol)."
    ]
  },
  {
    id: "B06", unit: "Unit 2", topic: "IP Fragmentation, ARP & ICMP",
    q: "Explain IP Fragmentation, ARP cache/mapping (static vs dynamic), and ICMP header/error reporting & debugging tools.",
    variations: [
      "May 2022 Q26a (10M): Static vs dynamic mapping; Error reporting vs query messages in ICMP",
      "May 2022 Q26b-ii (5M): Specify how IP fragmentation is happening with an example",
      "Dec 2023 Q21a (8M): IP packet offset=100, HLEN=5, total=100 -> first/last byte; ARP package components & cache-control",
      "Dec 2023 Q21b (8M): Draw ICMP header for Source Quench; discuss ICMP debugging tools (ping, traceroute)"
    ],
    papers: ["May 2022", "Dec 2023"], freq: 2, conf: 70, type: "Numerical + Diagram",
    diagrams: ["ICMP Header Format", "IP Fragmentation"],
    keywords: ["MTU", "Identification", "DF/MF Flags", "Fragment Offset (x8 bytes)", "ARP Request/Reply", "ICMP Type/Code", "Ping/Traceroute"],
    outline: [
      "IP Fragmentation: Splits datagram exceeding link MTU; all fragments share Identification; MF=1 except last; Offset = byte_start / 8.",
      "ARP: Broadcasts ARP Request (Target IP -> ? MAC), receives unicast ARP Reply, updates ARP cache with TTL.",
      "ICMP: Error reporting (Destination Unreachable, Source Quench, Time Exceeded) vs Query (Echo Request/Reply); tools: ping, traceroute."
    ]
  },

  // UNIT 3
  {
    id: "B07", unit: "Unit 3", topic: "Link State Routing (Dijkstra / OSPF)",
    q: "Explain Link State Routing (OSPF) and illustrate Dijkstra's algorithm with a step-by-step example, LSA types, and age field.",
    variations: [
      "Jan 2024 Q23a (8M): Explain routing using link state algorithm with example; relevance of age field in LSP",
      "Nov 2024 Q23a (8M): Explain OSPF link state advertised for point-to-point router link & designated router network",
      "Nov 2025 Q23a (8M): Illustrate application of Dijkstra's algorithm in Link State Routing with suitable example"
    ],
    papers: ["Jan 2024", "Nov 2024", "Nov 2025"], freq: 3, conf: 92, type: "Algorithm + Example",
    diagrams: ["Dijkstra Shortest Path Tree"],
    keywords: ["LSA (Router LSA Type 1, Network LSA Type 2)", "LSDB", "Flooding", "Age field (stale LSP removal)", "Dijkstra Greedy Shortest Path"],
    outline: [
      "Link State steps: Neighbor discovery (Hello), LSA creation, Reliable flooding to build identical LSDB, Dijkstra's SPF calculation.",
      "OSPF LSA types: Router LSA (Type 1) for point-to-point/stub links; Network LSA (Type 2) generated by Designated Router (DR) on multi-access networks.",
      "Age field: Decremented/incremented to discard stale Link State Packets (MaxAge = 3600s).",
      "Worked 4–5 node graph example showing iterative distance table and final shortest path tree."
    ]
  },
  {
    id: "B08", unit: "Unit 3", topic: "Distance Vector Routing (Bellman-Ford) & Routing Loops",
    q: "Demonstrate Distance Vector Routing (Bellman-Ford), explain how routing loops / count-to-infinity form on link failure, and describe loop-prevention mechanisms.",
    variations: [
      "Nov 2024 Q23b (8M): 3 routers R1-R2-R3 triangle; R1-R2 link fails -> how routing loop forms & mechanisms to prevent it",
      "May 2026 Q23a (8M): Demonstrate how distance vector routing is performed using Bellman-Ford algorithm & route reconstruction"
    ],
    papers: ["Nov 2024", "May 2026"], freq: 2, conf: 90, type: "Algorithm + Scenario",
    diagrams: ["R1-R2-R3 Triangle & Count-to-Infinity"],
    keywords: ["Bellman-Ford Equation", "Periodic 30s updates", "Count-to-Infinity", "Split Horizon", "Poison Reverse", "Hold-down Timer", "Triggered Updates"],
    outline: [
      "Bellman-Ford equation: Dx(y) = min_v { c(x,v) + Dv(y) }.",
      "Loop formation: When R1-R2 fails, R3 still advertises old route to R1 (cost 2); R2 picks R3 as new path (cost 3), bouncing back and forth to infinity (16 in RIP).",
      "Prevention: Split Horizon (don't advertise route back to source), Poison Reverse (advertise infinity=16 back), Triggered Updates, Hold-down timers."
    ]
  },
  {
    id: "B09", unit: "Unit 3", topic: "IPv6 Addressing, Header, Hierarchy & Transition",
    q: "Compare IPv4 vs IPv6, explain IPv6 packet format, addressing modes, 3-level global unicast hierarchy, and IPv4-to-IPv6 transition.",
    variations: [
      "Jun 2023 Q26 (4M): Interpret various addressing modes of IPv6 with neat sketches",
      "Jun 2023 Q27 (4M): Draw and explain the three levels of hierarchy of global unicast address",
      "Dec 2023 Q24a (8M): Elaborate in brief about IPv6 routing protocols (RIPng, OSPFv3, BGP4+)",
      "Dec 2023 Q24b (8M): Draw and explain the three levels of hierarchy of global unicast address",
      "Nov 2025 Q23b (8M): Analyze major differences between IPv4 and IPv6; why IPv6 is essential",
      "May 2026 Q23b (8M): Describe features, packet format of IPv6, and translation procedure from IPv4 to IPv6"
    ],
    papers: ["Jun 2023", "Dec 2023", "Nov 2025", "May 2026"], freq: 4, conf: 92, type: "Architecture + Comparison",
    diagrams: ["IPv6 40-Byte Fixed Header", "Global Unicast 3-Level Hierarchy (48+16+64)"],
    keywords: ["128-bit", "40-byte fixed header", "Unicast/Multicast/Anycast", "Global Routing Prefix (48b)", "Subnet ID (16b)", "Interface ID (64b)", "Dual Stack", "Tunneling", "NAT64"],
    outline: [
      "IPv6 Header: Fixed 40 bytes (Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, 128-bit Src/Dst).",
      "Addressing modes: Unicast (one-to-one), Multicast (one-to-many), Anycast (one-to-nearest); no broadcast.",
      "Global Unicast Hierarchy: 48-bit Global Routing Prefix | 16-bit Subnet ID | 64-bit Interface ID.",
      "IPv4 to IPv6 Transition: Dual Stack, Tunneling (6in4, Teredo), Header Translation (NAT64)."
    ]
  },
  {
    id: "B10", unit: "Unit 3", topic: "EIGRP & BGP Routing Protocols",
    q: "Explain EIGRP protocol (DUAL, composite metric, tables) and BGP (Path Vector routing, AS_Path, eBGP/iBGP).",
    variations: [
      "Jan 2024 Q23b (8M): Explain how routing is done using BGP",
      "May 2024 Q23b (8M): Explain the EIGRP Protocol with required diagrams",
      "Dec 2023 Q22a (8M): WAN failover (IP SLA) & EIGRP metric bandwidth/delay selection"
    ],
    papers: ["Dec 2023", "Jan 2024", "May 2024"], freq: 3, conf: 82, type: "Protocol + Diagram",
    diagrams: ["BGP Inter-AS Routing", "EIGRP 3-Table Architecture"],
    keywords: ["EIGRP DUAL", "Neighbor/Topology/Routing Tables", "Bandwidth & Delay", "BGP Path Vector", "Autonomous System (AS)", "AS_Path", "eBGP vs iBGP"],
    outline: [
      "EIGRP: Hybrid/Advanced Distance Vector using DUAL (Diffusing Update Algorithm) for loop-free backup paths (Feasible Successor).",
      "EIGRP Metric: Default uses Minimum Bandwidth and Cumulative Delay across path.",
      "BGP: Exterior Gateway Protocol (Path Vector) over TCP port 179; prevents inter-AS loops via AS_Path attribute."
    ]
  },

  // UNIT 4
  {
    id: "B11", unit: "Unit 4", topic: "CSMA/CD & CSMA/CA Collision Handling",
    q: "Explain CSMA/CD collision detection & resolution and CSMA/CA collision avoidance strategies (IFS, Contention Window, RTS/CTS, ACK).",
    variations: [
      "Jan 2024 Q24a (8M): How collision is avoided in CSMA/CA? Describe the different strategies",
      "May 2024 Q24a (8M): List some strategies in CSMA/CA that are used to avoid collision",
      "Nov 2024 Q24a (8M): Explain the process of collision detection and resolution in CSMA/CD",
      "May 2026 Q24a (8M): Explain how collisions are handled in CSMA/CD and prevented in CSMA/CA with labeled diagram"
    ],
    papers: ["Jan 2024", "May 2024", "Nov 2024", "May 2026"], freq: 4, conf: 96, type: "Protocol + Diagram",
    diagrams: ["CSMA/CD & CSMA/CA Flowcharts"],
    keywords: ["Carrier Sense", "Jamming Signal", "Binary Exponential Backoff", "IFS (DIFS/SIFS)", "Contention Window", "NAV", "RTS/CTS", "Hidden Terminal Problem"],
    outline: [
      "CSMA/CD (Wired Ethernet): Listen -> Transmit & monitor -> On collision: abort, send 48-bit jamming signal, wait random binary exponential backoff, retry (max 16).",
      "CSMA/CA (Wireless 802.11): Cannot detect collisions while transmitting; uses DIFS wait, random Contention Window backoff, RTS/CTS + NAV (virtual carrier sensing), and SIFS + ACK."
    ]
  },
  {
    id: "B12", unit: "Unit 4", topic: "Error Detection & CRC Numericals",
    q: "Explain Error Detection strategies (Parity, Checksum, CRC) and solve Cyclic Redundancy Check (CRC) generator/checker numericals.",
    variations: [
      "May 2024 Q24b (8M): Explain Error Detection strategies in Data Link Layer",
      "Nov 2025 Q24b (8M): Explain the working of Cyclic Redundancy Check (CRC) in error detection with example",
      "May 2026 Q24b (8M): CRC with G(x)=x^3+x+1 (1011) and data 1101011011 — find CRC bits & verify received 1101011011101"
    ],
    papers: ["May 2024", "Nov 2025", "May 2026"], freq: 3, conf: 92, type: "Numerical + Theory",
    diagrams: ["CRC Sender/Receiver Modulo-2 Block"],
    keywords: ["Modulo-2 XOR Division", "Generator Polynomial G(x)", "Append r zeros", "Remainder = CRC", "Zero remainder = No error"],
    outline: [
      "Overview of Error Detection: Simple/2D Parity, Internet Checksum, CRC.",
      "CRC Sender: Append r zeros (degree of G(x)) to dataword -> divide by G(x) using XOR -> append r-bit remainder.",
      "CRC Receiver: Divide received codeword by G(x) -> remainder 0 means accept, non-zero means error detected.",
      "Worked May 2026 example: Data 1101011011 + 000 divided by 1011."
    ]
  },
  {
    id: "B13", unit: "Unit 4", topic: "Sliding Window, Go-Back-N & Selective Repeat ARQ",
    q: "Demonstrate Sliding Window flow control and compare Go-Back-N vs Selective Repeat ARQ protocols with trade-offs.",
    variations: [
      "Nov 2024 Q24b (8M): Describe Go-Back-N and Selective Repeat in Sliding Window ARQ and trade-offs",
      "Nov 2025 Q24a (8M): Demonstrate working of Sliding Window flow control and how it improves throughput"
    ],
    papers: ["Nov 2024", "Nov 2025"], freq: 2, conf: 88, type: "Protocol + Comparison",
    diagrams: ["Go-Back-N vs Selective Repeat Window Diagram"],
    keywords: ["Pipelining", "Throughput improvement", "Cumulative ACK", "NAK", "Sender/Receiver Window Size", "Buffer requirement", "Out-of-order frames"],
    outline: [
      "Sliding Window pipelining allows W unacknowledged frames in flight, eliminating Stop-and-Wait idle RTT.",
      "Go-Back-N: Sender window 2^n - 1, Receiver window = 1; discards out-of-order frames and retransmits from lost frame.",
      "Selective Repeat: Sender & Receiver window = 2^(n-1); buffers out-of-order frames and retransmits only lost frame (higher complexity/buffer, less bandwidth waste)."
    ]
  },
  {
    id: "B14", unit: "Unit 4", topic: "IEEE 802.5 Token Ring, ATM & VPN (Legacy/Mixed)",
    q: "Explain IEEE 802.5 Token management, ATM protocol architecture, and VPN site-to-site design.",
    variations: [
      "Jan 2024 Q24b (8M): Explain how Token management is done in IEEE 802.5",
      "Dec 2023 Q25a (8M): Sketch and discuss in detail about the ATM protocol architecture",
      "Dec 2023 Q25b (8M): Explain how VPN is designed to securely connect two geographically distributed sites"
    ],
    papers: ["Dec 2023", "Jan 2024"], freq: 2, conf: 62, type: "Theory + Diagram",
    diagrams: ["ATM 3-Plane Architecture", "IPSec Site-to-Site VPN"],
    keywords: ["Token Passing", "Priority/Reservation bits", "Active Monitor", "ATM 53-byte Cell", "VPI/VCI", "IPSec Tunnel Mode"],
    outline: [
      "Token Ring (802.5): 3-byte free token circulates; station flips T-bit to busy, appends data; Active Monitor removes orphan frames.",
      "ATM: Fixed 53-byte cells (5B header + 48B payload), Physical/ATM/AAL layers, User/Control/Management planes.",
      "VPN: IPSec Tunnel Mode encapsulates private IP packets inside public IP with ESP encryption and AH authentication."
    ]
  },

  // UNIT 5
  {
    id: "B15", unit: "Unit 5", topic: "TCP vs UDP Comparison & UDP Efficiency",
    q: "Compare and contrast TCP and UDP in terms of reliability, connection establishment, header overhead, and applications.",
    variations: [
      "Jun 2023 Q21 (4M): UDP data length 16 bytes -> calculate efficiency at UDP level (16 / (16+8) = 66.67%)",
      "Jun 2023 Q23 (4M): Write the difference between TCP and UDP",
      "May 2024 Q25a (8M): Compare the working of TCP and UDP",
      "Nov 2024 Q25a (8M): Compare and contrast TCP and UDP",
      "Nov 2025 Q25a (8M): Explain differences between TCP and UDP (reliability, connection, applications with examples)"
    ],
    papers: ["Jun 2023", "May 2024", "Nov 2024", "Nov 2025"], freq: 4, conf: 96, type: "Comparison",
    diagrams: ["UDP 8-Byte Header vs TCP 20-Byte Header"],
    keywords: ["Connection-oriented vs Connectionless", "Reliable vs Unreliable", "20-byte vs 8-byte header", "Flow & Congestion Control", "HTTP/FTP/SMTP vs DNS/RTP/DHCP"],
    outline: [
      "Connection & Reliability: TCP uses 3-way handshake, ACKs, sequence numbers, retransmission; UDP is connectionless best-effort.",
      "Header & Speed: TCP min 20 bytes (slower, ordered); UDP fixed 8 bytes (fast, low overhead).",
      "Flow/Congestion Control: Present in TCP, absent in UDP.",
      "Applications: TCP (HTTP, HTTPS, FTP, SMTP, Telnet); UDP (DNS, DHCP, VoIP/RTP, Video Streaming)."
    ]
  },
  {
    id: "B16", unit: "Unit 5", topic: "TCP Header Format & 3-Way / 4-Way Handshake",
    q: "Present the TCP segment/packet format with all fields and illustrate connection establishment/termination (3-Way & 4-Way Handshake).",
    variations: [
      "May 2022 Q26b-i (5M): Differentiate three-way handshaking and four-way handshaking in TCP connection termination",
      "Jan 2024 Q25b (8M): Furnish packet format of TCP with its fields; how data is transferred with four-way handshaking",
      "May 2026 Q25a (8M): Present TCP packet format and explain fields; illustrate data transfer using four-way handshake"
    ],
    papers: ["May 2022", "Jan 2024", "May 2026"], freq: 3, conf: 92, type: "Diagram + Protocol",
    diagrams: ["TCP 20-Byte Header Format", "TCP 3-Way & 4-Way Handshake"],
    keywords: ["Source/Dest Port", "Sequence Number", "ACK Number", "HLEN", "Control Flags (URG, ACK, PSH, RST, SYN, FIN)", "Window Size", "Checksum", "SYN/SYN-ACK/ACK", "FIN/ACK"],
    outline: [
      "Draw 32-bit-wide TCP header (20 bytes fixed + options): Ports, Seq, Ack, HLEN, 6 Flags, Window Size, Checksum, Urgent Pointer.",
      "3-Way Handshake (Establishment): Client sends SYN -> Server sends SYN+ACK -> Client sends ACK.",
      "4-Way Handshake (Termination): Client sends FIN -> Server sends ACK -> Server sends FIN -> Client sends ACK (TIME_WAIT)."
    ]
  },
  {
    id: "B17", unit: "Unit 5", topic: "Email Architecture (SMTP, POP3, IMAP) & Format",
    q: "Explain the format of an email and the architecture of a modern mail delivery system with protocols (SMTP, POP3, IMAP).",
    variations: [
      "Dec 2023 Q23b (8M): Why Message Access Agent is required & interaction diagram between user computer and POP3 server",
      "Jan 2024 Q25a (8M): What is the format of an email? Explain the architecture of a mailing system",
      "Nov 2025 Q25b (8M): Examine working of email protocols (SMTP, POP3, IMAP) and their role in sending/retrieving",
      "May 2026 Q25b (8M): Summarize format of an email and explain architecture of modern mail delivery system"
    ],
    papers: ["Dec 2023", "Jan 2024", "Nov 2025", "May 2026"], freq: 4, conf: 94, type: "Architecture + Diagram",
    diagrams: ["Email Architecture (MUA -> MTA/SMTP -> MAA/POP3-IMAP)"],
    keywords: ["Envelope, Header (From/To/Subject), Body", "MIME", "User Agent (MUA)", "Mail Transfer Agent (SMTP - Push)", "Message Access Agent (POP3/IMAP - Pull)"],
    outline: [
      "Email Format: Envelope (sender/recipient), Header (From, To, Date, Subject), Blank line, Body (+ MIME for attachments).",
      "Architecture: Sender MUA -> Sender MTA (SMTP push, port 25) -> Receiver MTA -> Mail Spool -> Receiver MAA (POP3 port 110 / IMAP port 143 pull) -> Receiver MUA.",
      "POP3 (downloads & deletes by default) vs IMAP (syncs folders on server)."
    ]
  },
  {
    id: "B18", unit: "Unit 5", topic: "DNS & HTTP Application Protocols",
    q: "Explain Application Layer protocols HTTP and DNS (DNS hierarchy, record types, iterative vs recursive resolution, URLs).",
    variations: [
      "Dec 2023 Q23a (8M): Retrieve scientific document with image & external text file (3 HTTP transactions) + URL format",
      "May 2024 Q25b (8M): Write about Application layer protocols: HTTP and DNS",
      "Nov 2024 Q25b (8M): What are the different types of DNS records? Explain their roles in DNS resolution"
    ],
    papers: ["Dec 2023", "May 2024", "Nov 2024"], freq: 3, conf: 88, type: "Protocol + Diagram",
    diagrams: ["DNS Recursive & Iterative Resolution"],
    keywords: ["DNS Records (A, AAAA, CNAME, MX, NS, PTR)", "Root/TLD/Authoritative Servers", "HTTP Request/Response", "Persistent vs Non-Persistent", "URL (protocol://host:port/path)"],
    outline: [
      "DNS Resolution: Stub resolver -> Local DNS -> Root -> TLD (.com/.edu) -> Authoritative DNS.",
      "DNS Record Types: A (IPv4), AAAA (IPv6), CNAME (Alias), MX (Mail Exchange), NS (Name Server), PTR (Reverse DNS).",
      "HTTP: Stateless request-response over TCP port 80 (HTTPS 443); methods GET/POST/HEAD; non-persistent vs persistent connections."
    ]
  },
  {
    id: "B19", unit: "Unit 5", topic: "TCP Congestion Avoidance, Byte Ordering, DHCP & Sockets (Legacy/Mixed)",
    q: "Explain TCP Congestion Avoidance, Byte Ordering (Big/Little Endian), DHCP lease/DNS integration, and Socket/SCTP topics.",
    variations: [
      "Jun 2023 Q22 (4M): Discuss types of Byte ordering with examples",
      "Jun 2023 Q24 (4M): DHCP 24-hour lease time inconvenience example",
      "Dec 2023 Q22b (8M): Write short notes on TCP Congestion Avoidance Phase",
      "May 2022 Q27a (10M): SCTP DATA chunk hex dump decoding",
      "May 2022 Q27b (10M): UDP vs TCP socket communication code snippets + traceroute",
      "May 2022 Q28 (10M): Client-server transaction & DHCP + Inverse DNS integration"
    ],
    papers: ["May 2022", "Jun 2023", "Dec 2023"], freq: 3, conf: 65, type: "Mixed / Legacy",
    diagrams: ["TCP AIMD Congestion Window Sawtooth"],
    keywords: ["Slow Start vs Congestion Avoidance", "AIMD", "ssthresh", "Big Endian vs Little Endian", "DHCP Lease Pool Exhaustion"],
    outline: [
      "TCP Congestion Avoidance: After cwnd reaches ssthresh, cwnd grows linearly (+1 MSS per RTT) until packet loss (AIMD).",
      "Byte Ordering: Big Endian (MSB at lowest address, Network Byte Order) vs Little Endian (LSB at lowest address, Intel x86).",
      "DHCP Lease: A 24-hour lease in high-turnover public Wi-Fi (airports/cafes) exhausts the IP pool quickly."
    ]
  }
];

// ============================================================================
// SECTION C: 15-MARK (AND 12-MARK) LONG-ANSWER QUESTIONS
// ============================================================================
const Q_15MARK = [
  {
    id: "C01", unit: "Unit 3", topic: "Dijkstra's Link State Algorithm & Shortest Path Tree",
    q: "Using Dijkstra's Link State Algorithm, compute the shortest path tree and forwarding/distance table from the given source router to all other routers, and compare with Distance Vector Routing.",
    variations: [
      "May 2024 Q26 (15M): Use Dijkstra's algorithm to find shortest path tree & forwarding table for node A + advantages over DVR",
      "May 2026 Q27 (15M): Using Dijkstra's Link State Algorithm, compute shortest path tree from router F to all others (step-by-step table, paths, costs, update explanation)"
    ],
    papers: ["May 2024", "May 2026"], freq: 2, conf: 94, type: "Algorithm Numerical + Theory",
    diagrams: ["Network Graph", "Iterative Shortest Path Tree"],
    subtopics: ["Initialization (Source=0, others=∞)", "Greedy selection of unvisited min-cost node", "Edge relaxation d[v] = min(d[v], d[u]+w(u,v))", "Forwarding table construction", "LSR vs DVR advantages"],
    outline: [
      "1. State Dijkstra's algorithm steps clearly (Visited set S, tentative distances D, predecessor P).",
      "2. Draw the step-by-step iteration table showing which node is finalized at each step and updated distances/predecessors.",
      "3. Draw the resulting Shortest Path Tree rooted at the source node.",
      "4. Write the final Forwarding Table (Destination, Cost, Next Hop).",
      "5. List LSR advantages over DVR: faster convergence, no count-to-infinity routing loops, complete topology visibility."
    ]
  },
  {
    id: "C02", unit: "Unit 3", topic: "Bellman-Ford / Distance Vector Routing & Count-to-Infinity",
    q: "Compute routing table updates using Distance Vector Routing (Bellman-Ford), explain the Count-to-Infinity problem upon link failure, and prove Split Horizon with Poison Reverse solves it.",
    variations: [
      "May 2024 Q27 (15M): Final convergence table using Bellman-Ford; A-E link broken -> Count-to-Infinity + prove Split Horizon with Poison Reverse",
      "Nov 2024 Q27 (15M): 3-router DVR (A-B=1, B-C=2, A-C=5), Router A adds D (cost 3) -> update tables, calculate routes to D, state DVR algorithm",
      "Nov 2025 Q27 (15M): Critically examine differences between RIP (v1 & v2) and OSPF; evaluate why OSPF is preferred in large networks"
    ],
    papers: ["May 2024", "Nov 2024", "Nov 2025"], freq: 3, conf: 95, type: "Algorithm Numerical + Analysis",
    diagrams: ["Topology Before/After Link Failure", "Routing Table Convergence"],
    subtopics: ["Bellman-Ford relaxation", "Convergence iterations", "Count-to-Infinity loop", "Split Horizon + Poison Reverse", "RIP v1/v2 vs OSPF"],
    outline: [
      "1. State Bellman-Ford equation: D_x(y) = min_v { c(x,v) + D_v(y) }.",
      "2. Show initial neighbor tables and iterative exchange rounds until convergence.",
      "3. For link failure: trace step-by-step how two neighbors keep incrementing cost toward ∞ (16 in RIP).",
      "4. Show how Split Horizon with Poison Reverse (advertising ∞ back to the next-hop neighbor) immediately breaks the loop.",
      "5. For RIP vs OSPF: compare metric (hop count max 15 vs bandwidth cost), updates (periodic 30s vs triggered LSA), convergence speed, and hierarchy (areas)."
    ]
  },
  {
    id: "C03", unit: "Unit 2", topic: "VLSM & Multi-Subnet IPv4 Design Numerical",
    q: "Given an IPv4 address block (e.g., /22 or /24), perform VLSM / subnetting to allocate subnets for multiple host requirements with full addressing tables and routing justification.",
    variations: [
      "Nov 2024 Q26 (15M): (i) 192.168.1.0/24 -> 2 subnets >=30 hosts & 3 subnets >=10 hosts; (ii) 10.0.0.0/24 -> 5 subnets >=20 hosts",
      "May 2026 Q26 (15M): 10.50.16.0/22 VLSM for 6 subnets (250, 90, 40, 18, 8, 3 hosts) + table & static vs dynamic routing justification"
    ],
    papers: ["Nov 2024", "May 2026"], freq: 2, conf: 92, type: "Design Numerical",
    diagrams: ["VLSM Address Space Allocation Block"],
    subtopics: ["Descending sort of host requirements", "Block size = 2^h >= hosts + 2", "Network ID, Prefix, Mask, First/Last Usable, Broadcast", "Static vs Dynamic routing"],
    outline: [
      "1. Sort subnets in descending order of host count (largest first to prevent address fragmentation).",
      "2. For each subnet, pick smallest h such that 2^h - 2 >= required hosts (e.g., 250 -> /24, 90 -> /25, 40 -> /26, 18 -> /27, 8 -> /28, 3 -> /29).",
      "3. Assign contiguous blocks sequentially without overlap.",
      "4. Present complete table: Subnet Name, Needed Hosts, Allocated Size, Network ID, Prefix/Mask, First Usable, Last Usable, Broadcast.",
      "5. Routing justification: Dynamic routing (OSPF/EIGRP) scales and adapts to link failures; Static routing suits tiny stub branches."
    ]
  },
  {
    id: "C04", unit: "Unit 1", topic: "OSI Reference Model & TCP/IP Protocol Suite",
    q: "Examine the OSI 7-layer reference model (or TCP/IP model) with neat diagram, analyze each layer's role in data communication, and compare OSI vs TCP/IP.",
    variations: [
      "Jan 2024 Q26 (15M): Illustrate TCP/IP model with a neat diagram",
      "Nov 2025 Q26 (15M): Examine OSI reference model, analyze role of each layer, and compare/contrast with TCP/IP protocol suite"
    ],
    papers: ["Jan 2024", "Nov 2025"], freq: 2, conf: 88, type: "Architecture + Comparison",
    diagrams: ["OSI 7-Layer vs TCP/IP 4/5-Layer Stack"],
    subtopics: ["7 OSI Layers & PDUs", "Protocols at each layer", "Encapsulation/Decapsulation", "OSI vs TCP/IP comparison table"],
    outline: [
      "1. Draw neat side-by-side diagram of OSI (7 layers) and TCP/IP (4/5 layers).",
      "2. Detail all 7 OSI layers (Physical, Data Link, Network, Transport, Session, Presentation, Application): responsibilities, PDUs, devices, protocols.",
      "3. Explain encapsulation from Application data down to Physical bits.",
      "4. Compare OSI vs TCP/IP (number of layers, theoretical vs practical origin, session/presentation merged into Application, connectionless/oriented support)."
    ]
  },
  {
    id: "C05", unit: "Unit 4", topic: "CRC Polynomial Numerical, HDLC, PPP & DSL",
    q: "Data Link Layer & WAN long-answer problems: CRC polynomial generation, HDLC frame types, PPP state transition, and DSL/DMT.",
    variations: [
      "Jun 2023 Q28a/b (12M): Protocol & framing structure for 1224B file; UDP 16B efficiency",
      "Jun 2023 Q31b (12M): Layers of PPP and its frame format",
      "Jun 2023 Q32b (12M): Organize different types of HDLC frames and explain in detail",
      "Dec 2023 Q27 (15M): (i) DSL DMT modulation (8M); (ii) PPP connection state transition diagram (7M)",
      "Jan 2024 Q27 (15M): M(x)=x^5+x^4+x with G(x)=x^3+x^2+1 -> generate 3-bit CRC code C(x)"
    ],
    papers: ["Jun 2023", "Dec 2023", "Jan 2024"], freq: 3, conf: 78, type: "Numerical + Protocol",
    diagrams: ["PPP State Transition", "HDLC I/S/U Frames"],
    subtopics: ["Polynomial-to-binary conversion", "Modulo-2 division", "HDLC I/S/U frames", "PPP Dead->Establish->Auth->Network->Open->Terminate"],
    outline: [
      "1. For CRC: Convert M(x)=x^5+x^4+x to 110010, G(x)=x^3+x^2+1 to 1101; append 3 zeros (110010000); perform XOR division to get 3-bit remainder.",
      "2. For HDLC: Explain I-frames (data + piggybacked ACK), S-frames (RR, RNR, REJ, SREJ flow/error control), U-frames (link management).",
      "3. For PPP: Draw state machine (Dead -> Establish -> Authenticate -> Network -> Open -> Terminate)."
    ]
  },
  {
    id: "C06", unit: "Unit 5", topic: "TCP Flow Control (SWS), ICMP Checksum, Sockets & Email",
    q: "Transport & Application Layer long-answer problems: Silly Window Syndrome, ICMP Checksum, Socket Programming, and Email System Architecture.",
    variations: [
      "Jun 2023 Q29a (12M): C/C++ concurrent TCP client-server socket program (5 clients, reverse string)",
      "Jun 2023 Q29b (12M): Email communication system component requirements & system architecture",
      "Dec 2023 Q26 (15M): (i) Silly Window Syndrome in TCP flow control (5M); (ii) Calculate ICMP Echo Request checksum (10M)"
    ],
    papers: ["Jun 2023", "Dec 2023"], freq: 2, conf: 70, type: "Numerical + Architecture",
    diagrams: ["Email System Architecture", "TCP Socket Flow"],
    subtopics: ["Nagle's algorithm & Clark's solution", "16-bit 1's complement checksum", "socket/bind/listen/accept", "MUA/MTA/MAA"],
    outline: [
      "1. Silly Window Syndrome: Caused by sender sending 1-byte chunks (fix: Nagle's algorithm) or receiver advertising tiny windows (fix: Clark's solution / Delayed ACK).",
      "2. ICMP Checksum: Group header + ASCII payload ('COMPUTING') into 16-bit words, sum with carry wrap-around, take 1's complement.",
      "3. Email Architecture: MUA -> MTA (SMTP) -> Spool -> MAA (POP3/IMAP) -> Receiver MUA."
    ]
  },
  {
    id: "C07", unit: "Unit 3", topic: "IPv6 Global Unicast, Routing, Mobility & Addressing (18CSC302J)",
    q: "IPv6 Global Unicast 3-level hierarchy, IPv6 routing protocols, IPv6 mobility, and IPv6 abbreviation/expansion.",
    variations: [
      "May 2022 Q30 (10M): IPv6 abbreviated notations & unabbreviated expansion/binary/decimal",
      "Jun 2023 Q30a/b (12M): 3 levels of hierarchy of global unicast address; IPv6 routing protocols (RIPng, OSPFv3, BGP4+)",
      "Jun 2023 Q32a (12M): Explain IPv6 Mobility in detail"
    ],
    papers: ["May 2022", "Jun 2023"], freq: 2, conf: 62, type: "Theory + Numerical",
    diagrams: ["Global Unicast 48-16-64 Structure", "Mobile IPv6 Home/Care-of Address"],
    subtopics: ["IPv6 Abbreviation Rules", "Global Unicast Hierarchy", "RIPng / OSPFv3", "Mobile IPv6"],
    outline: [
      "1. Abbreviation: Remove leading zeros per 16-bit block; replace longest contiguous all-zero blocks with :: (once only).",
      "2. Global Unicast: 48-bit Global Routing Prefix (ISP) | 16-bit Subnet ID (Site) | 64-bit Interface ID (Host).",
      "3. IPv6 Mobility: Home Agent, Care-of Address (CoA), Binding Update, Route Optimization."
    ]
  }
];

// ============================================================================
// DIAGRAM BANK (Unit-wise SVG Diagrams + Drawing Instructions)
// ============================================================================
const DIAGRAMS = [
  {
    id: "osi-model", unit: "Unit 1", title: "OSI 7-Layer vs TCP/IP 5-Layer Architecture",
    appearsIn: "Jan 2024, May 2024, Nov 2025",
    tips: "Draw 7 stacked boxes on the left (Application to Physical) and 5 boxes on the right (Application, Transport, Network, Data Link, Physical). Label PDUs (Data, Segment, Packet, Frame, Bits).",
    svg: `<svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="260" fill="#0b1220"/>
      <text x="140" y="24" fill="#22D3EE" font-size="13" font-weight="bold" text-anchor="middle">OSI 7-Layer Model</text>
      <text x="410" y="24" fill="#3B82F6" font-size="13" font-weight="bold" text-anchor="middle">TCP/IP Suite</text>
      <text x="590" y="24" fill="#A78BFA" font-size="13" font-weight="bold" text-anchor="middle">PDU / Devices</text>
      <g font-size="11.5" fill="#F8FAFC" text-anchor="middle">
        <rect x="40" y="36" width="200" height="26" rx="5" fill="#1e293b" stroke="#22D3EE"/><text x="140" y="53">7. Application (HTTP, DNS, SMTP)</text>
        <rect x="40" y="66" width="200" height="26" rx="5" fill="#1e293b" stroke="#22D3EE"/><text x="140" y="83">6. Presentation (Encryption, MIME)</text>
        <rect x="40" y="96" width="200" height="26" rx="5" fill="#1e293b" stroke="#22D3EE"/><text x="140" y="113">5. Session (Dialog Control)</text>
        <rect x="40" y="126" width="200" height="26" rx="5" fill="#1e293b" stroke="#3B82F6"/><text x="140" y="143">4. Transport (TCP, UDP, SCTP)</text>
        <rect x="40" y="156" width="200" height="26" rx="5" fill="#1e293b" stroke="#A78BFA"/><text x="140" y="173">3. Network (IP, ICMP, OSPF, BGP)</text>
        <rect x="40" y="186" width="200" height="26" rx="5" fill="#1e293b" stroke="#22C55E"/><text x="140" y="203">2. Data Link (Ethernet, HDLC, PPP)</text>
        <rect x="40" y="216" width="200" height="26" rx="5" fill="#1e293b" stroke="#F59E0B"/><text x="140" y="233">1. Physical (Cables, Signals, Hub)</text>

        <rect x="310" y="36" width="200" height="86" rx="6" fill="#172554" stroke="#22D3EE"/><text x="410" y="83">Application Layer</text>
        <rect x="310" y="126" width="200" height="26" rx="5" fill="#172554" stroke="#3B82F6"/><text x="410" y="143">Transport Layer</text>
        <rect x="310" y="156" width="200" height="26" rx="5" fill="#172554" stroke="#A78BFA"/><text x="410" y="173">Internet / Network Layer</text>
        <rect x="310" y="186" width="200" height="26" rx="5" fill="#172554" stroke="#22C55E"/><text x="410" y="203">Data Link Layer</text>
        <rect x="310" y="216" width="200" height="26" rx="5" fill="#172554" stroke="#F59E0B"/><text x="410" y="233">Physical Layer</text>
      </g>
      <g font-size="11" fill="#94A3B8" text-anchor="middle">
        <text x="590" y="83">Data (Gateway)</text>
        <text x="590" y="143">Segment / Datagram</text>
        <text x="590" y="173">Packet (Router)</text>
        <text x="590" y="203">Frame (Switch / Bridge)</text>
        <text x="590" y="233">Bits (Hub / Repeater)</text>
      </g>
    </svg>`
  },
  {
    id: "switching", unit: "Unit 1", title: "Circuit Switching vs Packet Switching",
    appearsIn: "May 2024, Nov 2024, May 2026",
    tips: "Show 3 phases (Setup, Data, Teardown) for Circuit Switching with a dedicated end-to-end line, vs store-and-forward independent packets in Packet Switching.",
    svg: `<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="200" fill="#0b1220"/>
      <text x="170" y="24" fill="#22D3EE" font-size="13" font-weight="bold" text-anchor="middle">Circuit Switching (Dedicated Path)</text>
      <text x="510" y="24" fill="#A78BFA" font-size="13" font-weight="bold" text-anchor="middle">Packet Switching (Store &amp; Forward)</text>
      <line x1="340" y1="15" x2="340" y2="185" stroke="#334155" stroke-dasharray="4 4"/>
      <circle cx="60" cy="100" r="18" fill="#1e293b" stroke="#22D3EE"/><text x="60" y="104" fill="#F8FAFC" font-size="11" text-anchor="middle">Host A</text>
      <circle cx="170" cy="100" r="18" fill="#1e293b" stroke="#3B82F6"/><text x="170" y="104" fill="#F8FAFC" font-size="11" text-anchor="middle">Switch</text>
      <circle cx="280" cy="100" r="18" fill="#1e293b" stroke="#22D3EE"/><text x="280" y="104" fill="#F8FAFC" font-size="11" text-anchor="middle">Host B</text>
      <line x1="78" y1="100" x2="152" y2="100" stroke="#22C55E" stroke-width="3"/>
      <line x1="188" y1="100" x2="262" y2="100" stroke="#22C55E" stroke-width="3"/>
      <text x="170" y="150" fill="#94A3B8" font-size="11" text-anchor="middle">Setup -> Dedicated Transfer -> Teardown</text>
      <circle cx="390" cy="100" r="16" fill="#1e293b" stroke="#A78BFA"/><text x="390" y="104" fill="#F8FAFC" font-size="11" text-anchor="middle">A</text>
      <circle cx="475" cy="65" r="14" fill="#1e293b" stroke="#3B82F6"/><text x="475" y="69" fill="#F8FAFC" font-size="10" text-anchor="middle">R1</text>
      <circle cx="475" cy="135" r="14" fill="#1e293b" stroke="#3B82F6"/><text x="475" y="139" fill="#F8FAFC" font-size="10" text-anchor="middle">R2</text>
      <circle cx="560" cy="100" r="14" fill="#1e293b" stroke="#3B82F6"/><text x="560" y="104" fill="#F8FAFC" font-size="10" text-anchor="middle">R3</text>
      <circle cx="635" cy="100" r="16" fill="#1e293b" stroke="#A78BFA"/><text x="635" y="104" fill="#F8FAFC" font-size="11" text-anchor="middle">B</text>
      <path d="M406 94 L461 69 M406 106 L461 131 M489 69 L546 94 M489 131 L546 106 M574 100 L619 100" stroke="#A78BFA" stroke-width="2"/>
      <text x="510" y="168" fill="#94A3B8" font-size="11" text-anchor="middle">Pkt 1, Pkt 2 take independent paths (No Setup)</text>
    </svg>`
  },
  {
    id: "ipv4-header", unit: "Unit 2", title: "IPv4 Header Format (20 Bytes Fixed)",
    appearsIn: "Dec 2023, Nov 2024",
    tips: "Draw a 32-bit wide grid with 5 rows of 4 bytes each: Version/HLEN/TOS/Total Length; Identification/Flags/Fragment Offset; TTL/Protocol/Header Checksum; Source IP; Destination IP.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="210" fill="#0b1220"/>
      <text x="340" y="20" fill="#22D3EE" font-size="13" font-weight="bold" text-anchor="middle">IPv4 Header (32 bits wide · 20 Bytes Fixed)</text>
      <g font-size="11" fill="#F8FAFC" text-anchor="middle" stroke="#3B82F6">
        <rect x="40" y="32" width="75" height="30" fill="#151F30"/><text x="77" y="51" stroke="none">Ver (4b)</text>
        <rect x="115" y="32" width="75" height="30" fill="#151F30"/><text x="152" y="51" stroke="none">HLEN (4b)</text>
        <rect x="190" y="32" width="150" height="30" fill="#151F30"/><text x="265" y="51" stroke="none">Type of Service (8b)</text>
        <rect x="340" y="32" width="300" height="30" fill="#151F30"/><text x="490" y="51" stroke="none">Total Length (16 bits)</text>

        <rect x="40" y="62" width="300" height="30" fill="#151F30"/><text x="190" y="81" stroke="none">Identification (16 bits)</text>
        <rect x="340" y="62" width="70" height="30" fill="#151F30"/><text x="375" y="81" stroke="none">Flags (3b)</text>
        <rect x="410" y="62" width="230" height="30" fill="#151F30"/><text x="525" y="81" stroke="none">Fragment Offset (13 bits)</text>

        <rect x="40" y="92" width="150" height="30" fill="#151F30"/><text x="115" y="111" stroke="none">TTL (8 bits)</text>
        <rect x="190" y="92" width="150" height="30" fill="#151F30"/><text x="265" y="111" stroke="none">Protocol (8 bits)</text>
        <rect x="340" y="92" width="300" height="30" fill="#151F30"/><text x="490" y="111" stroke="none">Header Checksum (16 bits)</text>

        <rect x="40" y="122" width="600" height="30" fill="#172554"/><text x="340" y="141" stroke="none">Source IPv4 Address (32 bits)</text>
        <rect x="40" y="152" width="600" height="30" fill="#172554"/><text x="340" y="171" stroke="none">Destination IPv4 Address (32 bits)</text>
      </g>
    </svg>`
  },
  {
    id: "ipv6-header", unit: "Unit 3", title: "IPv6 Header (40 Bytes Fixed) & Global Unicast Hierarchy",
    appearsIn: "Jun 2023, Dec 2023, May 2026",
    tips: "Emphasize that IPv6 has NO checksum and NO fragmentation fields in the base 40-byte header. Show 48-bit Global Routing Prefix + 16-bit Subnet ID + 64-bit Interface ID.",
    svg: `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="210" fill="#0b1220"/>
      <text x="340" y="20" fill="#A78BFA" font-size="13" font-weight="bold" text-anchor="middle">IPv6 Base Header (40 Bytes) &amp; Global Unicast 3-Level Hierarchy</text>
      <g font-size="11" fill="#F8FAFC" text-anchor="middle" stroke="#A78BFA">
        <rect x="40" y="32" width="80" height="28" fill="#151F30"/><text x="80" y="50" stroke="none">Ver (4b)</text>
        <rect x="120" y="32" width="160" height="28" fill="#151F30"/><text x="200" y="50" stroke="none">Traffic Class (8b)</text>
        <rect x="280" y="32" width="360" height="28" fill="#151F30"/><text x="460" y="50" stroke="none">Flow Label (20 bits)</text>

        <rect x="40" y="60" width="300" height="28" fill="#151F30"/><text x="190" y="78" stroke="none">Payload Length (16b)</text>
        <rect x="340" y="60" width="150" height="28" fill="#151F30"/><text x="415" y="78" stroke="none">Next Header (8b)</text>
        <rect x="490" y="60" width="150" height="28" fill="#151F30"/><text x="565" y="78" stroke="none">Hop Limit (8b)</text>

        <rect x="40" y="88" width="600" height="26" fill="#1e1b4b"/><text x="340" y="105" stroke="none">Source IPv6 Address (128 bits)</text>
        <rect x="40" y="114" width="600" height="26" fill="#1e1b4b"/><text x="340" y="131" stroke="none">Destination IPv6 Address (128 bits)</text>

        <rect x="40" y="156" width="225" height="32" fill="#151F30" stroke="#22D3EE"/><text x="152" y="176" stroke="none">Global Routing Prefix (48b)</text>
        <rect x="265" y="156" width="115" height="32" fill="#151F30" stroke="#22C55E"/><text x="322" y="176" stroke="none">Subnet ID (16b)</text>
        <rect x="380" y="156" width="260" height="32" fill="#151F30" stroke="#F59E0B"/><text x="510" y="176" stroke="none">Interface ID / EUI-64 (64b)</text>
      </g>
    </svg>`
  },
  {
    id: "csmacd-ca", unit: "Unit 4", title: "CSMA/CD vs CSMA/CA Collision Handling",
    appearsIn: "Jan 2024, May 2024, Nov 2024, May 2026",
    tips: "For CSMA/CD show Sense -> Transmit -> Collision? -> Jamming Signal -> Exponential Backoff. For CSMA/CA show Sense -> DIFS -> Random Backoff -> RTS/CTS -> Data -> SIFS -> ACK.",
    svg: `<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="180" fill="#0b1220"/>
      <text x="340" y="22" fill="#22C55E" font-size="13" font-weight="bold" text-anchor="middle">CSMA/CA (Wireless 802.11) vs CSMA/CD (Wired Ethernet)</text>
      <g font-size="11" fill="#F8FAFC" text-anchor="middle">
        <rect x="30" y="42" width="120" height="32" rx="6" fill="#151F30" stroke="#3B82F6"/><text x="90" y="62">1. Sense Channel</text>
        <rect x="175" y="42" width="130" height="32" rx="6" fill="#151F30" stroke="#22D3EE"/><text x="240" y="62">2. Wait DIFS + Backoff</text>
        <rect x="330" y="42" width="140" height="32" rx="6" fill="#151F30" stroke="#A78BFA"/><text x="400" y="62">3. RTS / CTS (NAV)</text>
        <rect x="495" y="42" width="150" height="32" rx="6" fill="#151F30" stroke="#22C55E"/><text x="570" y="62">4. Data + SIFS + ACK</text>

        <rect x="30" y="112" width="130" height="32" rx="6" fill="#151F30" stroke="#3B82F6"/><text x="95" y="132">1. Sense &amp; Transmit</text>
        <rect x="190" y="112" width="140" height="32" rx="6" fill="#151F30" stroke="#EF4444"/><text x="260" y="132">2. Collision Detected!</text>
        <rect x="360" y="112" width="135" height="32" rx="6" fill="#151F30" stroke="#F59E0B"/><text x="427" y="132">3. Send Jam Signal</text>
        <rect x="520" y="112" width="130" height="32" rx="6" fill="#151F30" stroke="#22D3EE"/><text x="585" y="132">4. Binary Exp Backoff</text>
      </g>
    </svg>`
  },
  {
    id: "tcp-header", unit: "Unit 5", title: "TCP Segment Header & 3-Way / 4-Way Handshake",
    appearsIn: "May 2022, Jan 2024, May 2026",
    tips: "Draw the 20-byte TCP header with 6 control flags (URG, ACK, PSH, RST, SYN, FIN) and timeline arrows for SYN -> SYN+ACK -> ACK (establish) and FIN -> ACK -> FIN -> ACK (terminate).",
    svg: `<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="215" fill="#0b1220"/>
      <text x="220" y="20" fill="#22D3EE" font-size="12.5" font-weight="bold" text-anchor="middle">TCP Header (20 Bytes Fixed)</text>
      <text x="555" y="20" fill="#22C55E" font-size="12.5" font-weight="bold" text-anchor="middle">3-Way Handshake</text>
      <g font-size="10.5" fill="#F8FAFC" text-anchor="middle" stroke="#3B82F6">
        <rect x="25" y="32" width="195" height="28" fill="#151F30"/><text x="122" y="50" stroke="none">Source Port (16b)</text>
        <rect x="220" y="32" width="195" height="28" fill="#151F30"/><text x="317" y="50" stroke="none">Destination Port (16b)</text>
        <rect x="25" y="60" width="390" height="28" fill="#151F30"/><text x="220" y="78" stroke="none">Sequence Number (32 bits)</text>
        <rect x="25" y="88" width="390" height="28" fill="#151F30"/><text x="220" y="106" stroke="none">Acknowledgment Number (32 bits)</text>
        <rect x="25" y="116" width="85" height="28" fill="#151F30"/><text x="67" y="134" stroke="none">HLEN (4b)</text>
        <rect x="110" y="116" width="145" height="28" fill="#151F30"/><text x="182" y="134" stroke="none">U A P R S F Flags</text>
        <rect x="255" y="116" width="160" height="28" fill="#151F30"/><text x="335" y="134" stroke="none">Window Size (16b)</text>
        <rect x="25" y="144" width="195" height="28" fill="#151F30"/><text x="122" y="162" stroke="none">Checksum (16b)</text>
        <rect x="220" y="144" width="195" height="28" fill="#151F30"/><text x="317" y="162" stroke="none">Urgent Pointer (16b)</text>
      </g>
      <line x1="485" y1="36" x2="485" y2="185" stroke="#94A3B8" stroke-width="2"/>
      <line x1="625" y1="36" x2="625" y2="185" stroke="#94A3B8" stroke-width="2"/>
      <text x="485" y="32" fill="#22D3EE" font-size="10.5" text-anchor="middle">Client</text>
      <text x="625" y="32" fill="#A78BFA" font-size="10.5" text-anchor="middle">Server</text>
      <line x1="485" y1="55" x2="625" y2="85" stroke="#22C55E" stroke-width="2"/><text x="555" y="64" fill="#86EFAC" font-size="10" text-anchor="middle">1. SYN</text>
      <line x1="625" y1="95" x2="485" y2="125" stroke="#3B82F6" stroke-width="2"/><text x="555" y="104" fill="#93C5FD" font-size="10" text-anchor="middle">2. SYN + ACK</text>
      <line x1="485" y1="135" x2="625" y2="165" stroke="#22C55E" stroke-width="2"/><text x="555" y="144" fill="#86EFAC" font-size="10" text-anchor="middle">3. ACK</text>
    </svg>`
  },
  {
    id: "email-arch", unit: "Unit 5", title: "Modern Email System Architecture (MUA / MTA / MAA)",
    appearsIn: "Jun 2023, Dec 2023, Jan 2024, Nov 2025, May 2026",
    tips: "Label Sender MUA -> Sender MTA (SMTP push, port 25) -> Receiver MTA -> Mail Spool -> Receiver MAA (POP3 port 110 / IMAP port 143 pull) -> Receiver MUA.",
    svg: `<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="140" fill="#0b1220"/>
      <text x="340" y="22" fill="#22D3EE" font-size="13" font-weight="bold" text-anchor="middle">Email Architecture: Push (SMTP) &amp; Pull (POP3 / IMAP)</text>
      <g font-size="11" fill="#F8FAFC" text-anchor="middle">
        <rect x="20" y="52" width="100" height="44" rx="8" fill="#151F30" stroke="#22D3EE"/><text x="70" y="78">Sender MUA</text>
        <rect x="165" y="52" width="110" height="44" rx="8" fill="#151F30" stroke="#3B82F6"/><text x="220" y="78">Sender MTA</text>
        <rect x="320" y="52" width="110" height="44" rx="8" fill="#151F30" stroke="#3B82F6"/><text x="375" y="78">Receiver MTA</text>
        <rect x="475" y="52" width="80" height="44" rx="8" fill="#151F30" stroke="#A78BFA"/><text x="515" y="78">Spool/MAA</text>
        <rect x="590" y="52" width="75" height="44" rx="8" fill="#151F30" stroke="#22C55E"/><text x="627" y="78">Rec MUA</text>
      </g>
      <g font-size="10" fill="#FCD34D" text-anchor="middle">
        <text x="142" y="46">SMTP (25)</text>
        <text x="297" y="46">SMTP (25)</text>
        <text x="572" y="46">POP3/IMAP</text>
      </g>
      <path d="M120 74 H165 M275 74 H320 M430 74 H475 M555 74 H590" stroke="#94A3B8" stroke-width="2"/>
    </svg>`
  }
];

// ============================================================================
// QUICK REVISION DATA (Protocols, Comparisons, Formulas, Numericals, Rotation)
// ============================================================================
const REVISION = {
  protocols: [
    { name: "FTP", layer: "Application", transport: "TCP", port: "20 (Data), 21 (Control)", role: "File transfer between client and server" },
    { name: "Telnet", layer: "Application", transport: "TCP", port: "23", role: "Unencrypted remote terminal login" },
    { name: "SMTP", layer: "Application", transport: "TCP", port: "25", role: "Push protocol for sending emails" },
    { name: "DNS", layer: "Application", transport: "UDP / TCP", port: "53", role: "Resolves domain names to IP addresses" },
    { name: "DHCP", layer: "Application", transport: "UDP", port: "67, 68", role: "Dynamic IP & network config assignment" },
    { name: "HTTP / HTTPS", layer: "Application", transport: "TCP", port: "80 / 443", role: "Web page request/response (200 OK, GET, HEAD)" },
    { name: "POP3 / IMAP", layer: "Application", transport: "TCP", port: "110 / 143", role: "Pull protocols for retrieving emails" },
    { name: "BGP", layer: "Application/Control", transport: "TCP", port: "179", role: "Path Vector inter-AS routing using AS_Path" },
    { name: "RIP (v1/v2)", layer: "Network/Routing", transport: "UDP", port: "520", role: "Distance Vector routing (Bellman-Ford, max 15 hops)" },
    { name: "OSPF", layer: "Network/Routing", transport: "IP (Proto 89)", port: "—", role: "Link State routing using Dijkstra & LSAs" },
    { name: "ARP / ICMP", layer: "Network/Link", transport: "IP / L2", port: "—", role: "ARP: IP->MAC; ICMP: Ping & Error reporting" },
    { name: "RTP", layer: "Transport/App", transport: "UDP", port: "Dynamic", role: "Real-time audio/video streaming over UDP" }
  ],
  comparisons: [
    { title: "OSI vs TCP/IP", colA: "OSI (7 Layers)", colB: "TCP/IP (4/5 Layers)", rows: [["Layers", "7 (incl. Session & Presentation)", "4 or 5 (merged into Application)"], ["Origin", "Theoretical reference model", "Implemented first (ARPANET), then modeled"], ["Network Layer", "Connectionless & Connection-oriented", "Connectionless (IP)"]] },
    { title: "TCP vs UDP", colA: "TCP", colB: "UDP", rows: [["Connection", "Connection-oriented (3-way handshake)", "Connectionless"], ["Reliability", "Reliable (ACKs, retransmission, ordering)", "Unreliable (best-effort)"], ["Header Size", "20–60 bytes", "8 bytes fixed"], ["Control", "Flow & Congestion Control (cwnd/rwnd)", "None"], ["Use Cases", "HTTP, FTP, SMTP, Telnet", "DNS, DHCP, RTP/VoIP, Streaming"]] },
    { title: "IPv4 vs IPv6", colA: "IPv4", colB: "IPv6", rows: [["Address Size", "32 bits (Dotted decimal)", "128 bits (Colon hexadecimal)"], ["Header", "20–60 bytes (variable, has checksum)", "40 bytes fixed (no checksum)"], ["Addressing", "Unicast, Multicast, Broadcast", "Unicast, Multicast, Anycast (no broadcast)"], ["Config", "Manual or DHCP", "Auto-configuration (SLAAC) + DHCPv6"]] },
    { title: "Distance Vector vs Link State", colA: "Distance Vector (RIP)", colB: "Link State (OSPF)", rows: [["Algorithm", "Bellman-Ford", "Dijkstra's Shortest Path First"], ["Knowledge", "Knows only neighbor distance vectors", "Full topology (LSDB) via LSA flooding"], ["Convergence", "Slow; suffers from Count-to-Infinity", "Fast; loop-free"], ["Metric", "Hop count (max 15)", "Bandwidth-based Cost"]] },
    { title: "Go-Back-N vs Selective Repeat", colA: "Go-Back-N ARQ", colB: "Selective Repeat ARQ", rows: [["Sender Window", "2^n - 1", "2^(n-1)"], ["Receiver Window", "1 (discards out-of-order)", "2^(n-1) (buffers out-of-order)"], ["Retransmission", "Retransmits lost + all subsequent frames", "Retransmits ONLY the lost frame"]] }
  ],
  formulas: [
    { name: "Mesh Topology Links", formula: "n(n - 1) / 2", note: "6 devices = 15 links; 12 devices = 66 links (Jan 2024, Nov 2024, May 2026)" },
    { name: "CIDR Block & Usable Hosts", formula: "Total = 2^(32 - n) | Usable = 2^(32 - n) - 2", note: "/26 -> 64 total, 62 usable; /27 -> 32 total, 30 usable" },
    { name: "IP Fragmentation Offset", formula: "Offset = (Starting Byte) / 8", note: "Payload per fragment must be multiple of 8 bytes (Dec 2023)" },
    { name: "TCP Available Send Window", formula: "Available = min(rwnd, cwnd) - Unacknowledged", note: "Jun 2023 Q12: min(5000, 4000) - 1000 = 3000 bytes" },
    { name: "UDP Transmission Efficiency", formula: "Efficiency = Data / (Data + 8)", note: "Jun 2023 Q21: 16 / (16 + 8) = 66.67%" },
    { name: "ARQ Max Window Sizes", formula: "GBN: 2^n - 1 | Selective Repeat: 2^(n-1)", note: "Jan 2024 Q13, May 2024 Q15" },
    { name: "Total Packet Delay", formula: "D_total = D_trans (L/R) + D_prop (d/s) + D_proc + D_queue", note: "Nov 2025 Q21b" }
  ],
  definitions: [
    { term: "Protocol", def: "Set of rules governing syntax, semantics, and timing of data communication." },
    { term: "Bandwidth vs Latency", def: "Bandwidth is max bits/sec capacity; Latency is total time for a message to travel from source to destination." },
    { term: "CIDR (Supernetting/Classless)", def: "Variable-length subnet prefix /n that eliminates class boundaries and enables route aggregation." },
    { term: "NAT / PAT", def: "Translates private RFC 1918 IPs to public IPs; PAT multiplexes multiple hosts using port numbers." },
    { term: "Count-to-Infinity", def: "Routing loop in Distance Vector where routers incrementally bounce unreachable route costs up to max hop (16)." },
    { term: "Silly Window Syndrome", def: "Inefficient tiny-segment TCP transmission; fixed by Nagle's algorithm (sender) & Clark's solution (receiver)." }
  ],
  rotation: [
    { pattern: "Every-Paper Core (5/5 21CSC302J Recent)", topics: "Subnetting/CIDR Numericals, TCP vs UDP, Email Architecture (SMTP/POP3/IMAP), CSMA/CD & CSMA/CA, IPv6 Features" },
    { pattern: "Alternating 15-Mark Heavyweights", topics: "Dijkstra's Algorithm (May 2024, May 2026) alternates with Bellman-Ford/DVR/RIP-vs-OSPF (May 2024, Nov 2024, Nov 2025) and VLSM Design (Nov 2024, May 2026)" },
    { pattern: "Returning / High-Probability 8M", topics: "NAT & PAT (Jun 2023, Nov 2024), Go-Back-N vs Selective Repeat (Nov 2024, Nov 2025), DNS Records (May 2024, Nov 2024)" },
    { pattern: "Syllabus Shift (18CSC302J -> 21CSC302J)", topics: "Legacy topics (SCTP, ATM, DSL/DMT, C Sockets) appeared in May 2022, Jun 2023, Dec 2023, and dropped sharply in 2024–2026 in favor of VLSM, CIDR, Dijkstra, Bellman-Ford, and CSMA." }
  ]
};

// ============================================================================
// STATE & LOCALSTORAGE
// ============================================================================
const STORAGE_KEY = "cn_pyq_analyzer_v1";
let state = {
  page: "dashboard",
  activeUnit: "Unit 1",
  bookmarkOnly: false,
  completed: {},
  bookmarked: {}
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved.completed) state.completed = saved.completed;
    if (saved.bookmarked) state.bookmarked = saved.bookmarked;
  } catch (e) { /* ignore */ }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      completed: state.completed,
      bookmarked: state.bookmarked
    }));
  } catch (e) { /* ignore */ }
  updateProgressUI();
}

function allQuestionIds() {
  return [...Q_1MARK, ...Q_8MARK, ...Q_15MARK].map(q => q.id);
}

function updateProgressUI() {
  const ids = allQuestionIds();
  const doneCount = ids.filter(id => state.completed[id]).length;
  const bmCount = ids.filter(id => state.bookmarked[id]).length;
  const pct = ids.length ? Math.round((doneCount / ids.length) * 100) : 0;
  document.getElementById("progress-pct").textContent = pct + "%";
  document.getElementById("progress-fill").style.width = pct + "%";
  document.getElementById("completed-count").textContent = `${doneCount}/${ids.length} done`;
  document.getElementById("bookmarked-count").textContent = `${bmCount} saved`;
  document.getElementById("bm-badge").textContent = bmCount;
}

window.toggleComplete = function(id, ev) {
  ev.stopPropagation();
  state.completed[id] = !state.completed[id];
  if (!state.completed[id]) delete state.completed[id];
  saveState();
  renderCurrentPage();
};

window.toggleBookmark = function(id, ev) {
  ev.stopPropagation();
  state.bookmarked[id] = !state.bookmarked[id];
  if (!state.bookmarked[id]) delete state.bookmarked[id];
  saveState();
  renderCurrentPage();
};

// ============================================================================
// DYNAMIC ANALYTICS COMPUTATION (Zero Hardcoded Placeholders)
// ============================================================================
function computeStats() {
  const unitStats = UNITS.map(u => {
    const q1 = Q_1MARK.filter(q => q.unit === u.id);
    const q8 = Q_8MARK.filter(q => q.unit === u.id);
    const q15 = Q_15MARK.filter(q => q.unit === u.id);
    const totalAppearances =
      q1.reduce((s, q) => s + q.freq, 0) +
      q8.reduce((s, q) => s + q.freq * 2, 0) +
      q15.reduce((s, q) => s + q.freq * 3, 0);
    return {
      unit: u.id,
      title: u.title,
      q1Count: q1.length,
      q8Count: q8.length,
      q15Count: q15.length,
      weightedScore: totalAppearances
    };
  });

  const maxScore = Math.max(...unitStats.map(u => u.weightedScore), 1);
  unitStats.forEach(u => { u.importancePct = Math.round((u.weightedScore / maxScore) * 100); });

  const sortedUnits = [...unitStats].sort((a, b) => b.weightedScore - a.weightedScore);
  const allTopics = [...Q_1MARK, ...Q_8MARK, ...Q_15MARK];
  const topRepeated = [...allTopics].sort((a, b) => b.freq - a.freq)[0];

  // Exact raw question count across the 8 unique papers:
  // May 2022: 25 + 10 = 35; Jun 2023: 20 + 7 + 10 = 37; 6x 21CSC302J: 6*(20 + 10 + 2) = 192 -> Total 264 raw question slots
  return {
    totalPDFs: 9,
    uniquePapers: PAPERS.length,
    rawQuestionSlots: 264,
    normalizedTopics: allTopics.length,
    q1Normalized: Q_1MARK.length,
    q8Normalized: Q_8MARK.length,
    q15Normalized: Q_15MARK.length,
    mostImportantUnit: sortedUnits[0],
    mostRepeatedTopic: topRepeated,
    unitStats
  };
}

// ============================================================================
// SHARED QUESTION CARD RENDERER
// ============================================================================
function renderQuestionCard(q, marksLabel) {
  const isDone = !!state.completed[q.id];
  const isBm = !!state.bookmarked[q.id];
  const confColor = q.conf >= 90 ? "green" : q.conf >= 75 ? "cyan" : "warn";

  return `
    <details class="q-card ${isDone ? "completed" : ""}">
      <summary class="q-summary">
        <div class="q-actions">
          <button class="icon-btn ${isDone ? "done" : ""}" onclick="toggleComplete('${q.id}', event)" title="Mark completed">✓</button>
          <button class="icon-btn ${isBm ? "bookmarked" : ""}" onclick="toggleBookmark('${q.id}', event)" title="Bookmark">★</button>
        </div>
        <div class="q-main">
          <div class="q-title">${q.q}</div>
          <div class="q-meta">
            <span class="tag cyan">${q.unit}</span>
            <span class="tag">${marksLabel}</span>
            <span class="tag purple">Freq: ${q.freq}/${PAPERS.length}</span>
            <span class="tag ${confColor}">Conf: ${q.conf}%</span>
            <span class="tag">${q.topic}</span>
          </div>
        </div>
      </summary>
      <div class="q-body">
        <p><strong>Appeared in:</strong> ${q.papers.join(" · ")}</p>
        ${q.ans ? `<div class="callout success"><strong>Answer:</strong> ${q.ans}</div>` : ""}
        ${q.options ? `<div class="mcq-options">${q.options.map(o => `<div class="mcq-opt">${o}</div>`).join("")}</div>` : ""}
        ${q.variations && q.variations.length ? `<h4>Historical Paper Variations</h4><ul>${q.variations.map(v => `<li>${v}</li>`).join("")}</ul>` : ""}
        ${q.outline && q.outline.length ? `<h4>Expected Answer Structure</h4><ol>${q.outline.map(o => `<li>${o}</li>`).join("")}</ol>` : ""}
        ${q.subtopics && q.subtopics.length ? `<h4>Key Subtopics</h4><p>${q.subtopics.map(s => `<span class="tag">${s}</span>`).join(" ")}</p>` : ""}
        ${q.keywords && q.keywords.length ? `<h4>Answer-Writing Keywords</h4><p>${q.keywords.map(k => `<span class="tag cyan">${k}</span>`).join(" ")}</p>` : ""}
        ${q.diagrams && q.diagrams.length ? `<p><strong>Expected Diagrams:</strong> ${q.diagrams.join(", ")}</p>` : ""}
      </div>
    </details>
  `;
}

function applyBookmarkFilter(list) {
  return state.bookmarkOnly ? list.filter(q => state.bookmarked[q.id]) : list;
}

// ============================================================================
// PAGE 1: DASHBOARD
// ============================================================================
function renderDashboard() {
  const s = computeStats();
  const top8 = [...Q_8MARK].sort((a, b) => b.freq - a.freq || b.conf - a.conf).slice(0, 5);

  return `
    <div class="page-header">
      <div>
        <h2>Computer Networks — PYQ Intelligence Dashboard</h2>
        <p>Pattern Mining &amp; Exam Prediction · Course 21CSC302J / 18CSC302J · Section A (20×1) + Section B (5×8) + Section C (1×15)</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
        <span class="tag green">9 PDFs Analyzed · 8 Unique Papers</span>
        <a href="https://www.linkedin.com/in/vakulabhushan-nj/" target="_blank" rel="noopener noreferrer" class="dev-linkedin">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
          Developer LinkedIn
        </a>
      </div>
    </div>

    <div class="callout">
      <strong>Data Integrity Disclosure:</strong> All 9 uploaded PDFs were inspected. <code>DOC-20261126-WA0013-6.pdf</code> is an exact duplicate of <code>DOC-20261126-WA0011-8.pdf</code> (May 2022, 18CSC302J). To prevent inflated frequencies, it is counted once (8 unique papers, 264 raw question slots, ${s.normalizedTopics} normalized topic groups).
    </div>

    <div class="kpi-grid">
      <div class="card">
        <div class="kpi-value">${s.totalPDFs} <small style="font-size:14px;color:var(--text2)">(${s.uniquePapers} unique)</small></div>
        <div class="kpi-label">Question Papers Analyzed</div>
        <div class="kpi-sub">May 2022 – May 2026</div>
      </div>
      <div class="card">
        <div class="kpi-value purple">${s.rawQuestionSlots}</div>
        <div class="kpi-label">Extracted Question Slots</div>
        <div class="kpi-sub">${s.normalizedTopics} normalized topic groups</div>
      </div>
      <div class="card">
        <div class="kpi-value green">${s.mostImportantUnit.unit}</div>
        <div class="kpi-label">Highest-Weightage Unit</div>
        <div class="kpi-sub">${s.mostImportantUnit.title}</div>
      </div>
      <div class="card">
        <div class="kpi-value warn">${s.mostRepeatedTopic.freq}/${s.uniquePapers}</div>
        <div class="kpi-label">Top Repeated Frequency</div>
        <div class="kpi-sub">${s.mostRepeatedTopic.topic}</div>
      </div>
    </div>

    <div class="two-col" style="margin-top:18px;">
      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Unit-Wise Importance Score (Weighted)</h3>
        ${s.unitStats.map(u => `
          <div class="bar-row">
            <span class="bar-label" title="${u.title}">${u.unit}: ${u.title.split(",")[0]}</span>
            <div class="bar-track"><div class="bar-fill" style="width:${u.importancePct}%"></div></div>
            <span class="bar-val">${u.importancePct}%</span>
          </div>
        `).join("")}
        <p class="kpi-sub">Weights: 1-Mark (×1) + 8-Mark (×2) + 15-Mark (×3) historical appearances.</p>
      </div>

      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Marks-Wise Normalized Coverage</h3>
        <div class="bar-row">
          <span class="bar-label">Section A (1-Mark Groups)</span>
          <div class="bar-track"><div class="bar-fill green" style="width:${Math.round((s.q1Normalized/s.normalizedTopics)*100)}%"></div></div>
          <span class="bar-val">${s.q1Normalized}</span>
        </div>
        <div class="bar-row">
          <span class="bar-label">Section B (8-Mark Groups)</span>
          <div class="bar-track"><div class="bar-fill purple" style="width:${Math.round((s.q8Normalized/s.normalizedTopics)*100)}%"></div></div>
          <span class="bar-val">${s.q8Normalized}</span>
        </div>
        <div class="bar-row">
          <span class="bar-label">Section C (15-Mark Groups)</span>
          <div class="bar-track"><div class="bar-fill warn" style="width:${Math.round((s.q15Normalized/s.normalizedTopics)*100)}%"></div></div>
          <span class="bar-val">${s.q15Normalized}</span>
        </div>
        <h4 style="margin:16px 0 6px;color:var(--cyan);font-size:13px;">Top Predicted 8-Mark Priorities</h4>
        <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--text2);">
          ${top8.map(q => `<li><strong style="color:var(--text)">${q.topic}</strong> (${q.unit} · ${q.freq} papers · ${q.conf}% conf)</li>`).join("")}
        </ul>
      </div>
    </div>

    <h3 class="section-title">Analyzed Examination Papers &amp; Examiner Trend Analysis</h3>
    <div class="card table-wrap">
      <table>
        <thead>
          <tr><th>Exam Session</th><th>Course / Paper Code</th><th>Pattern</th><th>Max Marks</th><th>Source PDF</th></tr>
        </thead>
        <tbody>
          ${PAPERS.map(p => `<tr><td><strong>${p.id}</strong></td><td>${p.code}</td><td>${p.pattern}</td><td>${p.maxMarks}</td><td style="color:var(--text2)">${p.file}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>

    <div class="two-col" style="margin-top:16px;">
      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Examiner Trend Insights</h3>
        <ul style="padding-left:18px;margin:0;color:#CBD5E1;font-size:13.5px;">
          <li><strong>Unit 3 &amp; Unit 2 Dominate Section C (15M):</strong> Every 2024–2026 15-mark choice pairs Routing Algorithms (Dijkstra / Bellman-Ford / RIP vs OSPF) with VLSM Subnetting or OSI/CRC.</li>
          <li><strong>Numerical Balance:</strong> ~30–35% of marks in 2024–2026 papers are numerical (Subnetting/VLSM, CIDR, CRC, Dijkstra, Mesh links, Hamming distance).</li>
          <li><strong>Guaranteed 8-Mark Anchors:</strong> Q21 = Unit 1 (Switching/Media/Topologies), Q22 = Unit 2 (CIDR/Subnetting/NAT), Q23 = Unit 3 (OSPF/DVR/IPv6), Q24 = Unit 4 (CSMA/Sliding Window/CRC), Q25 = Unit 5 (TCP vs UDP / Email / DNS).</li>
        </ul>
      </div>
      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Syllabus Evolution (18CSC302J → 21CSC302J)</h3>
        <ul style="padding-left:18px;margin:0;color:#CBD5E1;font-size:13.5px;">
          <li><strong>2022–2023 Legacy Topics:</strong> SCTP, ATM, ADSL/DMT, C/C++ Socket Programming, and Byte Ordering appeared in May 2022, Jun 2023, and Dec 2023.</li>
          <li><strong>2024–2026 Current Focus:</strong> Modern 21CSC302J papers (Jan 2024 – May 2026) follow a strict CO1–CO5 mapping: Unit 1 Fundamentals, Unit 2 IPv4/CIDR/NAT, Unit 3 Routing/IPv6, Unit 4 DLL/MAC/CRC, Unit 5 TCP/UDP/HTTP/DNS/Email.</li>
        </ul>
      </div>
    </div>
  `;
}

// ============================================================================
// PAGE 2: UNIT-WISE STUDY
// ============================================================================
function renderUnitsPage() {
  const u = UNITS.find(x => x.id === state.activeUnit) || UNITS[0];
  const q1 = applyBookmarkFilter(Q_1MARK.filter(q => q.unit === u.id));
  const q8 = applyBookmarkFilter(Q_8MARK.filter(q => q.unit === u.id));
  const q15 = applyBookmarkFilter(Q_15MARK.filter(q => q.unit === u.id));
  const unitDiags = DIAGRAMS.filter(d => d.unit === u.id);

  return `
    <div class="page-header">
      <div>
        <h2>Unit-Wise Study Hub</h2>
        <p>Complete syllabus breakdown, extracted 1M/8M/15M questions, diagrams, comparisons &amp; revision checklist</p>
      </div>
      <span class="tag warn">Priority: ${u.priority}</span>
    </div>

    <div class="tabs">
      ${UNITS.map(unit => `
        <button class="tab-btn ${unit.id === u.id ? "active" : ""}" onclick="selectUnit('${unit.id}')">
          ${unit.id}
        </button>
      `).join("")}
    </div>

    <div class="card">
      <h3 class="section-title" style="margin-top:0;">${u.id}: ${u.title}</h3>
      <div class="two-col">
        <div>
          <h4 style="color:var(--cyan);margin:8px 0 6px;">Syllabus Topics</h4>
          <ul style="padding-left:18px;margin:0;font-size:13.5px;">${u.topics.map(t => `<li>${t}</li>`).join("")}</ul>
        </div>
        <div>
          <h4 style="color:var(--cyan);margin:8px 0 6px;">High-Yield Key Concepts</h4>
          <ul style="padding-left:18px;margin:0;font-size:13.5px;">${u.keyConcepts.map(c => `<li>${c}</li>`).join("")}</ul>
          <p style="margin-top:10px;"><strong>High-Weightage Areas:</strong> ${u.highWeightage.map(h => `<span class="tag green">${h}</span>`).join(" ")}</p>
        </div>
      </div>
    </div>

    <h3 class="section-title">1-Mark Questions (${q1.length})</h3>
    ${q1.length ? q1.map(q => renderQuestionCard(q, "1 Mark")).join("") : `<div class="card">No matching questions.</div>`}

    <h3 class="section-title">8-Mark Questions (${q8.length})</h3>
    ${q8.length ? q8.map(q => renderQuestionCard(q, "8 Marks")).join("") : `<div class="card">No matching questions.</div>`}

    <h3 class="section-title">15-Mark Long-Answer Questions (${q15.length})</h3>
    ${q15.length ? q15.map(q => renderQuestionCard(q, "15 Marks")).join("") : `<div class="card">No 15-mark questions recorded for this unit.</div>`}

    ${unitDiags.length ? `
      <h3 class="section-title">Unit Diagrams (${unitDiags.length})</h3>
      <div class="two-col">${unitDiags.map(d => `
        <div class="card diagram-card">
          <strong>${d.title}</strong>
          ${d.svg}
          <p class="kpi-sub"><strong>Tip:</strong> ${d.tips}</p>
        </div>
      `).join("")}</div>
    ` : ""}

    <div class="two-col" style="margin-top:16px;">
      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Frequently Asked Comparisons</h3>
        <ul style="padding-left:18px;margin:0;">${u.comparisons.map(c => `<li>${c}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h3 class="section-title" style="margin-top:0;">Last-Minute Revision Checklist</h3>
        <ul style="padding-left:18px;margin:0;">${u.checklist.map(c => `<li>${c}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

window.selectUnit = function(unitId) {
  state.activeUnit = unitId;
  renderCurrentPage();
};

// ============================================================================
// PAGES 3, 4, 5: SECTION A (1M), SECTION B (8M), SECTION C (15M)
// ============================================================================
let filterState = { search: "", unit: "ALL", minFreq: 1 };

function renderFilteredSection(title, subtitle, dataset, marksLabel) {
  let list = applyBookmarkFilter(dataset);
  if (filterState.unit !== "ALL") list = list.filter(q => q.unit === filterState.unit);
  if (filterState.minFreq > 1) list = list.filter(q => q.freq >= filterState.minFreq);
  if (filterState.search.trim()) {
    const s = filterState.search.toLowerCase();
    list = list.filter(q =>
      q.q.toLowerCase().includes(s) ||
      q.topic.toLowerCase().includes(s) ||
      (q.ans && q.ans.toLowerCase().includes(s)) ||
      (q.variations && q.variations.some(v => v.toLowerCase().includes(s)))
    );
  }

  return `
    <div class="page-header">
      <div>
        <h2>${title}</h2>
        <p>${subtitle}</p>
      </div>
      <span class="tag cyan">Showing ${list.length} / ${dataset.length} groups</span>
    </div>

    <div class="filter-bar">
      <input type="text" id="search-input" placeholder="Search question, topic, keyword..." value="${filterState.search}" oninput="updateFilter('search', this.value)" />
      <select onchange="updateFilter('unit', this.value)">
        <option value="ALL" ${filterState.unit === "ALL" ? "selected" : ""}>All Units</option>
        ${UNITS.map(u => `<option value="${u.id}" ${filterState.unit === u.id ? "selected" : ""}>${u.id}</option>`).join("")}
      </select>
      <select onchange="updateFilter('minFreq', Number(this.value))">
        <option value="1" ${filterState.minFreq === 1 ? "selected" : ""}>All Frequencies</option>
        <option value="2" ${filterState.minFreq === 2 ? "selected" : ""}>Repeated (2+ papers)</option>
        <option value="3" ${filterState.minFreq === 3 ? "selected" : ""}>High Freq (3+ papers)</option>
        <option value="4" ${filterState.minFreq === 4 ? "selected" : ""}>Very High (4+ papers)</option>
      </select>
    </div>

    ${list.length ? list.map(q => renderQuestionCard(q, marksLabel)).join("") : `<div class="card">No questions match your current filters.</div>`}
  `;
}

window.updateFilter = function(key, val) {
  filterState[key] = val;
  renderCurrentPage();
  const inp = document.getElementById("search-input");
  if (inp && key === "search") {
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  }
};

// ============================================================================
// PAGE 6: PREDICTION CENTER & SCORING STRATEGY
// ============================================================================
function renderPredictionsPage() {
  const top20_1m = [...Q_1MARK].sort((a, b) => b.conf - a.conf || b.freq - a.freq).slice(0, 20);
  const top8m = [...Q_8MARK].sort((a, b) => b.conf - a.conf || b.freq - a.freq).slice(0, 8);
  const top15m = [...Q_15MARK].sort((a, b) => b.conf - a.conf || b.freq - a.freq);

  return `
    <div class="page-header">
      <div>
        <h2>Exam Prediction Center &amp; Scoring Strategy</h2>
        <p>Evidence-based predictions weighted by repetition, 2024–2026 recency, and 21CSC302J syllabus alignment</p>
      </div>
      <span class="tag warn">Transparent Historical Confidence</span>
    </div>

    <div class="callout info">
      <strong>Methodology:</strong> Confidence scores reflect historical repetition across the 8 unique papers, recency in 2024–2026 21CSC302J exams, and structural slot consistency (Q21–Q25 unit mapping). They are study-priority indicators, not statistical guarantees.
    </div>

    <h3 class="section-title">Top Predicted 15-Mark Candidates (Section C)</h3>
    ${top15m.slice(0, 4).map(q => renderQuestionCard(q, "15 Marks · Top Candidate")).join("")}

    <h3 class="section-title">Top 8 Predicted 8-Mark Questions (Section B)</h3>
    ${top8m.map(q => renderQuestionCard(q, "8 Marks · High Priority")).join("")}

    <h3 class="section-title">Top 20 Most Probable 1-Mark Questions (Section A)</h3>
    <div class="card table-wrap">
      <table>
        <thead><tr><th>#</th><th>Unit</th><th>Predicted Question / Topic</th><th>Direct Answer</th><th>Freq</th><th>Conf</th></tr></thead>
        <tbody>
          ${top20_1m.map((q, i) => `
            <tr>
              <td>${i + 1}</td>
              <td><span class="tag cyan">${q.unit}</span></td>
              <td><strong>${q.topic}</strong><br><small style="color:var(--text2)">${q.q}</small></td>
              <td style="color:#86EFAC">${q.ans}</td>
              <td>${q.freq}/${PAPERS.length}</td>
              <td><span class="tag green">${q.conf}%</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>

    <h3 class="section-title">Topic Rotation &amp; Scoring Strategy</h3>
    <div class="two-col">
      <div class="card">
        <h4 style="color:var(--cyan);margin-top:0;">Topic Rotation Analysis</h4>
        ${REVISION.rotation.map(r => `<p><strong>${r.pattern}:</strong> ${r.topics}</p>`).join("")}
      </div>
      <div class="card">
        <h4 style="color:var(--green);margin-top:0;">Scoring Strategy (Pass vs 80%+)</h4>
        <p><strong>Minimum Preparation to Pass:</strong> Focus on high-frequency 1-mark MCQs (top 20 above) + 1 guaranteed 8-mark topic per unit (Switching, CIDR, OSPF/DVR, CSMA/CRC, TCP vs UDP/Email) + Dijkstra/VLSM.</p>
        <p><strong>Targeting 80%+:</strong> Master all VLSM &amp; CIDR numericals (Unit 2), both Dijkstra &amp; Bellman-Ford 15-mark algorithms (Unit 3), CRC modulo-2 division (Unit 4), and draw labeled diagrams for every 8M/15M answer.</p>
      </div>
    </div>
  `;
}

// ============================================================================
// PAGE 7: DIAGRAM BANK
// ============================================================================
function renderDiagramsPage() {
  const s = (filterState.search || "").toLowerCase();
  const list = DIAGRAMS.filter(d =>
    (filterState.unit === "ALL" || d.unit === filterState.unit) &&
    (!s || d.title.toLowerCase().includes(s) || d.tips.toLowerCase().includes(s))
  );

  return `
    <div class="page-header">
      <div>
        <h2>Computer Networks Diagram Bank</h2>
        <p>High-scoring diagrams with exam drawing instructions</p>
      </div>
      <span class="tag cyan">${list.length} Diagrams</span>
    </div>

    <div class="filter-bar">
      <input type="text" id="search-input" placeholder="Search diagram title..." value="${filterState.search}" oninput="updateFilter('search', this.value)" />
      <select onchange="updateFilter('unit', this.value)">
        <option value="ALL" ${filterState.unit === "ALL" ? "selected" : ""}>All Units</option>
        ${UNITS.map(u => `<option value="${u.id}" ${filterState.unit === u.id ? "selected" : ""}>${u.id}</option>`).join("")}
      </select>
    </div>

    <div class="two-col">
      ${list.map(d => `
        <div class="card diagram-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>${d.title}</strong>
            <span class="tag cyan">${d.unit}</span>
          </div>
          ${d.svg}
          <p style="margin:6px 0 4px;font-size:12.5px;color:var(--text2)"><strong>Appeared in:</strong> ${d.appearsIn}</p>
          <p style="margin:0;font-size:13px;color:#CBD5E1"><strong>Exam Tip:</strong> ${d.tips}</p>
        </div>
      `).join("")}
    </div>
  `;
}

// ============================================================================
// PAGE 8: QUICK REVISION
// ============================================================================
function renderRevisionPage() {
  return `
    <div class="page-header">
      <div>
        <h2>Last-Minute Quick Revision</h2>
        <p>Protocols, port numbers, formulas, key comparisons, and essential definitions</p>
      </div>
      <span class="tag green">High-Yield Cheat Sheet</span>
    </div>

    <h3 class="section-title">Most Important Protocols &amp; Port Numbers</h3>
    <div class="card table-wrap">
      <table>
        <thead><tr><th>Protocol</th><th>Layer</th><th>Transport</th><th>Port</th><th>Key Exam Role</th></tr></thead>
        <tbody>
          ${REVISION.protocols.map(p => `<tr><td><strong>${p.name}</strong></td><td>${p.layer}</td><td>${p.transport}</td><td><span class="tag cyan">${p.port}</span></td><td>${p.role}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>

    <h3 class="section-title">Essential Formulas &amp; Numerical Methods</h3>
    <div class="kpi-grid">
      ${REVISION.formulas.map(f => `
        <div class="card">
          <div style="color:var(--cyan);font-weight:600;margin-bottom:4px;">${f.name}</div>
          <div style="font-family:monospace;font-size:14px;color:#86EFAC;margin-bottom:6px;">${f.formula}</div>
          <div class="kpi-sub">${f.note}</div>
        </div>
      `).join("")}
    </div>

    <h3 class="section-title">Frequently Asked Comparisons</h3>
    <div class="two-col">
      ${REVISION.comparisons.map(c => `
        <div class="card table-wrap">
          <h4 style="margin-top:0;color:var(--purple);">${c.title}</h4>
          <table>
            <thead><tr><th>Feature</th><th>${c.colA}</th><th>${c.colB}</th></tr></thead>
            <tbody>${c.rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
          </table>
        </div>
      `).join("")}
    </div>

    <h3 class="section-title">Most Repeated Definitions</h3>
    <div class="two-col">
      ${REVISION.definitions.map(d => `
        <div class="card">
          <strong style="color:var(--cyan);">${d.term}:</strong>
          <span style="color:#CBD5E1;"> ${d.def}</span>
        </div>
      `).join("")}
    </div>
  `;
}

// ============================================================================
// ROUTER & INITIALIZATION
// ============================================================================
function renderCurrentPage() {
  const app = document.getElementById("app");
  switch (state.page) {
    case "dashboard": app.innerHTML = renderDashboard(); break;
    case "units": app.innerHTML = renderUnitsPage(); break;
    case "sec-a": app.innerHTML = renderFilteredSection("Section A — 1-Mark Question Bank", "All normalized 1-mark MCQs across the 8 unique papers with answers & frequencies", Q_1MARK, "1 Mark"); break;
    case "sec-b": app.innerHTML = renderFilteredSection("Section B — 8-Mark Question Bank", "All Part-B questions with variations, expected answer structure, keywords & diagrams", Q_8MARK, "8 Marks"); break;
    case "sec-c": app.innerHTML = renderFilteredSection("Section C — 15-Mark Long Answers", "High-weightage 15M & 12M questions with detailed outlines", Q_15MARK, "15 Marks"); break;
    case "predictions": app.innerHTML = renderPredictionsPage(); break;
    case "diagrams": app.innerHTML = renderDiagramsPage(); break;
    case "revision": app.innerHTML = renderRevisionPage(); break;
    default: app.innerHTML = renderDashboard();
  }
}

function navigateTo(page) {
  state.page = page;
  document.querySelectorAll(".nav-item").forEach(el => {
    el.classList.toggle("active", el.dataset.page === page);
  });
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderCurrentPage();
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateProgressUI();

  document.querySelectorAll(".nav-item").forEach(el => {
    el.addEventListener("click", e => {
      e.preventDefault();
      navigateTo(el.dataset.page);
    });
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  document.getElementById("bookmark-filter-btn").addEventListener("click", (e) => {
    state.bookmarkOnly = !state.bookmarkOnly;
    e.currentTarget.classList.toggle("active", state.bookmarkOnly);
    renderCurrentPage();
  });

  document.getElementById("reset-progress-btn").addEventListener("click", () => {
    if (confirm("Reset all completed and bookmarked questions?")) {
      state.completed = {};
      state.bookmarked = {};
      saveState();
      renderCurrentPage();
    }
  });

  const scrollBtn = document.getElementById("scroll-top-btn");
  window.addEventListener("scroll", () => {
    scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
  });
  scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  renderCurrentPage();
});
