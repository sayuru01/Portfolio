import { useEffect, useState } from 'react';
import {
  Award,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  Terminal,
  Trophy,
  UsersRound,
  X,
} from 'lucide-react';
import {
  siCisco,
  siGit,
  siPearson,
  siPython,
  siWireshark,
} from 'simple-icons';
import './App.css';

const navItems = ['Home', 'About', 'Projects', 'Skills', 'Labs', 'Contact'];

const technicalSkills = [
  {
    title: '1.0: Network Fundamentals',
    description:
      'IPv4 subnetting (FLSM & VLSM), IPv6 addressing (Global Unicast, Link-Local, EUI-64), OSI 7-layer model, TCP/UDP, ARP, ICMP, PC hardware diagnostics, and UTP/Fiber media handling.',
    logo: siCisco,
    accent: '#48c4f0',
  },
  {
    title: '2.0: Network Access',
    description:
      'VLANs (Data/Voice), 802.1Q trunking, STP (Rapid PVST+), EtherChannel (LACP), CDP/LLDP, and switch port security with Sticky MAC.',
    logo: siCisco,
    accent: '#54d5c1',
  },
  {
    title: '3.0: IP Connectivity',
    description:
      'Inter-VLAN routing (Router-on-a-Stick & L3 SVI), static, default & floating routes, and single-area OSPFv2 (adjacencies, DR/BDR).',
    logo: siCisco,
    accent: '#9aa5ff',
  },
  {
    title: '4.0: IP Services',
    description:
      'Static/Dynamic NAT & PAT (Overload), DHCP server & relay agent, DNS, NTP, SNMP, Syslog, SSH remote management, and Linux & Windows Server basics.',
    logo: siCisco,
    accent: '#ffb36b',
  },
  {
    title: '5.0: Security Fundamentals',
    description:
      'Standard & Extended ACLs, switch port security (Sticky MAC), DHCP Snooping, and Dynamic ARP Inspection (DAI).',
    logo: siCisco,
    accent: '#c18bff',
  },
  {
    title: '6.0: Automation & Programmability',
    description:
      'Mininet, Open vSwitch (OVS), Ryu SDN Controller, OpenFlow 1.3, Python Network Sockets, REST APIs & JSON.',
    logo: siPython,
    accent: '#f08c62',
  },
];

const toolchain = [
  { name: 'Cisco Packet Tracer', icon: siCisco, color: '#1ba0d7' },
  { name: 'GNS3', src: '/images/toolchain/gns3.svg', color: '#00a5ce' },
  { name: 'Wireshark', icon: siWireshark, color: '#1676d2', logoClass: 'wireshark' },
  { name: 'Cisco IOS CLI', icon: siCisco, color: '#44d18b' },
  { name: 'PuTTY', src: '/images/toolchain/putty.svg', color: '#6f91ff' },
  { name: 'Python', icon: siPython, color: '#ffd43b' },
  { name: 'Git', icon: siGit, color: '#f05032' },
];

const contactDetails = [
  {
    title: 'Email Address',
    value: 'sayurumalshankks@gmail.com',
    href: 'mailto:sayurumalshankks@gmail.com',
    Icon: Mail,
    tone: 'violet',
  },
  {
    title: 'GitHub Profile',
    value: 'github.com/sayuru01',
    href: 'https://github.com/sayuru01',
    Icon: GithubMark,
    tone: 'cyan',
  },
  {
    title: 'LinkedIn Profile',
    value: 'linkedin.com/in/sayuru-malshan',
    href: 'https://www.linkedin.com/in/sayuru-malshan',
    Icon: LinkedInMark,
    tone: 'blue',
  },
  {
    title: 'Location',
    value: 'Sri Lanka',
    Icon: MapPin,
    tone: 'green',
  },
];

function createProjectPreview(scene) {
  const diagrams = {
    routing: `
      <g fill="none" stroke="#38bdf8" stroke-width="5">
        <path d="M266 308h170m104 0h170M318 328l-85 112m459-112 85 112"/>
      </g>
      <g fill="#111d36" stroke="#54d6ff" stroke-width="4">
        <circle cx="266" cy="308" r="43"/><circle cx="488" cy="308" r="48"/>
        <circle cx="710" cy="308" r="43"/><rect x="194" y="420" width="72" height="48" rx="8"/>
        <rect x="758" y="420" width="72" height="48" rx="8"/>
      </g>
      <g fill="#d9e8ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">
        <text x="266" y="316">R1</text><text x="488" y="316">R2</text>
        <text x="710" y="316">R3</text><text x="230" y="450">LAN A</text>
        <text x="794" y="450">LAN B</text>
      </g>
      <text x="488" y="178" fill="#61d6ff" font-family="Arial,sans-serif" font-size="23" text-anchor="middle">STATIC + DEFAULT ROUTING</text>`,
    dhcp: `
      <g fill="none" stroke="#44c7f4" stroke-width="5">
        <path d="M480 235v85M480 320 290 410m190-90 190 90M290 410H168m122 0v67m190-67h122m-122 0v67"/>
      </g>
      <g fill="#121e37" stroke="#55d5ff" stroke-width="4">
        <circle cx="480" cy="208" r="46"/><rect x="242" y="378" width="96" height="62" rx="10"/>
        <rect x="622" y="378" width="96" height="62" rx="10"/>
        <rect x="130" y="468" width="76" height="48" rx="8"/><rect x="252" y="468" width="76" height="48" rx="8"/>
        <rect x="572" y="468" width="76" height="48" rx="8"/><rect x="694" y="468" width="76" height="48" rx="8"/>
      </g>
      <g fill="#d9e8ff" font-family="Arial,sans-serif" font-size="17" text-anchor="middle">
        <text x="480" y="215">DHCP</text><text x="290" y="414">SW1</text><text x="670" y="414">SW2</text>
        <text x="290" y="368" fill="#59d7ff">VLAN 10</text><text x="670" y="368" fill="#a88aff">VLAN 20</text>
        <text x="480" y="566" fill="#61d6ff" font-size="23">802.1Q  /  INTER-VLAN LAB</text>
      </g>`,
    sdn: `
      <g fill="none" stroke="#4ecff3" stroke-width="4">
        <path d="M480 205 270 355m210-150 210 150M270 355 185 470m85-115 180 115m30-115 180 115m30-115 85 115"/>
      </g>
      <g fill="#101d36" stroke="#56d5ff" stroke-width="4">
        <rect x="390" y="144" width="180" height="82" rx="16"/>
        <rect x="210" y="320" width="120" height="76" rx="14"/>
        <rect x="420" y="320" width="120" height="76" rx="14"/>
        <rect x="630" y="320" width="120" height="76" rx="14"/>
        <circle cx="185" cy="480" r="26"/><circle cx="450" cy="480" r="26"/>
        <circle cx="750" cy="480" r="26"/>
      </g>
      <g fill="#e1edff" font-family="Arial,sans-serif" font-size="19" text-anchor="middle">
        <text x="480" y="194">RYU CONTROLLER</text>
        <text x="270" y="365">OVS 1</text><text x="480" y="365">OVS 2</text><text x="690" y="365">OVS 3</text>
        <text x="480" y="566" fill="#8d8cff" font-size="23">OPENFLOW 1.3  /  IoMT SECURITY</text>
      </g>
      <circle cx="750" cy="480" r="10" fill="#fb7185"/>`,
    robotics: `
      <g fill="none" stroke="#304462" stroke-width="13" stroke-linecap="square">
        <path d="M160 180h640v360H160zM280 180v245h150M430 300h240v240M550 180v70h130v110M160 390h75v150M800 360h-85"/>
      </g>
      <g fill="none" stroke="#48d6f1" stroke-width="5">
        <path d="M204 224h190v120h-70v110h170v-95h105v120h130"/>
      </g>
      <g fill="#121e37" stroke="#b48cff" stroke-width="4">
        <circle cx="204" cy="224" r="16"/><circle cx="728" cy="479" r="16"/>
      </g>
      <rect x="445" y="336" width="70" height="58" rx="18" fill="#172746" stroke="#ffd166" stroke-width="4"/>
      <circle cx="465" cy="358" r="5" fill="#ffd166"/><circle cx="495" cy="358" r="5" fill="#ffd166"/>
      <text x="480" y="590" fill="#61d6ff" font-family="Arial,sans-serif" font-size="23" text-anchor="middle">MAZEMASTER  /  AUTONOMOUS ROBOT</text>`,
    coffee: `
      <g fill="none" stroke-width="5">
        <path d="M480 208v90M480 298 215 420m265-122 245 122M480 298 480 430M215 420H100m115 0v75M725 420h130m-130 0v75M480 430v65" stroke="#bd91ff"/>
      </g>
      <g fill="#fff" stroke-width="4">
        <rect x="405" y="150" width="150" height="70" rx="18" stroke="#bd91ff"/>
        <rect x="402" y="280" width="156" height="80" rx="18" stroke="#58c9ee"/>
        <rect x="65" y="480" width="120" height="54" rx="12" stroke="#58c9ee"/>
        <rect x="420" y="480" width="120" height="54" rx="12" stroke="#f08cc6"/>
        <rect x="795" y="480" width="120" height="54" rx="12" stroke="#b48cff"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="18" text-anchor="middle">
        <text x="480" y="193">ROUTER</text><text x="480" y="327">CORE SWITCH</text>
        <text x="125" y="513">POS / VLAN 20</text><text x="480" y="513">GUEST / VLAN 30</text>
        <text x="855" y="513">MGMT / VLAN 99</text>
      </g>
      <text x="480" y="570" fill="#d5b9ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">COFFEE SHOP SECURE NETWORK</text>`,
    enterprise: `
      <g fill="none" stroke="#aa8cff" stroke-width="5">
        <path d="M165 315h160m110 0h110m110 0h160M380 356v90m200-90v90"/>
      </g>
      <g fill="#fff" stroke-width="4">
        <circle cx="120" cy="315" r="42" stroke="#64c8f2"/>
        <rect x="325" y="270" width="110" height="90" rx="14" stroke="#9272ed"/>
        <rect x="545" y="270" width="110" height="90" rx="14" stroke="#eb84bf"/>
        <rect x="765" y="270" width="110" height="90" rx="14" stroke="#64c8f2"/>
        <rect x="320" y="440" width="120" height="65" rx="12" stroke="#eb84bf"/>
        <rect x="540" y="440" width="120" height="65" rx="12" stroke="#9272ed"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="18" text-anchor="middle">
        <text x="120" y="322">WAN</text><text x="380" y="322">R1</text>
        <text x="600" y="322">CORE</text><text x="820" y="322">SERVER</text>
        <text x="380" y="479">VLAN 50</text><text x="600" y="479">NAT / PAT</text>
      </g>
      <text x="480" y="560" fill="#d5b9ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">ACL  /  SERVER VLAN  /  NAT OVERLOAD</text>`,
    corporate: `
      <g fill="none" stroke="#64c8f2" stroke-width="5">
        <path d="M480 220v110M480 330 210 445m270-115v115m0-115 270 115"/>
      </g>
      <g fill="#fff" stroke-width="4">
        <rect x="405" y="160" width="150" height="72" rx="18" stroke="#9871ed"/>
        <rect x="400" y="300" width="160" height="72" rx="16" stroke="#64c8f2"/>
        <rect x="105" y="420" width="210" height="86" rx="14" stroke="#f08cc6"/>
        <rect x="375" y="420" width="210" height="86" rx="14" stroke="#b48cff"/>
        <rect x="645" y="420" width="210" height="86" rx="14" stroke="#64c8f2"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="19" text-anchor="middle">
        <text x="480" y="203">ROUTER</text><text x="480" y="343">CORE SWITCH</text>
        <text x="210" y="467">HR / VLAN 10</text><text x="210" y="491">ACCESS SWITCH</text>
        <text x="480" y="467">FINANCE / VLAN 20</text><text x="480" y="491">802.1Q TRUNK</text>
        <text x="750" y="467">IT + SALES / 30, 40</text><text x="750" y="491">DHCP POOLS</text>
      </g>`,
    ospf: `
      <g fill="none" stroke="#a98aff" stroke-width="6">
        <path d="M280 420 480 205l200 215H280Z"/>
        <path d="M280 420 480 490m200-70-200 70"/>
      </g>
      <g fill="#fff" stroke="#62c9ee" stroke-width="4">
        <circle cx="280" cy="420" r="54"/><circle cx="480" cy="205" r="54"/>
        <circle cx="680" cy="420" r="54"/>
        <rect x="418" y="455" width="124" height="66" rx="12" stroke="#ef8bc1"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">
        <text x="280" y="428">R1</text><text x="480" y="213">R2</text><text x="680" y="428">R3</text>
        <text x="480" y="495">AREA 0</text>
      </g>
      <text x="480" y="566" fill="#d5b9ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">OSPF  /  REDUNDANT WAN MESH</text>`,
    eigrp: `
      <g fill="none" stroke="#64c8f2" stroke-width="6">
        <path d="M300 330h360m-300 40L210 465m450-95 150 95"/>
      </g>
      <g fill="#fff" stroke-width="4">
        <circle cx="300" cy="330" r="58" stroke="#b48cff"/>
        <circle cx="660" cy="330" r="58" stroke="#ed8bc1"/>
        <rect x="115" y="440" width="190" height="68" rx="14" stroke="#64c8f2"/>
        <rect x="655" y="440" width="190" height="68" rx="14" stroke="#64c8f2"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="20" text-anchor="middle">
        <text x="300" y="338">BRANCH</text><text x="660" y="338">MAIN HUB</text>
        <text x="210" y="482">192.168.1.0/24</text><text x="750" y="482">192.168.2.0/24</text>
      </g>
      <text x="480" y="565" fill="#d5b9ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">EIGRP  /  AUTONOMOUS SYSTEM 1</text>`,
    branch: `
      <g fill="none" stroke="#ae8aff" stroke-width="6">
        <path d="M210 320h210m110 0h220M265 365l-75 100m130-100v100m285-100v100m130-100 75 100"/>
      </g>
      <g fill="#fff" stroke-width="4">
        <circle cx="210" cy="320" r="48" stroke="#61c9f0"/>
        <circle cx="475" cy="320" r="52" stroke="#ed8bc1"/>
        <circle cx="740" cy="320" r="48" stroke="#61c9f0"/>
        <rect x="120" y="450" width="110" height="60" rx="12" stroke="#61c9f0"/>
        <rect x="420" y="450" width="110" height="60" rx="12" stroke="#b48cff"/>
        <rect x="685" y="450" width="110" height="60" rx="12" stroke="#61c9f0"/>
      </g>
      <g fill="#33415d" font-family="Arial,sans-serif" font-size="18" text-anchor="middle">
        <text x="210" y="328">COLOMBO</text><text x="475" y="328">KANDY</text>
        <text x="740" y="328">BADULLA</text>
        <text x="175" y="485">STATIC WAN</text><text x="475" y="485">DHCP / IPAM</text>
        <text x="740" y="485">STATIC WAN</text>
      </g>
      <text x="480" y="566" fill="#d5b9ff" font-family="Arial,sans-serif" font-size="21" text-anchor="middle">MULTI-BRANCH  /  SERIAL WAN LINKS</text>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#101c33"/><stop offset="1" stop-color="#080d19"/></linearGradient>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="#355071" stroke-opacity=".27" stroke-width="1"/></pattern>
    </defs>
    <rect width="960" height="600" fill="url(#bg)"/>
    <rect width="960" height="600" fill="url(#grid)"/>
    <rect x="0" y="0" width="960" height="54" fill="#0c1425" fill-opacity=".92"/>
    <circle cx="25" cy="27" r="6" fill="#53d5ff"/><circle cx="47" cy="27" r="6" fill="#9274ff"/><circle cx="69" cy="27" r="6" fill="#41536e"/>
    <text x="104" y="33" fill="#91a5c4" font-family="Arial,sans-serif" font-size="17" letter-spacing="2">NETWORK LAB  /  ${scene.toUpperCase()}</text>
    ${diagrams[scene]}
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const projects = [
  {
    title: 'Small Business Network Design & Security Deployment',
    stack:
      'Cisco Packet Tracer / VLANs / Extended ACL / SSHv2 / DHCP / PortFast / Router-on-a-Stick',
    accent: '#a177ff',
    category: 'Coffee Shop / Small Business',
    repo: 'https://github.com/sayuru01/Cisco-Small-Business-Network-Design',
    image: '/images/cofeeaahop.png',
    description:
      'Designed and deployed a complete, secure network infrastructure for a commercial coffee shop in Cisco Packet Tracer. Segregated Management (VLAN 10), POS (VLAN 20), Guest Wi-Fi (VLAN 30), and Switch Management (VLAN 99) using Router-on-a-Stick routing, centralized DHCP, Spanning-Tree PortFast, Extended ACLs to isolate guest Wi-Fi traffic, and encrypted SSHv2 remote management.',
    commands: [],
  },
  {
    title: 'Enterprise Network Security (ACLs), Shared Server VLAN & NAT Overload',
    stack:
      'Standard ACL / NAT Overload (PAT) / VLAN 50 / Network Security / Cisco 2911',
    accent: '#5c9dff',
    category: 'Enterprise / Security',
    repo: 'https://github.com/sayuru01/Cisco-Corporate-Network-Part2-Security-NAT',
    image: '/images/multivlan%206.png',
    description:
      'Upgraded a multi-department corporate network into an internet-ready enterprise environment. Isolated shared resources in a dedicated Server Room (VLAN 50 - 192.168.50.0/24), implemented Standard ACLs (access-list 10) to restrict Sales (VLAN 40) from accessing sensitive Finance (VLAN 20) servers, and configured NAT Overload (PAT) for external WAN internet translation.',
    commands: [],
  },
  {
    title: 'Multi-VLAN Corporate Network & Centralized DHCP Architecture',
    stack:
      'VLANs / 802.1Q Trunking / Inter-VLAN Routing / DHCP Server / CCNA',
    accent: '#54d4e5',
    category: 'Enterprise / VLANs & DHCP',
    repo: 'https://github.com/sayuru01/Cisco-Corporate-Network-Part1-VLAN-DHCP',
    image: '/images/multi%20vlan5.png',
    description:
      'Designed a two-tier enterprise switching and routing architecture connecting HR (VLAN 10), Finance (VLAN 20), IT (VLAN 30), and Sales (VLAN 40). Configured 802.1Q trunking across core and access switches, Router-on-a-Stick sub-interfaces, and automated router-based DHCP pools with static IP exclusions.',
    commands: [],
  },
  {
    title: 'Dynamic Routing & Redundant Mesh Topology with OSPF',
    stack: 'OSPF / Dynamic Routing / WAN Serial / Load Balancing / Full-Mesh',
    accent: '#a78bfa',
    category: 'Routing / OSPF',
    repo: 'https://github.com/sayuru01/Cisco-Packet-Tracer-OSPF-Routing-',
    image: '/images/ospf.png',
    description:
      'Engineered a fault-tolerant, triangular full-mesh three-router WAN topology using single-area OSPF (Area 0). Configured inverse wildcard masks, Serial DCE/DTE clock synchronization, and cost-based dynamic path selection to ensure rapid network convergence and equal-cost load balancing across three distinct LAN segments.',
    commands: [],
  },
  {
    title: 'Multi-Branch Dynamic Routing using EIGRP',
    stack: 'EIGRP / Cisco 2811 / Dynamic Routing / Subnetting',
    accent: '#48d7c6',
    category: 'Routing / Branch WAN',
    repo: 'https://github.com/sayuru01/Cisco-Packet-Tracer-EIGRP-Routing',
    image: '/images/eigrp.png',
    description:
      'Built a dual-branch enterprise network connecting a Branch Office (192.168.1.0/24) and a Main Server Hub (192.168.2.0/24) via Cisco 2811 routers using EIGRP (AS 1). Established dynamic neighbor adjacencies, rapid route convergence, and seamless end-to-end communication between client workstations and enterprise servers.',
    commands: [],
  },
  {
    title: 'Multi-Branch Static Routing & IP Address Management (IPAM)',
    stack: 'Static Routing / DHCP / IPAM / WAN Serial / Subnetting',
    accent: '#63b8ff',
    category: 'Routing / Static WAN & DHCP',
    repo: 'https://github.com/sayuru01/Cisco-Packet-Tracer-Static-Routing',
    image: '/images/1.png',
    description:
      'Configured a multi-branch network connecting regional offices (Colombo, Kandy, and Badulla) over /30 Serial WAN links using manual ip route tables and HWIC-2T modules. Implemented router-based DHCP pools with IP address exclusions (.1 - .99) to reserve static addresses for network infrastructure.',
    commands: [],
  },
  {
    title: 'Multi-Branch Network Design: Static Routing & DHCP',
    stack: 'DHCP Server / Static Routing / IPAM / WAN Serial / Cisco Packet Tracer',
    accent: '#55d6c2',
    category: 'Routing / Static WAN & DHCP',
    repo: 'https://github.com/sayuru01/Cisco-Packet-Tracer-DHCP-Routing',
    image: '/images/dhcp.png',
    description:
      'Designed a dual-branch network connecting Colombo and Kandy offices over a /30 Serial link. Implemented inter-branch Static Routing alongside router-based DHCP pools (ip dhcp pool web) and IP address exclusions (.1 - .99) to automate client IP allocation.',
    commands: [],
  },
];

const certifications = [
  {
    title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft Corporation',
    detail: 'Credential ID: 1249-5473',
    brand: 'microsoft',
    credentialUrl:
      'https://www.credly.com/badges/7e2ecca2-3135-4fa1-847b-7b3f027204e2/public_url',
  },
  {
    title: 'Aviatrix Certified Engineer – Multicloud Network Associate (ACE)',
    issuer: 'Aviatrix, Inc.',
    detail: 'ACE ID: 2025-30366 · Valid Through: 2028',
    brand: 'aviatrix',
    credentialUrl:
      'https://www.credly.com/badges/eee6cef3-a0ab-45cc-b159-9def7ddfb075/public_url',
  },
  {
    title: 'Cisco Networking Academy – CyberOps Associate',
    issuer: 'Cisco Networking Academy',
    detail: 'Verified Course Completion Badge',
    brand: 'cisco',
    credentialUrl:
      'https://www.credly.com/badges/efcefe36-3ff5-442c-bc65-9e9c8bfd8257/public_url',
  },
  {
    title: 'Cisco Networking Academy – Junior Cybersecurity Analyst',
    issuer: 'Cisco Networking Academy',
    detail: 'Career Path Exam Credential',
    brand: 'cisco',
    credentialUrl:
      'https://www.credly.com/badges/8a9a9953-9671-42f9-aac1-1602c8bfc573/public_url',
  },
  {
    title: 'Cisco Networking Academy – Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    detail: 'Verified Digital Badge',
    brand: 'cisco',
    credentialUrl:
      'https://www.credly.com/badges/f00d8d4b-0227-4f3e-8031-12e9be84ecf6/public_url',
  },
  {
    title: 'Cisco Networking Academy – Digital Awareness',
    issuer: 'Cisco Networking Academy',
    detail: 'Verified Digital Badge',
    brand: 'cisco',
    credentialUrl:
      'https://www.credly.com/badges/4452ea3d-65a3-4b6c-b252-51636594274d/public_url',
  },
  {
    title: '[DL-00-A01] Digital Awareness',
    issuer: 'Open Education and Development Group',
    detail: 'Verified Digital Badge',
    brand: 'open-education',
    credentialUrl:
      'https://www.credly.com/badges/33cb2679-1c52-43f7-8c8d-7acaa2a3ca39/public_url',
  },
];

const courseCertificates = [
  {
    title: 'Python for Beginners',
    issuer: 'Center for Open and Distance Learning (CODL), University of Moratuwa',
    detail: 'Verified course credential',
    brand: 'moratuwa',
    credentialUrl:
      'https://open.uom.lk/lms/mod/customcert/verify_certificate.php?code=QzLDadAvAG&qrcode=1',
  },
  {
    title: 'Web Design for Beginners',
    issuer: 'Center for Open and Distance Learning (CODL), University of Moratuwa',
    detail: 'Verified course credential',
    brand: 'moratuwa',
    credentialUrl:
      'https://open.uom.lk/lms/mod/customcert/verify_certificate.php?code=TjEGpsWR9F&qrcode=1',
  },
  {
    title: 'Front-End Web Development',
    issuer: 'Center for Open and Distance Learning (CODL), University of Moratuwa',
    detail: 'Verified course credential',
    brand: 'moratuwa',
    credentialUrl:
      'https://open.uom.lk/lms/mod/customcert/verify_certificate.php?code=0EoNJ2cpa6&qrcode=1',
  },
  {
    title: 'HCIA-5G Course Certificate',
    issuer: 'Huawei Talent Online',
    detail: 'Course assessment completion',
    brand: 'huawei',
    credentialUrl: '/certificates/huawei-hcia-5g.png',
  },
  {
    title: 'Cyber Security & Ethical Hacking Course',
    issuer: 'Nenasala Peradeniya',
    detail: 'Certificate of Completion',
    brand: 'nenasala',
    credentialUrl: '/certificates/nenasala-cyber-security.png',
  },
];

const diplomas = [
  {
    title: 'B.Sc. (Hons) in Information Technology',
    provider: 'Uva Wellassa University of Sri Lanka',
    detail: "Dean's List (Semester 1) · Network & Systems Infrastructure Track",
    brand: 'uwu',
  },
  {
    title: 'Diploma in Computer Hardware & Networking',
    provider: 'Sri Lanka Vocational Training Authority (SLVTC / VTA)',
    detail: 'PC diagnostics, network cabling, routing, and switching infrastructure',
    brand: 'vta',
  },
  {
    title: 'Diploma in Information Technology',
    provider: 'University of Colombo',
    detail: 'Information systems, computer networks, systems administration, and programming',
    brand: 'colombo',
  },
  {
    title: 'Diploma in Information Technology',
    provider: 'Pearson (UK)',
    detail: 'Applied computing, IT frameworks, and international systems standards',
    brand: 'pearson',
  },
  {
    title: 'Diploma in English',
    provider: 'Pearson (UK)',
    detail: 'Advanced language proficiency, professional communication, and business English',
    brand: 'pearson',
  },
];

const leadershipExperiences = [
  {
    title: 'Project Chair — UVA Extreme (2025) Hackathon',
    organization: 'IEEE Student Branch of Uva Wellassa University',
    description:
      "Directed the overall planning, competitive programming platform operations, and team logistics for the university's annual flagship coding hackathon.",
    tag: 'Flagship Hackathon',
    Icon: Trophy,
    tone: 'violet',
  },
  {
    title: 'Project Chair — "Hello World" Technical Initiative',
    organization: 'Rotaract Club of FOSS Community',
    description:
      'Chaired and organized hands-on enablement workshops on Git and GitHub fundamentals, empowering first-year undergraduates with version control and collaborative project tools.',
    tag: 'Technical Workshop',
    Icon: Terminal,
    tone: 'teal',
  },
  {
    title: 'Head of Membership Development & Executive Committee Member',
    organization: 'IEEE Computer Society Chapter - UWU',
    description:
      'Spearheaded student member onboarding, engagement initiatives, and retention strategies. Awarded "IEEE Volunteer of the Month (August)" for outstanding community service.',
    tag: 'Award: Volunteer of the Month',
    Icon: Award,
    tone: 'cyan',
  },
  {
    title: 'Chief Coordinator — Career Guidance Club',
    organization: 'Career Guidance Unit - Uva Wellassa University',
    description:
      'Supervised professional development workshops, corporate webinars, and industry connect sessions for university undergraduates.',
    tag: 'Industry Connect',
    Icon: UsersRound,
    tone: 'blue',
  },
];

function SocialIcon({ label, href, children }) {
  return (
    <a className="social-link" href={href} aria-label={label}>
      {children}
    </a>
  );
}

const credentialLogoAssets = {
  aviatrix: '/images/credentials/aviatrix-mark.svg',
  colombo: '/images/credentials/colombo.png',
  moratuwa: '/images/credentials/uom-mark.png',
  uwu: '/images/credentials/uwu.jpg',
  vta: '/images/credentials/vta.jpg',
};

function CredentialLogo({ brand }) {
  if (credentialLogoAssets[brand]) {
    return <img src={credentialLogoAssets[brand]} alt="" aria-hidden="true" />;
  }

  if (brand === 'microsoft') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="#f25022" d="M2 2h13v13H2z" />
        <path fill="#7fba00" d="M17 2h13v13H17z" />
        <path fill="#00a4ef" d="M2 17h13v13H2z" />
        <path fill="#ffb900" d="M17 17h13v13H17z" />
      </svg>
    );
  }

  if (brand === 'huawei') {
    return (
      <span className="huawei-logo">
        <img
          src="https://cdn.simpleicons.org/huawei/EF4444"
          alt=""
          aria-hidden="true"
          onError={(event) => {
            event.currentTarget.hidden = true;
            event.currentTarget.nextElementSibling?.removeAttribute('hidden');
          }}
        />
        <svg viewBox="0 0 32 32" aria-hidden="true" hidden>
          <path
            fill="#ef4444"
            d="M15.9 17.1c-2.1-3.1-5.8-8.5-8-11.2-.8-1-2.1-.7-2.5.5-.8 2.5-.8 5.2.2 7.7.9 2.4 2.6 4.1 5 5.1 1.7.7 3.5.6 5.3-.1Zm.2 0c2.1-3.1 5.8-8.5 8-11.2.8-1 2.1-.7 2.5.5.8 2.5.8 5.2-.2 7.7-.9 2.4-2.6 4.1-5 5.1-1.7.7-3.5.6-5.3-.1Zm-1.2-.8c-.5-3.8-1.3-10-1.8-13.2-.2-1.2-1.4-1.7-2.4-.8-2 1.7-3.4 4-3.9 6.6-.5 2.5.1 4.9 1.6 7 1.1 1.5 2.7 2.5 4.6 2.9Zm2.2 0c.5-3.8 1.3-10 1.8-13.2.2-1.2 1.4-1.7 2.4-.8 2 1.7 3.4 4 3.9 6.6.5 2.5-.1 4.9-1.6 7-1.1 1.5-2.7 2.5-4.6 2.9ZM8.1 21.3c2.8.8 5.4.3 7.9-1.5-3.4-.8-7.5-1.8-10.7-2.5-1.2-.3-2.1.7-1.7 1.9.8 2.3 2.3 4.2 4.5 5.5 2.1 1.3 4.4 1.6 6.8.9 1.8-.5 3.2-1.7 4.2-3.4Zm15.8 0c-2.8.8-5.4.3-7.9-1.5 3.4-.8 7.5-1.8 10.7-2.5 1.2-.3 2.1.7 1.7 1.9-.8 2.3-2.3 4.2-4.5 5.5-2.1 1.3-4.4 1.6-6.8.9-1.8-.5-3.2-1.7-4.2-3.4Z"
          />
        </svg>
      </span>
    );
  }

  if (brand === 'nenasala') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="M16 3 26 7v7c0 7-4.2 11.7-10 15-5.8-3.3-10-8-10-15V7l10-4Z"
          stroke="#c96d55"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="16" cy="12" r="2" fill="#e2a36a" />
        <circle cx="10.5" cy="20" r="1.7" fill="#e2a36a" />
        <circle cx="21.5" cy="20" r="1.7" fill="#e2a36a" />
        <path
          d="M16 14v2m0 0-5.5 2.5M16 16l5.5 2.5"
          stroke="#e2a36a"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (brand === 'open-education') {
    return (
      <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path
          d="m16 3 12 7-12 7L4 10l12-7Z"
          stroke="#62d1e8"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m8 12.4 8 4.7 8-4.7M8 17l8 4.7 8-4.7M8 21.6l8 4.7 8-4.7"
          stroke="#9d9cff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (brand === 'cisco') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#00bceb" d={siCisco.path} />
      </svg>
    );
  }

  if (brand === 'python') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#3776ab" d={siPython.path} />
      </svg>
    );
  }

  if (brand === 'pearson') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#00a9ce" d={siPearson.path} />
      </svg>
    );
  }

  return null;
}

function CredentialEntry({ credential }) {
  return (
    <article className="credential-entry" data-reveal>
      <div className={`credential-logo credential-logo-${credential.brand}`}>
        <CredentialLogo brand={credential.brand} />
      </div>
      <div className="credential-entry-content">
        <h4>{credential.title}</h4>
        <p className="credential-provider">
          Issuer: {credential.issuer}
          <span aria-hidden="true"> · </span>
          {credential.detail}
        </p>
        <a
          className="credential-link"
          href={credential.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`See ${credential.title} credentials (opens in a new tab)`}
        >
          See Credentials
          <ExternalLink aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function ToolchainLogo({ tool }) {
  if (tool.src) {
    return <img src={tool.src} alt="" />;
  }

  if (tool.icon) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={tool.icon.path} fill={`#${tool.icon.hex}`} />
      </svg>
    );
  }

  return null;
}

function ProjectModal({ project, onClose }) {
  return (
    <div
      className="project-modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button
          className="project-modal-close"
          type="button"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X aria-hidden="true" />
        </button>
        <img className="project-modal-image" src={project.image} alt="" />
        <div className="project-modal-content">
          <p className="project-category">{project.category}</p>
          <h2 id="project-modal-title">{project.title}</h2>
          <p className="project-stack">{project.stack}</p>
          <p className="project-modal-description">{project.description}</p>
          {project.commands.length > 0 && (
            <div className="project-commands">
              <h3>Key CLI commands</h3>
              <ul>
                {project.commands.map((command) => (
                  <li key={command}>
                    <code>{command}</code>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {project.repo && (
            <a
              className="project-repo-link"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.7a9.3 9.3 0 0 0-2.94 18.12c.47.09.64-.2.64-.45v-1.6c-2.6.57-3.15-1.1-3.15-1.1-.43-1.08-1.04-1.37-1.04-1.37-.85-.58.07-.57.07-.57.94.07 1.44.96 1.44.96.84 1.44 2.2 1.03 2.73.79.09-.61.33-1.03.6-1.27-2.08-.24-4.27-1.04-4.27-4.63 0-1.02.36-1.86.96-2.52-.1-.24-.42-1.2.09-2.49 0 0 .78-.25 2.56.96a8.9 8.9 0 0 1 4.66 0c1.78-1.21 2.56-.96 2.56-.96.51 1.29.19 2.25.09 2.49.6.66.96 1.5.96 2.52 0 3.6-2.2 4.39-4.29 4.62.34.3.64.86.64 1.74v2.43c0 .25.17.55.65.45A9.3 9.3 0 0 0 12 2.7Z" />
              </svg>
              View GitHub repository
              <ExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </section>
    </div>
  );
}

function handleContactSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = formData.get('name')?.toString().trim() || '';
  const email = formData.get('email')?.toString().trim() || '';
  const subject = formData.get('subject')?.toString().trim() || 'Portfolio contact';
  const message = formData.get('message')?.toString().trim() || '';
  const body = `Name: ${name}\r\nEmail: ${email}\r\n\r\n${message}`;
  const mailto = `mailto:sayurumalshankks@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.assign(mailto);
}

function GithubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2.7a9.3 9.3 0 0 0-2.94 18.12c.47.09.64-.2.64-.45v-1.6c-2.6.57-3.15-1.1-3.15-1.1-.43-1.08-1.04-1.37-1.04-1.37-.85-.58.07-.57.07-.57.94.07 1.44.96 1.44.96.84 1.44 2.2 1.03 2.73.79.09-.61.33-1.03.6-1.27-2.08-.24-4.27-1.04-4.27-4.63 0-1.02.36-1.86.96-2.52-.1-.24-.42-1.2.09-2.49 0 0 .78-.25 2.56.96a8.9 8.9 0 0 1 4.66 0c1.78-1.21 2.56-.96 2.56-.96.51 1.29.19 2.25.09 2.49.6.66.96 1.5.96 2.52 0 3.6-2.2 4.39-4.29 4.62.34.3.64.86.64 1.74v2.43c0 .25.17.55.65.45A9.3 9.3 0 0 0 12 2.7Z"
      />
    </svg>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.5 8.5H3.7v11h2.8v-11ZM5.1 3.3a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26ZM20.3 13.2c0-3.3-1.76-4.84-4.1-4.84a3.55 3.55 0 0 0-3.2 1.76V8.5h-2.8v11H13v-5.45c0-1.44.27-2.84 2.06-2.84 1.76 0 1.78 1.65 1.78 2.93v5.36h2.8l.66-6.3Z"
      />
    </svg>
  );
}

function App() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [aboutPortraitFailed, setAboutPortraitFailed] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    let progress = 0;
    let finishTimer;
    let hideTimer;
    let loadListener;

    const progressTimer = window.setInterval(() => {
      progress = Math.min(progress + 2, 92);
      setLoadingProgress(progress);
    }, 40);

    const finishLoading = async () => {
      await document.fonts.ready;

      const remaining = Math.max(0, 900 - (Date.now() - startedAt));
      finishTimer = window.setTimeout(() => {
        window.clearInterval(progressTimer);
        setLoadingProgress(100);
        hideTimer = window.setTimeout(() => setIsPageLoading(false), 320);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      finishLoading();
    } else {
      loadListener = finishLoading;
      window.addEventListener('load', loadListener, { once: true });
    }

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(hideTimer);
      if (loadListener) window.removeEventListener('load', loadListener);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
    );

    revealElements.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${(index % 5) * 70}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main
      className="page-shell"
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;

        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty(
          '--pointer-x',
          `${event.clientX - bounds.left}px`,
        );
        event.currentTarget.style.setProperty(
          '--pointer-y',
          `${event.clientY - bounds.top}px`,
        );
        event.currentTarget.style.setProperty('--pointer-opacity', '1');
      }}
      onPointerLeave={(event) =>
        event.currentTarget.style.setProperty('--pointer-opacity', '0')
      }
    >
      <div
        className={`network-loader${isPageLoading ? '' : ' network-loader--exit'}`}
        role="status"
        aria-live="polite"
        aria-label={`Loading portfolio: ${loadingProgress}%`}
        aria-hidden={!isPageLoading}
      >
        <div className="network-loader-content">
          <div className="network-loader-visual" aria-hidden="true">
            <span className="network-loader-ring" />
            <svg viewBox="0 0 120 120">
              <path d="M25 35 59 20l36 19-9 43-34 18-31-26 4-39Z" />
              <path d="m25 35 27 39 34 8m9-43L52 74l-31 0m38-54-7 54 43-35" />
              <circle cx="25" cy="35" r="4" />
              <circle cx="59" cy="20" r="4" />
              <circle cx="95" cy="39" r="4" />
              <circle cx="86" cy="82" r="4" />
              <circle cx="52" cy="100" r="4" />
              <circle cx="21" cy="74" r="4" />
              <circle className="network-loader-center" cx="52" cy="74" r="6" />
            </svg>
          </div>
          <p className="network-loader-kicker">S.MALSHAN <span>/</span> NETWORK ENGINEER</p>
          <h2>Building your connection</h2>
          <div className="network-loader-progress" aria-hidden="true">
            <span style={{ width: `${loadingProgress}%` }} />
          </div>
          <div className="network-loader-status">
            <span>INITIALIZING NETWORK</span>
            <strong>{loadingProgress}%</strong>
          </div>
        </div>
      </div>
      <div className="ambient-glow" aria-hidden="true" />
      <svg
        className="network-backdrop"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g className="network-backdrop-links">
          <path d="M-40 185 115 105 275 205 445 120 615 215 785 125 955 215 1125 115 1300 205 1480 115" />
          <path d="M-30 445 125 345 285 455 455 355 625 465 795 355 965 455 1135 345 1305 455 1480 355" />
          <path d="M-45 710 115 600 285 715 455 610 625 720 795 605 965 710 1135 605 1305 715 1485 600" />
          <path d="M115 105 125 345 115 600M275 205 285 455 285 715M445 120 455 355 455 610M615 215 625 465 625 720M785 125 795 355 795 605M955 215 965 455 965 710M1125 115 1135 345 1135 605M1300 205 1305 455 1305 715" />
        </g>
        <g className="network-backdrop-nodes">
          <circle cx="115" cy="105" r="3" />
          <circle cx="275" cy="205" r="3" />
          <circle cx="445" cy="120" r="3" />
          <circle cx="615" cy="215" r="3" />
          <circle cx="785" cy="125" r="3" />
          <circle cx="955" cy="215" r="3" />
          <circle cx="1125" cy="115" r="3" />
          <circle cx="1300" cy="205" r="3" />
          <circle cx="125" cy="345" r="3" />
          <circle cx="285" cy="455" r="3" />
          <circle cx="455" cy="355" r="3" />
          <circle cx="625" cy="465" r="3" />
          <circle cx="795" cy="355" r="3" />
          <circle cx="965" cy="455" r="3" />
          <circle cx="1135" cy="345" r="3" />
          <circle cx="1305" cy="455" r="3" />
          <circle cx="115" cy="600" r="3" />
          <circle cx="285" cy="715" r="3" />
          <circle cx="455" cy="610" r="3" />
          <circle cx="625" cy="720" r="3" />
          <circle cx="795" cy="605" r="3" />
          <circle cx="965" cy="710" r="3" />
          <circle cx="1135" cy="605" r="3" />
          <circle cx="1305" cy="715" r="3" />
        </g>
      </svg>
      <div className="pointer-orb" aria-hidden="true" />

      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Sayuru Malshan home">
          <span className="brand-typing" aria-hidden="true">
            S<span>.</span>Malshan
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              className={item === 'Home' ? 'nav-link active' : 'nav-link'}
              href={item === 'Home' ? '#home' : `#${item.toLowerCase()}`}
              key={item}
            >
              {item}
            </a>
          ))}
          <a className="talk-link" href="#contact">
            Let&apos;s Talk
          </a>
        </nav>
      </header>

      <section className="hero-section" id="home" data-reveal>
        <div className="hero-copy">
          <p className="eyebrow">Hi, I&apos;m</p>
          <h1>
            <span className="hero-name">Sayuru Malshan</span>
          </h1>
          <p className="role-title">Aspiring Network Engineer</p>
          <p className="hero-bio">
            IT undergraduate at Uva Wellassa University focused on enterprise
            routing, switching, and network infrastructure. Passionate about
            building reliable topologies and solving hands on connectivity
            challenges.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View My Work <span aria-hidden="true">→</span>
            </a>
            <a className="button button-secondary" href="#credentials">
              View Credentials
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 8h9m0 0-3.2-3.2M12.5 8l-3.2 3.2" />
              </svg>
            </a>
          </div>

          <div className="social-links" aria-label="Social links">
            <SocialIcon label="GitHub" href="https://github.com/sayuru01">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.7a9.3 9.3 0 0 0-2.94 18.12c.47.09.64-.2.64-.45v-1.6c-2.6.57-3.15-1.1-3.15-1.1-.43-1.08-1.04-1.37-1.04-1.37-.85-.58.07-.57.07-.57.94.07 1.44.96 1.44.96.84 1.44 2.2 1.03 2.73.79.09-.61.33-1.03.6-1.27-2.08-.24-4.27-1.04-4.27-4.63 0-1.02.36-1.86.96-2.52-.1-.24-.42-1.2.09-2.49 0 0 .78-.25 2.56.96a8.9 8.9 0 0 1 4.66 0c1.78-1.21 2.56-.96 2.56-.96.51 1.29.19 2.25.09 2.49.6.66.96 1.5.96 2.52 0 3.6-2.2 4.39-4.29 4.62.34.3.64.86.64 1.74v2.43c0 .25.17.55.65.45A9.3 9.3 0 0 0 12 2.7Z" />
              </svg>
            </SocialIcon>
            <SocialIcon
              label="LinkedIn"
              href="https://www.linkedin.com/in/sayuru-malshan"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.5 8.5H3.7v11h2.8v-11ZM5.1 3.3a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26ZM20.3 13.2c0-3.3-1.76-4.84-4.1-4.84a3.55 3.55 0 0 0-3.2 1.76V8.5h-2.8v11H13v-5.45c0-1.44.27-2.84 2.06-2.84 1.76 0 1.78 1.65 1.78 2.93v5.36h2.8l.66-6.3Z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="Email" href="mailto:sayurumalshankks@gmail.com">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" />
                <path d="m4.5 7 7.5 5.8L19.5 7" />
              </svg>
            </SocialIcon>
          </div>
        </div>

        <div className="hero-visual" aria-label="Portrait">
          <div className="portrait-halo" aria-hidden="true" />
          <div className="portrait-frame">
            {portraitFailed ? (
              <div className="portrait-fallback" aria-label="Portrait unavailable">
                <span>S</span>
              </div>
            ) : (
              <img
                src="/images/sayuru1-cutout.png"
                alt="Portrait of Sayuru"
                onError={() => setPortraitFailed(true)}
              />
            )}
          </div>
          <div className="status-card">
            <span className="status-dot" aria-hidden="true" />
            <div>
              <p className="status-title">Open to network roles</p>
              <p className="status-subtitle">Let&apos;s connect and build.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-visual" data-reveal>
          <div className="about-blob">
            {aboutPortraitFailed ? (
              <div className="about-photo-fallback" role="img" aria-label="Portrait unavailable">
                <span>KS</span>
              </div>
            ) : (
              <img
                src="/images/sayuru1-cutout.png"
                alt="K.K. Sayuru Malshan"
                onError={() => setAboutPortraitFailed(true)}
              />
            )}
          </div>
          <svg
            className="about-accent-strokes"
            viewBox="0 0 80 80"
            fill="none"
            aria-hidden="true"
          >
            <path d="M12 48c12-2 22-10 29-22M25 57c10-1 19-7 26-16M39 64c8-1 15-5 20-11" />
            <path d="m43 22 2 7 7-2" />
          </svg>
          <span className="about-accent-dot" aria-hidden="true" />
        </div>

        <div className="about-content" data-reveal>
          <p className="about-label">ABOUT ME</p>
          <h2 className="about-heading">
            <span>Building Reliable</span>
            <span className="about-heading-gradient">
              Network Infrastructure
            </span>
          </h2>
          <div className="about-description">
            <p>
              I am an Information Technology undergraduate at Uva Wellassa
              University of Sri Lanka with a dedicated focus on computer
              networking, systems administration, and cloud infrastructure. My
              journey into tech started with hands-on computer hardware
              engineering and network cabling, which built a solid foundation
              for understanding how networks operate from the ground up.
            </p>
            <p>
              Rather than pursuing software development, I have focused my
              efforts on core enterprise networking aligned with Cisco
              standards. My practical learning centers around configuring
              routing protocols, designing segmented VLANs, mastering
              IPv4/IPv6 subnetting, and analyzing traffic using Cisco Packet
              Tracer and Wireshark. This foundation is further strengthened by
              vendor credentials in Microsoft Azure and multi-cloud networking.
            </p>
            <p>
              Beyond technical configurations, I actively lead university tech
              initiatives. Having served as a Project Chair for major campus
              hackathons and an Executive Committee member in IEEE student
              chapters, I bring strong collaboration, disciplined
              troubleshooting, and team leadership to any engineering
              environment. I am currently seeking an internship to apply my
              skills to real-world network operations.
            </p>
          </div>

        </div>
      </section>

      <section className="skills-section" id="skills">
        <header className="skills-header" data-reveal>
          <h2>
            Technical <span>Skills</span>
          </h2>
          <p>
            Practical network engineering competencies, from the physical layer
            to secure services.
          </p>
        </header>

        <div className="skills-grid">
          {technicalSkills.map(({ title, description, logo, accent }) => (
            <article
              className="skill-card"
              key={title}
              data-reveal
              style={{ '--skill-accent': accent }}
            >
              <div className="skill-brand">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={logo.path} fill={`#${logo.hex}`} />
                </svg>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="toolchain-section" data-reveal>
          <h3 className="toolchain-title">TOOLCHAIN</h3>
          <ul className="toolchain-list">
            {toolchain.map((tool) => (
              <li
                className={`toolchain-badge${
                  tool.logoClass ? ` toolchain-badge--${tool.logoClass}` : ''
                }`}
                key={tool.name}
                style={{ '--tool-accent': tool.color }}
              >
                <span className="toolchain-icon">
                  <ToolchainLogo tool={tool} />
                </span>
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="projects-header" data-reveal>
          <h2 className="projects-heading">
            <span>Featured </span>
            <span className="projects-heading-gradient">Projects</span>
          </h2>
        </div>

        <div className="projects-grid" id="labs">
          {projects.map((project) => (
              <article
                className="project-card"
                key={project.title}
                data-reveal
                style={{ '--project-accent': project.accent }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-preview">
                  <img src={project.image} alt="" />
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-card-content">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-stack">{project.stack}</p>
                  <p className="project-description">{project.description}</p>
                  {project.commands.length > 0 && (
                    <div className="project-card-commands">
                      <span>KEY CLI</span>
                      <div>
                        {project.commands.map((command) => (
                          <code key={command}>{command}</code>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="project-card-actions">
                    {project.repo && (
                      <a
                        className="project-card-repo"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) => event.stopPropagation()}
                      >
                        GitHub <ExternalLink aria-hidden="true" />
                      </a>
                    )}
                    <button
                      className="project-details-button"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedProject(project);
                      }}
                    >
                      View details <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
        </div>

      </section>

      <section className="credentials-section" id="credentials">
        <header className="credentials-heading" data-reveal>
          <h2>
            Professional Certifications{' '}
            <span>&amp; Academic Credentials</span>
          </h2>
          <p className="credentials-intro">
            Industry-recognized vendor qualifications and formal higher
            education history.
          </p>
        </header>

        <div className="credentials-columns">
          <section className="credential-column" aria-labelledby="certifications-title">
            <h3 id="certifications-title">Industry Certifications (Digital Badges)</h3>
            <div className="credential-list">
              {certifications.map((credential) => (
                <CredentialEntry
                  credential={credential}
                  key={credential.title}
                />
              ))}
            </div>
            <h3 className="credential-subheading">Course Certificates</h3>
            <div className="credential-list">
              {courseCertificates.map((credential) => (
                <CredentialEntry
                  credential={credential}
                  key={credential.title}
                />
              ))}
            </div>
          </section>

          <section className="credential-column" aria-labelledby="education-title">
            <h3 id="education-title">Formal Higher Education &amp; Diplomas</h3>
            <div className="credential-list">
              {diplomas.map((diploma) => (
                <article
                  className="credential-entry"
                  key={`${diploma.title}-${diploma.provider}`}
                  data-reveal
                >
                  <div className={`credential-logo credential-logo-${diploma.brand}`}>
                    <CredentialLogo brand={diploma.brand} />
                  </div>
                  <div className="credential-entry-content">
                    <h4>{diploma.title}</h4>
                    <p className="credential-provider">{diploma.provider}</p>
                    <p className="credential-detail">{diploma.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <section
        className="leadership-section"
        id="leadership"
        aria-labelledby="leadership-title"
      >
        <header className="leadership-heading" data-reveal>
          <h2 id="leadership-title">
            Leadership, <span>Directorship &amp; Extracurriculars</span>
          </h2>
          <p>
            Demonstrating team leadership, operational execution, and community
            service.
          </p>
        </header>

        <div className="leadership-grid">
          {leadershipExperiences.map((experience) => {
            const Icon = experience.Icon;

            return (
              <article
                className={`leadership-card leadership-card--${experience.tone}`}
                key={experience.title}
                data-reveal
              >
                <div className="leadership-card-heading">
                  <span className="leadership-icon-badge">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{experience.title}</h3>
                    <p>{experience.organization}</p>
                  </div>
                </div>
                <p className="leadership-description">{experience.description}</p>
                <span className="leadership-tag">{experience.tag}</span>
              </article>
            );
          })}
        </div>
      </section>

      <footer
        className="contact-footer"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-footer-inner">
          <header className="contact-heading" data-reveal>
            <h2 id="contact-title">
              Let&apos;s Build <span>&amp; Connect</span>
            </h2>
            <p>
              Open to network engineering internships, research collaborations,
              and technical discussions.
            </p>
          </header>

          <div className="contact-grid">
            <div className="contact-details">
              {contactDetails.map(({ title, value, href, Icon, tone }) => {
                const Card = href ? 'a' : 'article';
                const linkProps = href?.startsWith('https://')
                  ? { target: '_blank', rel: 'noreferrer' }
                  : {};

                return (
                  <Card
                    className={`contact-card contact-card--${tone}`}
                    key={title}
                    data-reveal
                    {...(href ? { href } : {})}
                    {...linkProps}
                  >
                    <span className="contact-card-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="contact-card-copy">
                      <strong>{title}</strong>
                      <span>{value}</span>
                      {title === 'Location' && (
                        <span className="contact-availability">
                          Available for Roles
                        </span>
                      )}
                    </span>
                  </Card>
                );
              })}
            </div>

            <form
              className="contact-form"
              onSubmit={handleContactSubmit}
              data-reveal
            >
              <h3>Send a Message</h3>
              <label>
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
              <label>
                Subject
                <input
                  type="text"
                  name="subject"
                  placeholder="How can I help?"
                  required
                />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  placeholder="Your message..."
                  rows="3"
                  required
                />
              </label>
              <button className="contact-submit" type="submit">
                <Send aria-hidden="true" />
                Send Message
              </button>
              <p className="contact-form-note">
                Your email app will open with your message ready to send.
              </p>
            </form>
          </div>
        </div>
      </footer>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </main>
  );
}

export default App;
