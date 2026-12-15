/* ---------------------------------------------------------------------------
 * Projects — networking (primary), cybersecurity (secondary), academic.
 * `repo.url` is intentionally null until a real repository exists.
 * Topology screenshots are placeholders until real GNS3 captures are added.
 * ------------------------------------------------------------------------- */

export const networkingProjects = [
  {
    id: 'dhcp-ipam',
    index: '01',
    kind: 'networking',
    kindLabel: 'GNS3 Lab Project',
    title: 'DHCP & IP Address Management Using GNS3',
    points: [
      'DHCP scopes, exclusions and reservations configured across simulated network segments.',
      'Full DORA lease lifecycle verified at packet level using Wireshark.',
      'Client connectivity tested and DHCP troubleshooting practised.'
    ],
    summary:
      'Configured DHCP services to automate IP address allocation across simulated network segments, then verified the full lease lifecycle down to the packet level.',
    activities: [
      'Configured DHCP services to automate IP address allocation across network segments.',
      'Practised DHCP scopes, excluded addresses, lease durations and reservations.',
      'Analysed DHCP DORA packet exchanges using Wireshark.',
      'Tested client connectivity and practised DHCP troubleshooting.'
    ],
    technologies: ['DHCP', 'IPv4', 'Subnetting', 'GNS3', 'Wireshark', 'Cisco IOS'],
    topologySeed: 41,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'branch-hq-routing',
    index: '02',
    kind: 'networking',
    kindLabel: 'GNS3 Lab Project',
    title: 'Enterprise Branch-to-Head Office Routing Using GNS3',
    points: [
      'Branch-to-head-office topology designed and built in GNS3.',
      'Static and default routing configured between the two sites.',
      'Every hop verified with Ping, Traceroute and routing tables.'
    ],
    summary:
      'Designed a simulated branch-to-head-office topology and implemented static and default routing between sites, verifying every hop.',
    activities: [
      'Designed a simulated branch-to-head-office topology.',
      'Configured static and default routing.',
      'Practised IPv4 subnetting and routing table verification.',
      'Tested connectivity using Ping and Traceroute.'
    ],
    technologies: ['GNS3', 'Static Routing', 'Default Routing', 'IPv4', 'Subnetting', 'Cisco IOS'],
    topologySeed: 87,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'enterprise-switching',
    index: '03',
    kind: 'networking',
    kindLabel: 'GNS3 Lab Project',
    title: 'Advanced Enterprise Switching — VLAN, STP & EtherChannel',
    points: [
      'Enterprise LAN built with VLAN segmentation and trunking.',
      'Inter-VLAN routing plus STP/RSTP behaviour configured and tested.',
      'EtherChannel practised with LACP/PAgP concepts.'
    ],
    summary:
      'Built a simulated enterprise LAN with VLAN-based segmentation, trunking, inter-VLAN routing and redundant link behaviour.',
    activities: [
      'Built a simulated enterprise LAN with VLAN-based segmentation.',
      'Practised trunking and inter-VLAN routing.',
      'Configured and tested STP/RSTP concepts.',
      'Practised EtherChannel using LACP/PAgP concepts.'
    ],
    technologies: ['GNS3', 'VLAN', 'Trunking', 'Inter-VLAN Routing', 'STP', 'RSTP', 'EtherChannel', 'LACP', 'PAgP'],
    topologySeed: 129,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'multi-area-ospf',
    index: '04',
    kind: 'networking',
    kindLabel: 'GNS3 Lab Project',
    title: 'Multi-Area OSPF Routing Lab Using GNS3',
    points: [
      'Multi-area OSPF configured across simulated routers.',
      'Neighbor adjacencies, LSDB and LSA propagation inspected.',
      'Routing tables verified and connectivity troubleshooting practised.'
    ],
    summary:
      'Configured a simulated multi-area OSPF network and inspected neighbor adjacencies, the LSDB and LSA propagation end to end.',
    activities: [
      'Configured a simulated multi-area OSPF network.',
      'Established and verified OSPF neighbor adjacencies.',
      'Examined routing tables, LSDB and LSA propagation.',
      'Practised connectivity testing and routing troubleshooting.'
    ],
    technologies: ['GNS3', 'OSPF', 'Multi-Area OSPF', 'Dynamic Routing', 'LSDB', 'LSA', 'Cisco IOS'],
    topologySeed: 203,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  }
]

export const cybersecurityProjects = [
  {
    id: 'traffic-analysis',
    index: '01',
    kind: 'cyber',
    kindLabel: 'Security Lab Project',
    title: 'Network Traffic Analysis Using Wireshark and Nmap',
    points: [
      'Packet capture and analysis practised in an isolated lab.',
      'TCP, UDP, DNS, ARP and ICMP examined protocol by protocol.',
      'Nmap used for basic host discovery and port scanning.'
    ],
    summary: 'Practised capturing and reading network traffic protocol by protocol in an isolated lab.',
    activities: [
      'Practised network traffic capture and analysis.',
      'Examined TCP, UDP, DNS, ARP and ICMP.',
      'Used Nmap for basic host discovery and port scanning in a lab.',
      'Reviewed packet-level information.'
    ],
    technologies: ['Wireshark', 'Nmap', 'TCP/IP', 'DNS', 'ARP', 'ICMP'],
    topologySeed: 311,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'windows-monitoring',
    index: '02',
    kind: 'cyber',
    kindLabel: 'Security Lab Project',
    title: 'Windows Security Monitoring Using Sysmon and Splunk',
    points: [
      'Windows security monitoring lab set up with Event Viewer and Sysmon.',
      'Security Event IDs 4624 and 4625 examined.',
      'Basic Splunk searches and security log analysis practised.'
    ],
    summary: 'Set up a Windows security monitoring lab and practised reading security telemetry.',
    activities: [
      'Set up a Windows security monitoring lab.',
      'Explored Windows Event Viewer and Sysmon logs.',
      'Examined Security Event IDs 4624 and 4625.',
      'Practised basic Splunk searches and security log analysis.'
    ],
    technologies: ['Sysmon', 'Splunk', 'Windows Event Viewer', 'Log Analysis'],
    topologySeed: 457,
    image: null, // Replace with a real GNS3 screenshot path, e.g. '/images/dhcp-topology.png'
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  }
]

export const academicProjects = [
  {
    id: 'fake-news-detection',
    index: '01',
    kind: 'academic',
    kindLabel: 'Academic Project',
    title: 'Fake News Detection Using Machine Learning',
    points: [
      'Completed as academic coursework during the B.Tech programme.',
      'Machine-learning techniques applied to a text classification problem.',
      'Dataset details and performance metrics intentionally not published.'
    ],
    summary:
      'Academic project exploring machine-learning techniques to classify news content as genuine or fake.',
    activities: [
      'Completed as academic coursework during the B.Tech program.',
      'Applied machine-learning concepts to a text classification problem.',
      'Dataset details and performance metrics are intentionally not published here.'
    ],
    technologies: ['Machine Learning', 'Python', 'Academic Coursework'],
    image: null,
    repo: { url: null, note: 'Repository link will be added here if the coursework is published.' }
  },
  {
    id: 'deepfake-detection',
    index: '02',
    kind: 'academic',
    kindLabel: 'Academic Project',
    title: 'Deepfake Detection Using Deep Learning',
    points: [
      'Completed as academic coursework during the B.Tech programme.',
      'Deep-learning approaches explored for identifying deepfake media.',
      'Dataset details and performance metrics intentionally not published.'
    ],
    summary:
      'Academic project exploring deep-learning approaches for identifying deepfake media.',
    activities: [
      'Completed as academic coursework during the B.Tech program.',
      'Applied deep-learning concepts to a media-forensics problem.',
      'Dataset details and performance metrics are intentionally not published here.'
    ],
    technologies: ['Deep Learning', 'Python', 'Academic Coursework'],
    image: null,
    repo: { url: null, note: 'Repository link will be added here if the coursework is published.' }
  }
]
