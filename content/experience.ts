export const roles = [
  {
    title: "Cloud & DevOps Engineer",
    company: "Technology company, Lagos",
    when: "April 2026 to present",
    points: [
      "Run 14+ production Linux servers across AWS, DigitalOcean, MTN Cloud and Cybercloud.",
      "Containerised 10+ production and staging applications, taking deployment from about an hour to minutes.",
      "Build CI/CD with GitHub Actions and deploy to development, UAT, staging and production.",
      "Own incident response: diagnosis from logs and performance history, root cause and written reports.",
      "Harden servers with Ansible and set deployment controls: logging, audit trails and health checks.",
      "Run reverse proxies, TLS, backups and monitoring for business-critical applications.",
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
  { area: "Cloud and infrastructure", tools: "AWS, DigitalOcean, MTN Cloud, Cybercloud, Terraform (certified; used in personal projects)" },
  { area: "Linux and systems", tools: "Debian, Ubuntu, CentOS, systemd, journald, SAR, LVM, XFS, Bash" },
  { area: "Containers and orchestration", tools: "Docker, Docker Compose, Docker Swarm" },
  { area: "CI/CD and automation", tools: "GitHub Actions, Ansible, Python, Jenkins (personal projects)" },
  { area: "Networking and reverse proxies", tools: "NGINX, Apache, Traefik, DNS, SSL/TLS, Certbot" },
  { area: "Databases and storage", tools: "PostgreSQL, MySQL, MariaDB, Redis, Kafka, Celery, pgBackRest, Azure Blob Storage, DigitalOcean Spaces" },
  { area: "Monitoring and observability", tools: "Netdata, PRTG, UptimeRobot, Wazuh. In personal projects: Prometheus, Grafana, Loki, Alertmanager" },
  { area: "Security and secrets", tools: "SSH and server hardening, access management, Wazuh, Infisical" },
];

// Add a verify link (for example your Credly badge) to show "Verify" next to a certificate.
export const credentials: { name: string; verify?: string }[] = [
  { name: "HashiCorp Certified: Terraform Associate" },
  { name: "ISO/IEC 27001:2022 Lead Auditor" },
  { name: "Oracle Cloud Infrastructure Foundations Associate" },
  { name: "Google Cybersecurity Professional Certificate" },
  { name: "B.Eng. Electrical and Electronics Engineering, University of Ilorin (CGPA 4.32/5.00)" },
];
