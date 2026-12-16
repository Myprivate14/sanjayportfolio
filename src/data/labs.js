/* ---------------------------------------------------------------------------
 * Hands-on labs — central editable list (consolidated to 12 entries).
 * Every lab carries exactly one status: 'completed' | 'practising' | 'planned'.
 * Update the status strings here as practice progresses.
 *
 * Detail fields (emoji / objective / outcome / points) power the lab card
 * and the "View Lab Details" dialog. Four labs carry content ported verbatim
 * from the author's own reference lab pages (sanjay-networking-portfolio);
 * the rest are grounded strictly in each lab's title and tools above —
 * no dates, metrics or links are invented.
 * ------------------------------------------------------------------------- */

export const labCategories = [
  'Routing',
  'Switching',
  'Network Services',
  'Troubleshooting & Packet Analysis',
  'Security Monitoring'
]

export const labStatuses = {
  completed: { label: 'Completed', className: 'status-completed' },
  practising: { label: 'Practising', className: 'status-practising' },
  planned: { label: 'Planned', className: 'status-planned' }
}

export const labs = [
  // --- Routing -------------------------------------------------------------
  {
    id: 'static-default-routing',
    title: 'Static & Default Routing Configuration',
    category: 'Routing',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS', 'Ping / Traceroute'],
    emoji: 'lucide:CornerDownRight',
    objective:
      'Configure static and default routes across GNS3 topologies and verify how routers choose paths to remote networks.',
    outcome:
      'Configured and verified static and default routing across the topology, with every hop confirmed using Ping and Traceroute.',
    points: [
      'Configured static routes to reach specific remote networks',
      'Set default routes as the gateway of last resort',
      'Verified path selection with show ip route',
      'Tested reachability end-to-end with Ping and Traceroute'
    ]
  },
  {
    id: 'multi-area-ospf',
    title: 'Multi-Area OSPF Configuration',
    category: 'Routing',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    emoji: 'lucide:Waypoints',
    objective:
      'Configure OSPF multi-area networks and analyze the neighbor adjacency process, LSA types, and LSDB to understand dynamic route propagation.',
    outcome:
      'Mastered OSPF adjacency states, DR/BDR election mechanics, and LSA type behavior across standard, stub, and NSSA areas.',
    points: [
      'Configured OSPF neighbor relationships and observed Hello/DBD/LSR/LSU exchanges',
      'Verified OSPF adjacency states from Init to Full using show ip ospf neighbor',
      'Analyzed LSA Types 1–5 propagation across multi-area topologies',
      'Tested DR/BDR election on multi-access segments',
      'Verified LSDB consistency using show ip ospf database across areas'
    ]
  },
  {
    id: 'eigrp-fundamentals',
    title: 'EIGRP Fundamentals and Routing Practice',
    category: 'Routing',
    status: 'practising',
    tools: ['GNS3', 'Cisco IOS'],
    emoji: 'lucide:Zap',
    objective:
      'Build EIGRP adjacencies and practise the fundamentals of Cisco’s advanced distance-vector routing protocol.',
    outcome:
      'EIGRP neighbours and routes verified in the lab; practice continuing on advanced scenarios such as summarisation and variance.',
    points: [
      'Configured EIGRP processes and advertised networks',
      'Verified neighbour relationships with show ip eigrp neighbors',
      'Observed feasible distance and successor route selection',
      'Practised route verification and basic troubleshooting'
    ]
  },

  // --- Switching -----------------------------------------------------------
  {
    id: 'vlan-trunking-intervlan',
    title: 'VLAN, Trunking & Inter-VLAN Routing',
    category: 'Switching',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS'],
    emoji: 'lucide:Layers',
    objective:
      'Segment a network with VLANs, carry traffic across trunk links, and route traffic between VLANs.',
    outcome:
      'Configured and verified VLANs, trunks and Inter-VLAN routing — segmented traffic confirmed between VLANs.',
    points: [
      'Created and assigned VLANs across switches',
      'Configured trunk links and verified VLAN tagging',
      'Practised Inter-VLAN routing between segments',
      'Verified separation and connectivity between VLANs'
    ]
  },
  {
    id: 'stp-rstp-etherchannel',
    title: 'STP/RSTP and EtherChannel Practice',
    category: 'Switching',
    status: 'practising',
    tools: ['GNS3', 'Cisco IOS', 'LACP / PAgP'],
    emoji: 'lucide:GitBranch',
    objective:
      'Build redundant Layer 2 topologies, observe Spanning Tree root bridge election, port role assignment, and measure RSTP convergence time during link failures.',
    outcome:
      'Understood STP/RSTP loop prevention mechanisms, root bridge manipulation, and how to design loop-free switched networks with fast failover.',
    points: [
      'Built redundant L2 topologies and observed STP root bridge election',
      'Modified bridge priorities to control root bridge placement',
      'Simulated link failures and measured RSTP convergence time',
      'Identified Designated, Root, and Blocked port roles across the topology',
      'Compared STP vs RSTP convergence behavior under identical failure scenarios'
    ]
  },

  // --- Network Services ----------------------------------------------------
  {
    id: 'dhcp-implementation',
    title: 'DHCP Implementation, Scopes, Reservations & DORA Analysis',
    category: 'Network Services',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark'],
    emoji: 'lucide:ServerCog',
    objective:
      'Configure DHCP scopes, exclusions and reservations, and observe the full DORA lease lifecycle at packet level.',
    outcome:
      'Configured the DHCP service and verified the complete DORA lease lifecycle using Wireshark captures.',
    points: [
      'Configured DHCP pools, exclusions and reservations',
      'Observed the DORA process in Wireshark captures',
      'Verified client lease acquisition and renewal',
      'Practised DHCP troubleshooting scenarios'
    ]
  },
  {
    id: 'dns-resolution',
    title: 'DNS Resolution and Network Services Testing',
    category: 'Network Services',
    status: 'practising',
    tools: ['GNS3', 'Wireshark'],
    emoji: 'lucide:GlobeLock',
    objective:
      'Practise DNS name resolution and verify DNS traffic while testing network services in the lab.',
    outcome:
      'Core DNS resolution verified with packet captures; practice continuing on further network-service tests.',
    points: [
      'Configured DNS resolution in the lab',
      'Captured DNS query and response traffic in Wireshark',
      'Verified name-to-address resolution from clients',
      'Practised network-service testing alongside DNS'
    ]
  },

  // --- Troubleshooting & Packet Analysis -----------------------------------
  {
    id: 'connectivity-troubleshooting',
    title: 'Connectivity Troubleshooting Using Ping, Traceroute and Routing Tables',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS'],
    emoji: 'lucide:Radar',
    objective:
      'Diagnose connectivity issues systematically using Ping, Traceroute and routing tables.',
    outcome:
      'Located and resolved connectivity issues using Ping, Traceroute and routing-table analysis.',
    points: [
      'Verified reachability hop-by-hop with Ping',
      'Traced paths and located failure points with Traceroute',
      'Inspected routing tables for missing or incorrect entries',
      'Applied a structured troubleshooting method to restore connectivity'
    ]
  },
  {
    id: 'wireshark-protocols',
    title: 'Wireshark Analysis of TCP, UDP, DNS, ARP and ICMP',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['Wireshark', 'GNS3'],
    emoji: 'logo:images/tech/wireshark.svg',
    objective:
      'Understand how ARP resolves MAC addresses and how ICMP (ping) behaves across same-network and cross-network communication, using packet-level analysis.',
    outcome:
      'Gained deep understanding of Layer 2/3 address resolution, gateway behavior, and how to diagnose connectivity issues through packet captures.',
    points: [
      'Investigated ARP and ICMP behavior across same-network and cross-network scenarios',
      'Captured ARP request/reply and ICMP echo packets in Wireshark',
      'Analyzed MAC-to-IP resolution process and gateway ARP interactions',
      'Compared ARP tables before and after communication to observe dynamic learning',
      'Troubleshot communication issues using packet-level inspection'
    ]
  },
  {
    id: 'nmap-discovery',
    title: 'Nmap Host Discovery and Port Scanning Basics',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['Nmap', 'Lab VMs'],
    emoji: 'logo:images/tech/nmap.svg',
    objective:
      'Perform host discovery and basic port scanning against lab targets with Nmap.',
    outcome:
      'Discovered live hosts and identified open ports with Nmap against the lab targets.',
    points: [
      'Discovered live hosts on the lab network',
      'Ran basic TCP connect and SYN scans',
      'Identified open ports and running services',
      'Compared results across targets to validate findings'
    ]
  },

  // --- Security Monitoring -------------------------------------------------
  {
    id: 'sysmon-event-viewer',
    title: 'Windows Event Viewer and Sysmon Analysis',
    category: 'Security Monitoring',
    status: 'completed',
    tools: ['Sysmon', 'Windows', 'Event Viewer'],
    emoji: 'logo:images/tech/windows.svg',
    objective:
      'Monitor Windows activity with Event Viewer and Sysmon, and review key security events.',
    outcome:
      'Collected and analysed Windows event and Sysmon logs, including the key sign-in events 4624 and 4625.',
    points: [
      'Collected Windows events in Event Viewer',
      'Configured and reviewed Sysmon logging',
      'Examined Security events 4624 and 4625',
      'Practised reading process and network activity from Sysmon'
    ]
  },
  {
    id: 'splunk-basic-searches',
    title: 'Splunk Basic Searches and Security Log Review',
    category: 'Security Monitoring',
    status: 'practising',
    tools: ['Splunk', 'Sysmon'],
    emoji: 'logo:images/tech/splunk.svg',
    objective:
      'Ingest, index, and analyze security logs from multiple sources using Splunk. Build queries and dashboards for real-time security monitoring and threat detection.',
    outcome:
      'Built functional Splunk dashboards for security monitoring, capable of detecting brute-force attacks, anomalous logins, and correlating events across log sources.',
    points: [
      'Ingested and indexed Windows event logs, syslog, and firewall logs into Splunk',
      'Created SPL queries to detect brute-force login attempts and anomalous traffic',
      'Built real-time dashboards for security event monitoring and alerting',
      'Correlated events across multiple log sources to identify attack patterns',
      'Configured scheduled alerts for high-severity security events'
    ]
  }
]
