/* ---------------------------------------------------------------------------
 * Hands-on labs — central editable list (consolidated to 12 entries).
 * Every lab carries exactly one status: 'completed' | 'practising' | 'planned'.
 * Update the status strings here as practice progresses.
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
    tools: ['GNS3', 'Cisco IOS', 'Ping / Traceroute']
  },
  {
    id: 'multi-area-ospf',
    title: 'Multi-Area OSPF Configuration',
    category: 'Routing',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark']
  },
  {
    id: 'eigrp-fundamentals',
    title: 'EIGRP Fundamentals and Routing Practice',
    category: 'Routing',
    status: 'practising',
    tools: ['GNS3', 'Cisco IOS']
  },

  // --- Switching -----------------------------------------------------------
  {
    id: 'vlan-trunking-intervlan',
    title: 'VLAN, Trunking & Inter-VLAN Routing',
    category: 'Switching',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS']
  },
  {
    id: 'stp-rstp-etherchannel',
    title: 'STP/RSTP and EtherChannel Practice',
    category: 'Switching',
    status: 'practising',
    tools: ['GNS3', 'Cisco IOS', 'LACP / PAgP']
  },

  // --- Network Services ----------------------------------------------------
  {
    id: 'dhcp-implementation',
    title: 'DHCP Implementation, Scopes, Reservations & DORA Analysis',
    category: 'Network Services',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS', 'Wireshark']
  },
  {
    id: 'dns-resolution',
    title: 'DNS Resolution and Network Services Testing',
    category: 'Network Services',
    status: 'practising',
    tools: ['GNS3', 'Wireshark']
  },

  // --- Troubleshooting & Packet Analysis -----------------------------------
  {
    id: 'connectivity-troubleshooting',
    title: 'Connectivity Troubleshooting Using Ping, Traceroute and Routing Tables',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['GNS3', 'Cisco IOS']
  },
  {
    id: 'wireshark-protocols',
    title: 'Wireshark Analysis of TCP, UDP, DNS, ARP and ICMP',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['Wireshark', 'GNS3']
  },
  {
    id: 'nmap-discovery',
    title: 'Nmap Host Discovery and Port Scanning Basics',
    category: 'Troubleshooting & Packet Analysis',
    status: 'completed',
    tools: ['Nmap', 'Lab VMs']
  },

  // --- Security Monitoring -------------------------------------------------
  {
    id: 'sysmon-event-viewer',
    title: 'Windows Event Viewer and Sysmon Analysis',
    category: 'Security Monitoring',
    status: 'completed',
    tools: ['Sysmon', 'Windows', 'Event Viewer']
  },
  {
    id: 'splunk-basic-searches',
    title: 'Splunk Basic Searches and Security Log Review',
    category: 'Security Monitoring',
    status: 'practising',
    tools: ['Splunk', 'Sysmon']
  }
]
