export const roles = [
  {
    title: "Cloud & DevOps Engineer",
    company: "Technology company, Lagos",
    when: "April 2026 to present",
    points: [
      "Run 14+ production Linux servers across AWS, DigitalOcean, MTN Cloud and Cybercloud, supporting business-critical applications.",
      "Introduced containerisation in place of traditional deployments: 10+ production and staging applications on Docker, deployment time down from hours to minutes.",
      "Led the production workload migration to MTN Cloud and supported a CentOS 7 to Debian 12 on-premises migration.",
      "Build GitHub Actions pipelines for testing, image builds, GHCR publishing, immutable versioning and health checks across development, UAT, staging and production.",
      "Design Docker, Compose and Swarm deployments with PostgreSQL, MySQL, Redis, Kafka and API gateway services.",
      "Initiated and automated Linux server hardening with Ansible and GitHub Actions.",
      "Implement daily incremental PostgreSQL backups with pgBackRest to off-site storage, and DigitalOcean Spaces for backup and long-term storage.",
      "Own production incident response: log analysis, root cause and structured incident reports.",
      "Maintain NGINX, Apache and Traefik with TLS, Site24x7 and Netdata monitoring, and deployment governance through logging and audit tracking.",
    ],
  },
  {
    title: "Infrastructure Engineer",
    company: "Technology company, Lagos",
    when: "June 2025 to April 2026",
    points: [
      "Provisioned and ran production Linux servers and deployment environments for software teams.",
      "Configured NGINX and Apache reverse proxies, DNS and SSL/TLS.",
      "Built systemd services with developers, with automatic recovery.",
      "Drove escalations with cloud providers and vendors, and kept incident and change records.",
    ],
  },
  {
    title: "Information Security Intern",
    company: "Consulting company, Lagos",
    when: "June to November 2023",
    points: ["Supported Active Directory users, groups and access controls, patching, security monitoring and compliance."],
  },
];

export const skills = [
  { area: "Cloud", tools: "AWS (EC2, S3, IAM, VPC, Security Groups), DigitalOcean, MTN Cloud, Cybercloud, Azure Storage" },
  { area: "Containers and orchestration", tools: "Docker, Docker Compose, Docker Swarm, GitHub Container Registry" },
  { area: "IaC and automation", tools: "Terraform, Ansible, GitHub Actions, Bash, Python" },
  { area: "Linux and systems", tools: "Debian, Ubuntu, CentOS, Windows Server 2019, systemd, LVM, XFS" },
  { area: "Networking and security", tools: "NGINX, Apache, Traefik, DNS, DHCP, SSL/TLS, Certbot, Fail2Ban, SSH hardening, Infisical, IAM, RBAC, Active Directory" },
  { area: "Databases and messaging", tools: "PostgreSQL, pgBackRest, MySQL, Kafka, Redis, Celery, Flower" },
  { area: "Monitoring and observability", tools: "Site24x7, Netdata, Prometheus, Grafana, Alertmanager, Node Exporter, AWS CloudWatch, SNS, Wazuh" },
];

// Add a verify link (for example your Credly badge) to show "Verify" next to a certificate.
export const credentials: { name: string; verify?: string }[] = [
  { name: "HashiCorp Certified: Terraform Associate" },
  { name: "ISO/IEC 27001:2022 Lead Auditor (Mastermind)" },
  { name: "Oracle Cloud Infrastructure Foundations Associate" },
  { name: "Google Cybersecurity Professional Certificate" },
  { name: "B.Eng. Electrical and Electronics Engineering, University of Ilorin, MTN Foundation Scholar" },
];
