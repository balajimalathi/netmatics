export const heroData = {
  headline: "Network automation that thinks for you",
  subheadline: "Deploy, secure, and manage your network infrastructure without the complexity. Built for Australian enterprises.",
  cta: "Get Started",
}

export const features = [
  {
    id: "automation",
    title: "Network Automation",
    description: "Your network mapped automatically. Deploy changes in seconds, not hours.",
    benefits: [
      "No need to think for yourself anymore",
      "Multi-vendor device support out of the box",
      "Self-healing networks that fix themselves",
      "Configuration changes in minutes, not days",
    ],
    size: "large" as const,
  },
  {
    id: "security",
    title: "Network Security",
    description: "Only trusted devices connect. Threats blocked before they reach you.",
    benefits: [
      "Zero-trust access control",
      "Real-time threat detection and blocking",
      "Automated incident response",
      "Compliance-ready from day one",
    ],
    size: "large" as const,
  },
  {
    id: "monitoring",
    title: "24/7 Monitoring",
    description: "Always-on visibility into your network health and performance.",
    benefits: [
      "Real-time alerts",
      "Historical data retention",
      "Performance dashboards",
    ],
    size: "small" as const,
  },
  {
    id: "compliance",
    title: "Compliance Ready",
    description: "Automated compliance verification for PCI-DSS, ISO 27001, and more.",
    benefits: [
      "Automated audit trails",
      "Policy enforcement",
      "Compliance reporting",
    ],
    size: "small" as const,
  },
]

export const vision = {
  title: "Built for the future of network infrastructure",
  statement: "Netmatics eliminates the complexity of network management. We believe enterprise networks should be automated, secure, and accessible—not locked behind vendor walls or requiring teams of specialists. Our platform gives you the power of enterprise-grade automation and security, designed for how you actually work.",
}

export const contactInfo = {
  email: "info@netmatics.com.au",
  phone: "+61 (0) 2 8000 0000",
  website: "www.netmatics.com.au",
  companyName: "Netmatics",
}

export const formConfig = {
  endpoint: "https://innoinmedia.app.n8n.cloud/form/46bb1391-0172-4fbc-85d1-3266e762ec05",
}

// Executive Summary
export const executiveSummary = {
  title: "Enterprise-Grade Network Solutions Platform",
  description: "Netmatics is a network solutions platform designed to provide enterprise-grade network automation and security capabilities for Australian enterprises.", 
  valueProps: [
    "Comprehensive network automation and security platform",
    "Intuitive tools for network configuration, deployment, and management",
    "Multiple control layers and monitoring for network security",
    "Scalable foundation for future security and cloud solution additions",
    "Accessible, customer-focused solutions differentiating from Cisco and HPE",
    "Australian-based support and local data sovereignty",
  ],
}

// Business Objectives
export const businessObjectives = [
  "Establish Netmatics as a comprehensive network automation and security platform for Australian enterprises",
  "Provide intuitive tools for network configuration, deployment, and management",
  "Ensure network security through multiple control layers and monitoring",
  "Create a scalable foundation for future security and cloud solution additions",
  "Differentiate from competitors (Cisco, HPE) by offering accessible, customer-focused solutions",
]

// Network Automation Module
export const networkAutomation = {
  purpose: "Automate network configuration, deployment, and operations to reduce manual effort and human error.",
  coreCapabilities: [
    {
      title: "Network Device Discovery & Inventory",
      items: [
        "Auto-discover network devices (routers, switches, firewalls, access points)",
        "Maintain central inventory of all managed devices",
        "Support multi-vendor device compatibility (Cisco, HPE, Juniper, etc.)",
        "Track device specifications, firmware versions, and configurations",
      ],
    },
    {
      title: "Configuration Management",
      items: [
        "Automated configuration deployment across multiple devices",
        "Template-based configuration standardization",
        "Version control and rollback capabilities",
        "Configuration compliance verification",
      ],
    },
    {
      title: "Provisioning & Activation",
      items: [
        "Automated network provisioning workflows",
        "Self-service provisioning portal (optional)",
        "Support for VLAN, SD-WAN, and routing provisioning",
        "Approval workflows for configuration changes",
      ],
    },
    {
      title: "Network Orchestration",
      items: [
        "Workflow automation engine for multi-step operations",
        "Integration capabilities with IT service management systems",
        "Change request automation and tracking",
        "End-to-end process automation (from request to completion)",
      ],
    },
    {
      title: "Monitoring & Operational Health",
      items: [
        "Real-time network performance monitoring",
        "Device health status tracking",
        "Alert and notification system",
        "Historical performance data retention (minimum 1 year)",
        "Polling intervals: 60-second capability",
      ],
    },
    {
      title: "Reporting & Analytics",
      items: [
        "Pre-built automation reports",
        "Custom report builder",
        "Automation effectiveness metrics",
        "Configuration audit trails",
      ],
    },
  ],
  infrastructureComponents: [
    "Automation Engine: Core execution engine for workflows",
    "Trigger Mechanisms: Event-based or scheduled automation triggers",
    "Integration Layer: APIs for third-party system integration",
    "Feedback & Logging: Complete action audit trails and success/failure reports",
  ],
  technology: [
    "Support for major network automation protocols (REST APIs, NETCONF, YANG)",
    "Multi-vendor support (Cisco, HPE, Juniper, Dell, Arista, etc.)",
    "Cloud and on-premises device management",
    "SD-WAN gateway router support",
  ],
}

// Network Security Module
export const networkSecurity = {
  purpose: "Protect network infrastructure and data through comprehensive security controls and monitoring.",
  coreCapabilities: [
    {
      title: "Network Access Control (NAC)",
      items: [
        "Device compliance assessment before network entry",
        "Device profiling and classification",
        "Automated remediation of non-compliant devices",
        "Support for BYOD (Bring Your Own Device) environments",
        "Quarantine capabilities for risky devices",
      ],
    },
    {
      title: "Network Segmentation",
      items: [
        "Granular network segmentation rules",
        "Micro-segmentation support",
        "Zero-trust network access enforcement",
        "Policy-based access controls",
        "Support for data center, cloud, and on-premises environments",
      ],
    },
    {
      title: "Intrusion Detection & Prevention (IDPS)",
      items: [
        "Real-time traffic analysis and threat detection",
        "Signature-based and behavioral threat detection",
        "Automatic threat blocking and alerting",
        "False positive tuning and customization",
        "Integration with threat intelligence feeds",
      ],
    },
    {
      title: "Firewall Management",
      items: [
        "Central firewall policy management",
        "Multi-firewall deployment support",
        "Automated firewall rule deployment",
        "Policy conflict detection and resolution",
        "Application-aware firewall rules",
      ],
    },
    {
      title: "Threat Monitoring & Response",
      items: [
        "Security event logging and correlation",
        "Alert prioritization and escalation",
        "Incident timeline tracking",
        "Automated response workflows",
        "Security incident reports",
      ],
    },
    {
      title: "Compliance & Auditing",
      items: [
        "Security audit trails",
        "Compliance rule enforcement (e.g., PCI-DSS, ISO 27001 ready)",
        "Automated compliance reporting",
        "Security policy templates",
      ],
    },
  ],
  architectureComponents: [
    "Physical & Virtual Device Protection: Firewalls, IDS/IPS systems, NAC appliances",
    "Access Control Layer: Authentication, authorization, accounting",
    "Monitoring Infrastructure: Security information and event management (SIEM) integration",
    "Threat Intelligence: External threat feed integration",
  ],
  monitoringFeatures: [
    "24/7 security event monitoring",
    "Real-time threat detection",
    "Automated alerting for critical security events",
    "Historical security data retention (minimum 1 year)",
    "Security dashboards and KPIs",
  ],
}

// User Roles & Personas
export const userRoles = [
  {
    role: "Network Administrator",
    description: "Daily operations, device management, routine changes",
    icon: "lucide:settings",
  },
  {
    role: "Network Engineer",
    description: "Configuration design, automation workflow creation",
    icon: "lucide:code-2",
  },
  {
    role: "Security Administrator",
    description: "Access control, threat monitoring, incident response",
    icon: "lucide:shield-check",
  },
  {
    role: "Operations Manager",
    description: "Reporting, compliance verification, performance review",
    icon: "lucide:bar-chart-2",
  },
  {
    role: "Executive/Manager",
    description: "High-level dashboards, KPI reporting",
    icon: "lucide:trending-up",
  },
]

// Key Features Highlights
export const keyFeatures = {
  automation: [
    "Multi-vendor device support",
    "Automated configuration management",
    "Self-healing network capabilities",
    "Workflow automation engine",
    "Real-time monitoring & alerts",
    "Compliance verification",
  ],
  security: [
    "Network access control (NAC)",
    "Micro-segmentation",
    "Intrusion detection/prevention",
    "Threat intelligence integration",
    "Incident response automation",
    "Compliance reporting",
  ],
}

// Scope Definition
export const scopeDefinition = {
  phase1: {
    title: "Phase 1 (MVP)",
    subtitle: "Network Automation & Network Security",
    description: "This initial release focuses on two core capabilities.",
  },
  phase2: {
    title: "Phase 2 (Future)",
    subtitle: "Cybersecurity & Cloud Solutions",
    description: "Planned for future expansion post-MVP.",
  },
}

// FAQs
export const faqs = [
  {
    question: "What network vendors does Netmatics support?",
    answer: "Netmatics supports major network vendors including Cisco, HPE, Juniper, Dell, Arista, and more. Our multi-vendor approach ensures compatibility with your existing infrastructure without vendor lock-in.",
  },
  {
    question: "How does Netmatics ensure network security compliance?",
    answer: "Netmatics includes automated compliance verification for standards like PCI-DSS and ISO 27001. Our platform provides security audit trails, compliance rule enforcement, and automated compliance reporting to help you meet regulatory requirements.",
  },
  {
    question: "Can Netmatics integrate with our existing IT service management systems?",
    answer: "Yes, Netmatics includes an integration layer with APIs that allow seamless integration with IT service management systems. Our workflow automation engine can connect with your existing tools and processes.",
  },
  {
    question: "What is the deployment process for Netmatics?",
    answer: "Phase 1 (MVP) focuses on Network Automation and Network Security capabilities. Our platform is designed for both cloud and on-premises deployment, and we work with your team to ensure smooth integration with your current infrastructure.",
  },
  {
    question: "How does Netmatics differ from Cisco and HPE solutions?",
    answer: "Unlike traditional vendor solutions, Netmatics offers accessible, customer-focused network automation and security without vendor lock-in. We provide intuitive tools designed for how you actually work, with multi-vendor support and a scalable foundation for future growth.",
  },
]