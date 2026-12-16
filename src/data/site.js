/* ---------------------------------------------------------------------------
 * Central site data — profile, navigation, contact.
 * Edit this file to update personal details across the whole site.
 * ------------------------------------------------------------------------- */

export const profile = {
  name: 'Sanjay Kumar',
  firstName: 'Sanjay',
  role: 'Network Engineer | NOC | Routing & Switching | Network Troubleshooting',
  location: 'Hyderabad, Telangana, India',
  email: 'sanjaykumartummala@gmail.com',
  github: 'https://github.com/Myprivate14',
  linkedin: 'https://www.linkedin.com/in/sanjaykumarcs/',
  aboutParagraphs: [
    'I am a Computer Science graduate focused on network engineering and IT infrastructure. I enjoy understanding how networks communicate, configuring routing and switching environments, and troubleshooting connectivity through hands-on lab practice.',
    'My practical learning includes IPv4 addressing, subnetting, VLANs, DHCP, static routing, OSPF and packet analysis using GNS3, Cisco Packet Tracer and Wireshark.',
    'Alongside networking, I have foundational exposure to cybersecurity, Windows security monitoring and public-source OSINT research. I am continuously improving my technical skills through practical labs and independent projects.'
  ],
  education: {
    degree: 'B.Tech Computer Science & Engineering',
    university: 'Amrita Vishwa Vidyapeetham, Chennai',
    graduation: 'December 2024'
  },
  focus: ['Routing & Switching', 'NOC Operations', 'Network Troubleshooting', 'IT Infrastructure Support'],
  learningThrough: ['GNS3 labs', 'Cisco Packet Tracer', 'Wireshark packet analysis'],
  // Real resume PDF provided by Sanjay (public/Sanjay_Network_Engineer.pdf).
  // Buttons open public/resume/ — a viewer page with its own paper favicon and
  // 'Sanjay Kumar Resume' tab title; the PDF is embedded inside it.
  // The Hero button only renders as a link when available is true — never fake a download.
  resume: {
    available: true,
    file: 'Sanjay_Network_Engineer.pdf',
    page: 'resume/index.html',
    note: 'Open the resume in a new tab'
  }
}

/* Primary navigation — flat list for the floating capsule nav.
 * `id` must match a <section id="...">. Sub-sections (cybersecurity,
 * academic, volunteer) map to their parent nav item in Navbar.jsx. */
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'networking-projects', label: 'Projects' },
  { id: 'labs', label: 'Labs' },
  { id: 'research', label: 'Research' },
  { id: 'training', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' }
]

/* Maps sub-section ids to the nav item that should appear active. */
export const navSectionMap = {
  'cybersecurity-projects': 'networking-projects',
  'academic-projects': 'networking-projects',
  volunteer: 'training'
}

export const footerNote = 'Networking-first portfolio · Built with React, Vite & Framer Motion'
