/* Lucide icon mapping (lucide-react) — the user-mandated symbol set.
 * TECH_LUCIDE: technology name -> lucide icon name (used in card/modal
 * chips when no official logo exists). Section markers (lucide:… /
 * logo:…) are resolved by the <Sym> component. */

import {
  ServerCog, Network, Globe, Grid2x2, Layers, GitMerge, Route, GitBranch,
  Link2, Waypoints, Zap, Database, Table2, CornerDownRight, ArrowRightLeft,
  RefreshCw, Radar, Milestone, Share2, Tags, Lock, Boxes, Building2,
  ListFilter, KeyRound, ShieldAlert, ShieldCheck, ShieldHalf, Gauge,
  SlidersHorizontal, ScrollText, ScanSearch, Activity, AppWindow, Terminal,
  Wifi, Sliders, ListOrdered, PhoneCall, AudioLines, GlobeLock,
  FlaskConical, FileWarning, ScanFace, BrainCircuit, FileBarChart2, Binary,
  Cpu
} from 'lucide-react'

const ICONS = {
  ServerCog, Network, Globe, Grid2x2, Layers, GitMerge, Route, GitBranch,
  Link2, Waypoints, Zap, Database, Table2, CornerDownRight, ArrowRightLeft,
  RefreshCw, Radar, Milestone, Share2, Tags, Lock, Boxes, Building2,
  ListFilter, KeyRound, ShieldAlert, ShieldCheck, ShieldHalf, Gauge,
  SlidersHorizontal, ScrollText, ScanSearch, Activity, AppWindow, Terminal,
  Wifi, Sliders, ListOrdered, PhoneCall, AudioLines, GlobeLock,
  FlaskConical, FileWarning, ScanFace, BrainCircuit, FileBarChart2, Binary,
  Cpu
}

export function lucideComponent(name) {
  return ICONS[name] || null
}

/* Technology (chip) -> lucide icon name. Technologies with official
 * logos (Wireshark, Python, Cisco, Splunk…) never reach this map —
 * TechSymbol checks logos first. */
export const TECH_LUCIDE = {
  // networking concepts
  DHCP: 'ServerCog',
  IPv4: 'Network',
  IPv6: 'Globe',
  Subnetting: 'Grid2x2',
  Subnets: 'Grid2x2',
  VLAN: 'Layers',
  'Dual-Stack': 'Layers',
  Trunking: 'GitMerge',
  'Inter-VLAN Routing': 'Route',
  STP: 'GitBranch',
  RSTP: 'GitBranch',
  EtherChannel: 'Link2',
  LACP: 'Link2',
  PAgP: 'Link2',
  OSPF: 'Waypoints',
  'Multi-Area OSPF': 'Waypoints',
  'Dynamic Routing': 'Zap',
  EIGRP: 'Zap',
  LSDB: 'Database',
  'Route Tables': 'Table2',
  'Default Routing': 'CornerDownRight',
  'Static Routing': 'CornerDownRight',
  NAT: 'ArrowRightLeft',
  PAT: 'ArrowRightLeft',
  TCP: 'ArrowRightLeft',
  UDP: 'ArrowRightLeft',
  'TCP/IP': 'ArrowRightLeft',
  HSRP: 'RefreshCw',
  VRRP: 'RefreshCw',
  'First-Hop Redundancy': 'RefreshCw',
  NDP: 'Radar',
  ICMP: 'Radar',
  ICMPv6: 'Radar',
  Traceroute: 'Milestone',
  BGP: 'Share2',
  eBGP: 'Share2',
  'AS Path': 'Share2',
  MPLS: 'Tags',
  LDP: 'Tags',
  Marking: 'Tags',
  'Layer 3 VPN': 'Lock',
  IPsec: 'Lock',
  VPN: 'Lock',
  VRF: 'Boxes',
  WAN: 'Globe',
  LAN: 'Building2',
  ACL: 'ListFilter',
  Classification: 'ListFilter',
  IKE: 'KeyRound',
  Firewall: 'ShieldAlert',
  'Security Groups': 'ShieldCheck',
  DMZ: 'ShieldHalf',
  'Zone-Based Policy': 'ShieldHalf',
  SNMP: 'Gauge',
  QoS: 'SlidersHorizontal',
  Syslog: 'ScrollText',
  'Log Analysis': 'ScanSearch',
  Monitoring: 'Activity',
  'Windows Event Viewer': 'AppWindow',
  Windows: 'AppWindow',
  Sysmon: 'AppWindow',
  Automation: 'Terminal',
  WLAN: 'Wifi',
  Wireless: 'Wifi',
  '802.11': 'Wifi',
  Controller: 'Sliders',
  Queuing: 'ListOrdered',
  VoIP: 'PhoneCall',
  SIP: 'AudioLines',
  'Voice VLAN': 'AudioLines',
  DNS: 'GlobeLock',
  'Lab VMs': 'FlaskConical',

  // AI / ML
  NLP: 'BrainCircuit',
  BOW: 'FileBarChart2',
  'OSI Model': 'Layers',
  'IPv4 Addressing': 'Network',
  'LAN/WAN': 'Building2',
  'Basic EIGRP and BGP concepts': 'Zap',
  'VLANs': 'Layers',
  'STP/RSTP': 'GitBranch',
  'LACP/PAgP concepts': 'Link2',
  'TF-IDF': 'Binary',
  'Random Forest': 'Network',
  Xception: 'Cpu',
  CNN: 'Cpu'
}


/* Concept -> color: keeps symbols lively instead of flat monochrome.
   Keyed by LUCIDE ICON NAME so chips, modals and lab markers stay consistent. */
export const ICON_COLORS = {
  /* routing & paths - orange */
  Waypoints: '#fb923c', CornerDownRight: '#fb923c', Zap: '#fb923c', Share2: '#fb923c',
  Route: '#fb923c', Milestone: '#fb923c', ArrowRightLeft: '#fb923c', RefreshCw: '#fb923c',
  GitMerge: '#fb923c',
  /* switching & topology - blue */
  Layers: '#38bdf8', GitBranch: '#38bdf8', Link2: '#38bdf8', Grid2x2: '#38bdf8',
  Network: '#38bdf8', Boxes: '#38bdf8', Building2: '#38bdf8', Table2: '#38bdf8',
  Tags: '#38bdf8', Globe: '#38bdf8', AppWindow: '#38bdf8',
  /* security - rose */
  ShieldAlert: '#fb7185', ShieldCheck: '#fb7185', ShieldHalf: '#fb7185', Lock: '#fb7185',
  KeyRound: '#fb7185', ListFilter: '#fb7185', ScanFace: '#fb7185',
  /* services & voice - violet */
  ServerCog: '#a78bfa', Database: '#a78bfa', GlobeLock: '#a78bfa', ScrollText: '#a78bfa',
  AudioLines: '#a78bfa', PhoneCall: '#a78bfa', Wifi: '#a78bfa', SlidersHorizontal: '#a78bfa',
  Sliders: '#a78bfa', ListOrdered: '#a78bfa', Terminal: '#a78bfa',
  /* monitoring & labs - green */
  Activity: '#34d399', ScanSearch: '#34d399', Radar: '#34d399', Gauge: '#34d399',
  FlaskConical: '#34d399',
  /* AI / ML - amber */
  BrainCircuit: '#fbbf24', Cpu: '#fbbf24', FileBarChart2: '#fbbf24', Binary: '#fbbf24',
  FileWarning: '#fbbf24',
  /* about-fact icons */
  GraduationCap: '#fbbf24',
  MapPin: '#fb7185',
}
