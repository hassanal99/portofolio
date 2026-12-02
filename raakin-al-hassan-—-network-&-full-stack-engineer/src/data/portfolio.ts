export type ProjectCategory = 'Networking' | 'Systems & Web' | 'Education';
export type CapabilityCategory = 'Network Engineering' | 'Leadership';
export type TimelineCategory = 'Engineering & IT' | 'Teaching & Leadership';
export type CertificationTrack = 'Network & Infrastructure' | 'Cloud & Development';
export type TutorialPlatform = 'Cisco Packet Tracer' | 'BGP & PnetLab' | 'MikroTik & AWS';

export interface TutorialVideo {
  id: string;
  title: string;
  url: string;
  topic: string;
  platform: TutorialPlatform;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ArchitectureTab {
  id: string;
  label: string;
  filename: string;
  title: string;
  summary: string;
  lines: Array<{
    key: string;
    value: string;
  }>;
  highlights: string[];
}

export interface CapabilityPillar {
  id: string;
  index: string;
  category: CapabilityCategory;
  title: string;
  subtitle: string;
  description: string;
  accent: 'cyan' | 'emerald';
  spanClass: string;
  deliverables: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  period: string;
  context: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  architectureHighlights: string[];
  stack: string[];
  tutorialVideos?: TutorialVideo[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  category: TimelineCategory;
  current?: boolean;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  focus: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  title: string;
  issuer: string;
  track: CertificationTrack;
  level: string;
  featured?: boolean;
}

export interface TechStackCategory {
  id: string;
  title: string;
  items: string[];
}

export interface LanguageProficiency {
  name: string;
  level: string;
}

export interface PortfolioConfig {
  identity: {
    name: string;
    shortBrand: string;
    headline: string;
    roles: string[];
    location: string;
    availability: string;
    summary: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    youtubeUrl: string;
    mediumUrl: string;
    cvAssetPath: string;
    cvFilename: string;
  };
  navigation: Array<{
    label: string;
    href: string;
  }>;
  heroMetrics: MetricItem[];
  architectureTabs: ArchitectureTab[];
  capabilities: CapabilityPillar[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  techStack: TechStackCategory[];
  languages: LanguageProficiency[];
}

export const portfolioData: PortfolioConfig = {
  identity: {
    name: 'Raakin Al Hassan',
    shortBrand: 'Raakin Al Hassan',
    headline: 'Building resilient multi-site networks, campus infrastructure, and internal systems.',
    roles: [
      'Network & Infrastructure Engineer',
      'ICT Coordinator & Head of IT Division',
      'Systems Developer & IT Educator',
    ],
    location: 'Bontang, East Kalimantan & West Java, Indonesia',
    availability: 'ICT Coordinator at HSI Boarding School · Open to Engineering Advisory',
    summary:
      'Network Engineering student and practicing IT Professional specializing in Cisco & MikroTik ecosystems, multi-campus backbone architecture, and Linux/AWS systems operations. Currently leading an IT division across three boarding school campuses while completing dual undergraduate degrees.',
    email: 'alhassanraakin@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/raakin-al-hassan/',
    githubUrl: 'https://github.com/hassanal99',
    youtubeUrl: 'https://www.youtube.com/@ralhassan',
    mediumUrl: 'https://tintadigital.medium.com/',
    cvAssetPath: 'assets/aistudio/Profile_dc2a037f.pdf',
    cvFilename: 'Raakin_Al_Hassan_CV.pdf',
  },
  navigation: [
    {label: 'About', href: '#about'},
    {label: 'Projects', href: '#projects'},
    {label: 'Experience', href: '#experience'},
    {label: 'Education', href: '#education'},
    {label: 'Certifications', href: '#certifications'},
    {label: 'Contact', href: '#contact'},
  ],
  heroMetrics: [
    {
      value: '3',
      label: 'Campuses Connected',
      detail: 'Sukabumi · Purworejo · Bekasi',
    },
    {
      value: '4',
      label: 'Network & Cloud Certs',
      detail: 'MTCRE · MTCNA · RCNA-RS · AWS Cloud',
    },
    {
      value: '4',
      label: 'Languages Spoken',
      detail: 'Indonesian · Arabic · English · Japanese',
    },
    {
      value: '2',
      label: 'Concurrent Degrees',
      detail: 'Network Engineering & Islamic Sciences',
    },
  ],
  architectureTabs: [
    {
      id: 'network',
      label: 'Network',
      filename: 'backbone-topology.rsc',
      title: 'Multi-Campus Backbone Architecture',
      summary:
        'Inter-campus routing, fair-queue bandwidth shaping, and zero-trust L2/L3 switching across three boarding school sites.',
      lines: [
        {key: 'core.routing', value: 'MikroTik RouterOS v7 · BGP / OSPF / Static Failover'},
        {key: 'overlay.mesh', value: 'ZeroTier Encrypted Site-to-Site Overlay (3 Campuses)'},
        {key: 'qos.shaper', value: 'CAKE (Common Applications Kept Enhanced) + Queue Trees'},
        {key: 'switching.l2', value: 'Ruijie & Huawei e-Kit VLAN Segmentation · RSTP'},
        {key: 'infra.host', value: 'Ubuntu Server LTS · AWS Cloud Foundations'},
      ],
      highlights: ['99.9% Campus Uptime Target', 'Sub-25ms Inter-Site Overlay', 'Zero-Touch VLAN Isolation'],
    },
    {
      id: 'systems',
      label: 'Systems & Web',
      filename: 'campus-systems.ts',
      title: 'Campus Systems & Cloud Operations',
      summary:
        'Internal academic portals, network telemetry tools, relational databases, and automated Linux/AWS server infrastructure.',
      lines: [
        {key: 'web.ui', value: 'HTML5 / CSS3 · TypeScript · Tailwind CSS'},
        {key: 'services.api', value: 'Python (Django / DRF) · Go · Node.js'},
        {key: 'data.store', value: 'PostgreSQL · MariaDB · Redis Caching'},
        {key: 'runtime.ops', value: 'Linux / Ubuntu Server · Nginx Reverse Proxy'},
        {key: 'cloud.deploy', value: 'AWS re/Start Architecture · GitHub Actions CI/CD'},
      ],
      highlights: ['Internal Campus Tooling', 'Normalized SQL Schemas', 'Automated Deployments'],
    },
    {
      id: 'leadership',
      label: 'Leadership',
      filename: 'it-division.md',
      title: 'IT Division & Curriculum Leadership',
      summary:
        'Leading operational IT teams while mentoring students through structured networking, cloud, and web systems tracks.',
      lines: [
        {key: 'role.current', value: 'ICT Coordinator — HSI Boarding School'},
        {key: 'scope.sites', value: 'Sukabumi · Purworejo · Bekasi Operations'},
        {key: 'track.dev', value: 'IT Sandbox Vocational Web & Systems Curriculum'},
        {key: 'track.net', value: 'Network Fundamentals & MikroTik Lab Mentoring'},
        {key: 'governance', value: 'Infrastructure Roadmaps · Incident Runbooks'},
      ],
      highlights: ['Multi-Campus Team Ops', 'Progressive Learning Tracks', 'Hands-On Lab Instruction'],
    },
  ],
  capabilities: [
    {
      id: 'cap-network',
      index: '01',
      category: 'Network Engineering',
      title: 'Network & Infrastructure Architecture',
      subtitle: 'Multi-Site Backbone · RouterOS v7 · ZeroTier',
      description:
        'Designing and operating resilient campus networks end-to-end—from L2/L3 switching with Ruijie and Huawei e-Kit to MikroTik RouterOS v7 gateways, ZeroTier site-to-site overlays, CAKE QoS traffic prioritization, and Ubuntu/AWS servers.',
      accent: 'cyan',
      spanClass: 'lg:col-span-6',
      deliverables: [
        'Multi-campus planning, hardware installation, and continuous telemetry',
        'VLAN segmentation, L2/L3 failover routing, and CAKE QoS bandwidth fairness',
        'Linux/Ubuntu Server administration and AWS cloud resource provisioning',
      ],
      technologies: [
        'MikroTik RouterOS v7',
        'ZeroTier',
        'CAKE QoS',
        'Cisco IOS',
        'Ruijie',
        'Huawei e-Kit',
        'Ubuntu Server',
        'AWS',
      ],
    },
    {
      id: 'cap-leadership',
      index: '02',
      category: 'Leadership',
      title: 'IT Leadership & Technical Mentorship',
      subtitle: 'Head of IT Division · IT Sandbox · Vocational Curriculum',
      description:
        'Aligning infrastructure execution with educational outcomes—leading IT staff across three campuses, managing school digitalization initiatives, and authoring structured networking and web engineering training tracks.',
      accent: 'cyan',
      spanClass: 'lg:col-span-6',
      deliverables: [
        'Leading the IT Division at HSI Boarding School to deliver curriculum and technical projects',
        'Mentoring student cohorts through IT Sandbox progressive web and systems roadmaps',
        'Delivering Network Fundamentals, Cisco IOS routing/switching, and MTCNA assistant training',
      ],
      technologies: ['IT Governance', 'Curriculum Design', 'IT Sandbox', 'Network Lab Mentoring', 'Technical Operations', 'Openclaw'],
    },
  ],
  projects: [
    {
      id: 'multi-site-backbone',
      title: 'Multi-Site School Network Backbone',
      category: 'Networking',
      period: '2025 – Present',
      context: 'HSI Boarding School · 3 Campuses',
      summary:
        'Unified L2/L3 network architecture linking Sukabumi, Purworejo, and Bekasi campuses over MikroTik RouterOS v7, ZeroTier overlay tunnels, and CAKE QoS.',
      problem:
        'Three geographically separated campuses experienced inconsistent inter-site connectivity, unmanaged east-west traffic, and bandwidth congestion during peak academic hours.',
      solution:
        'Engineered standardized MikroTik RouterOS v7 edge gateways with ZeroTier encrypted overlay routing, strict VLAN isolation across Ruijie and Huawei e-Kit switches, and CAKE QoS queue discipline.',
      impact:
        'Delivered stable cross-campus administrative access, eliminated bufferbloat during concurrent classroom sessions, and standardized hardware provisioning across all 3 sites.',
      architectureHighlights: [
        'ZeroTier L3 overlay linking Sukabumi, Purworejo, and Bekasi gateways',
        'CAKE QoS fair-queuing prioritizing VoIP, LMS, and classroom assessments',
        'Segmented VLANs for staff, student labs, CCTV, and guest access on Ruijie & Huawei e-Kit',
      ],
      stack: ['MikroTik RouterOS v7', 'ZeroTier', 'CAKE QoS', 'Ruijie', 'Huawei e-Kit', 'VLAN / OSPF'],
      tutorialVideos: [
        {
          id: '_uxCjOtVnOA',
          title: 'Pnetlab: How to configure router ospf between Mikrotik and Cisco',
          url: 'https://www.youtube.com/watch?v=_uxCjOtVnOA',
          topic: 'Multi-Vendor OSPF',
          platform: 'BGP & PnetLab',
        },
        {
          id: 'r106Hhmhg00',
          title: 'Routing Between Mikrotik & Cisco | PnetLab',
          url: 'https://www.youtube.com/watch?v=r106Hhmhg00',
          topic: 'Inter-Vendor Routing',
          platform: 'BGP & PnetLab',
        },
        {
          id: 'jgN-VCi7-Vo',
          title: 'The BGP Lab Configuration Tutorials Compilation: part 1',
          url: 'https://www.youtube.com/watch?v=jgN-VCi7-Vo',
          topic: 'BGP Routing Lab · Part 1',
          platform: 'BGP & PnetLab',
        },
        {
          id: 'W4-wvafwnns',
          title: 'The BGP Lab Configuration Tutorials Compilation: part 2',
          url: 'https://www.youtube.com/watch?v=W4-wvafwnns',
          topic: 'BGP Routing Lab · Part 2',
          platform: 'BGP & PnetLab',
        },
        {
          id: '7zFqwS_-U2U',
          title: 'The BGP Lab Configuration Tutorials part 3',
          url: 'https://www.youtube.com/watch?v=7zFqwS_-U2U',
          topic: 'BGP Routing Lab · Part 3',
          platform: 'BGP & PnetLab',
        },
        {
          id: '_pbIVprYDbg',
          title: 'The BGP Lab Configuration Tutorials Compilation part 4',
          url: 'https://www.youtube.com/watch?v=_pbIVprYDbg',
          topic: 'BGP Routing Lab · Part 4',
          platform: 'BGP & PnetLab',
        },
        {
          id: '7IBAwvUsJDs',
          title: 'Mikhmon | Hotspot | Task 11',
          url: 'https://www.youtube.com/watch?v=7IBAwvUsJDs',
          topic: 'MikroTik Hotspot Management',
          platform: 'MikroTik & AWS',
        },
      ],
      githubUrl: 'https://github.com/hassanal99',
    },
    {
      id: 'it-sandbox-curriculum',
      title: 'IT Sandbox & Vocational Web Dev Curriculum',
      category: 'Education',
      period: '2025 – 2026',
      context: 'IT Division & Student Track Mentorship',
      summary:
        'Progressive web and systems roadmap and live mentorship sandbox guiding vocational students from HTML/CSS fundamentals to Django and Go services.',
      problem:
        'Students transitioning from introductory coding struggled to connect isolated syntax exercises with real deployment, database design, and collaborative engineering workflows.',
      solution:
        'Structured a milestone-driven curriculum ("IT Sandbox") combining TypeScript, Tailwind CSS, Django, PostgreSQL, and Linux server deployment with weekly code reviews.',
      impact:
        'Equipped cohorts to ship practical internal tools independently while establishing repeatable assessment rubrics for the school IT division.',
      architectureHighlights: [
        '4-stage progression: Web Foundations → Django Systems → Go Services → Linux Ops',
        'Practical project sprints mirroring real campus digitalization requirements',
        'Integrated Git workflow, TypeScript strictness, and SQL schema design labs',
      ],
      stack: ['TypeScript', 'Django', 'Go', 'PostgreSQL', 'Tailwind CSS', 'Ubuntu Server'],
      githubUrl: 'https://github.com/hassanal99',
    },
    {
      id: 'netprobe-telemetry-cli',
      title: 'Multi-Campus Link & ZeroTier Probe Tool',
      category: 'Networking',
      period: '2025',
      context: 'Infrastructure Automation',
      summary:
        'Lightweight Go service and CLI monitor polling MikroTik RouterOS APIs and ZeroTier peer latency across distributed school nodes.',
      problem:
        'Diagnosing intermittent ISP drops across remote boarding school sites required manually logging into individual routers.',
      solution:
        'Built a concurrent Go daemon querying RouterOS v7 REST/API endpoints and ICMP/ZeroTier peer paths, storing historical latency metrics in MariaDB.',
      impact:
        'Reduced mean-time-to-detect uplink degradation and gave IT staff a single diagnostic snapshot per campus.',
      architectureHighlights: [
        'Concurrent Go goroutines polling RouterOS v7 interface counters',
        'ZeroTier peer RTT & packet-loss anomaly logging to MariaDB',
        'Systemd service deployment on Ubuntu Server LTS',
      ],
      stack: ['Go', 'MikroTik API', 'ZeroTier', 'MariaDB', 'Ubuntu Server'],
      githubUrl: 'https://github.com/hassanal99',
    },
    {
      id: 'cisco-mikrotik-lab-suite',
      title: 'Cisco IOS & MikroTik Hands-On Lab Suite',
      category: 'Education',
      period: '2024 – 2025',
      context: 'IDN Boarding School & ID-Networkers',
      summary:
        'Structured routing, switching, and troubleshooting lab workbooks designed for high-school IT tracks and ID-Networkers assistant training sessions.',
      problem:
        'Learners memorizing CLI commands struggled when faced with unscripted L2 switching loops, VLAN mismatches, and OSPF neighbor failures.',
      solution:
        'Authored progressive fault-injection topologies covering Cisco IOS and MikroTik RouterOS—spanning STP, inter-VLAN routing, NAT, and dynamic routing.',
      impact:
        'Improved hands-on troubleshooting readiness across Cisco Packet Tracer, PnetLab, and MikroTik routing labs.',
      architectureHighlights: [
        'Break-fix lab scenarios for VLAN trunking, RSTP, and OSPF areas',
        'Step-by-step verification checklists using packet-flow diagnostics',
        'Paired Cisco IOS and MikroTik RouterOS v7 configuration equivalents',
      ],
      stack: ['Cisco IOS', 'MTCNA', 'MTCRE', 'OSPF / EIGRP / BGP', 'VLAN / STP', 'Curriculum'],
      tutorialVideos: [
        {
          id: '1zjaQ8DXhDE',
          title: 'Cisco: Dynamic Route OSPF Configuration',
          url: 'https://www.youtube.com/watch?v=1zjaQ8DXhDE',
          topic: 'OSPF Dynamic Routing',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'OF2PzPsHMRI',
          title: 'Cisco: Dynamic Route EIGRP Configuration',
          url: 'https://www.youtube.com/watch?v=OF2PzPsHMRI',
          topic: 'EIGRP Dynamic Routing',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'J82GigA9HzM',
          title: 'Cisco: Dynamic Route BGP Configuration',
          url: 'https://www.youtube.com/watch?v=J82GigA9HzM',
          topic: 'BGP Dynamic Routing',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'iMEBv7ginJs',
          title: 'Cisco: Dynamic Route RIP Tutorial',
          url: 'https://www.youtube.com/watch?v=iMEBv7ginJs',
          topic: 'RIP Dynamic Routing',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: '0A8ZtbcwzQU',
          title: 'Cisco: InterVlan Routing with DHCP',
          url: 'https://www.youtube.com/watch?v=0A8ZtbcwzQU',
          topic: 'Inter-VLAN & DHCP',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'PEkQyksbz4k',
          title: 'Network System | LKS SMK 2021 | Cisco Packet Tracer | part 1',
          url: 'https://www.youtube.com/watch?v=PEkQyksbz4k',
          topic: 'LKS Network System Lab',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'KT6LiIQCVFY',
          title: 'Cisco Packet Tracer | Superlab',
          url: 'https://www.youtube.com/watch?v=KT6LiIQCVFY',
          topic: 'Comprehensive Topology Superlab',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'IvYw4KKQtUw',
          title: 'Superlab 01 | Cisco Packet Tracer',
          url: 'https://www.youtube.com/watch?v=IvYw4KKQtUw',
          topic: 'Superlab 01 Walkthrough',
          platform: 'Cisco Packet Tracer',
        },
        {
          id: 'CijQJF0JPrU',
          title: 'Superlab Task | Cisco Packet Tracer',
          url: 'https://www.youtube.com/watch?v=CijQJF0JPrU',
          topic: 'Superlab Assessment Task',
          platform: 'Cisco Packet Tracer',
        },
      ],
      githubUrl: 'https://github.com/hassanal99',
    },
    {
      id: 'aws-restart-cloud-stack',
      title: 'AWS re/Start Cloud Infrastructure Blueprint',
      category: 'Systems & Web',
      period: '2025',
      context: 'Orbit Future Academy · AWS re/Start',
      summary:
        'Production-patterned AWS VPC, EC2, RDS PostgreSQL, and S3 deployment architecture built during intensive AWS cloud engineering training.',
      problem:
        'Transitioning on-premise school web apps to cloud hosting required predictable network isolation, least-privilege IAM, and cost-aware provisioning.',
      solution:
        'Implemented multi-subnet VPC layouts with private database tiers, automated Ubuntu provisioning scripts, and CloudWatch health alarms.',
      impact:
        'Established reusable cloud deployment templates bridging on-premise MikroTik networks with AWS workloads.',
      architectureHighlights: [
        'Public/private VPC subnetting with NAT gateway and security groups',
        'Managed PostgreSQL RDS tier paired with Ubuntu Node.js/Django app nodes',
        'IAM least-privilege roles and CloudWatch operational alerts',
      ],
      stack: ['AWS', 'Linux / Ubuntu', 'PostgreSQL', 'Node.js', 'Python', 'VPC Networking'],
      tutorialVideos: [
        {
          id: 'lAFWFnITqmk',
          title: 'Install Wordpress AWS EC2 Instance',
          url: 'https://www.youtube.com/watch?v=lAFWFnITqmk',
          topic: 'AWS EC2 Web Deployment',
          platform: 'MikroTik & AWS',
        },
      ],
      githubUrl: 'https://github.com/hassanal99',
    },
  ],
  experiences: [
    {
      id: 'exp-hsi-ict-coordinator',
      role: 'Information Communication Technology Coordinator',
      organization: 'HSI Boarding School',
      period: 'Jan 2026 – Present',
      location: 'Indonesia (Sukabumi · Purworejo · Bekasi)',
      category: 'Engineering & IT',
      current: true,
      bullets: [
        'Maintained robust network engineering operations and infrastructure stability across multi-campus environments.',
        'Oversaw end-to-end network operations (planning, installation, monitoring, and maintenance) across three campuses: Sukabumi, Purworejo, and Bekasi.',
        'Optimized network performance through advanced L2/L3 device configuration and infrastructure management.',
        'Lead the IT division to ensure effective implementation of the school’s IT and programming curriculum.',
        'Delivered high-impact technical projects supporting institutional digitalization objectives.',
      ],
    },
    {
      id: 'exp-hsi-teacher',
      role: 'Teacher (IT & Programming)',
      organization: 'HSI Boarding School',
      period: 'Nov 2025 – Jun 2026',
      location: 'Indonesia',
      category: 'Teaching & Leadership',
      bullets: [
        'Taught structured IT, networking, and programming tracks aligned with the division’s vocational standards.',
        'Mentored students on practical software workflows and infrastructure troubleshooting.',
      ],
    },
    {
      id: 'exp-hsi-network-staff',
      role: 'IT Staff (Network Engineer)',
      organization: 'HSI Boarding School',
      period: 'Jul 2025 – Present',
      location: 'Indonesia (Sukabumi · Purworejo · Bekasi)',
      category: 'Engineering & IT',
      current: true,
      bullets: [
        'Oversaw end-to-end network operations (planning, installation, monitoring, and maintenance) across Sukabumi, Purworejo, and Bekasi campuses.',
        'Optimized network performance through advanced L2/L3 device configuration, MikroTik RouterOS v7, ZeroTier overlays, and CAKE QoS.',
      ],
    },
    {
      id: 'exp-orbit-aws',
      role: 'AWS re/Start Trainee',
      organization: 'Orbit Future Academy',
      period: 'Feb 2025 – Jul 2025',
      location: 'Indonesia',
      category: 'Engineering & IT',
      bullets: [
        'Completed intensive cloud foundations training covering AWS core services, Linux administration, networking, security, and Python scripting.',
      ],
    },
    {
      id: 'exp-idn-assistant-trainer',
      role: 'Assistant Trainer',
      organization: 'ID-Networkers (IDN.ID)',
      period: 'Oct 2024 – Jan 2025',
      location: 'Indonesia',
      category: 'Teaching & Leadership',
      bullets: [
        'Assisted lead network engineering instructors in delivering hands-on Cisco and MikroTik bootcamp labs and troubleshooting drills.',
      ],
    },
    {
      id: 'exp-idn-boarding-teacher',
      role: 'Information Technology Teacher',
      organization: 'IDN Boarding School',
      period: 'Jul 2024 – Jun 2025',
      location: 'Sukabumi Regency, West Java, Indonesia',
      category: 'Teaching & Leadership',
      bullets: [
        'Delivered comprehensive training on Network Fundamentals and the Cisco Routing & Switching curriculum.',
        'Managed the installation, implementation, and maintenance of the campus network infrastructure.',
      ],
    },
    {
      id: 'exp-bem-secretary',
      role: 'Secretary',
      organization: 'Badan Eksekutif Mahasiswa Politeknik IDN',
      period: 'Sep 2023 – Sep 2024',
      location: 'Bogor Regency, West Java, Indonesia',
      category: 'Teaching & Leadership',
      bullets: [
        'Coordinated executive administration, cross-department documentation, and student governance operations.',
      ],
    },
    {
      id: 'exp-al-irsyad',
      role: 'Staff of Language, Room Advisor & Quran Teacher',
      organization: 'Pesantren Islam Al Irsyad Tengaran',
      period: 'Jun 2022 – Jul 2023',
      location: 'Semarang Regency, Central Java, Indonesia',
      category: 'Teaching & Leadership',
      bullets: [
        'Served across three concurrent responsibilities: Staff of Language (Aug 2022 – Jul 2023), Room Advisor, and Quran Teacher (Jun 2022 – Jul 2023).',
        'Cultivated Arabic language fluency and student mentorship within a structured boarding environment.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-politeknik-idn',
      institution: 'Politeknik IDN Bogor',
      degree: 'Bachelor of Applied Science (S.Tr.Kom)',
      field: 'Network Engineering',
      period: 'Aug 2023 – Sep 2027',
      location: 'Bogor Regency, West Java, Indonesia',
      focus: 'Enterprise routing & switching, MikroTik & Cisco ecosystems, Linux server administration, and applied network security.',
    },
    {
      id: 'edu-mediu',
      institution: 'Al-Madinah International University (MEDIU)',
      degree: 'Bachelor of Islamic Sciences (Honours)',
      field: 'Science of Al-Quran',
      period: 'Jul 2023 – Jul 2027',
      location: 'Malaysia / International (Online & Bilingual Arabic)',
      focus: 'Classical Islamic scholarship, Arabic textual analysis, and interdisciplinary academic discipline alongside engineering studies.',
    },
  ],
  certifications: [
    {
      id: 'cert-mtcre',
      code: 'MTCRE',
      title: 'MikroTik Certified Routing Engineer',
      issuer: 'MikroTik',
      track: 'Network & Infrastructure',
      level: 'Engineering',
      featured: true,
    },
    {
      id: 'cert-mtcna',
      code: 'MTCNA',
      title: 'MikroTik Certified Network Associate',
      issuer: 'MikroTik',
      track: 'Network & Infrastructure',
      level: 'Associate',
      featured: true,
    },
    {
      id: 'cert-rcna-rs',
      code: 'RCNA-RS',
      title: 'Ruijie Certified Network Associate — Routing & Switching',
      issuer: 'Ruijie Networks',
      track: 'Network & Infrastructure',
      level: 'Associate',
      featured: true,
    },
    {
      id: 'cert-aws-cloud',
      code: 'AWS Cloud',
      title: 'Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)',
      issuer: 'AWS / Dicoding',
      track: 'Cloud & Development',
      level: 'Foundations',
    },
    {
      id: 'cert-prompt-dev',
      code: 'AI Dev',
      title: 'Prompt Engineering untuk Software Developer',
      issuer: 'Dicoding Indonesia',
      track: 'Cloud & Development',
      level: 'Developer',
    },
    {
      id: 'cert-ai-prod',
      code: 'AI Productivity',
      title: 'AI Praktis untuk Produktivitas',
      issuer: 'Industry Certification',
      track: 'Cloud & Development',
      level: 'Applied',
    },
    {
      id: 'cert-wp',
      code: 'Web / CMS',
      title: 'Build a Free Website with WordPress',
      issuer: 'Coursera',
      track: 'Cloud & Development',
      level: 'Applied',
    },
  ],
  techStack: [
    {
      id: 'stack-networking',
      title: 'Networking & Systems',
      items: [
        'MikroTik RouterOS v7',
        'ZeroTier',
        'CAKE QoS',
        'Cisco IOS (Routing & Switching)',
        'Ruijie Networks',
        'Huawei e-Kit',
        'OSPF / BGP / VLANs',
        'Ubuntu / Linux Server',
        'AWS Cloud',
        'Openclaw',
      ],
    },
    {
      id: 'stack-systems',
      title: 'Systems, Web & Databases',
      items: [
        'TypeScript',
        'Node.js',
        'Python',
        'Django',
        'Go',
        'PostgreSQL',
        'MariaDB',
        'Tailwind CSS',
      ],
    },
    {
      id: 'stack-leadership',
      title: 'Leadership & Education',
      items: [
        'IT Division Management',
        'Multi-Campus Infrastructure',
        'IT Sandbox Mentorship',
        'Vocational Curriculum Design',
        'Cisco IOS & MTCNA Lab Instruction',
        'Technical Documentation',
      ],
    },
  ],
  languages: [
    {name: 'Bahasa Indonesia', level: 'Native or Bilingual'},
    {name: 'Bahasa Arab', level: 'Full Professional'},
    {name: 'Bahasa Inggris', level: 'Professional Working'},
    {name: 'Japanese', level: 'Elementary'},
  ],
};
