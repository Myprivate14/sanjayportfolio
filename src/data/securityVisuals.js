/* Galleries for the two Security Lab Projects. Every asset lives in
 * public/images/security-projects/ and is clearly labelled inside the
 * artwork itself as SIMULATED / ILLUSTRATIVE — never presented as
 * genuine captured lab evidence. Filenames must exist on disk; the
 * interaction test asserts all six load for each project. */

const base = 'images/security-projects'

const sp01 = [
  { src: `${base}/sp-01/project-thumbnail.svg`, caption: 'Project thumbnail — SP-01 workstation overview' },
  { src: `${base}/sp-01/wireshark-packet-capture.svg`, caption: 'Wireshark packet capture (simulated lab visual)' },
  { src: `${base}/sp-01/nmap-terminal.svg`, caption: 'Nmap host discovery & port scan terminal (simulated)' },
  { src: `${base}/sp-01/network-topology.svg`, caption: 'Lab network topology (illustrative diagram)' },
  { src: `${base}/sp-01/protocol-analysis.svg`, caption: 'Protocol analysis — TCP, UDP, DNS, ARP, ICMP' },
  { src: `${base}/sp-01/project-workflow.svg`, caption: 'Project workflow (illustrative diagram)' }
]

const sp02 = [
  { src: `${base}/sp-02/project-thumbnail.svg`, caption: 'Project thumbnail — SP-02 monitoring workstation' },
  { src: `${base}/sp-02/event-viewer.svg`, caption: 'Windows Event Viewer — Security log, Events 4624/4625 (simulated)' },
  { src: `${base}/sp-02/sysmon-monitoring.svg`, caption: 'Sysmon Operational events (sample data)' },
  { src: `${base}/sp-02/powershell-events.svg`, caption: 'PowerShell Get-WinEvent queries (simulated)' },
  { src: `${base}/sp-02/splunk-dashboard.svg`, caption: 'Splunk security monitoring dashboard (sample data)' },
  { src: `${base}/sp-02/security-workflow.svg`, caption: 'Security monitoring workflow (illustrative diagram)' }
]

export const securityGalleries = {
  'traffic-analysis': sp01,
  'windows-monitoring': sp02
}

export default securityGalleries
