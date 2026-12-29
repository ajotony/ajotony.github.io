// Stories from employed work. No employer, client or server names, and no details about their business.
export interface Story {
  title: string;
  problem: string;
  decision: string[];
  why: string;
  changed: string;
  tools: string;
  /** A before and after release comparison, drawn as two bars. */
  compare?: boolean;
  /** Anchor used by the needs list. */
  id?: string;
  /** A short piece of real configuration. */
  snippet?: { caption: string; code: string };
}

export const stories: Story[] = [
  {
    title: "From traditional deployments to containers: hours down to minutes",
    problem: "Releases used traditional deployments, with applications running as systemd services, and a deployment took hours.",
    decision: [
      "Introduce containerisation: package the applications with Docker and run them with Compose and Swarm.",
      "Ship through GitHub Actions: tests, image builds, immutable version tags, registry publishing and health checks.",
      "Deploy to development, UAT, staging and production.",
      "Make Swarm roll back by itself when a new release fails.",
    ],
    why: "A container image carries the application with its dependencies, and a fixed version tag shows exactly what is running.",
    changed: "Deployments went from hours to minutes, across 10+ production and staging applications.",
    tools: "Docker · Docker Swarm · GitHub Actions · GHCR",
    compare: true,
    id: "containers",
    snippet: {
      caption: "From the deploy pipeline: automatic rollback",
      code: "deploy:\n  update_config:\n    order: start-first\n    monitor: 60s\n    failure_action: rollback",
    },
  },
  {
    title: "Leading a production cloud migration in one night",
    id: "migration",
    problem: "A production environment had to move to a different cloud provider inside an overnight downtime window.",
    decision: [
      "Build the destination on MTN Cloud from scratch: operating system, storage partitioning, networking, SSH and dependencies.",
      "Hand a ready server to the external party that moved and deployed the applications.",
      "Validate the deployment and support it after the move.",
    ],
    why: "The window was fixed, so the destination had to be ready before the applications landed on it.",
    changed: "Moved within the window, with the applications running properly afterwards.",
    tools: "MTN Cloud · Linux · LVM · networking · SSH",
  },
  {
    title: "Server hardening without locking anyone out",
    id: "hardening-story",
    problem: "Users and SSH access were set up by hand, so I initiated automating it.",
    decision: [
      "Write the baseline in Ansible for Debian and Ubuntu: key-only SSH, no root or password login, least-privilege sudo.",
      "Check that login works before hardening, and roll back an invalid SSH configuration automatically.",
      "Run it through a manually approved GitHub Actions workflow.",
    ],
    why: "A hardening change can cut off the only way into a server, so the safety checks matter as much as the settings.",
    changed: "Manual setup replaced by a repeatable, reviewed run. I built my own public version of this, linked under Projects.",
    tools: "Ansible · OpenSSH · GitHub Actions",
  },
  {
    title: "Off-site PostgreSQL backups with pgBackRest",
    id: "backups",
    problem: "Production databases needed scheduled copies held away from the servers they protect.",
    decision: [
      "Use pgBackRest for daily incremental backups.",
      "Keep the repository off-site, in Azure Blob Storage.",
      "Automate database setup and deployment with GitHub Actions.",
    ],
    why: "Incrementals keep a daily schedule affordable, and an off-site repository survives the loss of the server.",
    changed: "Daily incremental backups running to off-site storage.",
    tools: "PostgreSQL · pgBackRest · Azure Blob Storage · GitHub Actions",
  },
];

export const more = [
  { title: "Volume grown from 1.40 to 2.44 TiB", text: "Extended LVM and XFS on a production volume that was running short of space." },
  { title: "Jobs rejected after an API version change", text: "Traced Celery's HTTP 400 errors to a vendor's new API version, updated the setting and redeployed." },
  { title: "CentOS 7 to Debian 12", text: "Supported an on-premises migration off an end-of-life system, configuring LVM, filesystems, networking and DNS." },
  { title: "Self-hosted secrets management", text: "Deployed a secrets platform on Docker Swarm behind Traefik, with PostgreSQL and Redis." },
];

// What a team running staging and production looks for, and where this site backs it.
export const needs = [
  { need: "Releases that undo themselves", how: "The new task starts before the old one stops. If it fails in the first 60 seconds, Swarm goes back to the previous version.", proof: "#containers" },
  { need: "A path from dev to production", how: "GitHub Actions deployments to development, UAT, staging and production, with versioned images and health checks.", proof: "#containers" },
  { need: "Infrastructure in code", how: "Ansible server baselines, run through a manually approved workflow. Terraform (HashiCorp certified) for AWS infrastructure.", proof: "#hardening-story" },
  { need: "Backups that leave the server", how: "Daily incremental PostgreSQL backups with pgBackRest to off-site object storage.", proof: "#backups" },
  { need: "Knowing before users do", how: "Site24x7 and Netdata on production. Prometheus, Grafana, Alertmanager and CloudWatch alarms in my AWS builds.", proof: "#monitoring" },
  { need: "Security by default", how: "Key-only SSH, least-privilege sudo, TLS and central secrets, with ISO/IEC 27001:2022 Lead Auditor certification.", proof: "#hardening" },
  { need: "A clear head in an incident", how: "Diagnosis from logs and performance history, root cause, and escalation to whoever owns the fault.", proof: "#experience" },
  { need: "A record you can audit", how: "Logging, audit tracking, change records and written incident reports.", proof: "#experience" },
];
