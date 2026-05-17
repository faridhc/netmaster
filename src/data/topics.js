export const ccnaTopics = [
  {
    id: 'network-fundamentals',
    title: 'Network Fundamentals',
    description: 'Explain the role and function of network components, topology architectures, and physical interface types.',
    icon: 'Network',
    content: `
      <h2>Network Fundamentals</h2>
      <p>This domain covers the basic building blocks of modern networks. You will learn about routers, switches, access points, and the different types of cabling used to connect them.</p>
      <h3>Key Concepts</h3>
      <ul>
        <li><strong>Routers & Switches:</strong> Devices that direct traffic at Layer 3 and Layer 2.</li>
        <li><strong>Topologies:</strong> Star, Mesh, and Leaf-Spine architectures.</li>
        <li><strong>Cabling:</strong> Single-mode vs. Multi-mode fiber, and UTP categories.</li>
      </ul>
    `
  },
  {
    id: 'network-access',
    title: 'Network Access',
    description: 'Configure and verify VLANs, interswitch connectivity, and Layer 2 discovery protocols.',
    icon: 'GitBranch',
    content: `
      <h2>Network Access</h2>
      <p>Network access focus on how devices connect to the network. This includes VLANs, Spanning Tree Protocol (STP), and EtherChannel.</p>
    `
  },
  {
    id: 'ip-connectivity',
    title: 'IP Connectivity',
    description: 'Interpret the components of a routing table and configure IPv4 and IPv6 static routing.',
    icon: 'Navigation',
    content: `
      <h2>IP Connectivity</h2>
      <p>The core of routing. Master the selection of paths, administrative distance, and routing protocols like OSPFv2.</p>
    `
  },
  {
    id: 'ip-services',
    title: 'IP Services',
    description: 'Configure and verify DHCP, DNS, SNMP, and NAT for enterprise networks.',
    icon: 'Globe',
    content: `
      <h2>IP Services</h2>
      <p>Explore the essential services that keep a network running, from address assignment (DHCP) to network management (SNMP).</p>
    `
  },
  {
    id: 'security-fundamentals',
    title: 'Security Fundamentals',
    description: 'Define key security concepts, configure device access control, and master VPN architectures.',
    icon: 'Shield',
    content: `
      <h2>Security Fundamentals</h2>
      <p>Protecting the network perimeter and internal assets. Learn about ACLs, Port Security, and AAA concepts.</p>
    `
  },
  {
    id: 'automation-programmability',
    title: 'Automation and Programmability',
    description: 'Understand the impact of automation on network management and the role of controllers.',
    icon: 'Cpu',
    content: `
      <h2>Automation and Programmability</h2>
      <p>The future of networking. Learn about REST APIs, JSON data formats, and Cisco DNA Center.</p>
    `
  }
];

export const ccnpTopics = [
  {
    id: 'ospf',
    title: 'OSPF',
    description: 'Open Shortest Path First - Advanced Link State Routing.',
    icon: 'Zap',
    content: `<h2>OSPF Fundamentals</h2>`
  },
  {
    id: 'eigrp',
    title: 'EIGRP',
    description: 'Enhanced Interior Gateway Routing Protocol.',
    icon: 'Wind',
    content: `<h2>EIGRP Advanced Concepts</h2>`
  },
  {
    id: 'bgp',
    title: 'BGP',
    description: 'Border Gateway Protocol - The routing of the internet.',
    icon: 'Globe',
    content: `<h2>BGP Operations</h2>`
  },
  {
    id: 'route-redistribution',
    title: 'Route Redistribution',
    description: 'Mixing different routing protocols.',
    icon: 'Shuffle',
    content: `<h2>Route Redistribution</h2>`
  },
  {
    id: 'network-design',
    title: 'Network Design',
    description: 'Enterprise architecture and best practices.',
    icon: 'Compass',
    content: `<h2>Enterprise Network Design</h2>`
  }
];
