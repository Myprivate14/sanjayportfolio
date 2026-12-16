/* ---------------------------------------------------------------------------
 * Projects — networking (primary), cybersecurity (secondary), academic.
 *
 * NETWORKING: exactly 19 projects in the mandated Beginner → Advanced
 * progression. The first ten are COMPLETED and grouped under four level
 * headings; the remaining nine follow with their own statuses (planned).
 * `repo.url` is intentionally null until a real repository exists.
 * Topology visuals are illustrative placeholders until real GNS3 captures
 * are added.
 * ------------------------------------------------------------------------- */

export const networkingLevels = [
  { level: 1, name: 'Networking Foundations' },
  { level: 2, name: 'Enterprise Network Implementation' },
  { level: 3, name: 'Advanced Network Engineering' },
  { level: 4, name: 'Service Provider & Enterprise Architecture' }
]

export const networkingProjects = [
  /* ===== LEVEL 1 — Networking Foundations ================================ */
  {
    id: 'dhcp-ipam',
    index: '01',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 1,
    status: 'completed',
    title: 'Enterprise DHCP & IP Address Management',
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
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'enterprise-switching',
    index: '02',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 1,
    status: 'completed',
    title: 'Advanced Enterprise Switching – VLAN, STP & EtherChannel',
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
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },

  /* ===== LEVEL 2 — Enterprise Network Implementation ===================== */
  {
    id: 'campus-network',
    index: '03',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 2,
    status: 'completed',
    title: 'Enterprise Campus Network Design',
    points: [
      'Hierarchical campus design with access and distribution layers.',
      'VLAN segmentation and inter-VLAN routing planned per floor and department.',
      'Redundant uplinks and loop prevention designed into the topology.'
    ],
    summary:
      'Designed a hierarchical enterprise campus network with segmented switching layers, inter-VLAN routing and dynamic routing between distribution blocks.',
    activities: [
      'Planned a hierarchical access/distribution campus topology.',
      'Designed VLAN addressing and inter-VLAN routing per segment.',
      'Placed redundant uplinks with loop prevention.'
    ],
    technologies: ['GNS3', 'VLAN', 'STP', 'Inter-VLAN Routing', 'OSPF', 'Cisco IOS', 'Wireshark'],
    topologySeed: 311,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'nat-pat',
    index: '04',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 2,
    status: 'completed',
    title: 'NAT/PAT – Enterprise Internet Access',
    points: [
      'Static NAT, dynamic NAT and PAT overload configured for internet access.',
      'Translation behaviour verified with show commands and Wireshark captures.',
      'Private hosts confirmed reaching external networks end to end.'
    ],
    summary:
      'Implemented Static NAT, Dynamic NAT and PAT overload so private hosts reach external networks, with translation verified at packet level.',
    activities: [
      'Configured Static NAT, Dynamic NAT and PAT overload.',
      'Verified translations and analysed translated headers.',
      'Tested end-to-end connectivity from private hosts outward.'
    ],
    technologies: ['GNS3', 'NAT', 'PAT', 'Cisco IOS', 'Wireshark', 'Cisco Packet Tracer'],
    topologySeed: 417,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'multi-area-ospf',
    index: '05',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 2,
    status: 'completed',
    title: 'Multi-Area OSPF – Enterprise & Service Provider',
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
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },

  /* ===== LEVEL 3 — Advanced Network Engineering ========================== */
  {
    id: 'hsrp-vrrp',
    index: '06',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 3,
    status: 'completed',
    title: 'HSRP/VRRP – Gateway Redundancy',
    points: [
      'HSRP active/standby roles configured for seamless gateway failover.',
      'VRRP master/backup election practised with virtual IP addressing.',
      'Failover behaviour validated with connectivity tests during failures.'
    ],
    summary:
      'Implemented gateway redundancy using HSRP and VRRP so LAN clients keep a first-hop gateway through router or link failures.',
    activities: [
      'Configured HSRP active/standby router pairs.',
      'Practised VRRP priority-based master/backup election.',
      'Simulated failures and observed gateway switchover.'
    ],
    technologies: ['HSRP', 'VRRP', 'GNS3', 'Cisco IOS', 'First-Hop Redundancy'],
    topologySeed: 523,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'ipv6-dual-stack',
    index: '07',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 3,
    status: 'completed',
    title: 'IPv6 Dual-Stack Network Implementation',
    points: [
      'IPv6 addressing and prefix assignment configured alongside IPv4.',
      'Neighbour Discovery and ICMPv6 behaviour observed in captures.',
      'Dual-stack reachability verified between hosts and gateways.'
    ],
    summary:
      'Built a dual-stack IPv6/IPv4 network implementation with addressing, neighbour discovery and verification alongside existing IPv4 services.',
    activities: [
      'Configured IPv6 addressing on links and interfaces.',
      'Practised neighbour discovery and ICMPv6 exchanges.',
      'Verified dual-stack reachability end to end.'
    ],
    technologies: ['IPv6', 'Dual-Stack', 'NDP', 'ICMPv6', 'GNS3', 'Cisco IOS', 'Wireshark'],
    topologySeed: 617,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'bgp-connectivity',
    index: '08',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 3,
    status: 'completed',
    title: 'BGP Routing – Enterprise Internet Connectivity',
    points: [
      'eBGP peering established between enterprise edge and provider edge.',
      'Prefix advertisement and path selection fundamentals observed.',
      'Reachability verified across the peering with routing table checks.'
    ],
    summary:
      'Configured BGP peering for enterprise internet connectivity, covering neighbour establishment, prefix exchange and path selection fundamentals.',
    activities: [
      'Configured eBGP neighbour relationships.',
      'Advertised and received prefixes across the peering.',
      'Observed AS-path selection behaviour.'
    ],
    technologies: ['BGP', 'eBGP', 'AS Path', 'GNS3', 'Cisco IOS', 'Wireshark'],
    topologySeed: 719,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },

  /* ===== LEVEL 4 — Service Provider & Enterprise Architecture ============ */
  {
    id: 'mpls-l3vpn',
    index: '09',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 4,
    status: 'completed',
    title: 'MPLS Layer 3 VPN Architecture',
    points: [
      'Provider and customer edge roles designed with VRF segmentation.',
      'Label distribution and route leaking between VPNs planned and reviewed.',
      'Customer isolation verified across the shared provider core.'
    ],
    summary:
      'Designed an MPLS Layer 3 VPN architecture with provider and customer edge roles, VRF segmentation and route leaking between VPNs.',
    activities: [
      'Designed PE/CE roles and per-customer VRFs.',
      'Practised label distribution across the provider core.',
      'Verified separation between customer route tables.'
    ],
    technologies: ['MPLS', 'Layer 3 VPN', 'VRF', 'LDP', 'OSPF', 'Cisco IOS'],
    topologySeed: 823,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'banking-wan-lan',
    index: '10',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: 4,
    status: 'completed',
    title: 'Enterprise Banking WAN/LAN Network Architecture',
    points: [
      'Head-office and branch LAN segmentation with DHCP-based IP management.',
      'Default routing across the WAN for head-office and branch connectivity.',
      'Path verification with Ping and Traceroute across WAN and LAN segments.'
    ],
    summary:
      'End-to-end bank WAN/LAN architecture: head-office and branch LAN segmentation with DHCP-based IP management and default routing across the WAN.',
    activities: [
      'Designed the head-office and branch LAN segmentation.',
      'Configured default routing between sites across the WAN.',
      'Deployed DHCP addressing for client devices on the LAN.',
      'Verified reachability across WAN and LAN segments.'
    ],
    technologies: ['WAN', 'LAN', 'DHCP', 'Default Routing', 'VLAN', 'Cisco Packet Tracer', 'Wireshark'],
    topologySeed: 929,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },

  /* ===== Further projects (after the completed ten) ====================== */
  {
    id: 'acls-filtering',
    index: '11',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Access Control Lists – Network Traffic Filtering',
    points: [
      'Plan standard and extended ACLs applied at network boundaries.',
      'Filter traffic by source, destination and protocol.',
      'Verify permitted and denied flows during practice.'
    ],
    summary:
      'Planned: standard and extended ACLs to filter traffic at network boundaries and protect segment access.',
    activities: [],
    technologies: ['ACL', 'Cisco IOS', 'GNS3'],
    topologySeed: 1031,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'ipsec-site-to-site',
    index: '12',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Site-to-Site IPsec VPN',
    points: [
      'Plan IKE phase negotiation and IPsec SA establishment.',
      'Design encrypted site-to-site tunnel connectivity.',
      'Verify tunnel formation and protected flows during practice.'
    ],
    summary:
      'Planned: site-to-site IPsec VPN tunnel design with IKE phase negotiation and encrypted site connectivity.',
    activities: [],
    technologies: ['IPsec', 'IKE', 'VPN', 'GNS3', 'Cisco IOS'],
    topologySeed: 1133,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'firewall-dmz',
    index: '13',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Enterprise Firewall & DMZ Architecture',
    points: [
      'Plan firewall policy zones for internal, DMZ and external segments.',
      'Place public services safely inside the DMZ.',
      'Review rule sets for least-privilege access during practice.'
    ],
    summary:
      'Planned: enterprise firewall policy design with DMZ placement for public services and internal segmentation.',
    activities: [],
    technologies: ['Firewall', 'DMZ', 'Zone-Based Policy', 'GNS3'],
    topologySeed: 1237,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'network-monitoring',
    index: '14',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Network Monitoring – SNMP, Syslog & Zabbix',
    points: [
      'Plan SNMP polling for device and interface health.',
      'Centralise syslogs for event review.',
      'Design Zabbix dashboards and alerting during practice.'
    ],
    summary:
      'Planned: network monitoring with SNMP polling, Syslog centralisation and Zabbix dashboards for device health.',
    activities: [],
    technologies: ['SNMP', 'Syslog', 'Zabbix', 'Monitoring'],
    topologySeed: 1339,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'network-automation',
    index: '15',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Network Automation with Python & Ansible',
    points: [
      'Plan repeatable configuration workflows with Ansible playbooks.',
      'Practise inventory-driven network changes.',
      'Automate verification tasks with Python during practice.'
    ],
    summary:
      'Planned: network automation using Python and Ansible for repeatable configuration and inventory-driven changes.',
    activities: [],
    technologies: ['Python', 'Ansible', 'Automation', 'Git'],
    topologySeed: 1447,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'wireless-lan',
    index: '16',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Enterprise Wireless LAN Architecture',
    points: [
      'Plan controller-based AP placement and channel planning.',
      'Design roaming and guest access segments.',
      'Review WLAN security options during practice.'
    ],
    summary:
      'Planned: enterprise WLAN architecture with controller-based AP management, roaming and guest access design.',
    activities: [],
    technologies: ['WLAN', 'Wireless', 'Controller', '802.11'],
    topologySeed: 1553,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'aws-vpc',
    index: '17',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'AWS VPC – Cloud Network Architecture',
    points: [
      'Plan VPC CIDR layout with public and private subnets.',
      'Design route tables, gateways and security groups.',
      'Review cloud connectivity patterns during practice.'
    ],
    summary:
      'Planned: cloud network architecture in AWS VPC with subnets, route tables, gateways and security groups.',
    activities: [],
    technologies: ['AWS', 'VPC', 'Subnets', 'Route Tables', 'Security Groups'],
    topologySeed: 1657,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'qos-implementation',
    index: '18',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Quality of Service (QoS) Implementation',
    points: [
      'Plan classification and marking for traffic classes.',
      'Design queuing strategies for latency-sensitive flows.',
      'Review policy placement across interfaces during practice.'
    ],
    summary:
      'Planned: QoS implementation with classification, marking and queuing strategies for latency-sensitive traffic.',
    activities: [],
    technologies: ['QoS', 'Classification', 'Marking', 'Queuing'],
    topologySeed: 1769,
    image: null,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'enterprise-voip',
    index: '19',
    kind: 'networking',
    kindLabel: 'Networking Project',
    level: null,
    status: 'planned',
    title: 'Enterprise VoIP Network Architecture',
    points: [
      'Plan voice VLAN design and call-path addressing.',
      'Review SIP signalling fundamentals.',
      'Design QoS treatment for voice traffic during practice.'
    ],
    summary:
      'Planned: enterprise VoIP network architecture with voice VLAN design, call signalling fundamentals and QoS for voice traffic.',
    activities: [],
    technologies: ['VoIP', 'SIP', 'Voice VLAN', 'QoS'],
    topologySeed: 1871,
    image: null,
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
    status: 'completed',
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
    image: null,
    blankMedia: true,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  },
  {
    id: 'windows-monitoring',
    index: '02',
    kind: 'cyber',
    kindLabel: 'Security Lab Project',
    title: 'Windows Security Monitoring Using Sysmon and Splunk',
    status: 'completed',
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
    image: null,
    blankMedia: true,
    repo: { url: null, note: 'GitHub repository link will be added here once published.' }
  }
]

export const academicProjects = [
  {
    id: 'fake-news-detection',
    index: '01',
    kind: 'academic',
    kindLabel: 'Academic Project',
    emoji: '📰',
    accent: 'cyan',
    status: 'completed',
    category: 'Artificial Intelligence | Machine Learning | Natural Language Processing',
    title: 'Fake News Detection Using Machine Learning and NLP',
    summary:
      'Academic research project detecting fake news on social media with NLP feature engineering and machine-learning classification, comparing six algorithms over BOW and TF-IDF pipelines.',
    result: 'Reported: Random Forest — 62.93% accuracy with Bag of Words',
    points: [
      'NLP preprocessing, BOW and TF-IDF feature engineering.',
      'Compared Naïve Bayes, Decision Tree, Random Forest, Logistic Regression, SVM and MLP.',
      'Reported result: Random Forest 62.93% accuracy (BOW) per the project report.'
    ],
    activities: [
      'Text preprocessing, stop-word removal, tokenization and lemmatization.',
      'BOW vectorization and TF-IDF feature extraction.',
      'Trained and compared six machine-learning classifiers.',
      'Evaluated with accuracy, precision, recall and F1-score.'
    ],
    technologies: ['NLP', 'BOW', 'TF-IDF', 'Random Forest', 'Logistic Regression', 'SVM', 'MLP', 'Naïve Bayes', 'PCA', 't-SNE'],
    image: null,
    repo: { url: null, note: null }
  },
  {
    id: 'deepfake-detection',
    index: '02',
    kind: 'academic',
    kindLabel: 'Academic Project',
    emoji: '🎭',
    accent: 'violet',
    status: 'completed',
    category: 'Artificial Intelligence | Deep Learning | Computer Vision',
    title: 'Deepfake Detection Using Deep Learning',
    summary:
      'Academic deepfake image detection research using a two-stage pipeline: a custom CNN baseline followed by Xception transfer learning for real/fake image classification.',
    result: 'Reported: Xception transfer learning — ≈82.66% accuracy',
    points: [
      'Two-stage approach: custom CNN baseline, then Xception transfer learning.',
      'Dlib face extraction, 224 × 224 inputs, Nadam and SGD experiments.',
      'Reported result: ≈82.66% accuracy with Xception per the project report.'
    ],
    activities: [
      'Built a custom CNN with convolutional, pooling, dense and dropout layers.',
      'Applied transfer learning with pre-trained Xception and ImageNet weights.',
      'Dlib-based face extraction and 224 × 224 image resizing.',
      'Nadam and SGD optimizer experiments on Google Colab GPU.'
    ],
    technologies: ['TensorFlow', 'Keras', 'Python', 'Xception', 'CNN', 'Transfer Learning', 'Dlib', 'Google Colab', 'ImageNet'],
    image: null,
    repo: { url: null, note: null }
  }
]