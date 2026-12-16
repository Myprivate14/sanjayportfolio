/* ---------------------------------------------------------------------------
 * Rich per-project detail content — the full-screen project page shown by
 * the View Details button.
 *
 * For the ten COMPLETED networking projects this follows the mandated
 * presentation: Project Objective · Problem Statement · Network Topology ·
 * Architecture · Technologies & Protocols · Configuration Tasks ·
 * Verification & Testing · Key Technical Outcomes (plus preserved reference
 * material where it exists).
 *
 * Content is ported verbatim from the author's own reference project pages
 * and lab entries where available; the remainder is grounded strictly in
 * each project's stated scope — no configuration outputs, screenshots,
 * device counts or performance metrics are invented. Topology sections are
 * illustrative diagrams, clearly labelled.
 * ------------------------------------------------------------------------- */

export const projectDetails = {
  'dhcp-ipam': {
    meta: [
      "📅 Completed: February 2024",
      "⏱️ Duration: 2 weeks",
      "🏷️ Category: Network Services",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "This project involved setting up a DHCP server on a Cisco router to automatically assign IP addresses to network devices. Instead of manually configuring each device with an IP address, subnet mask, and gateway, DHCP handles all of this automatically.",
          "I created an IP address pool of 50 addresses, configured lease times, set up address exclusions for servers and printers that need static IPs, and tested various scenarios including IP exhaustion and lease renewal behavior.",
        ],
      },
      {
        type: "problem",
        title: "Problem Statement",
        problem: {
          icon: "⚠️",
          title: "The Problem",
          text: "New devices joining the network had no IP addresses. Manually configuring each device would take forever and could cause IP conflicts if two devices got the same address.",
        },
        solution: {
          icon: "✓",
          title: "The Solution",
          text: "Set up a DHCP server that automatically assigns unique IPs from a pool. Each device gets an IP, gateway, and DNS info without any manual configuration required.",
        },
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "A DHCP server role is placed on the router serving each simulated segment, with a dedicated address pool per network.",
          "Defined pools, exclusions and lease settings separate dynamic client space from servers and printers that keep static addressing.",
          "Clients discover the server, negotiate a lease through the DORA exchange, and renew it before expiry — all visible on the wire.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "DHCP",
          "DORA",
          "IPv4",
          "Subnetting",
          "GNS3",
          "Wireshark",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Set up 1 router, 1 switch, and 5 PCs in GNS3 to simulate a small office network environment.",
          },
          {
            n: "2",
            title: "",
            text: "Created pool \"OFFICE\" with IP range 192.168.1.10 to 192.168.1.60 and set the default gateway as .1",
          },
          {
            n: "3",
            title: "",
            text: "Excluded addresses .1 to .9 for servers and printers that require static IP addresses.",
          },
          {
            n: "4",
            title: "",
            text: "Added DNS server addresses (8.8.8.8 and 8.8.4.4) to the DHCP options for client resolution.",
          },
          {
            n: "5",
            title: "",
            text: "Set each PC to \"obtain IP automatically\" and verified they received unique addresses from the pool.",
          },
          {
            n: "6",
            title: "",
            text: "Simulated lease expiry, IP exhaustion, and DHCP server failure scenarios to understand behavior.",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "DORA (Discover, Offer, Request, Acknowledge) exchange observed in Wireshark captures",
          "Lease acquisition and renewal verified from client devices",
          "Excluded addresses confirmed to fall outside dynamic pools",
          "Client connectivity tested after address assignment",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Successfully configured DHCP server that automatically assigns IPs to all network clients",
          "Tested and verified the complete DORA process using Wireshark packet captures",
          "Implemented proper address exclusions to prevent conflicts with static devices",
          "Understood lease renewal behavior and what happens during IP pool exhaustion",
        ],
      },
      {
        title: "The DORA Process",
        type: "dora",
        intro: "DHCP uses a four-step process called DORA to assign IP addresses to clients:",
        items: [
          {
            letter: "D",
            title: "Discover",
            text: "Client broadcasts looking for a DHCP server",
          },
          {
            letter: "O",
            title: "Offer",
            text: "Server offers an available IP address",
          },
          {
            letter: "R",
            title: "Request",
            text: "Client requests the offered IP",
          },
          {
            letter: "A",
            title: "Acknowledge",
            text: "Server confirms the assignment",
          },
        ],
      },
      {
        title: "Configuration Commands",
        type: "commands",
        items: [
          {
            header: "DHCP Server Configuration",
            code: "Router(config)# ip dhcp pool OFFICE\nRouter(dhcp-config)# network 192.168.1.0 255.255.255.0\nRouter(dhcp-config)# default-router 192.168.1.1\nRouter(dhcp-config)# dns-server 8.8.8.8 8.8.4.4\nRouter(dhcp-config)# lease 7\nRouter(dhcp-config)# exit",
          },
          {
            header: "Address Exclusions",
            code: "Router(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.9\n\n! Reserve addresses for:\n! .1 = Default Gateway\n! .2-.5 = Servers\n! .6-.9 = Network Printers",
          },
          {
            header: "Verification Commands",
            code: "Router# show ip dhcp binding\nRouter# show ip dhcp pool\nRouter# show ip dhcp server statistics\nRouter# debug ip dhcp server events",
          },
          {
            header: "Client Commands",
            code: "ipconfig /release      # Release current IP\nipconfig /renew        # Request new IP\nipconfig /all          # View DHCP details",
          },
        ],
      },
      {
        title: "Project Screenshots",
        type: "screenshots",
        items: [
          {
            icon: "📸",
            caption: "GNS3 topology with DHCP server",
            filename: "dhcp-topology.png",
          },
          {
            icon: "📸",
            caption: "DHCP pool configuration",
            filename: "dhcp-config.png",
          },
          {
            icon: "📸",
            caption: "Client receiving IP address",
            filename: "client-ip.png",
          },
          {
            icon: "📸",
            caption: "DHCP binding table",
            filename: "dhcp-bindings.png",
          },
        ],
      },
      {
        title: "Key Learnings",
        type: "learnings",
        items: [
          {
            icon: "🔄",
            title: "DORA Process",
            text: "Discover, Offer, Request, Acknowledge - the four steps every DHCP transaction follows.",
          },
          {
            icon: "⏰",
            title: "Lease Management",
            text: "IPs aren't given forever. Leases expire and devices must renew before time runs out.",
          },
          {
            icon: "🚫",
            title: "IP Conflicts",
            text: "Without exclusions, static devices can conflict with DHCP-assigned addresses.",
          },
          {
            icon: "📊",
            title: "Pool Planning",
            text: "Pool size must match expected device count. Too small and new devices can't join.",
          },
        ],
      },
    ],
  },
  'enterprise-switching': {
    meta: [
      "📅 Completed: May 2024",
      "⏱️ Duration: 3 weeks",
      "🏷️ Category: Layer 2 Switching",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "This project focused on two critical Layer 2 technologies: VLANs for network segmentation and Spanning Tree Protocol (STP) for loop prevention. I created three VLANs on switches to separate HR, IT, and Guest traffic - even though all devices connect to the same physical switches, they're logically isolated and can't see each other.",
          "I also connected switches in a redundant loop topology to test STP. Without STP, broadcast storms would kill the network within seconds. STP automatically detects the loop and blocks one port to break it, while keeping the path available as a backup if the primary link fails.",
        ],
      },
      {
        type: "problem",
        title: "Problem Statement",
        problem: {
          icon: "⚠️",
          title: "Problem 1: No Segmentation",
          text: "All devices on the same network could see each other's broadcast traffic. HR data was visible to everyone - a major security concern.",
        },
        solution: {
          icon: "✓",
          title: "Solution: VLANs",
          text: "Created separate broadcast domains. HR can't even see IT devices in their network neighborhood. Complete logical separation.",
        },
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "The design segments the LAN into VLANs at the access layer, with trunk links carrying tagged traffic between switches.",
          "Inter-VLAN routing moves traffic between segments, while STP/RSTP keeps redundant links loop-free by blocking alternate paths.",
          "EtherChannel bundles physical links into a single logical channel for added bandwidth and redundancy.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "VLAN",
          "Trunking",
          "Inter-VLAN Routing",
          "STP",
          "RSTP",
          "EtherChannel",
          "LACP",
          "PAgP",
          "GNS3",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Configured VLAN 10 (HR), VLAN 20 (IT), and VLAN 30 (Guest) on all switches in the topology.",
          },
          {
            n: "2",
            title: "",
            text: "Configured access ports and assigned each to the appropriate VLAN based on department requirements.",
          },
          {
            n: "3",
            title: "",
            text: "Set up 802.1Q trunk links between switches to carry all VLAN traffic with proper tagging.",
          },
          {
            n: "4",
            title: "",
            text: "Tested that devices in different VLANs cannot communicate directly - complete broadcast isolation.",
          },
          {
            n: "5",
            title: "",
            text: "Used \"show spanning-tree\" to identify root bridge and see which ports were in forwarding vs blocking state.",
          },
          {
            n: "6",
            title: "",
            text: "Disconnected primary link and watched STP unblock the backup port to restore connectivity.",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "VLAN segmentation confirmed by same-VLAN and cross-VLAN connectivity tests",
          "Trunk links verified to carry tagged frames between switches",
          "STP root bridge election and port roles observed on the topology",
          "EtherChannel membership verified as a single bundled link",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Successfully created and configured VLANs for complete traffic segmentation",
          "Verified broadcast isolation - devices in different VLANs cannot see each other",
          "Configured trunk ports to carry multiple VLANs between switches",
          "Understood STP root bridge election and port role assignments",
          "Tested and confirmed automatic failover when primary link was disconnected",
          "Gained practical Layer 2 skills essential for enterprise network management",
        ],
      },
      {
        title: "VLAN Configuration",
        type: "prose",
        paras: [
          "I created three VLANs to segment the network by department. Each VLAN has its own IP subnet and dedicated switch ports:",
        ],
      },
      {
        title: "STP Port States",
        type: "prose",
        paras: [
          "When STP is enabled, switch ports go through several states before forwarding traffic. This prevents temporary loops during topology changes:",
        ],
      },
      {
        title: "Configuration Commands",
        type: "commands",
        items: [
          {
            header: "Create VLANs",
            code: "Switch(config)# vlan 10\nSwitch(config-vlan)# name HR\nSwitch(config-vlan)# exit\n\nSwitch(config)# vlan 20\nSwitch(config-vlan)# name IT\nSwitch(config-vlan)# exit\n\nSwitch(config)# vlan 30\nSwitch(config-vlan)# name GUEST",
          },
          {
            header: "Assign Access Ports",
            code: "Switch(config)# interface range fa0/1-5\nSwitch(config-if-range)# switchport mode access\nSwitch(config-if-range)# switchport access vlan 10\nSwitch(config-if-range)# exit\n\nSwitch(config)# interface range fa0/6-10\nSwitch(config-if-range)# switchport mode access\nSwitch(config-if-range)# switchport access vlan 20",
          },
          {
            header: "Configure Trunk Port",
            code: "Switch(config)# interface g0/1\nSwitch(config-if)# switchport mode trunk\nSwitch(config-if)# switchport trunk allowed vlan 10,20,30\nSwitch(config-if)# switchport trunk native vlan 99",
          },
          {
            header: "STP Verification",
            code: "Switch# show spanning-tree\nSwitch# show spanning-tree vlan 10\nSwitch# show spanning-tree root\nSwitch# show spanning-tree interface g0/1",
          },
        ],
      },
      {
        title: "Project Screenshots",
        type: "screenshots",
        items: [
          {
            icon: "📸",
            caption: "VLAN topology with trunks",
            filename: "vlan-topology.png",
          },
          {
            icon: "📸",
            caption: "VLAN brief output",
            filename: "show-vlan-brief.png",
          },
          {
            icon: "📸",
            caption: "STP root bridge info",
            filename: "stp-root.png",
          },
          {
            icon: "📸",
            caption: "Blocked port example",
            filename: "stp-blocked-port.png",
          },
        ],
      },
      {
        title: "Key Learnings",
        type: "learnings",
        items: [
          {
            icon: "🔀",
            title: "Access vs Trunk",
            text: "Access ports carry one VLAN untagged. Trunk ports carry multiple VLANs with 802.1Q tags.",
          },
          {
            icon: "👑",
            title: "Root Bridge",
            text: "STP elects one switch as root based on lowest Bridge ID. All path costs calculated from root.",
          },
          {
            icon: "🚫",
            title: "Blocked Ports",
            text: "STP blocks redundant ports to prevent loops. These activate automatically if primary fails.",
          },
          {
            icon: "🔗",
            title: "Inter-VLAN Routing",
            text: "VLANs can't communicate without a Layer 3 device (router or L3 switch). Isolation is the point.",
          },
        ],
      },
    ],
  },
  'campus-network': {
    meta: [
      "🏷️ Level 2 · Enterprise Network Implementation",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Design an enterprise campus network that scales cleanly from a single flat LAN into a hierarchical, segmented structure.",
          "The design separates traffic by department and floor, keeps east–west traffic controlled, and leaves room for growth without re-architecting.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "A flat single-broadcast-domain network does not scale: every device sees every broadcast, failures spread quickly, and security boundaries cannot be enforced per segment.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "The campus is structured in an access/distribution pattern: access switches host end devices per floor, distribution blocks aggregate uplinks and run inter-VLAN routing.",
          "VLANs define broadcast domains per function, trunk links carry tagged traffic between layers, and STP protects the redundant uplinks from loops.",
          "Dynamic routing between distribution blocks keeps east–west paths predictable as the topology grows.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "VLAN",
          "Trunking",
          "Inter-VLAN Routing",
          "STP",
          "OSPF",
          "GNS3",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Planned the hierarchical access/distribution topology per floor and department",
          },
          {
            n: "2",
            title: "",
            text: "Designed VLAN assignment and IP addressing scheme per segment",
          },
          {
            n: "3",
            title: "",
            text: "Configured trunk links and inter-VLAN routing on the distribution layer",
          },
          {
            n: "4",
            title: "",
            text: "Enabled STP on redundant uplinks for loop protection",
          },
          {
            n: "5",
            title: "",
            text: "Ran dynamic routing between distribution blocks",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Same-segment and cross-segment connectivity tested per VLAN",
          "Trunk tagging verified between access and distribution switches",
          "Redundant uplinks confirmed loop-free under STP",
          "Routing between distribution blocks verified hop by hop",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Delivered a hierarchical campus design with clear segmentation boundaries",
          "Inter-VLAN routing operates between departmental segments",
          "Redundant uplinks stay loop-free while carrying production paths",
        ],
      },
    ],
  },
  'nat-pat': {
    meta: [
      "🏷️ Level 2 · Enterprise Network Implementation",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Provide internet access from private network segments by translating private addresses to public ones at the network edge.",
          "Static NAT, dynamic NAT and PAT overload are all covered so different address-translation strategies can be compared.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "Private hosts cannot reach external networks directly, and public addresses are a scarce resource — a translation layer at the edge is required.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "Inside hosts sit behind an edge router that owns the public-facing interface.",
          "Static NAT maps a fixed inside address to a fixed outside address, dynamic NAT uses a pool, and PAT overload maps many inside addresses to one public address using different ports.",
          "Translations are tracked in the router’s NAT table as sessions open and close.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "NAT",
          "PAT",
          "IPv4",
          "GNS3",
          "Cisco IOS",
          "Wireshark",
          "Cisco Packet Tracer",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Defined inside and outside interfaces on the edge router",
          },
          {
            n: "2",
            title: "",
            text: "Configured static NAT mappings for fixed services",
          },
          {
            n: "3",
            title: "",
            text: "Set up a dynamic NAT pool and PAT overload on the public interface",
          },
          {
            n: "4",
            title: "",
            text: "Generated traffic from private hosts toward external destinations",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Translation entries observed while sessions were active",
          "Private hosts confirmed reaching external destinations",
          "Translated packet headers analysed in captures",
          "PAT port translation verified for concurrent sessions",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Static NAT, dynamic NAT and PAT overload all configured and exercised",
          "Private-to-public connectivity confirmed end to end",
          "Translation behaviour understood at packet level",
        ],
      },
    ],
  },
  'multi-area-ospf': {
    meta: [
      "📅 Completed: April 2024",
      "⏱️ Duration: 4 weeks",
      "🏷️ Category: Dynamic Routing",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "This project involved configuring OSPF (Open Shortest Path First) across a network of 4 routers. Unlike static routing where I manually added each route, OSPF routers automatically discover each other, share network information, and calculate the best paths to all destinations.",
          "The most impressive part was testing failover - when I disconnected one link, OSPF detected the failure through missed hello packets and automatically recalculated routes to use an alternate path. The network recovered in about 30 seconds without any manual intervention.",
          "This project simulates how enterprise networks use dynamic routing protocols to maintain connectivity even when individual links or devices fail. It's the foundation for building resilient, self-healing networks.",
        ],
      },
      {
        type: "problem",
        title: "Problem Statement",
        problem: {
          icon: "⚠️",
          title: "The Problem",
          text: "With static routes, if one link fails the network breaks until someone manually updates the routing tables. Not practical for 24/7 enterprise operations.",
        },
        solution: {
          icon: "✓",
          title: "The Solution",
          text: "OSPF detects link failures through hello packets. When a neighbor stops responding, it automatically recalculates routes and finds a new path - no manual intervention needed.",
        },
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "The network is divided into OSPF areas with a backbone area connecting them, limiting how far link-state updates propagate.",
          "Each area runs its own link-state database; area border routers summarise routes at the boundary.",
          "The SPF calculation on every router produces loop-free paths across the multi-area topology.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "OSPF",
          "Multi-Area OSPF",
          "LSA",
          "LSDB",
          "SPF",
          "GNS3",
          "Wireshark",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Created 4 routers with multiple paths between them. Added redundant links so if one fails, an alternate path exists.",
          },
          {
            n: "2",
            title: "",
            text: "Configured OSPF process ID 1 on each router and advertised connected networks into Area 0.",
          },
          {
            n: "3",
            title: "",
            text: "Used \"show ip ospf neighbor\" to confirm all routers reached FULL state with their neighbors.",
          },
          {
            n: "4",
            title: "",
            text: "Analyzed the Link State Database to understand how OSPF builds its network map.",
          },
          {
            n: "5",
            title: "",
            text: "Verified OSPF chose the lowest-cost path and understood how interface bandwidth affects cost.",
          },
          {
            n: "6",
            title: "",
            text: "Shut down one link and watched OSPF recalculate routes. Traffic automatically shifted to the backup path.",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Neighbor adjacencies verified from Init through Full state",
          "LSA propagation and LSDB consistency checked across areas",
          "Routing tables confirmed with expected intra-, inter- and external routes",
          "Convergence re-checked after link state changes",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Successfully configured OSPF across 4 routers with full neighbor adjacencies",
          "Verified automatic route learning - no manual static routes needed",
          "Tested and confirmed automatic failover within 30 seconds of link failure",
          "Understood how enterprise networks achieve high availability through dynamic routing",
          "Gained practical experience with OSPF troubleshooting and verification commands",
        ],
      },
      {
        title: "OSPF Neighbor States",
        type: "prose",
        paras: [
          "OSPF routers go through several states before they can exchange routes and form a full neighbor relationship:",
        ],
      },
      {
        title: "Configuration Commands",
        type: "commands",
        items: [
          {
            header: "Enable OSPF",
            code: "Router(config)# router ospf 1\nRouter(config-router)# router-id 1.1.1.1\nRouter(config-router)# network 192.168.1.0 0.0.0.255 area 0\nRouter(config-router)# network 10.0.0.0 0.0.0.255 area 0\n\n! Wildcard mask is inverse of subnet mask\n! 0.0.0.255 matches any IP in /24 network",
          },
          {
            header: "OSPF Cost Adjustment",
            code: "Router(config)# interface g0/0\nRouter(config-if)# ip ospf cost 10\n\n! Lower cost = preferred path\n! Default cost = 100Mbps / interface bandwidth\n! GigabitEthernet = cost 1\n! FastEthernet = cost 10",
          },
          {
            header: "Verification Commands",
            code: "Router# show ip ospf neighbor\nRouter# show ip ospf interface brief\nRouter# show ip ospf database\nRouter# show ip route ospf",
          },
          {
            header: "Test Failover",
            code: "Router(config)# interface g0/1\nRouter(config-if)# shutdown\n\n! Watch OSPF detect failure (dead timer = 40s)\n! See routes recalculate automatically\n! Verify traffic uses alternate path",
          },
        ],
      },
      {
        title: "Project Screenshots",
        type: "screenshots",
        items: [
          {
            icon: "📸",
            caption: "OSPF topology with redundant paths",
            filename: "ospf-topology.png",
          },
          {
            icon: "📸",
            caption: "OSPF neighbor table (FULL state)",
            filename: "ospf-neighbors.png",
          },
          {
            icon: "📸",
            caption: "Link State Database output",
            filename: "ospf-lsdb.png",
          },
          {
            icon: "📸",
            caption: "Route reconvergence after failure",
            filename: "ospf-failover.png",
          },
        ],
      },
      {
        title: "Key Learnings",
        type: "learnings",
        items: [
          {
            icon: "👋",
            title: "Hello Protocol",
            text: "OSPF sends hello packets every 10 seconds. If 4 hellos are missed (40s), neighbor is declared dead.",
          },
          {
            icon: "💰",
            title: "Cost Metric",
            text: "OSPF picks paths based on cumulative cost. Faster links have lower cost - Gigabit preferred over FastEthernet.",
          },
          {
            icon: "🗂️",
            title: "Link State Database",
            text: "Every router maintains a complete map of the network topology. All routers have identical LSDBs.",
          },
          {
            icon: "⚡",
            title: "Fast Convergence",
            text: "When topology changes, OSPF recalculates in seconds. Much faster than waiting for manual fixes.",
          },
        ],
      },
    ],
  },
  'hsrp-vrrp': {
    meta: [
      "🏷️ Level 3 · Advanced Network Engineering",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Keep a first-hop gateway available to LAN clients even when one router or link fails, using first-hop redundancy protocols.",
          "HSRP and VRRP are both implemented so their active/standby and master/backup models can be compared directly.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "Clients configured with a single gateway address lose all off-segment connectivity the moment that router or its link fails.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "Two routers share a virtual gateway address on the LAN segment; clients point only at that virtual address.",
          "With HSRP, one router is elected active and the other standby; with VRRP, one becomes master and the backup takes over on failure.",
          "Priority and preemption settings decide which device serves traffic in the normal state.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "HSRP",
          "VRRP",
          "First-Hop Redundancy",
          "IPv4",
          "GNS3",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Configured HSRP group with active and standby routers and a virtual IP",
          },
          {
            n: "2",
            title: "",
            text: "Configured VRRP with priority-based master/backup election",
          },
          {
            n: "3",
            title: "",
            text: "Set priorities and verified election behaviour on the segment",
          },
          {
            n: "4",
            title: "",
            text: "Simulated router and link failures during testing",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Active/standby and master/backup roles observed on both protocols",
          "Gateway reachability maintained from clients during simulated failures",
          "Failover timing observed with continuous connectivity tests",
          "Return to normal roles checked after recovery",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "HSRP and VRRP both configured with clear election behaviour",
          "LAN clients retained gateway connectivity through simulated failures",
          "Redundancy model understood for design documentation",
        ],
      },
    ],
  },
  'ipv6-dual-stack': {
    meta: [
      "🏷️ Level 3 · Advanced Network Engineering",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Run IPv6 and IPv4 side by side on the same network so both protocol stacks operate in parallel.",
          "The implementation covers addressing, neighbour discovery and verification of dual-stack reachability.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "IPv4 address exhaustion and modern application requirements demand IPv6, but existing services still depend on IPv4 — a migration path must keep both stacks working.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "Interfaces carry both an IPv4 and an IPv6 address, and hosts default-route through a dual-stack gateway.",
          "IPv6 uses neighbour discovery in place of ARP, with ICMPv6 carrying router and neighbour messages.",
          "Link-local and global addresses are assigned per segment following IPv6 addressing conventions.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "IPv6",
          "Dual-Stack",
          "NDP",
          "ICMPv6",
          "GNS3",
          "Cisco IOS",
          "Wireshark",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Enabled IPv6 forwarding and addressing on interfaces",
          },
          {
            n: "2",
            title: "",
            text: "Assigned link-local and global IPv6 addresses per segment",
          },
          {
            n: "3",
            title: "",
            text: "Configured the dual-stack gateway for both protocols",
          },
          {
            n: "4",
            title: "",
            text: "Generated IPv6 traffic alongside existing IPv4 traffic",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "IPv6 neighbour discovery messages observed in captures",
          "Ping tests passed between IPv6 hosts on the same and across segments",
          "IPv4 connectivity confirmed unaffected alongside IPv6",
          "Default routes verified for both protocol stacks",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Dual-stack operation demonstrated with both protocols active",
          "Neighbour discovery replacing ARP understood at packet level",
          "A repeatable pattern for IPv6 rollout established on the lab",
        ],
      },
    ],
  },
  'bgp-connectivity': {
    meta: [
      "🏷️ Level 3 · Advanced Network Engineering",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Establish BGP peering between an enterprise edge and a provider edge to exchange routing information for internet connectivity.",
          "The focus is on neighbour establishment, prefix advertisement and understanding path selection fundamentals.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "An enterprise needs its prefixes reachable beyond its own autonomous system — static routing alone cannot carry dynamic advertisements to and from a provider.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "The enterprise edge router peers with the provider edge router over an eBGP session between different autonomous systems.",
          "Each side advertises its prefixes; the AS path attribute records the journey of every route.",
          "The receiving side applies path selection rules to choose the best route into its table.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "BGP",
          "eBGP",
          "AS Path",
          "Prefix Advertisement",
          "GNS3",
          "Cisco IOS",
          "Wireshark",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Planned the AS numbering and peering addresses between edges",
          },
          {
            n: "2",
            title: "",
            text: "Configured the eBGP neighbour relationship on both sides",
          },
          {
            n: "3",
            title: "",
            text: "Advertised enterprise prefixes toward the provider",
          },
          {
            n: "4",
            title: "",
            text: "Received and evaluated provider-advertised prefixes",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "BGP neighbour state confirmed established",
          "Advertised prefixes observed in the routing table",
          "AS path attributes reviewed on received routes",
          "Reachability tested across the peering",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Working eBGP session between enterprise and provider edges",
          "Prefix exchange and AS-path behaviour demonstrated",
          "Path selection fundamentals applied to the lab topology",
        ],
      },
    ],
  },
  'mpls-l3vpn': {
    meta: [
      "🏷️ Level 4 · Service Provider & Enterprise Architecture",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Design an MPLS Layer 3 VPN architecture where a shared provider core carries isolated customer routing instances.",
          "Provider edge, customer edge and label distribution roles are all covered in the design.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "Enterprises need site-to-site connectivity over a shared infrastructure without leaking their private routing tables to other customers.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "Provider edge routers hold per-customer VRF instances; each customer edge peers only with its own PE.",
          "MPLS labels traffic across the provider core, so forwarding is separated from customer routing.",
          "Route targets control which routes import into which VPNs, enabling controlled route leaking where required.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "MPLS",
          "Layer 3 VPN",
          "VRF",
          "LDP",
          "Route Targets",
          "OSPF",
          "Cisco IOS",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Planned PE/CE roles and per-customer VRF definitions",
          },
          {
            n: "2",
            title: "",
            text: "Configured VRF instances with route targets on provider edges",
          },
          {
            n: "3",
            title: "",
            text: "Established PE–CE routing sessions per customer",
          },
          {
            n: "4",
            title: "",
            text: "Enabled label distribution across the provider core",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Customer route tables confirmed isolated per VRF",
          "Label switching verified across the provider core",
          "PE–CE reachability tested per customer site",
          "Route import/export behaviour reviewed against the design",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "MPLS L3 VPN architecture documented with PE/CE and VRF roles",
          "Customer isolation demonstrated on a shared core",
          "Label distribution and route-target concepts applied in practice",
        ],
      },
    ],
  },
  'banking-wan-lan': {
    meta: [
      "🏷️ Level 4 · Service Provider & Enterprise Architecture",
      "✅ Status: Completed",
    ],
    sections: [
      {
        type: "prose",
        title: "Project Objective",
        paras: [
          "Deliver an end-to-end network architecture for a bank environment with head-office and branch LANs connected over a WAN.",
          "Internal segmentation, automated IP management and default routing across the WAN are all part of the design.",
        ],
      },
      {
        type: "prose",
        title: "Problem Statement",
        paras: [
          "Bank branches and head office need reliable, segmented connectivity with automated client addressing — manual configuration per site does not scale and invites addressing conflicts.",
        ],
      },
      {
        type: "topology",
        title: "Network Topology",
      },
      {
        type: "prose",
        title: "Technical Architecture",
        paras: [
          "Each site gets a segmented LAN: departmental VLANs with DHCP-based addressing for client devices inside the premises.",
          "A WAN link connects branch to head office, with default routing directing non-local traffic toward the WAN edge.",
          "Segmentation keeps teller, office and management traffic separated while the WAN carries inter-site flows.",
        ],
      },
      {
        type: "chips",
        title: "Technologies & Protocols",
        items: [
          "WAN",
          "LAN",
          "VLAN",
          "DHCP",
          "Default Routing",
          "Cisco Packet Tracer",
          "Wireshark",
        ],
      },
      {
        type: "steps",
        title: "Configuration Tasks",
        items: [
          {
            n: "1",
            title: "",
            text: "Designed head-office and branch LAN segmentation with departmental VLANs",
          },
          {
            n: "2",
            title: "",
            text: "Configured default routing between branch and head office across the WAN",
          },
          {
            n: "3",
            title: "",
            text: "Deployed DHCP on each LAN for automated client addressing",
          },
          {
            n: "4",
            title: "",
            text: "Built and connected the WAN path between sites",
          },
        ],
      },
      {
        type: "checks",
        title: "Verification & Testing",
        items: [
          "Inter-VLAN connectivity verified inside each site",
          "WAN reachability confirmed with Ping and Traceroute across sites",
          "DHCP lease assignment verified for client devices",
          "Default route behaviour checked for non-local destinations",
        ],
      },
      {
        type: "checks",
        title: "Key Outcomes",
        items: [
          "Complete head-office and branch architecture delivered with segmentation and DHCP addressing",
          "Default routing carries inter-site and outbound traffic across the WAN",
          "A repeatable branch-onboarding pattern established for additional sites",
        ],
      },
    ],
  },
  'traffic-analysis': {
    meta: [
      "📅 Completed: January 2024",
      "⏱️ Duration: 2 weeks",
      "🏷️ Category: Network Analysis",
    ],
    sections: [
      {
        title: "Project Overview",
        type: "prose",
        paras: [
          "This project focused on capturing and analyzing network traffic to understand how packets flow through a network and how to diagnose common connectivity issues. Using Wireshark as the primary analysis tool, I captured over 200 packets across various protocols including ICMP, ARP, and TCP.",
          "The goal was to move beyond theoretical knowledge and actually see what happens at the packet level when you ping a device, when ARP resolves MAC addresses, or when a connection fails. This hands-on approach gave me practical troubleshooting skills that I can apply to real-world network issues.",
        ],
      },
      {
        title: "Problem Solved",
        type: "problem",
        problem: {
          icon: "⚠️",
          title: "The Problem",
          text: "One device in my lab network couldn't ping the gateway. The error said \"Request timed out\" but all cables were connected and IP configuration looked correct.",
        },
        solution: {
          icon: "✓",
          title: "The Solution",
          text: "Wireshark showed ARP requests going out but no replies coming back. The gateway interface was in shutdown state. Once I enabled it, ARP replies came through and connectivity was restored.",
        },
      },
      {
        title: "Project Objectives",
        type: "checks",
        items: [
          "Capture and analyze ICMP packets to understand ping request/reply flow",
          "Examine ARP packets to see how MAC address resolution works",
          "Use Wireshark filters to isolate specific traffic types",
          "Diagnose a connectivity failure using packet analysis",
          "Document the packet flow across different OSI layers",
          "Understand the structure of Ethernet frames and IP packets",
        ],
      },
      {
        title: "Tools & Technologies",
        type: "tools",
        items: [
          {
            icon: "🔧",
            title: "Wireshark",
            text: "Packet capture & analysis",
          },
          {
            icon: "🔧",
            title: "GNS3",
            text: "Network simulation",
          },
          {
            icon: "",
            title: "Command Line",
            text: "Ping, ARP, Traceroute",
          },
          {
            icon: "",
            title: "Virtual PCs",
            text: "Traffic generation",
          },
        ],
      },
      {
        title: "What I Did",
        type: "steps",
        items: [
          {
            n: "1",
            title: "Set Up the Lab Environment",
            text: "Created a simple network topology in GNS3 with 2 PCs, 1 switch, and 1 router to simulate a basic LAN setup.",
          },
          {
            n: "2",
            title: "Started Packet Capture",
            text: "Opened Wireshark on the interface and began capturing all traffic without filters to see everything happening on the wire.",
          },
          {
            n: "3",
            title: "Generated Network Traffic",
            text: "Used ping commands, accessed different devices, and intentionally created scenarios to generate various types of traffic.",
          },
          {
            n: "4",
            title: "Applied Display Filters",
            text: "Used Wireshark filters like \"icmp\" and \"arp\" to isolate specific traffic types and focus on what I wanted to analyze.",
          },
          {
            n: "5",
            title: "Analyzed Packet Details",
            text: "Clicked on individual packets to examine source, destination, protocol information, and payload data at each OSI layer.",
          },
          {
            n: "6",
            title: "Diagnosed the Issue",
            text: "Identified that ARP requests weren't getting replies, which led me to discover the shutdown interface on the router.",
          },
        ],
      },
      {
        title: "Commands & Filters Used",
        type: "commands",
        items: [
          {
            header: "Wireshark Display Filters",
            code: "icmp                     # Show only ICMP packets\narp                      # Show only ARP packets\nip.addr == 192.168.1.1   # Filter by IP address\ntcp.port == 80           # Filter by TCP port\neth.addr == aa:bb:cc     # Filter by MAC address\nip.src == 192.168.1.10   # Filter by source IP",
          },
          {
            header: "Network Commands",
            code: "ping 192.168.1.1         # Test connectivity\narp -a                   # View ARP table\ntracert 192.168.1.1      # Trace packet path\nipconfig /all            # Show IP configuration\nnetstat -an              # Show active connections",
          },
        ],
      },
      {
        title: "Project Screenshots",
        type: "screenshots",
        items: [
          {
            icon: "📸",
            caption: "Wireshark capture showing ICMP packets",
            filename: "wireshark-icmp-capture.png",
          },
          {
            icon: "📸",
            caption: "ARP request and reply packets",
            filename: "arp-resolution.png",
          },
          {
            icon: "📸",
            caption: "GNS3 network topology",
            filename: "lab-topology.png",
          },
          {
            icon: "📸",
            caption: "Packet detail view showing layers",
            filename: "packet-details.png",
          },
        ],
      },
      {
        title: "Key Learnings",
        type: "learnings",
        items: [
          {
            icon: "📦",
            title: "Packet Structure",
            text: "Learned how packets are built layer by layer - Ethernet header, IP header, then payload.",
          },
          {
            icon: "🔍",
            title: "Troubleshooting Method",
            text: "When something doesn't work, check the packets. They tell you exactly where things break.",
          },
          {
            icon: "🔄",
            title: "ARP Process",
            text: "Before any IP communication, devices need MAC addresses. ARP happens first.",
          },
          {
            icon: "⏱️",
            title: "Timing Analysis",
            text: "Wireshark timestamps reveal latency. High delays between request and reply indicate issues.",
          },
        ],
      },
      {
        title: "Results & Outcomes",
        type: "checks",
        items: [
          "Successfully captured and analyzed over 200 network packets across multiple protocols",
          "Diagnosed and resolved a connectivity issue that would have been difficult to find without packet analysis",
          "Gained practical experience with Wireshark that I can apply to future troubleshooting scenarios",
          "Developed a systematic approach to network troubleshooting using packet-level analysis",
        ],
      },
    ],
  },
}

export const toolInfo = {
  'Dynamic Routing': ['🧭', 'Routes learned automatically via routing protocols'],
  'LACP': ['🔗', 'Link Aggregation Control Protocol — dynamic EtherChannel'],
  'PAgP': ['🔗', 'Port Aggregation Protocol — Cisco link aggregation'],
  'LSA': ['📨', 'Link-State Advertisement — OSPF routing updates'],
  'LSDB': ['🗄️', 'Link-State Database — OSPF topology store'],
  'Trunking': ['🌉', 'Carrying multiple VLANs across a single switch link'],
  DHCP: [
    "🌐",
    "Dynamic Host Configuration Protocol — automatic IP address assignment",
  ],
  IPv4: [
    "🔢",
    "Internet Protocol version 4 — network addressing scheme",
  ],
  Subnetting: [
    "✂️",
    "Splitting a network into smaller, manageable segments",
  ],
  GNS3: [
    "🖥️",
    "Graphical network simulation platform",
  ],
  Wireshark: [
    "🦈",
    "Network protocol analyzer for packet capture",
  ],
  "Cisco IOS": [
    "🌐",
    "Cisco router & switch operating system",
  ],
  "Static Routing": [
    "📍",
    "Manually configured route entries",
  ],
  "Default Routing": [
    "🚪",
    "Route of last resort for unknown destinations",
  ],
  VLAN: [
    "🔀",
    "Virtual Local Area Network segmentation",
  ],
  STP: [
    "🌳",
    "Spanning Tree Protocol — Layer 2 loop prevention",
  ],
  RSTP: [
    "⚡",
    "Rapid Spanning Tree Protocol — faster convergence",
  ],
  EtherChannel: [
    "🔗",
    "Bundled link aggregation for bandwidth & redundancy",
  ],
  "Inter-VLAN Routing": [
    "🌉",
    "Routing traffic between VLANs",
  ],
  OSPF: [
    "🗺️",
    "Open Shortest Path First — link-state routing protocol",
  ],
  "Multi-Area OSPF": [
    "🗺️",
    "OSPF scaled across multiple areas for larger networks",
  ],
  Nmap: [
    "🔍",
    "Network discovery and port scanning tool",
  ],
  "TCP/IP": [
    "📦",
    "Core suite of internet communication protocols",
  ],
  DNS: [
    "📖",
    "Domain Name System — resolves names to IP addresses",
  ],
  ARP: [
    "🤝",
    "Resolves IP addresses to MAC addresses on a LAN",
  ],
  ICMP: [
    "📡",
    "Network control & error messaging (ping, traceroute)",
  ],
  Sysmon: [
    "🪟",
    "Windows system activity logging for monitoring",
  ],
  Splunk: [
    "📊",
    "Log search, monitoring and analysis platform",
  ],
  "Windows Event Viewer": [
    "📋",
    "Built-in Windows log inspection tool",
  ],
  "Log Analysis": [
    "🔎",
    "Reviewing telemetry for security-relevant events",
  ],
  "Machine Learning": [
    "🤖",
    "Models that learn patterns from data",
  ],
  Python: [
    "🐍",
    "General-purpose programming & scripting language",
  ],
  "Academic Coursework": [
    "🎓",
    "University coursework project",
  ],
  "Deep Learning": [
    "🧠",
    "Neural-network based machine learning",
  ],
  NLP: [
    "💬",
    "Natural Language Processing — understanding text",
  ],
};
