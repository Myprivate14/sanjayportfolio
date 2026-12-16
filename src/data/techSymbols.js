/* Relevant symbol per technology shown on project-card chips.
 * Only genuinely mapped terms get a symbol — unknown terms render
 * as plain text (never a random/irrelevant glyph). */

const MAP = {
  // routing & switching
  OSPF: '🗺️',
  'Multi-Area OSPF': '🗺️',
  BGP: '🌐',
  eBGP: '🌐',
  MPLS: '🚇',
  HSRP: '🤝',
  VRRP: '🤝',
  'First-Hop Redundancy': '🤝',
  'Default Routing': '↩️',
  'Dynamic Routing': '🔄',
  'Route Tables': '📑',
  'AS Path': '🛤️',
  VLAN: '🏷️',
  Trunking: '🔗',
  'Inter-VLAN Routing': '🔗',
  'Voice VLAN': '🏷️',
  STP: '🌳',
  RSTP: '🌳',
  EtherChannel: '⛓️',
  LACP: '⛓️',
  PAgP: '⛓️',
  LAN: '🏠',
  WAN: '🌐',
  Subnetting: '✂️',
  Subnets: '✂️',
  LSA: '🧾',
  LSDB: '📚',
  LDP: '🔗',
  VRF: '📦',
  'Layer 3 VPN': '🔐',
  Controller: '🎛️',
  'Route Tables': '📑',

  // addressing & core services
  DHCP: '📋',
  DNS: '📇',
  NAT: '🚪',
  PAT: '🚪',
  IPv4: '4️⃣',
  IPv6: '6️⃣',
  'Dual-Stack': '🔁',
  ICMP: '📶',
  ICMPv6: '📶',
  NDP: '📇',
  ARP: '📇',
  'TCP/IP': '📶',

  // security
  ACL: '🚧',
  Firewall: '🧱',
  DMZ: '🛡️',
  'Zone-Based Policy': '🛡️',
  VPN: '🔐',
  IPsec: '🔐',
  IKE: '🔑',
  'Security Groups': '🛡️',

  // tools & platforms
  Wireshark: '🦈',
  Nmap: '🔍',
  GNS3: '🖥️',
  'Cisco IOS': '⌨️',
  'Cisco Packet Tracer': '🧪',
  Python: '🐍',
  Ansible: '⚙️',
  Automation: '🤖',
  Git: '🌿',
  AWS: '☁️',
  VPC: '☁️',
  'Lab VMs': '🧰',
  Windows: '🪟',
  'Windows Event Viewer': '🪟',
  Sysmon: '🪟',
  Splunk: '📊',
  'Log Analysis': '🔎',
  SNMP: '📈',
  Zabbix: '📊',
  Syslog: '📜',
  Monitoring: '👁️',

  // quality of service & voice
  QoS: '🎚️',
  Queuing: '⏳',
  Marking: '🏷️',
  VoIP: '☎️',
  SIP: '📞',

  // wireless
  WLAN: '📡',
  Wireless: '📡',
  '802.11': '📡',

  // ML / NLP
  NLP: '💬',
  BOW: '🔤',
  'TF-IDF': '🔢',
  PCA: '📉',
  't-SNE': '🌀',
  Classification: '🏷️',
  'Naïve Bayes': '🎲',
  'Random Forest': '🌲',
  'Logistic Regression': '📈',
  SVM: '➗',
  MLP: '🧠',
  'Decision Tree': '🌳',

  // deep learning / vision
  CNN: '🧠',
  Xception: '🖼️',
  TensorFlow: '🧮',
  Keras: '🧬',
  'Transfer Learning': '🔄',
  ImageNet: '🖼️',
  Dlib: '👤',
  'Google Colab': '🧪',

  // operating systems (skills)
  Linux: '🐧',
  'RHEL fundamentals': '🐧'
}

export function techSymbol(tech) {
  return MAP[tech] || null
}

export default techSymbol
