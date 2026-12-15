/* ---------------------------------------------------------------------------
 * Skills — grouped by category. No invented percentages or experience years.
 * ------------------------------------------------------------------------- */

export const skillGroups = [
  {
    id: 'fundamentals',
    icon: 'network',
    title: 'Networking Fundamentals',
    skills: ['OSI Model', 'TCP/IP', 'IPv4 Addressing', 'Subnetting', 'LAN/WAN', 'DNS', 'DHCP', 'NAT', 'ARP', 'ICMP']
  },
  {
    id: 'routing',
    icon: 'route',
    title: 'Routing',
    skills: ['Static Routing', 'Default Routing', 'OSPF', 'Multi-Area OSPF', 'Basic EIGRP and BGP concepts']
  },
  {
    id: 'switching',
    icon: 'layers',
    title: 'Switching',
    skills: ['VLANs', 'Trunking', 'Inter-VLAN Routing', 'STP/RSTP', 'EtherChannel', 'LACP/PAgP concepts']
  },
  {
    id: 'tools',
    icon: 'terminal',
    title: 'Tools',
    skills: ['GNS3', 'Cisco Packet Tracer', 'Wireshark', 'Nmap', 'Splunk', 'Sysmon']
  },
  {
    id: 'operating-systems',
    icon: 'monitor',
    title: 'Operating Systems',
    skills: ['Windows', 'Linux', 'RHEL fundamentals']
  }
]

export const skillsFootnote =
  'Skill levels reflect hands-on lab practice only — no self-assigned percentages or invented experience durations.'
