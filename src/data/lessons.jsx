import React from 'react';

export const lessonContent = {
  'network-fundamentals': {
    title: 'Network Fundamentals',
    examWeight: '20%',
    sections: [
      {
        id: 'components',
        title: 'Routers & Switches — Core Network Devices',
        content: (
          <>
            <p>Every enterprise network is built on two foundational device types: <strong>Routers</strong> (Layer 3) and <strong>Switches</strong> (Layer 2). Mastering how they operate, differ, and interoperate is the single most important skill for the CCNA exam and real-world network engineering.</p>

            <h4>🔹 Routers — Layer 3 Forwarding Engines</h4>
            <p>A router is a Layer 3 device that connects <em>different</em> networks together. It examines the <strong>destination IP address</strong> of each incoming packet and consults its <strong>routing table</strong> to determine the best next-hop or exit interface.</p>
            <ul>
              <li><strong>Primary Function:</strong> Inter-network communication — forwarding packets between subnets, VLANs, or entirely separate networks (LAN-to-WAN).</li>
              <li><strong>Routing Table:</strong> A database of known networks. Populated by directly connected routes, static routes, or dynamic protocols (OSPF, EIGRP, BGP).</li>
              <li><strong>Default Gateway:</strong> End devices send all non-local traffic to their default gateway — which is the router's interface IP on that subnet.</li>
              <li><strong>Packet Processing:</strong> Routers decapsulate the Layer 2 frame, inspect the Layer 3 header, perform a routing lookup, decrement TTL, and re-encapsulate in a new Layer 2 frame for the outgoing interface.</li>
              <li><strong>NAT (Network Address Translation):</strong> Routers translate private IPs (10.x, 172.16.x, 192.168.x) to public IPs for internet access.</li>
              <li><strong>ACLs (Access Control Lists):</strong> Routers can filter traffic using standard and extended ACLs based on source/destination IP, port numbers, and protocols.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">show ip route</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Codes: C - connected, S - static, O - OSPF</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gateway of last resort is 203.0.113.1 to network 0.0.0.0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">C    192.168.1.0/24 is directly connected, Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">C    192.168.2.0/24 is directly connected, Gi0/1</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">O    10.0.0.0/8 [110/2] via 192.168.1.2, Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">S*   0.0.0.0/0 [1/0] via 203.0.113.1</span></span>
            </div>

            <h4>🔹 Switches — Layer 2 Forwarding Engines</h4>
            <p>A switch is a Layer 2 device that connects devices <em>within the same</em> network (LAN). It uses <strong>MAC addresses</strong> to forward Ethernet frames efficiently between ports.</p>
            <ul>
              <li><strong>MAC Address Table (CAM Table):</strong> Maps MAC addresses to switch ports. The switch learns source MACs and uses destination MACs to forward.</li>
              <li><strong>Frame Switching Methods:</strong>
                <ul>
                  <li><strong>Store-and-Forward:</strong> Receives the entire frame, checks CRC for errors, then forwards. Most reliable. Used by modern Cisco switches.</li>
                  <li><strong>Cut-Through:</strong> Forwards the frame as soon as the destination MAC is read (first 6 bytes). Lower latency but no error checking.</li>
                  <li><strong>Fragment-Free:</strong> Reads the first 64 bytes (collision window) before forwarding. Compromise between the two.</li>
                </ul>
              </li>
              <li><strong>VLANs:</strong> Switches can logically segment a single physical LAN into multiple broadcast domains using VLANs.</li>
              <li><strong>Spanning Tree Protocol (STP):</strong> Prevents Layer 2 loops by blocking redundant paths and maintaining a loop-free topology.</li>
              <li><strong>PoE (Power over Ethernet):</strong> Switches can deliver electrical power to connected devices (IP phones, APs) over the same Ethernet cable.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show mac address-table</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Vlan  Mac Address     Type      Ports</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">----  -----------     ------    -----</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  10  0050.7966.6800  DYNAMIC   Gi0/1</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  10  0050.7966.6801  DYNAMIC   Gi0/2</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  20  00d0.ba12.3456  DYNAMIC   Gi0/5</span></span>
            </div>

            <h4>🔹 Router vs. Switch — Key Differences</h4>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>Router</th><th>Switch</th></tr></thead>
              <tbody>
                <tr><td>OSI Layer</td><td>Layer 3 (Network)</td><td>Layer 2 (Data Link)</td></tr>
                <tr><td>Addressing</td><td>IP Addresses</td><td>MAC Addresses</td></tr>
                <tr><td>Connects</td><td>Different networks</td><td>Devices in the same network</td></tr>
                <tr><td>Broadcast Domain</td><td>Separates broadcast domains</td><td>All ports in same VLAN = one broadcast domain</td></tr>
                <tr><td>Table Used</td><td>Routing Table</td><td>MAC Address Table (CAM)</td></tr>
                <tr><td>Protocols</td><td>OSPF, EIGRP, BGP, RIP</td><td>STP, VTP, CDP, LLDP</td></tr>
              </tbody>
            </table>

            <h4>🔹 Other Critical Network Devices</h4>
            <div className="info-grid">
              <div className="info-card">
                <h4>Next-Generation Firewalls (NGFW)</h4>
                <p>Combines stateful firewall, deep packet inspection (DPI), intrusion prevention (IPS), URL filtering, and application awareness. Examples: Cisco Firepower, Palo Alto. Operates at Layers 3–7.</p>
              </div>
              <div className="info-card">
                <h4>Wireless LAN Controller (WLC)</h4>
                <p>Centrally manages all lightweight Access Points. Handles AP firmware updates, RF management, roaming, security policies, and client authentication via CAPWAP tunnels.</p>
              </div>
              <div className="info-card">
                <h4>Access Points (AP)</h4>
                <p>Bridge wireless clients to the wired network. Autonomous APs are self-configured; Lightweight APs require a WLC. Support 802.11a/b/g/n/ac/ax standards.</p>
              </div>
              <div className="info-card">
                <h4>Cisco DNA Center</h4>
                <p>An SDN controller for intent-based networking. Provides centralized management, automation, analytics, and assurance for the entire campus fabric.</p>
              </div>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> The CCNA frequently asks about the difference between a Layer 2 switch and a Layer 3 switch. A <strong>Layer 3 switch</strong> (multilayer switch) can perform both switching AND routing using SVI (Switch Virtual Interfaces) for inter-VLAN routing.
            </div>
          </>
        )
      },
      {
        id: 'topologies',
        title: 'Topologies — Star, Mesh, and Leaf-Spine Architectures',
        content: (
          <>
            <p>A <strong>network topology</strong> describes the arrangement of network nodes and their interconnections. Choosing the right topology affects <em>fault tolerance, performance, scalability, and cost</em>. The CCNA exam tests your understanding of all major topologies and when to deploy each.</p>

            <h4>🔹 Star Topology</h4>
            <p>In a star topology, every end device connects to a single central device (typically a switch). This is the <strong>most widely deployed topology</strong> in modern LANs.</p>
            <ul>
              <li><strong>How it works:</strong> All traffic passes through the central switch. If Host A wants to communicate with Host B, the frame goes from A → Switch → B.</li>
              <li><strong>Advantages:</strong> Easy to install and manage. Failure of one link affects only that device. Simple troubleshooting — if a device can't communicate, check its cable and switch port.</li>
              <li><strong>Disadvantages:</strong> Single point of failure at the central switch. If the switch dies, the entire network segment goes down.</li>
              <li><strong>Mitigation:</strong> Deploy redundant switches with uplinks and use Spanning Tree Protocol (STP) to prevent loops while maintaining backup paths.</li>
              <li><strong>Real-world example:</strong> Office floor with 48-port access layer switches. Each PC, phone, and printer connects via a single Ethernet cable to the switch.</li>
            </ul>

            <h4>🔹 Mesh Topology</h4>
            <p>In a mesh topology, devices have multiple interconnections, providing multiple paths between any two nodes.</p>
            <ul>
              <li><strong>Full Mesh:</strong> Every device connects directly to every other device. Formula: n(n-1)/2 links. For 5 devices = 10 links. Extremely expensive but maximally redundant.</li>
              <li><strong>Partial Mesh:</strong> Only critical devices are interconnected. Balances cost and redundancy. Most common in enterprise WANs.</li>
              <li><strong>Advantages:</strong> No single point of failure. If one link fails, traffic reroutes automatically. High bandwidth availability through load balancing.</li>
              <li><strong>Disadvantages:</strong> Complex to configure and maintain. Expensive cabling. Requires dynamic routing protocols (OSPF, EIGRP) to manage path selection.</li>
              <li><strong>Real-world example:</strong> WAN connections between data centers. Each site has MPLS links to 2–3 other sites for redundancy.</li>
            </ul>
            <table className="lesson-table">
              <thead><tr><th>Topology</th><th>Redundancy</th><th>Cost</th><th>Complexity</th><th>Best For</th></tr></thead>
              <tbody>
                <tr><td><strong>Star</strong></td><td>Low (SPOF)</td><td>Low</td><td>Simple</td><td>Access layer LANs</td></tr>
                <tr><td><strong>Full Mesh</strong></td><td>Maximum</td><td>Very High</td><td>Complex</td><td>Core / critical links</td></tr>
                <tr><td><strong>Partial Mesh</strong></td><td>High</td><td>Moderate</td><td>Moderate</td><td>WAN / distribution</td></tr>
                <tr><td><strong>Spine-Leaf</strong></td><td>Very High</td><td>High</td><td>Moderate</td><td>Data centers</td></tr>
              </tbody>
            </table>

            <h4>🔹 Spine-Leaf Architecture (Modern Data Centers)</h4>
            <p>The <strong>Spine-Leaf</strong> (or Clos) architecture has replaced the traditional three-tier model in modern data centers. It provides <strong>predictable, low-latency, non-blocking</strong> east-west traffic flow.</p>
            <ul>
              <li><strong>Spine Switches:</strong> High-capacity backbone switches. Every spine connects to every leaf. They never connect to each other or directly to servers.</li>
              <li><strong>Leaf Switches:</strong> Top-of-Rack (ToR) switches that connect directly to servers, storage, and firewalls. Every leaf connects to every spine.</li>
              <li><strong>Key Benefit:</strong> Any server can reach any other server in exactly <strong>two hops</strong> (Leaf → Spine → Leaf), providing consistent latency regardless of source or destination.</li>
              <li><strong>No STP Needed:</strong> Uses ECMP (Equal-Cost Multi-Path) routing at Layer 3 instead of STP, eliminating blocked ports and utilizing all available bandwidth.</li>
              <li><strong>Scalability:</strong> Add more leaf switches for more server ports. Add more spine switches for more bandwidth. Scales horizontally without redesign.</li>
            </ul>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Spine-Leaf is critical for <strong>east-west traffic</strong> (server-to-server within the data center). The traditional three-tier model was designed for <strong>north-south traffic</strong> (client-to-server). Modern workloads (virtualization, microservices) generate far more east-west traffic.
            </div>
          </>
        )
      },
      {
        id: 'cabling',
        title: 'Cabling — Single-Mode vs. Multi-Mode Fiber & UTP Categories',
        content: (
          <>
            <p>The <strong>Physical Layer (Layer 1)</strong> is where networking begins. Every packet, frame, and segment ultimately becomes electrical signals on copper or light pulses on fiber. Misunderstanding cabling leads to some of the most frustrating troubleshooting scenarios in production networks.</p>

            <h4>🔹 Copper Cabling — UTP (Unshielded Twisted Pair)</h4>
            <p>UTP is the most common cabling in enterprise LANs. It uses twisted pairs of copper wire to reduce electromagnetic interference (EMI). The RJ-45 connector terminates UTP cables.</p>
            <table className="lesson-table">
              <thead><tr><th>Category</th><th>Max Speed</th><th>Max Distance</th><th>Frequency</th><th>Notes</th></tr></thead>
              <tbody>
                <tr><td><strong>Cat5</strong></td><td>100 Mbps</td><td>100m</td><td>100 MHz</td><td>Legacy — do not deploy</td></tr>
                <tr><td><strong>Cat5e</strong></td><td>1 Gbps</td><td>100m</td><td>100 MHz</td><td>Enhanced crosstalk rejection. Still widely in use</td></tr>
                <tr><td><strong>Cat6</strong></td><td>10 Gbps</td><td>55m (10G) / 100m (1G)</td><td>250 MHz</td><td>Recommended for new installs</td></tr>
                <tr><td><strong>Cat6a</strong></td><td>10 Gbps</td><td>100m</td><td>500 MHz</td><td>Augmented — full 10G at 100m. Thicker jacket</td></tr>
                <tr><td><strong>Cat7</strong></td><td>10 Gbps</td><td>100m</td><td>600 MHz</td><td>Shielded (STP). Not Cisco standard</td></tr>
                <tr><td><strong>Cat8</strong></td><td>25/40 Gbps</td><td>30m</td><td>2000 MHz</td><td>Data center short runs only</td></tr>
              </tbody>
            </table>
            <ul>
              <li><strong>Straight-Through Cable:</strong> Used to connect <em>different</em> device types — PC to Switch, Router to Switch. Pin 1→1, 2→2, etc.</li>
              <li><strong>Crossover Cable:</strong> Used to connect <em>same</em> device types — Switch to Switch, PC to PC. Tx pins cross to Rx pins.</li>
              <li><strong>Auto-MDIX:</strong> Modern Cisco switches automatically detect and adjust — making crossover cables unnecessary in most cases.</li>
              <li><strong>Rollover (Console) Cable:</strong> Used for console access to Cisco devices. RJ-45 to DB-9 or RJ-45 to USB.</li>
            </ul>

            <h4>🔹 Fiber Optic Cabling — Light-Based Transmission</h4>
            <p>Fiber optic cables transmit data as pulses of light through a glass or plastic core. They are immune to EMI, support much longer distances, and provide higher bandwidth than copper.</p>
            <table className="lesson-table">
              <thead><tr><th>Property</th><th>Single-Mode Fiber (SMF)</th><th>Multi-Mode Fiber (MMF)</th></tr></thead>
              <tbody>
                <tr><td><strong>Core Diameter</strong></td><td>8–10 μm (microns)</td><td>50–62.5 μm</td></tr>
                <tr><td><strong>Light Source</strong></td><td>Laser</td><td>LED or VCSEL</td></tr>
                <tr><td><strong>Max Distance</strong></td><td>Up to 100 km+</td><td>Up to 2 km (10G) / 550m (typical)</td></tr>
                <tr><td><strong>Bandwidth</strong></td><td>Very high (virtually unlimited)</td><td>Lower than SMF</td></tr>
                <tr><td><strong>Cost</strong></td><td>Higher (laser transceivers)</td><td>Lower (LED transceivers)</td></tr>
                <tr><td><strong>Jacket Color</strong></td><td>Yellow (OS1/OS2)</td><td>Aqua (OM3/OM4) or Orange (OM1/OM2)</td></tr>
                <tr><td><strong>Use Case</strong></td><td>WAN links, campus backbone, ISP</td><td>Data center, building backbone</td></tr>
              </tbody>
            </table>
            <div className="tip-box">
              <strong>💡 Memory Aid:</strong> Think of Single-Mode as a <strong>S</strong>niper rifle — one precise beam (laser) that goes extremely far. Multi-Mode is a <strong>M</strong>achine gun — wider spray (LED) but shorter range.
            </div>

            <h4>🔹 Fiber Connector Types</h4>
            <ul>
              <li><strong>LC (Lucent Connector):</strong> Small form factor, push-pull latch. Most common in modern equipment. Used with SFP/SFP+ transceivers.</li>
              <li><strong>SC (Subscriber Connector):</strong> Square push-pull connector. Older but still found in some installations.</li>
              <li><strong>ST (Straight Tip):</strong> Bayonet-style twist-lock. Legacy — rarely deployed today.</li>
              <li><strong>MPO/MTP:</strong> Multi-fiber push-on. Supports 12 or 24 fibers in a single connector. Used in high-density data center environments.</li>
            </ul>

            <h4>🔹 Transceiver Modules (SFP / SFP+ / QSFP)</h4>
            <ul>
              <li><strong>SFP (Small Form-factor Pluggable):</strong> Hot-swappable transceiver for 1 Gbps connections. Supports both copper (RJ-45) and fiber (LC) media.</li>
              <li><strong>SFP+:</strong> Enhanced SFP supporting 10 Gbps. Same form factor as SFP but not backward compatible at 10G speeds.</li>
              <li><strong>QSFP+:</strong> Quad SFP supporting 40 Gbps. Uses MPO connectors. Common for spine switch uplinks.</li>
              <li><strong>QSFP28:</strong> 100 Gbps transceiver for high-speed data center interconnects.</li>
            </ul>

            <h4>🔹 Troubleshooting Layer 1 Issues</h4>
            <div className="warning-box">
              <strong>⚠ Speed/Duplex Mismatch:</strong> When one side is set to auto-negotiate and the other is hardcoded, the auto side defaults to <strong>half-duplex</strong>. This causes late collisions, CRC errors, runts, and severe throughput degradation. <strong>Always set both sides to auto or both to hardcoded.</strong>
            </div>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show interfaces GigabitEthernet0/1</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">GigabitEthernet0/1 is up, line protocol is up</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  Hardware is Gigabit Ethernet, address is 0050.7966.6800</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  Full-duplex, 1000Mb/s, link type is auto, media type is 10/100/1000BaseTX</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  Input queue: 0/75/0/0 (size/max/drops/flushes)</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  0 input errors, 0 CRC, 0 frame, 0 overrun, 0 ignored</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  0 output errors, 0 collisions, 0 interface resets</span></span>
            </div>
            <p><strong>Key counters to watch:</strong></p>
            <ul>
              <li><strong>CRC Errors:</strong> Damaged frames — bad cable, EMI, or duplex mismatch.</li>
              <li><strong>Collisions:</strong> Should be zero on full-duplex links. Non-zero = duplex mismatch.</li>
              <li><strong>Runts:</strong> Frames smaller than 64 bytes — indicates collisions or NIC issues.</li>
              <li><strong>Giants:</strong> Frames larger than 1518 bytes — can indicate jumbo frame misconfiguration.</li>
              <li><strong>Input/Output Errors:</strong> General hardware or cabling problems.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">speed auto</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">duplex auto</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">no shutdown</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show interfaces status</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Port    Name        Status    Vlan  Duplex  Speed  Type</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gi0/1   SALES-PC1   connected 10    a-full  a-1000 10/100/1000BaseTX</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gi0/2   AP-FLOOR2   connected 20    a-full  a-1000 10/100/1000BaseTX</span></span>
            </div>
          </>
        )
      },
      {
        id: 'l2-switching',
        title: 'Layer 2 Switching',
        content: (
          <>
            <p>Switches operate at Layer 2 by using MAC addresses to make forwarding decisions. Understanding this process is fundamental to networking.</p>
            <h4>MAC Address Learning Process</h4>
            <ol>
              <li><strong>Learning:</strong> When a frame arrives, the switch records the source MAC address and the ingress port into the MAC address table.</li>
              <li><strong>Flooding:</strong> If the destination MAC is unknown (not in the table), the switch floods the frame out all ports except the source port.</li>
              <li><strong>Forwarding:</strong> If the destination MAC is known, the switch forwards the frame only to the port associated with that MAC.</li>
              <li><strong>Filtering:</strong> The switch never forwards a frame back out the same port it arrived on.</li>
              <li><strong>Aging:</strong> Entries in the MAC table age out (default 300 seconds) if no traffic is received from that MAC address.</li>
            </ol>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show mac address-table</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Mac Address Table</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">-------------------------------------------</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Vlan  Mac Address     Type      Ports</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">----  -----------     ------    -----</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  1   0050.7966.6800  DYNAMIC   Gi0/1</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  1   0050.7966.6801  DYNAMIC   Gi0/2</span></span>
            </div>
          </>
        )
      },
      {
        id: 'protocols-models',
        title: 'Protocols & Models: OSI and TCP/IP',
        content: (
          <>
            <p>The OSI and TCP/IP models provide frameworks for understanding how data moves across a network. Memorizing these layers and their functions is essential.</p>
            <h4>OSI Model (7 Layers)</h4>
            <div className="osi-layers">
              <div className="osi-layer l7"><span className="layer-num">7</span><span className="layer-name">Application</span><span className="layer-desc">HTTP, FTP, DNS, DHCP</span></div>
              <div className="osi-layer l6"><span className="layer-num">6</span><span className="layer-name">Presentation</span><span className="layer-desc">Encryption, Compression, Translation</span></div>
              <div className="osi-layer l5"><span className="layer-num">5</span><span className="layer-name">Session</span><span className="layer-desc">Session establishment, management</span></div>
              <div className="osi-layer l4"><span className="layer-num">4</span><span className="layer-name">Transport</span><span className="layer-desc">TCP, UDP — Segmentation</span></div>
              <div className="osi-layer l3"><span className="layer-num">3</span><span className="layer-name">Network</span><span className="layer-desc">IP, ICMP — Routing / Logical Addressing</span></div>
              <div className="osi-layer l2"><span className="layer-num">2</span><span className="layer-name">Data Link</span><span className="layer-desc">Ethernet, MAC — Switching / Framing</span></div>
              <div className="osi-layer l1"><span className="layer-num">1</span><span className="layer-name">Physical</span><span className="layer-desc">Cables, Signals, Voltages</span></div>
            </div>
            <h4>TCP/IP Model (4 Layers)</h4>
            <table className="lesson-table">
              <thead>
                <tr><th>TCP/IP Layer</th><th>OSI Equivalent</th><th>Protocols</th></tr>
              </thead>
              <tbody>
                <tr><td>Application</td><td>Layers 5–7</td><td>HTTP, DNS, DHCP, FTP, SSH</td></tr>
                <tr><td>Transport</td><td>Layer 4</td><td>TCP, UDP</td></tr>
                <tr><td>Internet</td><td>Layer 3</td><td>IPv4, IPv6, ICMP, ARP</td></tr>
                <tr><td>Network Access</td><td>Layers 1–2</td><td>Ethernet, 802.11 Wi-Fi</td></tr>
              </tbody>
            </table>
          </>
        )
      },
      {
        id: 'ip-addressing',
        title: 'IP Addressing & Subnetting',
        content: (
          <>
            <p>IP addressing is arguably the most important topic on the CCNA exam. You must understand both IPv4 and IPv6 addressing, subnetting, and address types.</p>
            <h4>IPv4 Address Classes</h4>
            <table className="lesson-table">
              <thead>
                <tr><th>Class</th><th>Range</th><th>Default Mask</th><th>Purpose</th></tr>
              </thead>
              <tbody>
                <tr><td>A</td><td>1.0.0.0 – 126.255.255.255</td><td>/8</td><td>Large networks</td></tr>
                <tr><td>B</td><td>128.0.0.0 – 191.255.255.255</td><td>/16</td><td>Medium networks</td></tr>
                <tr><td>C</td><td>192.0.0.0 – 223.255.255.255</td><td>/24</td><td>Small networks</td></tr>
              </tbody>
            </table>
            <h4>IPv6 Address Types</h4>
            <ul>
              <li><strong>Global Unicast (GUA):</strong> 2000::/3 — Public, routable, similar to IPv4 public addresses.</li>
              <li><strong>Link-Local:</strong> FE80::/10 — Auto-configured on every interface, used for neighbor communication.</li>
              <li><strong>Unique Local:</strong> FC00::/7 — Similar to IPv4 private addresses (RFC 1918).</li>
              <li><strong>Multicast:</strong> FF00::/8 — One-to-many communication.</li>
            </ul>
            <div className="tip-box">
              <strong>💡 Subnetting Shortcut:</strong> For the exam, memorize the "magic number" method. Subtract the interesting octet from 256 to find the block size. This tells you the increment of each subnet.
            </div>
          </>
        )
      },
      {
        id: 'virtualization',
        title: 'Virtualization Fundamentals',
        content: (
          <>
            <p>Modern networks rely heavily on virtualization. Understanding these concepts is increasingly important for the CCNA and real-world deployments.</p>
            <div className="info-grid">
              <div className="info-card">
                <h4>Server Virtualization</h4>
                <p>Running multiple virtual machines (VMs) on a single physical server using a hypervisor (Type 1: ESXi, Type 2: VirtualBox). Each VM has its own OS and virtual NIC.</p>
              </div>
              <div className="info-card">
                <h4>Containers</h4>
                <p>Lightweight, isolated environments sharing the host OS kernel (Docker, Kubernetes). Faster startup and lower overhead than VMs.</p>
              </div>
              <div className="info-card">
                <h4>Virtual Routing and Forwarding (VRF)</h4>
                <p>Creates multiple independent routing tables on a single router, enabling network segmentation without additional hardware. Often called "VRF-Lite" on campus networks.</p>
              </div>
            </div>
          </>
        )
      },
      {
        id: 'architecture',
        title: 'Network Topology Architecture',
        content: (
          <>
            <p>Enterprise network design follows a hierarchical model for scalability, performance, and manageability.</p>
            <h4>Three-Tier Architecture</h4>
            <ul>
              <li><strong>Core Layer:</strong> High-speed backbone. Focuses on fast transport. No packet manipulation (ACLs, QoS).</li>
              <li><strong>Distribution Layer:</strong> Policy-based connectivity. Implements routing, filtering, and QoS. Aggregates access layer switches.</li>
              <li><strong>Access Layer:</strong> Provides direct connectivity to end users. Port security, VLANs, and PoE are configured here.</li>
            </ul>
            <h4>Spine-Leaf Architecture</h4>
            <p>Used in modern data centers. Every leaf switch connects to every spine switch, providing consistent low-latency paths. This eliminates STP and supports equal-cost multipath (ECMP).</p>
            <h4>WAN & Cloud Architectures</h4>
            <ul>
              <li><strong>MPLS:</strong> Provider-managed WAN with guaranteed SLAs.</li>
              <li><strong>SD-WAN:</strong> Software-defined overlay for intelligent path selection across multiple WAN links.</li>
              <li><strong>Cloud (IaaS/SaaS):</strong> AWS, Azure, GCP — extending the network to cloud-hosted workloads.</li>
            </ul>
          </>
        )
      },
      {
        id: 'tcp-udp',
        title: 'TCP vs. UDP',
        content: (
          <>
            <p>Understanding the Transport Layer protocols is critical. TCP and UDP serve different purposes based on reliability requirements.</p>
            <table className="lesson-table">
              <thead>
                <tr><th>Feature</th><th>TCP</th><th>UDP</th></tr>
              </thead>
              <tbody>
                <tr><td>Connection</td><td>Connection-oriented (3-way handshake)</td><td>Connectionless</td></tr>
                <tr><td>Reliability</td><td>Guaranteed delivery with ACKs</td><td>Best-effort, no ACKs</td></tr>
                <tr><td>Ordering</td><td>Sequence numbers ensure order</td><td>No ordering guarantee</td></tr>
                <tr><td>Flow Control</td><td>Windowing mechanism</td><td>None</td></tr>
                <tr><td>Overhead</td><td>Higher (20-byte header)</td><td>Lower (8-byte header)</td></tr>
                <tr><td>Use Cases</td><td>HTTP, FTP, SSH, Email</td><td>DNS, DHCP, VoIP, Video</td></tr>
              </tbody>
            </table>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">//</span> <span className="cli-command">TCP Three-Way Handshake</span></span>
              <span className="cli-line"><span className="cli-prompt">Client →</span> <span className="cli-command">SYN        → Server</span></span>
              <span className="cli-line"><span className="cli-prompt">Client ←</span> <span className="cli-command">SYN-ACK    ← Server</span></span>
              <span className="cli-line"><span className="cli-prompt">Client →</span> <span className="cli-command">ACK        → Server</span></span>
            </div>
          </>
        )
      },
      {
        id: 'wireless',
        title: 'Wireless Fundamentals',
        content: (
          <>
            <p>Wireless networking has become a core topic on the CCNA. Understanding frequencies, standards, and architecture is essential.</p>
            <h4>Wi-Fi Frequencies</h4>
            <ul>
              <li><strong>2.4 GHz:</strong> Longer range, more interference (3 non-overlapping channels: 1, 6, 11).</li>
              <li><strong>5 GHz:</strong> Shorter range, less interference, more channels, higher throughput.</li>
              <li><strong>6 GHz (Wi-Fi 6E):</strong> Even more channels, very low interference.</li>
            </ul>
            <h4>Wireless Components</h4>
            <ul>
              <li><strong>Autonomous AP:</strong> Self-managed, standalone. Configuration done directly on the AP.</li>
              <li><strong>Lightweight AP:</strong> Centrally managed by a Wireless LAN Controller (WLC) using CAPWAP protocol.</li>
              <li><strong>WLC:</strong> Manages firmware, security policies, RF parameters, and roaming for all lightweight APs.</li>
            </ul>
          </>
        )
      },
      {
        id: 'management',
        title: 'Network Device Management',
        content: (
          <>
            <p>Managing Cisco devices requires familiarity with the command-line interface (CLI) and remote access methods.</p>
            <h4>Access Methods</h4>
            <ul>
              <li><strong>Console:</strong> Direct physical connection via RJ-45 or USB. Used for initial setup and recovery.</li>
              <li><strong>SSH (Secure Shell):</strong> Encrypted remote access. <em>Always preferred over Telnet.</em></li>
              <li><strong>Telnet:</strong> Unencrypted remote access. <em>Never use in production.</em></li>
            </ul>
            <h4>Essential CLI Navigation</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router&gt;</span> <span className="cli-command">enable</span></span>
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">configure terminal</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">hostname R1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">enable secret Cisco@123</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">line vty 0 4</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-line)#</span> <span className="cli-command">transport input ssh</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-line)#</span> <span className="cli-command">login local</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-line)#</span> <span className="cli-command">end</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">copy running-config startup-config</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Know the difference between <code>running-config</code> (active, in RAM) and <code>startup-config</code> (saved, in NVRAM). Changes are lost on reboot if not saved!
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "Which layer of the OSI model is responsible for logical addressing and routing?",
        options: ["Layer 2 — Data Link", "Layer 3 — Network", "Layer 4 — Transport", "Layer 7 — Application"],
        correct: 1
      },
      {
        question: "What is the default aging time for MAC address table entries on a Cisco switch?",
        options: ["60 seconds", "120 seconds", "300 seconds", "600 seconds"],
        correct: 2
      },
      {
        question: "Which cable type supports 10 Gbps at distances up to 100 meters?",
        options: ["Cat5e", "Cat6", "Cat6a", "Single-Mode Fiber"],
        correct: 2
      },
      {
        question: "What IPv6 prefix is used for Link-Local addresses?",
        options: ["2000::/3", "FC00::/7", "FE80::/10", "FF00::/8"],
        correct: 2
      },
      {
        question: "In a TCP three-way handshake, what is the correct sequence?",
        options: ["ACK → SYN → SYN-ACK", "SYN → ACK → SYN-ACK", "SYN → SYN-ACK → ACK", "SYN-ACK → SYN → ACK"],
        correct: 2
      }
    ]
  },

  'network-access': {
    title: 'Network Access',
    examWeight: '20%',
    sections: [
      {
        id: 'vlans',
        title: 'VLANs & Trunking',
        content: (
          <>
            <p>A <strong>VLAN (Virtual LAN)</strong> is a logical segmentation of a switch into multiple broadcast domains. VLANs allow you to group devices by function, not physical location, improving security, performance, and manageability.</p>
            <h4>🔹 Why VLANs?</h4>
            <ul>
              <li><strong>Broadcast Control:</strong> Without VLANs, a single broadcast frame reaches every device on the switch. VLANs contain broadcasts within their segment, reducing noise.</li>
              <li><strong>Security:</strong> Isolates sensitive departments (Finance, HR) from general users even if they share the same physical switch.</li>
              <li><strong>Flexibility:</strong> Users in different physical locations can be in the same VLAN.</li>
              <li><strong>Voice VLAN:</strong> Separates IP phone traffic from data traffic on the same port — critical for QoS. The phone gets VLAN 10, the PC behind it gets VLAN 20.</li>
            </ul>
            <h4>🔹 Configuring VLANs</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">configure terminal</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">vlan 10</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-vlan)#</span> <span className="cli-command">name SALES</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-vlan)#</span> <span className="cli-command">exit</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">vlan 20</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-vlan)#</span> <span className="cli-command">name VOICE</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">interface GigabitEthernet0/1</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport mode access</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport access vlan 10</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport voice vlan 20</span></span>
            </div>
            <h4>🔹 802.1Q Trunking</h4>
            <p>A <strong>trunk link</strong> carries traffic from multiple VLANs between switches using <strong>802.1Q tagging</strong>. Each frame gets a 4-byte 802.1Q header inserted with the VLAN ID (1–4094).</p>
            <ul>
              <li><strong>Native VLAN:</strong> Frames on the native VLAN cross the trunk <em>untagged</em>. Default is VLAN 1. <strong>Best practice: change the native VLAN</strong> to an unused VLAN to prevent VLAN hopping attacks.</li>
              <li><strong>Allowed VLANs:</strong> By default all VLANs are allowed on a trunk. Prune to only what is needed.</li>
              <li><strong>DTP (Dynamic Trunking Protocol):</strong> Cisco proprietary. Auto-negotiates trunking. Disable with <code>switchport nonegotiate</code> in production.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">interface GigabitEthernet0/24</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport mode trunk</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport trunk native vlan 999</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport trunk allowed vlan 10,20,30</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport nonegotiate</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show interfaces trunk</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Port  Mode  Encap  Status    Native vlan</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gi0/24 on  802.1q trunking  999</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Know the difference between <code>switchport mode access</code>, <code>switchport mode trunk</code>, <code>switchport mode dynamic desirable</code>, and <code>switchport mode dynamic auto</code>. Only <strong>desirable + desirable</strong> or <strong>desirable + auto</strong> form a trunk via DTP.
            </div>
          </>
        )
      },
      {
        id: 'discovery-etherchannel',
        title: 'CDP, LLDP & EtherChannel',
        content: (
          <>
            <p>Layer 2 discovery protocols and link aggregation are essential tools for enterprise network management and bandwidth optimization.</p>
            <h4>🔹 CDP — Cisco Discovery Protocol</h4>
            <p>CDP is a <strong>Cisco-proprietary</strong> Layer 2 protocol that advertises device information to directly connected Cisco neighbors. It operates independently of Layer 3 (no IP required).</p>
            <ul>
              <li>Sends hello packets every <strong>60 seconds</strong> (holdtime: 180 seconds)</li>
              <li>Advertises: Device ID, IP address, platform, port ID, capabilities, IOS version</li>
              <li>Enabled globally and per-interface by default on Cisco devices</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show cdp neighbors detail</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Device ID: R1.corp.local</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  IP address: 192.168.1.1</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  Platform: Cisco ISR4451, Capabilities: Router</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  Interface: Gi0/24, Port ID (outgoing): Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">no cdp run</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">no cdp enable</span></span>
            </div>
            <h4>🔹 LLDP — Link Layer Discovery Protocol</h4>
            <p>LLDP is the <strong>IEEE 802.1AB open standard</strong> equivalent of CDP. Works with any vendor (non-Cisco switches, Linux servers, IP phones). Disabled by default on Cisco devices.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">lldp run</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show lldp neighbors</span></span>
            </div>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>CDP</th><th>LLDP</th></tr></thead>
              <tbody>
                <tr><td>Standard</td><td>Cisco Proprietary</td><td>IEEE 802.1AB (Open)</td></tr>
                <tr><td>Default State</td><td>Enabled</td><td>Disabled</td></tr>
                <tr><td>Multi-vendor</td><td>No</td><td>Yes</td></tr>
                <tr><td>Hello Timer</td><td>60 sec</td><td>30 sec</td></tr>
              </tbody>
            </table>
            <h4>🔹 EtherChannel (Link Aggregation)</h4>
            <p>EtherChannel bundles 2–8 physical links into a single logical interface, multiplying bandwidth and providing link redundancy without STP blocking ports.</p>
            <ul>
              <li><strong>LACP (IEEE 802.3ad):</strong> Open standard. Modes: <code>active</code> (initiates negotiation) and <code>passive</code> (responds). Active+Active or Active+Passive forms channel.</li>
              <li><strong>PAgP (Cisco):</strong> Modes: <code>desirable</code> (initiates) and <code>auto</code> (responds). Desirable+Desirable or Desirable+Auto forms channel.</li>
              <li><strong>Static (On):</strong> No negotiation protocol. Both sides must be set to <code>on</code>. Risky — no detection of mismatches.</li>
              <li><strong>Load Balancing:</strong> Traffic distributed across member links based on src/dst MAC, IP, or port. Configure with <code>port-channel load-balance</code>.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">interface range GigabitEthernet0/1 - 2</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if-range)#</span> <span className="cli-command">channel-group 1 mode active</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">interface Port-channel 1</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport mode trunk</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show etherchannel summary</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Group Port-channel Protocol  Ports</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">1     Po1(SU)    LACP     Gi0/1(P) Gi0/2(P)</span></span>
            </div>
            <div className="warning-box">
              <strong>⚠ EtherChannel Requirement:</strong> All member interfaces must have identical configuration — same speed, duplex, VLAN, and trunk settings. Mismatched ports are suspended and the channel fails.
            </div>
          </>
        )
      },
      {
        id: 'stp',
        title: 'Spanning Tree Protocol (STP & RSTP)',
        content: (
          <>
            <p>STP prevents <strong>Layer 2 loops</strong> that would otherwise cause broadcast storms, MAC table instability, and duplicate frame delivery — completely crashing a network within seconds.</p>
            <h4>🔹 How STP Works (IEEE 802.1D)</h4>
            <ol>
              <li><strong>Root Bridge Election:</strong> The switch with the lowest Bridge ID (Priority + MAC) becomes Root Bridge. Default priority is 32768. All ports on Root Bridge are <em>Designated</em> (forwarding).</li>
              <li><strong>Root Port Selection:</strong> Each non-root switch selects one Root Port — the port with the lowest cost path to the Root Bridge.</li>
              <li><strong>Designated Port Selection:</strong> On each segment, the switch with the lowest path cost to the Root is the Designated Port (forwarding). The other port is Blocked.</li>
              <li><strong>Port States:</strong> Blocking → Listening (15s) → Learning (15s) → Forwarding. Total convergence: <strong>30–50 seconds</strong>.</li>
            </ol>
            <table className="lesson-table">
              <thead><tr><th>STP Version</th><th>Standard</th><th>Convergence</th><th>Notes</th></tr></thead>
              <tbody>
                <tr><td>STP</td><td>802.1D</td><td>30–50 sec</td><td>Original. Very slow convergence</td></tr>
                <tr><td>PVST+</td><td>Cisco</td><td>30–50 sec</td><td>Per-VLAN STP. Cisco default</td></tr>
                <tr><td>RSTP</td><td>802.1w</td><td>1–6 sec</td><td>Rapid convergence. Backwards compatible</td></tr>
                <tr><td>Rapid PVST+</td><td>Cisco</td><td>1–6 sec</td><td>Per-VLAN RSTP. Best practice</td></tr>
                <tr><td>MST</td><td>802.1s</td><td>1–6 sec</td><td>Multiple VLANs in one STP instance</td></tr>
              </tbody>
            </table>
            <h4>🔹 STP Tuning & Security</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">spanning-tree mode rapid-pvst</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">spanning-tree vlan 10 priority 0</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">interface GigabitEthernet0/1</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">spanning-tree portfast</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">spanning-tree bpduguard enable</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">spanning-tree portfast bpduguard default</span></span>
            </div>
            <ul>
              <li><strong>PortFast:</strong> Skips Listening/Learning states on edge ports (PCs, printers). Port goes directly to Forwarding — <em>only use on access ports, never on trunk ports.</em></li>
              <li><strong>BPDU Guard:</strong> If a BPDU is received on a PortFast port, the port is immediately shut down (err-disabled). Prevents rogue switches from affecting the STP topology.</li>
              <li><strong>Root Guard:</strong> Prevents a port from becoming a Root Port. Applied on ports facing downstream switches to protect Root Bridge placement.</li>
            </ul>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> RSTP introduces new port roles — <strong>Alternate Port</strong> (backup to Root Port) and <strong>Backup Port</strong> (backup on same segment). These pre-compute the failover path, enabling sub-second convergence.
            </div>
          </>
        )
      },
      {
        id: 'wireless',
        title: 'Wireless LAN Architecture (WLANs)',
        content: (
          <>
            <p>Wireless networking is a major growth area on the CCNA exam. You must understand both the physical components and how to configure a WLAN including SSIDs, security, and QoS.</p>
            <h4>🔹 Wireless Infrastructure Components</h4>
            <div className="info-grid">
              <div className="info-card">
                <h4>Access Point (AP)</h4>
                <p>Bridges wireless clients to the wired LAN. Two types: <strong>Autonomous</strong> (standalone, self-configured) and <strong>Lightweight</strong> (managed by WLC via CAPWAP).</p>
              </div>
              <div className="info-card">
                <h4>WLC (Wireless LAN Controller)</h4>
                <p>Central management for all lightweight APs. Handles roaming, RF management, firmware, security policies, and QoS. Can be hardware or virtual (vWLC).</p>
              </div>
              <div className="info-card">
                <h4>Cisco DNA Center</h4>
                <p>Next-gen SD-Access controller. Provides intent-based networking, AI-driven analytics, automated provisioning, and assurance for both wired and wireless.</p>
              </div>
            </div>
            <h4>🔹 AP Modes</h4>
            <table className="lesson-table">
              <thead><tr><th>AP Mode</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>Local</strong></td><td>Default. Serves clients and tunnels all traffic to WLC via CAPWAP</td></tr>
                <tr><td><strong>FlexConnect</strong></td><td>Locally switches traffic when WLC connection is lost (branch offices)</td></tr>
                <tr><td><strong>Monitor</strong></td><td>Passive scanning only — detects rogue APs and interference</td></tr>
                <tr><td><strong>Sniffer</strong></td><td>Captures 802.11 frames and sends to a packet analyzer (Wireshark)</td></tr>
                <tr><td><strong>Rogue Detector</strong></td><td>Monitors wired network for rogue AP MACs</td></tr>
                <tr><td><strong>Bridge / Mesh</strong></td><td>Point-to-point or mesh wireless bridging between buildings</td></tr>
              </tbody>
            </table>
            <h4>🔹 Wireless Security — WPA3</h4>
            <ul>
              <li><strong>WPA3-Personal:</strong> Uses SAE (Simultaneous Authentication of Equals) — replaces PSK. Provides forward secrecy. Resistant to offline dictionary attacks.</li>
              <li><strong>WPA3-Enterprise:</strong> Uses 192-bit encryption suite (CNSA). Requires 802.1X with RADIUS authentication.</li>
              <li><strong>OWE (Opportunistic Wireless Encryption):</strong> Encrypts open networks without a password. Protects against passive eavesdropping.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">// WLC GUI path to create WLAN:</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt">WLANs →</span> <span className="cli-command">Create New → Profile Name: CORP-WIFI</span></span>
              <span className="cli-line"><span className="cli-prompt">SSID:</span> <span className="cli-command">NetMaster-Corp</span></span>
              <span className="cli-line"><span className="cli-prompt">Security →</span> <span className="cli-command">Layer2: WPA3 + AES + 802.1X</span></span>
              <span className="cli-line"><span className="cli-prompt">QoS Profile:</span> <span className="cli-command">Platinum (for voice), Gold (video), Silver (data)</span></span>
            </div>
          </>
        )
      },
      {
        id: 'l2-security',
        title: 'Layer 2 Security — Port Security, DHCP Snooping & DAI',
        content: (
          <>
            <p>Layer 2 attacks are among the most dangerous in enterprise networks because they bypass traditional firewalls. These features harden the access layer against common attacks.</p>
            <h4>🔹 Port Security</h4>
            <p>Limits the number of MAC addresses allowed on a switch port. Prevents MAC flooding attacks (attackers flood the CAM table to force the switch into hub mode).</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport mode access</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport port-security</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport port-security maximum 2</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport port-security mac-address sticky</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">switchport port-security violation restrict</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show port-security interface Gi0/1</span></span>
            </div>
            <table className="lesson-table">
              <thead><tr><th>Violation Mode</th><th>Drop Frames?</th><th>Sends Syslog?</th><th>Increments Counter?</th><th>Shuts Port?</th></tr></thead>
              <tbody>
                <tr><td><strong>Protect</strong></td><td>Yes</td><td>No</td><td>No</td><td>No</td></tr>
                <tr><td><strong>Restrict</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>No</td></tr>
                <tr><td><strong>Shutdown</strong></td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes (err-disabled)</td></tr>
              </tbody>
            </table>
            <h4>🔹 DHCP Snooping</h4>
            <p>Prevents <strong>rogue DHCP servers</strong> from handing out false IP addresses, default gateways, or DNS servers to clients.</p>
            <ul>
              <li><strong>Trusted Ports:</strong> Uplinks to legitimate DHCP servers or routers. DHCP replies allowed.</li>
              <li><strong>Untrusted Ports (default):</strong> Client-facing access ports. DHCP replies are dropped. Only DHCP Discover and Request are allowed.</li>
              <li><strong>DHCP Snooping Binding Table:</strong> Records MAC, IP, VLAN, port, and lease time for every client. Used by DAI.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">ip dhcp snooping</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">ip dhcp snooping vlan 10,20</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">no ip dhcp snooping information option</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">ip dhcp snooping trust</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show ip dhcp snooping binding</span></span>
            </div>
            <h4>🔹 Dynamic ARP Inspection (DAI)</h4>
            <p>Prevents <strong>ARP poisoning / ARP spoofing</strong> attacks. An attacker sends gratuitous ARPs claiming to be the default gateway, intercepting all traffic (man-in-the-middle).</p>
            <ul>
              <li>DAI validates ARP packets against the DHCP snooping binding table.</li>
              <li>If the MAC-IP mapping in the ARP doesn't match the binding table, the packet is dropped.</li>
              <li>Trusted ports (uplinks) bypass DAI inspection.</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Switch(config)#</span> <span className="cli-command">ip arp inspection vlan 10,20</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch(config-if)#</span> <span className="cli-command">ip arp inspection trust</span></span>
              <span className="cli-line"><span className="cli-prompt">Switch#</span> <span className="cli-command">show ip arp inspection</span></span>
            </div>
            <div className="warning-box">
              <strong>⚠ Attack Chain:</strong> A typical Layer 2 attack starts with MAC flooding → forces switch into hub mode → attacker captures traffic → launches ARP spoofing → man-in-the-middle. Port Security + DHCP Snooping + DAI together break this entire chain.
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "Which 802.1Q field carries the VLAN ID in a tagged Ethernet frame?",
        options: ["EtherType field", "VLAN ID field in the 802.1Q tag", "Source MAC address", "CoS bits"],
        correct: 1
      },
      {
        question: "What happens when a PortFast-enabled port receives a BPDU with BPDU Guard configured?",
        options: ["The port ignores the BPDU", "STP recalculates the topology", "The port is placed into err-disabled state", "The port transitions to blocking state"],
        correct: 2
      },
      {
        question: "Which EtherChannel negotiation protocol is the IEEE open standard?",
        options: ["PAgP", "DTP", "LACP", "RSTP"],
        correct: 2
      },
      {
        question: "What is the purpose of DHCP Snooping?",
        options: ["Block all DHCP traffic", "Prevent rogue DHCP servers from assigning addresses", "Encrypt DHCP messages", "Rate-limit DHCP broadcasts"],
        correct: 1
      },
      {
        question: "Which port security violation mode drops frames and sends a syslog but does NOT shut down the port?",
        options: ["Protect", "Restrict", "Shutdown", "Err-disable"],
        correct: 1
      }
    ]
  },

  'ip-connectivity': {
    title: 'IP Connectivity',
    examWeight: '25%',
    sections: [
      {
        id: 'routing-table',
        title: 'Routing Table Components (3.1)',
        content: (
          <>
            <p>The <strong>routing table</strong> is the router's decision database. Every forwarding decision starts here. Mastering how to read it is fundamental to the CCNA exam.</p>
            <h4>🔹 Routing Table Codes</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show ip route</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Codes: L - local, C - connected, S - static</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">       O - OSPF, D - EIGRP, R - RIP, B - BGP</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gateway of last resort is 203.0.113.1 to network 0.0.0.0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">C    192.168.1.0/24 is directly connected, Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">L    192.168.1.1/32 is directly connected, Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">S    10.0.0.0/8 [1/0] via 192.168.1.2</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">O    172.16.0.0/16 [110/2] via 192.168.1.2, Gi0/0</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">S*   0.0.0.0/0 [1/0] via 203.0.113.1</span></span>
            </div>
            <h4>🔹 Reading Each Route Entry</h4>
            <p>Format: <code>Code  Network/Prefix [AD/Metric] via Next-Hop, Interface</code></p>
            <table className="lesson-table">
              <thead><tr><th>Field</th><th>Meaning</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td><strong>Code</strong></td><td>How the route was learned</td><td>C=Connected, S=Static, O=OSPF</td></tr>
                <tr><td><strong>Prefix/Mask</strong></td><td>Destination network</td><td>172.16.0.0/16</td></tr>
                <tr><td><strong>AD</strong></td><td>Administrative Distance — trustworthiness</td><td>[110/2] → AD=110</td></tr>
                <tr><td><strong>Metric</strong></td><td>Cost to reach destination</td><td>[110/2] → Metric=2</td></tr>
                <tr><td><strong>Next-Hop</strong></td><td>IP of next router</td><td>via 192.168.1.2</td></tr>
                <tr><td><strong>Interface</strong></td><td>Outgoing interface</td><td>GigabitEthernet0/0</td></tr>
              </tbody>
            </table>
            <h4>🔹 Administrative Distance (AD) — The Trust Scale</h4>
            <p>When a router learns the same network from multiple sources, <strong>AD determines which source wins</strong>. Lower AD = more trusted.</p>
            <table className="lesson-table">
              <thead><tr><th>Route Source</th><th>Default AD</th></tr></thead>
              <tbody>
                <tr><td>Directly Connected</td><td>0</td></tr>
                <tr><td>Static Route</td><td>1</td></tr>
                <tr><td>EIGRP (Internal)</td><td>90</td></tr>
                <tr><td>OSPF</td><td>110</td></tr>
                <tr><td>RIP</td><td>120</td></tr>
                <tr><td>EIGRP (External)</td><td>170</td></tr>
                <tr><td>Unknown / Unreachable</td><td>255 (never used)</td></tr>
              </tbody>
            </table>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Memorize AD values — they appear frequently. A floating static route uses a higher-than-normal AD (e.g., AD 5) so it only activates when the primary dynamic route disappears.
            </div>
          </>
        )
      },
      {
        id: 'forwarding',
        title: 'Forwarding Decisions (3.2)',
        content: (
          <>
            <p>When a packet arrives, the router applies a strict decision hierarchy to determine the exit path.</p>
            <h4>🔹 Longest Prefix Match (Most Specific Route)</h4>
            <p>The router selects the route with the <strong>longest matching prefix</strong> (most host bits masked). This is the primary decision rule — AD and metric are secondary.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">// Routing table has:</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">S  10.0.0.0/8     via 192.168.1.2   ← less specific</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">O  10.1.0.0/16    via 192.168.1.3   ← more specific</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">O  10.1.1.0/24    via 192.168.1.4   ← most specific</span></span>
              <span className="cli-line"><span className="cli-prompt">// Packet to 10.1.1.50 →</span> <span className="cli-command">uses 10.1.1.0/24 (longest match wins)</span></span>
            </div>
            <h4>🔹 Decision Hierarchy</h4>
            <ol>
              <li><strong>Longest Prefix Match</strong> — most specific route wins regardless of source</li>
              <li><strong>Administrative Distance</strong> — if same prefix from multiple sources, lowest AD wins</li>
              <li><strong>Metric</strong> — if same protocol has multiple paths, lowest metric wins (ECMP if equal)</li>
            </ol>
            <div className="warning-box">
              <strong>⚠ Common Mistake:</strong> Students assume static routes always beat OSPF. Wrong — <strong>longest prefix wins first</strong>. An OSPF /24 route beats a static /8 route when matching a destination in the /24.
            </div>
            <h4>🔹 Gateway of Last Resort</h4>
            <p>The default route (<code>0.0.0.0/0</code>) matches any packet with no more specific route — it is the "catch-all." Without a default route, unknown destinations are dropped with an ICMP Unreachable message sent to the source.</p>
          </>
        )
      },
      {
        id: 'static-routing',
        title: 'Static Routing (3.3)',
        content: (
          <>
            <p>Static routes are <strong>manually configured</strong> by an administrator. They offer predictability and security at the cost of scalability. Essential for small networks, stub sites, and default routes.</p>
            <h4>🔹 Types of Static Routes</h4>
            <table className="lesson-table">
              <thead><tr><th>Type</th><th>Purpose</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td><strong>Network Route</strong></td><td>Reach a specific subnet</td><td>ip route 10.0.0.0 255.0.0.0 192.168.1.2</td></tr>
                <tr><td><strong>Host Route</strong></td><td>Reach one specific host (/32)</td><td>ip route 10.1.1.1 255.255.255.255 Gi0/1</td></tr>
                <tr><td><strong>Default Route</strong></td><td>Catch-all for unknown destinations</td><td>ip route 0.0.0.0 0.0.0.0 203.0.113.1</td></tr>
                <tr><td><strong>Floating Static</strong></td><td>Backup route with higher AD</td><td>ip route 10.0.0.0 255.0.0.0 192.168.1.5 5</td></tr>
                <tr><td><strong>Summary Route</strong></td><td>Aggregate multiple networks</td><td>ip route 172.16.0.0 255.255.0.0 Gi0/2</td></tr>
              </tbody>
            </table>
            <h4>🔹 Configuring Static Routes</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ip route 10.0.0.0 255.255.255.0 192.168.1.2</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ip route 0.0.0.0 0.0.0.0 203.0.113.1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ip route 10.0.0.0 255.255.255.0 192.168.2.2 5</span></span>
              <span className="cli-line"><span className="cli-prompt">// IPv6 static routes:</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ipv6 route 2001:db8::/32 2001:db8::1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ipv6 route ::/0 GigabitEthernet0/1 fe80::1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show ip route static</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Floating Static Route:</strong> The number at the end sets a custom AD. <code>ip route 10.0.0.0 255.0.0.0 192.168.2.2 5</code> — AD of 5 means it only installs if no other route to 10.0.0.0 exists with AD lower than 5. Perfect for backup WAN links.
            </div>
          </>
        )
      },
      {
        id: 'ospf',
        title: 'OSPFv2 — Single Area (3.4)',
        content: (
          <>
            <p><strong>OSPF (Open Shortest Path First)</strong> is a Link State routing protocol. Every router builds a complete map of the network (LSDB) and runs Dijkstra's SPF algorithm to find the shortest path to every destination. AD = 110. Metric = Cost (based on bandwidth).</p>
            <h4>🔹 OSPF Key Concepts</h4>
            <ul>
              <li><strong>Router ID (RID):</strong> 32-bit ID that uniquely identifies a router in OSPF. Selected by: highest loopback IP → highest active interface IP → manually configured (preferred).</li>
              <li><strong>Neighbor Adjacency:</strong> OSPF routers must become neighbors before exchanging routes. They exchange Hello packets on multicast 224.0.0.5.</li>
              <li><strong>Hello/Dead Timers:</strong> Default 10s Hello / 40s Dead on broadcast networks. Must match for adjacency to form.</li>
              <li><strong>Area 0 (Backbone):</strong> All OSPF routers in a single-area deployment belong to Area 0.</li>
              <li><strong>Cost Calculation:</strong> Cost = Reference Bandwidth / Interface Bandwidth. Default reference = 100 Mbps. A GigabitEthernet link has cost 1 — change reference to 1000 or 10000 for modern networks.</li>
            </ul>
            <h4>🔹 DR/BDR Election (Broadcast Networks)</h4>
            <p>On multi-access broadcast segments (Ethernet), OSPF elects a <strong>Designated Router (DR)</strong> and <strong>Backup DR (BDR)</strong> to reduce LSA flooding.</p>
            <ul>
              <li>Highest OSPF priority wins (default 1, range 0–255). Priority 0 = never elected.</li>
              <li>Tie-break: highest Router ID wins.</li>
              <li>Election is non-preemptive — existing DR/BDR stays until it fails.</li>
              <li>Point-to-point links (serial, tunnel) — no DR/BDR elected.</li>
            </ul>
            <h4>🔹 Configuring Single-Area OSPFv2</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">router ospf 1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-router)#</span> <span className="cli-command">router-id 1.1.1.1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-router)#</span> <span className="cli-command">network 192.168.1.0 0.0.0.255 area 0</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-router)#</span> <span className="cli-command">network 10.0.0.0 0.0.0.3 area 0</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-router)#</span> <span className="cli-command">passive-interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-router)#</span> <span className="cli-command">auto-cost reference-bandwidth 1000</span></span>
              <span className="cli-line"><span className="cli-prompt">// Per-interface method (preferred):</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">ip ospf 1 area 0</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">ip ospf priority 255</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show ip ospf neighbor</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show ip ospf interface brief</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show ip route ospf</span></span>
            </div>
            <table className="lesson-table">
              <thead><tr><th>OSPF State</th><th>Meaning</th></tr></thead>
              <tbody>
                <tr><td><strong>Down</strong></td><td>No Hellos received</td></tr>
                <tr><td><strong>Init</strong></td><td>Hello received but own RID not in Hello</td></tr>
                <tr><td><strong>2-Way</strong></td><td>Bidirectional communication. DR/BDR election here</td></tr>
                <tr><td><strong>ExStart</strong></td><td>Master/Slave election for DBD exchange</td></tr>
                <tr><td><strong>Exchange</strong></td><td>Exchanging DBD (database description) packets</td></tr>
                <tr><td><strong>Loading</strong></td><td>Requesting missing LSAs via LSR/LSU</td></tr>
                <tr><td><strong>Full</strong></td><td>✅ LSDB synchronized. Routes installed</td></tr>
              </tbody>
            </table>
            <div className="warning-box">
              <strong>⚠ Common OSPF Failure:</strong> Neighbors stuck in <strong>2-Way</strong> or <strong>ExStart</strong> usually indicates mismatched Hello/Dead timers, MTU mismatch, or duplicate Router IDs.
            </div>
          </>
        )
      },
      {
        id: 'fhrp',
        title: 'First Hop Redundancy Protocols — HSRP (3.5)',
        content: (
          <>
            <p>If a host's default gateway router fails, the host loses internet access. <strong>FHRPs solve this</strong> by creating a virtual gateway IP shared between two routers — clients never know if the active router changes.</p>
            <h4>🔹 HSRP — Hot Standby Router Protocol (Cisco)</h4>
            <ul>
              <li><strong>Virtual IP:</strong> A shared IP address that acts as the default gateway for hosts. Never physically assigned to one router.</li>
              <li><strong>Active Router:</strong> Forwards traffic for the virtual IP. Responds to ARP requests for the virtual IP with the virtual MAC (0000.0c07.acXX where XX = HSRP group).</li>
              <li><strong>Standby Router:</strong> Monitors the Active router. Takes over immediately if Active fails (listens for Hello messages every 3 seconds, holdtime 10 seconds).</li>
              <li><strong>Election:</strong> Highest priority (default 100) wins. Tie-break: highest interface IP.</li>
              <li><strong>Preemption:</strong> Disabled by default. Enable with <code>standby preempt</code> so the higher-priority router reclaims Active role after recovery.</li>
              <li><strong>Versions:</strong> HSRPv1 (IPv4 only, group 0–255) and HSRPv2 (IPv4/IPv6, group 0–4095, different multicast).</li>
            </ul>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">// Active Router (R1) — higher priority</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">standby version 2</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">standby 1 ip 192.168.1.254</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">standby 1 priority 150</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-if)#</span> <span className="cli-command">standby 1 preempt</span></span>
              <span className="cli-line"><span className="cli-prompt">// Standby Router (R2) — default priority</span> <span className="cli-command"></span></span>
              <span className="cli-line"><span className="cli-prompt">R2(config-if)#</span> <span className="cli-command">standby version 2</span></span>
              <span className="cli-line"><span className="cli-prompt">R2(config-if)#</span> <span className="cli-command">standby 1 ip 192.168.1.254</span></span>
              <span className="cli-line"><span className="cli-prompt">R2(config-if)#</span> <span className="cli-command">standby 1 priority 100</span></span>
              <span className="cli-line"><span className="cli-prompt">R1#</span> <span className="cli-command">show standby brief</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Interface  Grp  Pri  P  State   Active   Standby    VIP</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Gi0/0       1   150  P  Active  local    192.168.1.2  192.168.1.254</span></span>
            </div>
            <table className="lesson-table">
              <thead><tr><th>Protocol</th><th>Standard</th><th>Load Balance</th><th>IPv6?</th></tr></thead>
              <tbody>
                <tr><td><strong>HSRP</strong></td><td>Cisco Proprietary</td><td>Multiple groups</td><td>HSRPv2 only</td></tr>
                <tr><td><strong>VRRP</strong></td><td>IEEE 802.11 (Open)</td><td>Multiple groups</td><td>Yes (VRRPv3)</td></tr>
                <tr><td><strong>GLBP</strong></td><td>Cisco Proprietary</td><td>Built-in per-host</td><td>No</td></tr>
              </tbody>
            </table>
            <div className="tip-box">
              <strong>💡 GLBP Advantage:</strong> Unlike HSRP/VRRP where only one router forwards all traffic, GLBP distributes traffic across multiple routers using different virtual MAC addresses per AVF (Active Virtual Forwarder). True active-active load balancing.
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "A router has two routes to 10.0.0.0/8: one via OSPF (AD 110) and one static (AD 1). Which is installed in the routing table?",
        options: ["OSPF route — lower metric", "Static route — lower AD", "Both are installed", "Neither — they conflict"],
        correct: 1
      },
      {
        question: "A packet destined for 10.1.1.50. Routes: 10.0.0.0/8 (S), 10.1.0.0/16 (O), 10.1.1.0/24 (O). Which route is used?",
        options: ["10.0.0.0/8 — static wins", "10.1.0.0/16 — OSPF preferred", "10.1.1.0/24 — longest prefix match", "None — ambiguous"],
        correct: 2
      },
      {
        question: "What OSPF neighbor state indicates full LSA synchronization?",
        options: ["2-Way", "Exchange", "Loading", "Full"],
        correct: 3
      },
      {
        question: "What is the default OSPF Administrative Distance?",
        options: ["90", "100", "110", "120"],
        correct: 2
      },
      {
        question: "In HSRP, which router responds to ARP requests for the virtual IP?",
        options: ["Both Active and Standby", "Standby router only", "Active router only", "Whichever has the highest IP"],
        correct: 2
      }
    ]
  },

  'ip-services': {
    title: 'IP Services',
    examWeight: '10%',
    sections: [
      {
        id: 'nat',
        title: 'Network Address Translation (NAT)',
        content: (
          <>
            <p><strong>NAT (Network Address Translation)</strong> allows private IP networks that use unregistered IP addresses to connect to the Internet. NAT operates on a router, usually connecting two networks together, and translates the private (not globally unique) addresses in the internal network into legal addresses, before packets are forwarded to another network.</p>
            
            <h4>🔹 Inside vs Outside</h4>
            <ul>
              <li><strong>Inside Local:</strong> The private IP address assigned to a host on the inside network (e.g., 192.168.1.50).</li>
              <li><strong>Inside Global:</strong> The public IP address that the outside world sees (e.g., 203.0.113.5).</li>
              <li><strong>Outside Local / Outside Global:</strong> The IP address of the external destination (usually they are the same).</li>
            </ul>

            <h4>🔹 Types of NAT</h4>
            <div className="info-grid">
              <div className="info-card">
                <h4>Static NAT</h4>
                <p>Maps a single private IP address to a single public IP address (1-to-1). Often used for internal servers (like a web server) that need to be accessible from the outside.</p>
              </div>
              <div className="info-card">
                <h4>Dynamic NAT</h4>
                <p>Maps private IP addresses to public addresses from a predefined pool. If the pool is exhausted, new connections are dropped.</p>
              </div>
              <div className="info-card">
                <h4>PAT (NAT Overload)</h4>
                <p>Port Address Translation. Maps multiple private IP addresses to a single public IP address using different source port numbers. Most common deployment in homes and enterprises.</p>
              </div>
            </div>

            <h4>🔹 Configuring Static NAT</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip nat inside</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">interface GigabitEthernet0/1</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip nat outside</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip nat inside source static 192.168.1.100 203.0.113.5</span></span>
            </div>

            <h4>🔹 Configuring PAT (NAT Overload)</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">access-list 1 permit 192.168.1.0 0.0.0.255</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip nat inside source list 1 interface GigabitEthernet0/1 overload</span></span>
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">show ip nat translations</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">Pro Inside global      Inside local       Outside local      Outside global</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">tcp 203.0.113.1:51234  192.168.1.10:80    198.51.100.1:80    198.51.100.1:80</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Remember that for PAT to work, the keyword <code>overload</code> is strictly required. Without it, the router will perform Dynamic NAT using the interface IP, allowing only one host to translate at a time.
            </div>
          </>
        )
      },
      {
        id: 'dns-dhcp',
        title: 'Domain Name System (DNS) & Dynamic Host Configuration Protocol (DHCP)',
        content: (
          <>
            <p><strong>DNS and DHCP</strong> are essential IP services for host usability.</p>
            
            <h4>🔹 DNS (Domain Name System)</h4>
            <p>Translates human-readable hostnames (www.cisco.com) into IP addresses (104.94.234.34). Operates on UDP port 53 for standard queries, and TCP port 53 for zone transfers.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip domain-lookup</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip name-server 8.8.8.8 8.8.4.4</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip domain-name mycompany.local</span></span>
            </div>

            <h4>🔹 DHCP (Dynamic Host Configuration Protocol)</h4>
            <p>DHCP dynamically assigns IP addresses and network parameters to clients. It follows the <strong>DORA</strong> process (Discover, Offer, Request, Acknowledge) via UDP ports 67 (Server) and 68 (Client).</p>
            
            <h4>🔹 Configuring a Cisco IOS DHCP Server</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip dhcp excluded-address 192.168.1.1 192.168.1.10</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip dhcp pool LAN_POOL</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(dhcp-config)#</span> <span className="cli-command">network 192.168.1.0 255.255.255.0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(dhcp-config)#</span> <span className="cli-command">default-router 192.168.1.1</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(dhcp-config)#</span> <span className="cli-command">dns-server 8.8.8.8</span></span>
            </div>

            <h4>🔹 DHCP Relay Agent</h4>
            <p>Since DHCP Discover messages are Layer 2 broadcasts, they do not cross routers. If a DHCP server is on a different subnet, the router must be configured as a DHCP relay agent using <code>ip helper-address</code>.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip helper-address 10.1.1.100</span></span>
            </div>
          </>
        )
      },
      {
        id: 'ntp',
        title: 'Network Time Protocol (NTP)',
        content: (
          <>
            <p><strong>NTP</strong> is used to synchronize the clocks of computer systems and network devices over packet-switched, variable-latency data networks. Operates on UDP port 123.</p>
            
            <h4>🔹 NTP Stratum Levels</h4>
            <p>NTP uses a hierarchical system of clock sources called stratums.</p>
            <table className="lesson-table">
              <thead><tr><th>Stratum</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>Stratum 0</strong></td><td>High-precision timekeeping devices like atomic clocks or GPS clocks. Cannot be connected to via network.</td></tr>
                <tr><td><strong>Stratum 1</strong></td><td>Servers directly connected to a Stratum 0 device. These are the primary time servers.</td></tr>
                <tr><td><strong>Stratum 2 to 15</strong></td><td>Devices that sync their time from the preceding stratum level.</td></tr>
                <tr><td><strong>Stratum 16</strong></td><td>Indicates a device is unsynchronized.</td></tr>
              </tbody>
            </table>

            <h4>🔹 NTP Configuration</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ntp server 192.168.10.10</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ntp master 3</span> <span className="cli-prompt">// Allows router to act as a server</span></span>
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">show ntp status</span></span>
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">show ntp associations</span></span>
            </div>
            <div className="warning-box">
              <strong>⚠ Troubleshooting:</strong> Accurate time is not just for convenience—if device times are heavily mismatched, digital certificates will fail validation, logging data becomes impossible to correlate, and time-based ACLs will malfunction.
            </div>
          </>
        )
      },
      {
        id: 'snmp',
        title: 'Simple Network Management Protocol (SNMP)',
        content: (
          <>
            <p><strong>SNMP</strong> is an application-layer protocol for managing and monitoring network devices. It utilizes an SNMP Manager (NMS) and SNMP Agents (running on devices).</p>
            
            <h4>🔹 SNMP Components</h4>
            <ul>
              <li><strong>SNMP Manager:</strong> The monitoring system (like SolarWinds, PRTG) that polls devices.</li>
              <li><strong>SNMP Agent:</strong> Software running on the router/switch that responds to polls.</li>
              <li><strong>MIB (Management Information Base):</strong> A database on the agent holding variables (OIDs) that the manager can query.</li>
              <li><strong>Traps/Informs:</strong> Unsolicited messages sent by the agent to the manager when a specific event occurs. Informs are acknowledged; Traps are not.</li>
            </ul>

            <h4>🔹 SNMP Versions</h4>
            <table className="lesson-table">
              <thead><tr><th>Version</th><th>Security</th><th>Features</th></tr></thead>
              <tbody>
                <tr><td><strong>SNMPv1</strong></td><td>Low</td><td>Plaintext community strings. No bulk retrieval.</td></tr>
                <tr><td><strong>SNMPv2c</strong></td><td>Low</td><td>Plaintext community strings. Adds GetBulk requests.</td></tr>
                <tr><td><strong>SNMPv3</strong></td><td>High</td><td>Provides authentication (MD5/SHA) and encryption (DES/AES).</td></tr>
              </tbody>
            </table>

            <h4>🔹 SNMPv3 Configuration</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">snmp-server group ADMIN-GROUP v3 priv</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">snmp-server user admin ADMIN-GROUP v3 auth sha MyAuthPass priv aes 128 MyPrivPass</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> Remember the SNMPv3 security levels: <code>noAuthNoPriv</code> (no auth, no encryption), <code>authNoPriv</code> (auth, no encryption), and <code>authPriv</code> (both auth and encryption).
            </div>
          </>
        )
      },
      {
        id: 'syslog',
        title: 'Syslog',
        content: (
          <>
            <p><strong>Syslog</strong> is a standard for message logging. Devices can send event messages to a central Syslog server (UDP port 514) for long-term retention and analysis.</p>
            
            <h4>🔹 Syslog Severity Levels</h4>
            <p>Every syslog message is assigned a severity level from 0 (most severe) to 7 (least severe). Memorizing this list is crucial.</p>
            <table className="lesson-table">
              <thead><tr><th>Level</th><th>Name</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>0</strong></td><td>Emergency</td><td>System is unusable (e.g., severe hardware failure)</td></tr>
                <tr><td><strong>1</strong></td><td>Alert</td><td>Immediate action needed</td></tr>
                <tr><td><strong>2</strong></td><td>Critical</td><td>Critical conditions (e.g., memory allocation failed)</td></tr>
                <tr><td><strong>3</strong></td><td>Error</td><td>Error conditions (e.g., interface down)</td></tr>
                <tr><td><strong>4</strong></td><td>Warning</td><td>Warning conditions</td></tr>
                <tr><td><strong>5</strong></td><td>Notification</td><td>Normal but significant conditions (e.g., protocol up/down)</td></tr>
                <tr><td><strong>6</strong></td><td>Informational</td><td>Informational messages</td></tr>
                <tr><td><strong>7</strong></td><td>Debugging</td><td>Highly detailed debugging output</td></tr>
              </tbody>
            </table>

            <h4>🔹 Syslog Configuration</h4>
            <p>When you set a logging level, the router sends messages of that level <strong>and all lower numbers</strong>. Setting the level to 4 (Warning) sends levels 0, 1, 2, 3, and 4.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">logging host 10.1.1.50</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">logging trap warning</span> <span className="cli-prompt">// Sends levels 0-4 to server</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">service timestamps log datetime msec</span></span>
            </div>
          </>
        )
      },
      {
        id: 'qos',
        title: 'Quality of Service (QoS) Basics',
        content: (
          <>
            <p><strong>QoS</strong> allows a network to prioritize certain traffic during times of congestion. It is essential for delay-sensitive applications like Voice over IP (VoIP) and Video.</p>
            
            <h4>🔹 QoS Concepts</h4>
            <ul>
              <li><strong>Classification:</strong> Identifying and sorting traffic into different categories (e.g., matching via ACL or NBAR).</li>
              <li><strong>Marking:</strong> Altering the packet header (DSCP in IPv4/IPv6, CoS in 802.1Q) so downstream devices know its priority.</li>
              <li><strong>Congestion Management (Queuing):</strong> Determining the order in which packets are transmitted. Methods include CBWFQ and LLQ (Low Latency Queuing for voice).</li>
              <li><strong>Policing vs Shaping:</strong> Both limit traffic rates. <em>Policing</em> drops or remarks excess traffic immediately. <em>Shaping</em> buffers excess traffic, smoothing out bursts.</li>
            </ul>

            <h4>🔹 DiffServ and DSCP Values</h4>
            <p>The Differentiated Services Code Point (DSCP) is a 6-bit value in the IP header used for QoS marking.</p>
            <table className="lesson-table">
              <thead><tr><th>Traffic Type</th><th>Standard DSCP Value</th><th>Per-Hop Behavior (PHB)</th></tr></thead>
              <tbody>
                <tr><td><strong>Voice</strong></td><td>46</td><td>Expedited Forwarding (EF)</td></tr>
                <tr><td><strong>Interactive Video</strong></td><td>34</td><td>Assured Forwarding (AF41)</td></tr>
                <tr><td><strong>Signaling</strong></td><td>24</td><td>Class Selector 3 (CS3)</td></tr>
                <tr><td><strong>Best Effort</strong></td><td>0</td><td>Default / Best Effort (BE)</td></tr>
              </tbody>
            </table>
          </>
        )
      },
      {
        id: 'device-mgmt',
        title: 'Device Management & Miscellaneous Services',
        content: (
          <>
            <p>Securely managing Cisco devices and verifying performance.</p>
            
            <h4>🔹 Secure Shell (SSH)</h4>
            <p>SSH provides a secure, encrypted CLI connection, replacing the plaintext Telnet. It requires a hostname, a domain name, and RSA crypto keys.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">hostname R1</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">ip domain-name mydomain.com</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">crypto key generate rsa modulus 2048</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">username admin privilege 15 secret MyPass123</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config)#</span> <span className="cli-command">line vty 0 4</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-line)#</span> <span className="cli-command">login local</span></span>
              <span className="cli-line"><span className="cli-prompt">R1(config-line)#</span> <span className="cli-command">transport input ssh</span></span>
            </div>

            <h4>🔹 File Management (FTP & TFTP)</h4>
            <p>Used for backing up configurations and upgrading IOS images. TFTP (Trivial FTP) uses UDP port 69 and has no authentication. FTP uses TCP ports 20/21 and requires authentication.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">copy running-config tftp:</span></span>
              <span className="cli-line"><span className="cli-prompt">Router#</span> <span className="cli-command">copy tftp: flash:</span></span>
            </div>

            <h4>🔹 IP SLA (Service Level Agreement)</h4>
            <p>IP SLA generates synthetic traffic to measure network performance (jitter, latency, packet loss) in real-time. It can be tied to a static route using tracking to create highly responsive failover mechanisms.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip sla 1</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-ip-sla)#</span> <span className="cli-command">icmp-echo 8.8.8.8 source-interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-ip-sla-echo)#</span> <span className="cli-command">frequency 10</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip sla schedule 1 life forever start-time now</span></span>
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "Which type of NAT requires the 'overload' keyword and maps multiple private IPs to a single public IP?",
        options: ["Static NAT", "Dynamic NAT", "PAT", "Source NAT"],
        correct: 2
      },
      {
        question: "A DHCP client needs an IP address but the DHCP server is on a different subnet. What command is configured on the router to forward the request?",
        options: ["ip dhcp pool", "ip helper-address", "ip forward-protocol", "ip name-server"],
        correct: 1
      },
      {
        question: "What is the Syslog severity level for 'Critical' messages?",
        options: ["0", "1", "2", "3"],
        correct: 2
      },
      {
        question: "Which SNMP version introduces robust authentication (MD5/SHA) and encryption (DES/AES)?",
        options: ["SNMPv1", "SNMPv2", "SNMPv2c", "SNMPv3"],
        correct: 3
      },
      {
        question: "What is the standard DSCP value used to mark Voice traffic for Expedited Forwarding (EF)?",
        options: ["0", "24", "34", "46"],
        correct: 3
      }
    ]
  },

  'security-fundamentals': {
    title: 'Security Fundamentals',
    examWeight: '15%',
    sections: [
      {
        id: 'key-concepts',
        title: 'Key Security Concepts (Threats, Vulnerabilities, Mitigation)',
        content: (
          <>
            <p><strong>Security</strong> is a layered approach designed to protect the <strong>CIA Triad</strong>: Confidentiality (encryption), Integrity (hashing), and Availability (redundancy/QoS).</p>
            
            <h4>🔹 Common Security Terms</h4>
            <ul>
              <li><strong>Vulnerability:</strong> A weakness in a system or its design (e.g., a bug in IOS, open unencrypted ports).</li>
              <li><strong>Exploit:</strong> The mechanism or script used to take advantage of a vulnerability.</li>
              <li><strong>Threat:</strong> The potential danger to an asset (e.g., a hacker, malware, or natural disaster).</li>
              <li><strong>Mitigation:</strong> The countermeasure taken to reduce or eliminate the risk (e.g., patching, firewalls).</li>
            </ul>

            <h4>🔹 Common Attack Types</h4>
            <div className="info-grid">
              <div className="info-card">
                <h4>Denial of Service (DoS)</h4>
                <p>Overwhelming a system with traffic so it cannot serve legitimate users. DDoS uses a botnet of multiple distributed devices to launch the attack.</p>
              </div>
              <div className="info-card">
                <h4>Man-in-the-Middle (MitM)</h4>
                <p>Attacker intercepts traffic between two hosts. Common in Layer 2 (ARP spoofing). Prevented by DAI and strong encryption (HTTPS/SSH).</p>
              </div>
              <div className="info-card">
                <h4>Social Engineering</h4>
                <p>Manipulating human psychology to bypass security. Examples include Phishing (fraudulent emails) and Tailgating (following someone through a secure door).</p>
              </div>
            </div>
          </>
        )
      },
      {
        id: 'device-access',
        title: 'Device Access Control & AAA',
        content: (
          <>
            <p>Securing who can log into network devices is the first line of defense. <strong>AAA (Authentication, Authorization, and Accounting)</strong> provides a scalable framework for this.</p>
            
            <h4>🔹 Local Authentication vs AAA</h4>
            <ul>
              <li><strong>Local:</strong> Usernames and passwords stored directly on the router. Does not scale well for hundreds of devices.</li>
              <li><strong>AAA Server:</strong> Centralized server (like Cisco ISE) handles all login requests. If an admin leaves the company, their account is disabled in one place.</li>
            </ul>

            <h4>🔹 RADIUS vs TACACS+</h4>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>RADIUS</th><th>TACACS+</th></tr></thead>
              <tbody>
                <tr><td><strong>Standard</strong></td><td>Open Standard (IETF)</td><td>Cisco Proprietary</td></tr>
                <tr><td><strong>Protocol</strong></td><td>UDP (Ports 1812, 1813)</td><td>TCP (Port 49)</td></tr>
                <tr><td><strong>Encryption</strong></td><td>Only encrypts the password</td><td>Encrypts the entire payload</td></tr>
                <tr><td><strong>Auth & Authz</strong></td><td>Authentication and Authorization are combined</td><td>Strictly separates Auth, Authz, and Acct</td></tr>
                <tr><td><strong>Use Case</strong></td><td>Network access (802.1X, VPN users)</td><td>Device administration (CLI access)</td></tr>
              </tbody>
            </table>

            <h4>🔹 Configuring Local Authentication</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">enable secret MyStrongPass!</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">username admin privilege 15 secret AdminPass123</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">line vty 0 4</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-line)#</span> <span className="cli-command">login local</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> The command <code>enable password</code> stores the password in plaintext (Type 0) and should never be used. Always use <code>enable secret</code>, which uses strong hashing (Type 5/8/9). To obscure plaintext passwords in the config file, use <code>service password-encryption</code> (Type 7).
            </div>
          </>
        )
      },
      {
        id: 'acls',
        title: 'Access Control Lists (ACLs)',
        content: (
          <>
            <p><strong>ACLs</strong> are ordered lists of permit/deny statements applied to an interface to filter traffic. They operate sequentially from top to bottom and stop at the first match.</p>
            
            <h4>🔹 Standard vs Extended ACLs</h4>
            <table className="lesson-table">
              <thead><tr><th>Type</th><th>Number Range</th><th>Filters Based On</th><th>Placement Rule</th></tr></thead>
              <tbody>
                <tr><td><strong>Standard</strong></td><td>1-99, 1300-1999</td><td>Source IP only</td><td>As close to the <strong>destination</strong> as possible</td></tr>
                <tr><td><strong>Extended</strong></td><td>100-199, 2000-2699</td><td>Source IP, Destination IP, Protocol, Port</td><td>As close to the <strong>source</strong> as possible</td></tr>
              </tbody>
            </table>

            <h4>🔹 Wildcard Masks</h4>
            <p>ACLs use wildcard masks (inverse masks) to define IP ranges. A <code>0</code> means "match exactly", a <code>255</code> means "ignore".</p>
            <ul>
              <li><strong>Match a single host:</strong> <code>192.168.1.5 0.0.0.0</code> (or use the keyword <code>host 192.168.1.5</code>)</li>
              <li><strong>Match an entire /24 subnet:</strong> <code>192.168.1.0 0.0.0.255</code></li>
              <li><strong>Match any IP:</strong> <code>0.0.0.0 255.255.255.255</code> (or use the keyword <code>any</code>)</li>
            </ul>

            <h4>🔹 Configuring an Extended ACL</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">ip access-list extended BLOCK-WEB</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-ext-nacl)#</span> <span className="cli-command">deny tcp 192.168.1.0 0.0.0.255 host 203.0.113.10 eq 80</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-ext-nacl)#</span> <span className="cli-command">permit ip any any</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-ext-nacl)#</span> <span className="cli-command">exit</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip access-group BLOCK-WEB in</span></span>
            </div>
            <div className="warning-box">
              <strong>⚠ Implicit Deny:</strong> Every ACL ends with an invisible <code>deny ip any any</code>. If you create an ACL with only deny statements, it will drop ALL traffic. You must explicitly permit traffic.
            </div>
          </>
        )
      },
      {
        id: 'vpns',
        title: 'Virtual Private Networks (VPNs) & IPsec',
        content: (
          <>
            <p><strong>VPNs</strong> create secure, encrypted tunnels across untrusted networks (like the Internet).</p>
            
            <h4>🔹 VPN Topologies</h4>
            <ul>
              <li><strong>Site-to-Site VPN:</strong> Connects entire branch offices together. The routers at each end handle encryption transparently; the end users don't know they are using a VPN. Usually implemented using IPsec.</li>
              <li><strong>Remote Access VPN:</strong> Connects individual remote workers (laptops, phones) to the corporate network. Requires VPN client software (like Cisco AnyConnect). Usually implemented using SSL/TLS or IPsec (IKEv2).</li>
            </ul>

            <h4>🔹 IPsec Framework</h4>
            <p>IPsec is a suite of protocols providing confidentiality, integrity, and authentication.</p>
            <table className="lesson-table">
              <thead><tr><th>Security Function</th><th>IPsec Protocol/Algorithm</th></tr></thead>
              <tbody>
                <tr><td><strong>Confidentiality (Encryption)</strong></td><td>AES, 3DES (legacy)</td></tr>
                <tr><td><strong>Integrity (Hashing)</strong></td><td>SHA-256, SHA-1 (legacy), MD5 (legacy)</td></tr>
                <tr><td><strong>Authentication</strong></td><td>Pre-Shared Keys (PSK), RSA Digital Certificates</td></tr>
                <tr><td><strong>Key Exchange</strong></td><td>Diffie-Hellman (DH)</td></tr>
                <tr><td><strong>Encapsulation</strong></td><td>ESP (Encapsulating Security Payload - Protocol 50)</td></tr>
              </tbody>
            </table>
          </>
        )
      },
      {
        id: 'program-elements',
        title: 'Security Program Elements',
        content: (
          <>
            <p>Technical controls are useless if humans bypass them. A security program governs the human and physical elements of network security.</p>
            
            <h4>🔹 Key Elements</h4>
            <ul>
              <li><strong>Security Awareness Training:</strong> Training employees to recognize Phishing, social engineering, and proper password hygiene. The weakest link is always the human.</li>
              <li><strong>Physical Security:</strong> Securing the physical hardware. Examples include biometric locks on server rooms, mantraps, security cameras, and disabling unused switch ports in public areas.</li>
              <li><strong>Principle of Least Privilege:</strong> Giving users and administrators exactly the minimum level of access required to do their job, and nothing more.</li>
              <li><strong>Multi-Factor Authentication (MFA):</strong> Requiring two or more forms of verification. Something you know (password), something you have (hardware token/phone app), something you are (biometrics).</li>
            </ul>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "Which AAA protocol encrypts the entire payload and is primarily used for device administration?",
        options: ["RADIUS", "TACACS+", "802.1X", "IPsec"],
        correct: 1
      },
      {
        question: "What is the wildcard mask to exactly match the /24 subnet 10.1.1.0?",
        options: ["255.255.255.0", "0.0.0.0", "0.0.0.255", "255.0.0.0"],
        correct: 2
      },
      {
        question: "Where should an Extended ACL be placed?",
        options: ["As close to the source as possible", "As close to the destination as possible", "Directly on the Internet edge router", "It doesn't matter"],
        correct: 0
      },
      {
        question: "Which IPsec protocol provides data confidentiality (encryption)?",
        options: ["Diffie-Hellman", "SHA-256", "ESP (Encapsulating Security Payload)", "AH (Authentication Header)"],
        correct: 2
      },
      {
        question: "What is the purpose of the invisible 'Implicit Deny' at the end of an ACL?",
        options: ["It denies traffic that matches the previous statements", "It allows all traffic that wasn't explicitly denied", "It drops all traffic that does not match any 'permit' statement", "It prevents DoS attacks automatically"],
        correct: 2
      }
    ]
  },

  'automation-programmability': {
    title: 'Automation and Programmability',
    examWeight: '10%',
    sections: [
      {
        id: 'traditional-vs-sdn',
        title: 'Traditional Networks vs. Controller-Based Networking (SDN)',
        content: (
          <>
            <p>Modern networks have grown too large and complex to manage device-by-device using the CLI. <strong>Software-Defined Networking (SDN)</strong> centralizes control, making the network programmable, automated, and agile.</p>
            
            <h4>🔹 The Control Plane vs. Data Plane</h4>
            <p>Every network device operates on different "planes" of operation:</p>
            <ul>
              <li><strong>Data Plane (Forwarding Plane):</strong> Responsible for moving packets from an ingress interface to an egress interface. Done in hardware (ASICs) for speed. Examples: MAC table lookups, routing table lookups, NAT, QoS marking.</li>
              <li><strong>Control Plane:</strong> The "brain" of the router. It builds the tables that the data plane uses. Examples: OSPF routing updates, STP topology building, ARP resolution.</li>
              <li><strong>Management Plane:</strong> Used to configure and monitor the device. Examples: SSH, Telnet, SNMP, Syslog.</li>
            </ul>

            <h4>🔹 Traditional vs. Controller-Based Approach</h4>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>Traditional Networking</th><th>Controller-Based (SDN)</th></tr></thead>
              <tbody>
                <tr><td><strong>Control Plane</strong></td><td>Distributed (each device calculates its own paths)</td><td>Centralized (Controller calculates paths and pushes to devices)</td></tr>
                <tr><td><strong>Configuration</strong></td><td>Box-by-Box via CLI</td><td>Centralized via GUI and APIs</td></tr>
                <tr><td><strong>Agility</strong></td><td>Slow, manual provisioning</td><td>Fast, automated provisioning</td></tr>
                <tr><td><strong>Policy</strong></td><td>Hardcoded (ACLs, QoS maps on every port)</td><td>Intent-based (Policy follows the user dynamically)</td></tr>
              </tbody>
            </table>
          </>
        )
      },
      {
        id: 'cisco-sda',
        title: 'Software-Defined Access (SD-Access) & DNA Center',
        content: (
          <>
            <p><strong>Cisco DNA Center (DNAC)</strong> is the network management and command center for Cisco <strong>Software-Defined Access (SDA)</strong>, representing the evolution of campus LANs.</p>
            
            <h4>🔹 Underlay vs. Overlay Network</h4>
            <ul>
              <li><strong>Underlay Network:</strong> The physical switches, routers, and cables. In SDA, the underlay is fully automated, typically using a Spine-Leaf topology running IS-IS or OSPF as the routing protocol. Its only job is to provide IP reachability.</li>
              <li><strong>Overlay Network:</strong> A logical, virtualized network built on top of the underlay using tunneling (specifically <strong>VXLAN</strong>). The overlay provides Layer 2 and Layer 3 services, isolating traffic without changing physical cables.</li>
            </ul>

            <h4>🔹 Cisco SDA Components</h4>
            <div className="info-grid">
              <div className="info-card">
                <h4>Fabric Edge Node</h4>
                <p>The access layer switch where end devices (PCs, APs) connect. It encapsulates user traffic into VXLAN tunnels.</p>
              </div>
              <div className="info-card">
                <h4>Control Plane Node</h4>
                <p>Uses <strong>LISP (Locator/ID Separation Protocol)</strong> to maintain a host-tracking database. It knows exactly which Edge Node every MAC/IP is connected to.</p>
              </div>
              <div className="info-card">
                <h4>Cisco ISE (Identity Services Engine)</h4>
                <p>Integrates with DNA Center to dynamically assign <strong>Scalable Group Tags (SGTs)</strong> to users as they authenticate. SGTs enforce security policies regardless of IP address.</p>
              </div>
            </div>

            <h4>🔹 DNA Center APIs</h4>
            <p>DNA Center provides <strong>Northbound APIs</strong> (REST APIs for applications to talk to the controller) and uses <strong>Southbound APIs</strong> (NETCONF, RESTCONF, SSH) for the controller to configure the physical switches.</p>
          </>
        )
      },
      {
        id: 'rest-apis',
        title: 'REST APIs & HTTP Verbs',
        content: (
          <>
            <p>An <strong>API (Application Programming Interface)</strong> allows two pieces of software to talk to each other. <strong>REST (Representational State Transfer)</strong> is the most common architectural style for web-based APIs.</p>
            
            <h4>🔹 HTTP Verbs (CRUD Operations)</h4>
            <p>REST APIs map directly to standard HTTP methods to perform <strong>CRUD</strong> (Create, Read, Update, Delete) operations on resources.</p>
            <table className="lesson-table">
              <thead><tr><th>HTTP Verb</th><th>CRUD Action</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>POST</strong></td><td>Create</td><td>Creates a new resource (e.g., add a new VLAN).</td></tr>
                <tr><td><strong>GET</strong></td><td>Read</td><td>Retrieves information (e.g., get interface status). Does not change data.</td></tr>
                <tr><td><strong>PUT / PATCH</strong></td><td>Update</td><td>Updates a resource. PUT replaces the whole resource; PATCH modifies parts of it.</td></tr>
                <tr><td><strong>DELETE</strong></td><td>Delete</td><td>Removes a resource.</td></tr>
              </tbody>
            </table>

            <h4>🔹 HTTP Status Codes</h4>
            <ul>
              <li><strong>200 OK / 201 Created:</strong> Success.</li>
              <li><strong>400 Bad Request:</strong> Client error (bad syntax).</li>
              <li><strong>401 Unauthorized:</strong> Client lacks valid authentication credentials.</li>
              <li><strong>403 Forbidden:</strong> Client is authenticated but lacks permission (authorization).</li>
              <li><strong>404 Not Found:</strong> The requested resource does not exist.</li>
              <li><strong>500 Internal Server Error:</strong> Server-side crash or error.</li>
            </ul>

            <h4>🔹 Making a REST API Call (cURL Example)</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">$</span> <span className="cli-command">curl -X GET \</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  https://dnac.cisco.com/dna/intent/api/v1/network-device \</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  -H 'X-Auth-Token: eyJhbGciOiJIUzI...' \</span></span>
              <span className="cli-line"><span className="cli-prompt"></span> <span className="cli-command">  -H 'Content-Type: application/json'</span></span>
            </div>
          </>
        )
      },
      {
        id: 'json',
        title: 'Understanding JSON (JavaScript Object Notation)',
        content: (
          <>
            <p><strong>JSON</strong> is the standard data format used by REST APIs. It is human-readable, lightweight, and structured using key/value pairs.</p>
            
            <h4>🔹 JSON Syntax Rules</h4>
            <ul>
              <li>Data is in <strong>"key": value</strong> pairs.</li>
              <li>Keys MUST be enclosed in double quotes.</li>
              <li>Strings must be in double quotes. Numbers, booleans (true/false), and null do not use quotes.</li>
              <li><strong>Objects</strong> are enclosed in curly braces <code>{"{"} {"}"}</code>.</li>
              <li><strong>Arrays (Lists)</strong> are enclosed in square brackets <code>[ ]</code>.</li>
            </ul>

            <h4>🔹 JSON Example: A Network Interface</h4>
            <div className="code-block">
              <span className="cli-line"><span className="cli-command">{"{"}</span></span>
              <span className="cli-line"><span className="cli-command">  "interface": {"{"}</span></span>
              <span className="cli-line"><span className="cli-command">    "name": "GigabitEthernet0/1",</span></span>
              <span className="cli-line"><span className="cli-command">    "description": "Uplink to Core",</span></span>
              <span className="cli-line"><span className="cli-command">    "enabled": true,</span></span>
              <span className="cli-line"><span className="cli-command">    "mtu": 1500,</span></span>
              <span className="cli-line"><span className="cli-command">    "ip": {"{"}</span></span>
              <span className="cli-line"><span className="cli-command">      "address": "192.168.1.1",</span></span>
              <span className="cli-line"><span className="cli-command">      "mask": "255.255.255.0"</span></span>
              <span className="cli-line"><span className="cli-command">    {"}"},</span></span>
              <span className="cli-line"><span className="cli-command">    "vlans": [10, 20, 30]</span></span>
              <span className="cli-line"><span className="cli-command">  {"}"}</span></span>
              <span className="cli-line"><span className="cli-command">{"}"}</span></span>
            </div>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> The CCNA will show you JSON snippets and ask you to identify syntax errors. Look out for missing double quotes around keys, missing commas between elements, or incorrect brackets.
            </div>
          </>
        )
      },
      {
        id: 'config-management',
        title: 'Configuration Management Tools (Ansible, Puppet, Chef)',
        content: (
          <>
            <p>Configuration management tools automate the deployment, configuration, and compliance of thousands of network devices simultaneously.</p>
            
            <h4>🔹 Ansible vs Puppet vs Chef</h4>
            <table className="lesson-table">
              <thead><tr><th>Tool</th><th>Architecture</th><th>Language/Format</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>Ansible</strong></td><td>Agentless (Uses SSH/NETCONF)</td><td>YAML (Playbooks)</td><td>Most popular in networking. Pushes config from a central control node. Easy to read YAML.</td></tr>
                <tr><td><strong>Puppet</strong></td><td>Agent-based (usually)</td><td>Ruby (Manifests)</td><td>Uses a pull model. Agents on devices pull config from the Puppet Master. Declarative.</td></tr>
                <tr><td><strong>Chef</strong></td><td>Agent-based</td><td>Ruby (Recipes/Cookbooks)</td><td>Uses a pull model. Highly customizable, heavily geared toward DevOps and server management.</td></tr>
              </tbody>
            </table>

            <h4>🔹 YAML Example (Ansible)</h4>
            <p>YAML (YAML Ain't Markup Language) is often used with Ansible. It relies strictly on indentation (spaces, not tabs) instead of brackets.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-command">---</span></span>
              <span className="cli-line"><span className="cli-command">- name: Configure VLANs on switches</span></span>
              <span className="cli-line"><span className="cli-command">  hosts: access_switches</span></span>
              <span className="cli-line"><span className="cli-command">  tasks:</span></span>
              <span className="cli-line"><span className="cli-command">    - name: Create VLAN 10</span></span>
              <span className="cli-line"><span className="cli-command">      cisco.ios.ios_vlans:</span></span>
              <span className="cli-line"><span className="cli-command">        config:</span></span>
              <span className="cli-line"><span className="cli-command">          - vlan_id: 10</span></span>
              <span className="cli-line"><span className="cli-command">            name: SALES</span></span>
              <span className="cli-line"><span className="cli-command">        state: merged</span></span>
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "In a Software-Defined Network (SDN), what is the primary function of the Control Plane?",
        options: ["Physically forwarding packets out of interfaces", "Applying QoS marking to frames", "Building routing tables and topology maps", "Providing SSH access for administrators"],
        correct: 2
      },
      {
        question: "Which REST API HTTP verb is used to create a completely new resource?",
        options: ["GET", "PUT", "POST", "PATCH"],
        correct: 2
      },
      {
        question: "Which configuration management tool is Agentless and uses YAML for its Playbooks?",
        options: ["Chef", "Puppet", "Ansible", "Cisco DNA Center"],
        correct: 2
      },
      {
        question: "In Cisco SD-Access, which protocol is used by the Control Plane node to track host locations?",
        options: ["OSPF", "BGP", "LISP", "VXLAN"],
        correct: 2
      },
      {
        question: "What is a valid JSON syntax rule?",
        options: ["Single quotes can be used for keys", "Keys must be enclosed in double quotes", "Arrays are enclosed in curly braces { }", "Numbers must be enclosed in double quotes"],
        correct: 1
      }
    ]
  },

  'ospf': {
    title: 'OSPF (Open Shortest Path First)',
    examWeight: 'Advanced',
    sections: [
      {
        id: 'ospf-lsa',
        title: 'LSA Types and Area Types',
        content: (
          <>
            <p>OSPF is an advanced Link-State routing protocol. In CCNP, the focus heavily shifts to understanding how OSPF scales using different <strong>Link-State Advertisements (LSAs)</strong> and Area types.</p>
            
            <h4>🔹 OSPF LSA Types</h4>
            <table className="lesson-table">
              <thead><tr><th>Type</th><th>Name</th><th>Generated By</th><th>Description</th></tr></thead>
              <tbody>
                <tr><td><strong>LSA 1</strong></td><td>Router LSA</td><td>Every Router</td><td>Describes the router's interfaces and states. Flooded only within its own area.</td></tr>
                <tr><td><strong>LSA 2</strong></td><td>Network LSA</td><td>DR (Designated Router)</td><td>Describes all routers attached to a multi-access network (like an Ethernet switch). Flooded only within the area.</td></tr>
                <tr><td><strong>LSA 3</strong></td><td>Summary LSA</td><td>ABR (Area Border Router)</td><td>Advertises networks from one area into another area.</td></tr>
                <tr><td><strong>LSA 4</strong></td><td>ASBR Summary LSA</td><td>ABR</td><td>Provides the path (route) to reach an ASBR.</td></tr>
                <tr><td><strong>LSA 5</strong></td><td>External LSA</td><td>ASBR (Autonomous System Boundary Router)</td><td>Advertises routes redistributed into OSPF from another routing domain (e.g., EIGRP, BGP).</td></tr>
                <tr><td><strong>LSA 7</strong></td><td>NSSA External LSA</td><td>ASBR in an NSSA</td><td>Similar to LSA 5 but only allowed in a Not-So-Stubby Area (NSSA). Converted to LSA 5 by the ABR.</td></tr>
              </tbody>
            </table>

            <h4>🔹 OSPF Special Area Types</h4>
            <ul>
              <li><strong>Stub Area:</strong> Blocks LSA 4 and 5. Replaces them with a default route (LSA 3) generated by the ABR.</li>
              <li><strong>Totally Stubby Area:</strong> Cisco proprietary. Blocks LSA 3, 4, and 5. Only a default route is allowed in. Smallest routing table.</li>
              <li><strong>NSSA (Not-So-Stubby Area):</strong> Acts like a Stub area but allows an ASBR to exist inside it by using LSA 7. Blocks LSA 4 and 5 from the backbone.</li>
              <li><strong>Totally NSSA:</strong> Blocks LSA 3, 4, and 5 from the backbone, but allows an ASBR inside via LSA 7. Generates a default route.</li>
            </ul>
          </>
        )
      },
      {
        id: 'ospf-advanced-features',
        title: 'Advanced OSPF Features',
        content: (
          <>
            <h4>🔹 OSPF Virtual Links</h4>
            <p>All OSPF areas MUST connect directly to the Backbone (Area 0). If a network design flaw prevents this, a <strong>Virtual Link</strong> can be created across a transit area to logically connect the stranded area to Area 0.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">area 1 virtual-link 2.2.2.2</span></span>
            </div>

            <h4>🔹 OSPF Network Types</h4>
            <table className="lesson-table">
              <thead><tr><th>Network Type</th><th>DR/BDR Election</th><th>Default Timers (Hello/Dead)</th><th>Use Case</th></tr></thead>
              <tbody>
                <tr><td><strong>Broadcast</strong></td><td>Yes</td><td>10 / 40</td><td>Ethernet segments</td></tr>
                <tr><td><strong>Point-to-Point</strong></td><td>No</td><td>10 / 40</td><td>Serial links, GRE tunnels</td></tr>
                <tr><td><strong>Non-Broadcast (NBMA)</strong></td><td>Yes</td><td>30 / 120</td><td>Frame Relay, ATM. Requires manual neighbors.</td></tr>
                <tr><td><strong>Point-to-Multipoint</strong></td><td>No</td><td>30 / 120</td><td>Hub and spoke topologies.</td></tr>
              </tbody>
            </table>

            <h4>🔹 OSPF Authentication</h4>
            <p>OSPF supports Null, Cleartext, and MD5 authentication. SHA authentication is also supported in modern IOS versions using keychain routing.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip ospf message-digest-key 1 md5 MySecretKey</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">area 0 authentication message-digest</span></span>
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "Which OSPF LSA type is generated by an ASBR to advertise external routes?",
        options: ["LSA 2", "LSA 3", "LSA 4", "LSA 5"],
        correct: 3
      },
      {
        question: "Which OSPF network type does NOT elect a DR/BDR and uses 30/120 second timers?",
        options: ["Broadcast", "Point-to-Point", "Non-Broadcast (NBMA)", "Point-to-Multipoint"],
        correct: 3
      },
      {
        question: "What is the purpose of an OSPF Virtual Link?",
        options: ["To encrypt OSPF traffic", "To logically connect an area to Area 0 when a physical connection is impossible", "To allow BGP to peer over OSPF", "To create a GRE tunnel"],
        correct: 1
      }
    ]
  },

  'eigrp': {
    title: 'EIGRP (Enhanced Interior Gateway Routing Protocol)',
    examWeight: 'Advanced',
    sections: [
      {
        id: 'eigrp-mechanics',
        title: 'EIGRP Mechanics and Metric',
        content: (
          <>
            <p>EIGRP is an advanced distance-vector routing protocol created by Cisco. It uses the <strong>DUAL (Diffusing Update Algorithm)</strong> for rapid convergence and loop prevention.</p>
            
            <h4>🔹 EIGRP Terminology</h4>
            <ul>
              <li><strong>Feasible Distance (FD):</strong> The total metric to reach a destination network.</li>
              <li><strong>Reported Distance (RD) / Advertised Distance (AD):</strong> The metric reported by a neighbor to reach that same destination.</li>
              <li><strong>Successor:</strong> The best path to a destination (installed in the routing table).</li>
              <li><strong>Feasible Successor (FS):</strong> A backup path that meets the Feasibility Condition. It is kept in the topology table for instant failover.</li>
            </ul>

            <h4>🔹 The Feasibility Condition</h4>
            <p>A backup route becomes a Feasible Successor ONLY if its <strong>Reported Distance (RD) is LESS THAN the current Feasible Distance (FD)</strong> of the Successor.</p>
            <div className="tip-box">
              <strong>💡 Exam Tip:</strong> RD {"<"} FD. This rule guarantees that the backup path does not contain a routing loop.
            </div>

            <h4>🔹 EIGRP Metric Calculation (Classic vs Named)</h4>
            <p>Classic EIGRP uses K-values to calculate the metric. By default, only <strong>K1 (Bandwidth)</strong> and <strong>K3 (Delay)</strong> are used.</p>
            <ul>
              <li><strong>Classic Metric:</strong> <code>[ (10^7 / min_BW) + (sum_of_delays / 10) ] * 256</code></li>
              <li><strong>Named EIGRP (Wide Metrics):</strong> Introduced to handle high-speed interfaces (10G/40G/100G) where Classic EIGRP would see them all as the same cost. Uses K6 and a 64-bit metric.</li>
            </ul>
          </>
        )
      },
      {
        id: 'eigrp-advanced',
        title: 'Named Mode & IPv6 Configuration',
        content: (
          <>
            <h4>🔹 Named Mode EIGRP</h4>
            <p>Named mode unifies IPv4 and IPv6 configurations under a single router process and introduces Address Families.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">router eigrp CCNP-ROUTING</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">address-family ipv4 unicast autonomous-system 100</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router-af)#</span> <span className="cli-command">network 10.0.0.0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router-af)#</span> <span className="cli-command">af-interface GigabitEthernet0/0</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router-af-interface)#</span> <span className="cli-command">authentication mode md5</span></span>
            </div>

            <h4>🔹 EIGRP Summarization & Leak Maps</h4>
            <p>Unlike OSPF, EIGRP allows summarization anywhere in the network on any interface. A <strong>Leak Map</strong> allows a specific route to be advertised along with the summary route.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config-if)#</span> <span className="cli-command">ip summary-address eigrp 100 10.0.0.0 255.0.0.0 leak-map ALLOW-SERVER</span></span>
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "What is the EIGRP Feasibility Condition?",
        options: ["RD > FD", "FD < RD", "RD < FD", "RD = FD"],
        correct: 2
      },
      {
        question: "In Named EIGRP, where is interface-specific configuration (like authentication) applied?",
        options: ["Directly on the physical interface", "Under the af-interface submode", "Under the global eigrp process", "Using a route-map"],
        correct: 1
      },
      {
        question: "What allows a specific prefix to be advertised alongside an EIGRP summary route?",
        options: ["Offset-List", "Prefix-List", "Leak-Map", "Distribute-List"],
        correct: 2
      }
    ]
  },

  'bgp': {
    title: 'BGP (Border Gateway Protocol)',
    examWeight: 'Advanced',
    sections: [
      {
        id: 'bgp-fundamentals',
        title: 'BGP Fundamentals',
        content: (
          <>
            <p><strong>BGP</strong> is the routing protocol of the Internet. It is a Path-Vector protocol that operates over TCP port 179.</p>
            
            <h4>🔹 eBGP vs iBGP</h4>
            <table className="lesson-table">
              <thead><tr><th>Feature</th><th>eBGP (External)</th><th>iBGP (Internal)</th></tr></thead>
              <tbody>
                <tr><td><strong>Peers</strong></td><td>Different Autonomous Systems (AS)</td><td>Same Autonomous System (AS)</td></tr>
                <tr><td><strong>Administrative Distance</strong></td><td>20</td><td>200</td></tr>
                <tr><td><strong>TTL (Time to Live)</strong></td><td>1 (Neighbors must be directly connected)</td><td>255 (Can peer over multiple hops)</td></tr>
                <tr><td><strong>Split Horizon Rule</strong></td><td>AS-PATH prevents loops</td><td>Routes learned from an iBGP peer CANNOT be advertised to another iBGP peer. Requires a full mesh or Route Reflector.</td></tr>
              </tbody>
            </table>
          </>
        )
      },
      {
        id: 'bgp-scaling',
        title: 'BGP Scaling & Communities',
        content: (
          <>
            <h4>🔹 Route Reflectors (RR)</h4>
            <p>To bypass the iBGP Split Horizon rule without creating a massive full-mesh of peers, a <strong>Route Reflector</strong> is used. The RR is allowed to take a route learned from an iBGP client and reflect it to other iBGP clients.</p>
            
            <h4>🔹 Multiprotocol BGP (MP-BGP)</h4>
            <p>Standard BGP only carries IPv4. MP-BGP introduces <strong>Address Families</strong> to carry IPv6, VPNv4 (used in MPLS L3VPNs), and EVPN (used in VXLAN fabrics).</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">router bgp 65000</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">neighbor 2001:db8::1 remote-as 65001</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">address-family ipv6</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-router-af)#</span> <span className="cli-command">neighbor 2001:db8::1 activate</span></span>
            </div>

            <h4>🔹 BGP Communities</h4>
            <p>Communities are numerical tags attached to routes. They dictate routing policy. Well-known communities include:</p>
            <ul>
              <li><strong>No-Advertise:</strong> Do not advertise this route to ANY peer (iBGP or eBGP).</li>
              <li><strong>No-Export:</strong> Do not advertise this route to any eBGP peer (keep it inside the AS).</li>
              <li><strong>Local-AS:</strong> Used in confederations to prevent the route from leaving the sub-AS.</li>
            </ul>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "What is the primary purpose of a BGP Route Reflector?",
        options: ["To increase the BGP Weight attribute", "To bypass the iBGP Split Horizon rule and avoid full-mesh topologies", "To translate IPv4 to IPv6", "To encrypt BGP peering sessions"],
        correct: 1
      },
      {
        question: "Which BGP community tells a router NOT to advertise the prefix to any eBGP peers?",
        options: ["No-Advertise", "No-Export", "Local-AS", "Internet"],
        correct: 1
      },
      {
        question: "How does Multiprotocol BGP (MP-BGP) support multiple protocols like IPv6 and VPNv4?",
        options: ["By using different TCP ports", "By using Address Families", "By running multiple BGP daemon processes", "By tunneling IPv6 over IPv4"],
        correct: 1
      }
    ]
  },

  'route-redistribution': {
    title: 'Route Redistribution',
    examWeight: 'Advanced',
    sections: [
      {
        id: 'redistribution-advanced',
        title: 'Mutual Redistribution & Loop Prevention',
        content: (
          <>
            <p><strong>Route Redistribution</strong> is taking routes from one routing protocol and injecting them into another. When done in both directions across multiple routers, it is called <strong>Mutual Redistribution</strong>, which is extremely prone to routing loops.</p>
            
            <h4>🔹 Seed Metrics</h4>
            <ul>
              <li><strong>Into OSPF:</strong> Default metric is 20 (Type E2).</li>
              <li><strong>Into EIGRP:</strong> Default metric is infinity. You MUST define Bandwidth, Delay, Reliability, Load, and MTU.</li>
              <li><strong>Into BGP:</strong> Maintains the IGP metric as the MED.</li>
            </ul>

            <h4>🔹 Administrative Distance (AD) Manipulation</h4>
            <p>A loop often occurs because the redistributing router learns the exact same route from two different protocols and chooses the one with the lower AD. You can fix this by changing the AD.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config-router)#</span> <span className="cli-command">distance 255 10.1.1.1 0.0.0.0</span> <span className="cli-prompt">// Ignores routes from 10.1.1.1</span></span>
            </div>

            <h4>🔹 Route Tagging</h4>
            <p>The safest way to prevent loops in Mutual Redistribution is to use <strong>Route Tags</strong>. You tag a route when it enters a protocol, and deny that tag from re-entering the original protocol.</p>
            <div className="code-block">
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">route-map TAG-OSPF permit 10</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-route-map)#</span> <span className="cli-command">set tag 110</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config)#</span> <span className="cli-command">route-map DENY-TAG-110 deny 10</span></span>
              <span className="cli-line"><span className="cli-prompt">Router(config-route-map)#</span> <span className="cli-command">match tag 110</span></span>
            </div>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "What happens if you redistribute into EIGRP without defining a seed metric?",
        options: ["The default metric of 20 is used", "The routes are redistributed with an infinite metric and fail", "EIGRP automatically calculates it", "The routes are flagged as external Type 2"],
        correct: 1
      },
      {
        question: "What is the most robust method for preventing routing loops during mutual redistribution?",
        options: ["Split Horizon", "Route Tagging", "Changing the Administrative Distance", "Using default routes only"],
        correct: 1
      }
    ]
  },

  'network-design': {
    title: 'Enterprise Network Design',
    examWeight: 'Advanced',
    sections: [
      {
        id: 'advanced-architecture',
        title: 'SD-WAN, QoS, and Wireless Design',
        content: (
          <>
            <p>Modern CCNP Network Design goes far beyond the traditional Access/Distribution/Core hierarchy, encompassing Software-Defined architectures and deep QoS planning.</p>

            <h4>🔹 Cisco SD-WAN Architecture</h4>
            <p>SD-WAN decouples the control plane from the data plane across the Wide Area Network, providing secure, transport-independent connectivity.</p>
            <ul>
              <li><strong>vManage:</strong> The Management Plane (GUI dashboard).</li>
              <li><strong>vSmart:</strong> The Control Plane (distributes routing and security policies).</li>
              <li><strong>vEdge / cEdge:</strong> The Data Plane (the physical routers at the branch offices).</li>
              <li><strong>vBond:</strong> The Orchestration Plane (authenticates devices and points them to vManage/vSmart).</li>
            </ul>

            <h4>🔹 Quality of Service (QoS) Design</h4>
            <p>QoS relies on establishing a <strong>Trust Boundary</strong>. Devices within the trust boundary honor DSCP markings; devices outside it have their markings stripped or re-marked.</p>
            <table className="lesson-table">
              <thead><tr><th>Traffic Type</th><th>DSCP Marking</th><th>Queue Placement</th></tr></thead>
              <tbody>
                <tr><td><strong>Voice</strong></td><td>EF (Expedited Forwarding - 46)</td><td>Strict Priority Queue (LLQ)</td></tr>
                <tr><td><strong>Interactive Video</strong></td><td>AF41 (Class 4, Drop 1 - 34)</td><td>CBWFQ (Bandwidth Guarantee)</td></tr>
                <tr><td><strong>Network Control (BGP/OSPF)</strong></td><td>CS6 (Class Selector 6 - 48)</td><td>CBWFQ</td></tr>
                <tr><td><strong>Best Effort (Web/Email)</strong></td><td>Default (0)</td><td>Standard Queue</td></tr>
              </tbody>
            </table>

            <h4>🔹 Enterprise Wireless Deployments</h4>
            <p>In a <strong>Split-MAC architecture</strong>, duties are split between the Lightweight AP (LAP) and the Wireless LAN Controller (WLC).</p>
            <ul>
              <li><strong>CAPWAP Tunneling:</strong> LAPs establish a Control tunnel (UDP 5246) and a Data tunnel (UDP 5247) to the WLC.</li>
              <li><strong>Local Mode:</strong> All client data traffic is tunneled back to the WLC for centralized processing and security.</li>
              <li><strong>FlexConnect Mode:</strong> If the WAN link fails, the AP can switch client data locally at the branch, maintaining survivability.</li>
            </ul>
          </>
        )
      }
    ],
    quiz: [
      {
        question: "In Cisco SD-WAN, which component acts as the Control Plane?",
        options: ["vManage", "vEdge", "vBond", "vSmart"],
        correct: 3
      },
      {
        question: "Which DSCP marking is standard for Voice traffic?",
        options: ["AF41", "CS6", "EF", "Default"],
        correct: 2
      },
      {
        question: "Which wireless AP mode allows branch offices to survive a WAN outage by switching traffic locally?",
        options: ["Local Mode", "Monitor Mode", "Sniffer Mode", "FlexConnect Mode"],
        correct: 3
      }
    ]
  }
};
