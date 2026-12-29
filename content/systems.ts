import type { DiagramSpec } from "@/components/Diagram";

const gh = "https://github.com/ajotony";

export type NodeState = "active" | "ok" | "fail" | "warn";
export interface Step { log: string; nodes: Record<string, NodeState>; edge?: string }
export interface Scenario { id: string; label: string; kind: "run" | "break"; steps: Step[] }
export interface System {
  slug: string;
  title: string;
  summary: string;
  problem: string;
  /** What was checked on a running deployment. */
  proof?: string[];
  /** Real faults found and fixed. Leave empty and the part is not shown. */
  broke: string[];
  diagram: DiagramSpec;
  scenarios: Scenario[];
  decisions: { title: string; why: string }[];
  /** The main limit of the build, in one sentence. */
  tradeoff: string;
  tech: string[];
  /** Leave out until the repository is public. */
  repo?: string;
}

export const systems: System[] = [
  {
    slug: "release",
    title: "Releases into private subnets",
    summary: "Nexora: Next.js, NestJS and Celery on a three-node Docker Swarm in private AWS subnets, released by GitHub Actions with no stored AWS keys. Built, verified running, then torn down. The focus is the platform.",
    proof: ["Application endpoints returned HTTP 200.", "Prometheus targets were up, and Grafana showed host and PostgreSQL metrics.", "Loki returned container logs, and jobs completed in the app."],
    problem: "Several services have to be built, released and connected the same way every time, without exposing the servers they run on.",
    broke: [],
    diagram: {
      title: "A load balancer serves the frontend and API on a private Swarm. GitHub Actions pushes images to ECR.",
      height: 384,
      zones: [{ x: 4, y: 150, w: 332, h: 230, label: "Private subnets · 3-node Docker Swarm", labelAt: "bottom" }],
      nodes: [
        { id: "internet", x: 14, y: 8, w: 146, label: "Internet", sub: "HTTPS" },
        { id: "actions", x: 180, y: 8, w: 146, label: "GitHub Actions", sub: "OIDC role" },
        { id: "alb", x: 14, y: 78, w: 146, label: "Load balancer", sub: "public subnets" },
        { id: "ecr", x: 180, y: 78, w: 146, label: "Amazon ECR", sub: "images" },
        { id: "frontend", x: 14, y: 176, w: 140, label: "Frontend", sub: "Next.js" },
        { id: "api", x: 180, y: 176, w: 140, label: "API", sub: "NestJS" },
        { id: "publisher", x: 180, y: 242, w: 140, label: "Publisher", sub: "Celery" },
        { id: "redis", x: 14, y: 242, w: 140, label: "Redis", sub: "broker" },
        { id: "worker", x: 14, y: 308, w: 140, label: "Worker", sub: "Celery" },
        { id: "db", x: 180, y: 308, w: 140, label: "PostgreSQL", sub: "on the manager" },
      ],
      paths: [
        { id: "in", d: "M87 52V76" },
        { id: "web", d: "M87 122V174" },
        { id: "toapi", d: "M87 140H212V174" },
        { id: "push", d: "M253 52V76" },
        { id: "pull", d: "M290 122V148" },
        { id: "topub", d: "M250 220V240" },
        { id: "toredis", d: "M178 264H156" },
        { id: "towork", d: "M84 286V306" },
        { id: "todb", d: "M156 330H178" },
        { id: "apidb", d: "M320 198H330V330H322" },
      ],
    },
    scenarios: [
      { id: "request", label: "Send a request", kind: "run", steps: [
        { log: "HTTPS arrives at the load balancer, the only public entry.", nodes: { internet: "ok", alb: "active" }, edge: "in" },
        { log: "The load balancer routes by host name to the API.", nodes: { alb: "ok", api: "active" }, edge: "toapi" },
        { log: "A background job goes to the publisher.", nodes: { api: "ok", publisher: "active" }, edge: "topub" },
        { log: "Redis queues it.", nodes: { publisher: "ok", redis: "active" }, edge: "toredis" },
        { log: "A Celery worker picks it up.", nodes: { redis: "ok", worker: "active" }, edge: "towork" },
        { log: "The result is written to PostgreSQL.", nodes: { worker: "ok", db: "ok" }, edge: "todb" },
      ] },
      { id: "release", label: "Ship a release", kind: "run", steps: [
        { log: "The app is linted, built and tested, and the Ansible playbook is checked.", nodes: { actions: "active" } },
        { log: "Images are pushed to ECR using a short-lived OIDC role.", nodes: { actions: "ok", ecr: "active" }, edge: "push" },
        { log: "Ansible updates the Swarm, which pulls the new images.", nodes: { ecr: "ok", frontend: "ok", api: "ok" }, edge: "pull" },
      ] },
      { id: "badtest", label: "Push a broken test", kind: "break", steps: [
        { log: "A test fails during validation.", nodes: { actions: "fail" } },
        { log: "No image is built and nothing reaches ECR. The running version is untouched.", nodes: { ecr: "warn", frontend: "ok", api: "ok" } },
      ] },
    ],
    decisions: [
      { title: "Private nodes", why: "Only the load balancer takes public traffic." },
      { title: "OIDC, no stored keys", why: "The pipeline gets a short-lived role, so there is no access key to leak." },
      { title: "Systems Manager", why: "Operators connect without the servers needing a public address." },
    ],
    tradeoff: "One Swarm manager and one database node, with a broad deploy role; production needs three managers, a managed database and narrower IAM.",
    tech: ["AWS", "Terraform", "Ansible", "Docker Swarm", "GitHub Actions"],
    repo: `${gh}/nexora-portfolio`,
  },
  {
    slug: "monitoring",
    title: "Alerting that survives the server",
    summary: "Prometheus inside the machine, CloudWatch outside it, and both end in an email.",
    problem: "A server can fill its disk or stop answering with nobody watching.",
    broke: [],
    diagram: {
      title: "Prometheus alerts from inside the server while CloudWatch watches it from outside.",
      height: 344,
      zones: [
        { x: 4, y: 4, w: 160, h: 270, label: "Inside the server" },
        { x: 176, y: 4, w: 160, h: 270, label: "Outside it" },
      ],
      nodes: [
        { id: "app", x: 14, y: 32, w: 140, label: "App + host", sub: "metrics" },
        { id: "prom", x: 14, y: 100, w: 140, label: "Prometheus", sub: "alert rules" },
        { id: "am", x: 14, y: 168, w: 140, label: "Alertmanager", sub: "routing" },
        { id: "ec2", x: 186, y: 32, w: 140, label: "EC2 status", sub: "check" },
        { id: "cw", x: 186, y: 100, w: 140, label: "CloudWatch", sub: "alarm" },
        { id: "sns", x: 186, y: 168, w: 140, label: "SNS", sub: "topic" },
        { id: "email", x: 95, y: 292, w: 150, label: "Email", sub: "to the administrator" },
      ],
      paths: [
        { id: "scrape", d: "M84 76V98" },
        { id: "fire", d: "M84 144V166" },
        { id: "mail", d: "M84 212V314H93" },
        { id: "status", d: "M256 76V98" },
        { id: "alarm", d: "M256 144V166" },
        { id: "snsmail", d: "M256 212V314H247" },
      ],
    },
    scenarios: [
      { id: "stop", label: "Stop the app", kind: "break", steps: [
        { log: "The application container stops.", nodes: { app: "fail" } },
        { log: "InstanceDown: the scrape has failed for one minute.", nodes: { prom: "warn" }, edge: "scrape" },
        { log: "Alertmanager routes the alert.", nodes: { am: "active" }, edge: "fire" },
        { log: "Email sent.", nodes: { am: "ok", email: "ok" }, edge: "mail" },
      ] },
      { id: "disk", label: "Fill the disk", kind: "break", steps: [
        { log: "Disk use climbs past 70%.", nodes: { app: "warn" } },
        { log: "HighDiskUsage: above the line for two minutes.", nodes: { prom: "warn" }, edge: "scrape" },
        { log: "Alertmanager routes the warning.", nodes: { am: "active" }, edge: "fire" },
        { log: "Email sent while there is still room to act.", nodes: { am: "ok", email: "ok" }, edge: "mail" },
      ] },
      { id: "dead", label: "Kill the server", kind: "break", steps: [
        { log: "The server stops responding. Prometheus and Alertmanager go quiet with it.", nodes: { app: "fail", prom: "fail", am: "fail" } },
        { log: "The AWS status check fails, from outside the machine.", nodes: { ec2: "warn" } },
        { log: "The CloudWatch alarm fires.", nodes: { cw: "warn" }, edge: "status" },
        { log: "It publishes to SNS.", nodes: { sns: "active" }, edge: "alarm" },
        { log: "Email sent, without help from the dead server.", nodes: { sns: "ok", email: "ok" }, edge: "snsmail" },
      ] },
    ],
    decisions: [
      { title: "Two layers", why: "A dead server cannot report itself." },
      { title: "One admin address", why: "Monitoring ports are closed to everyone else." },
      { title: "Deploy by hand", why: "Infrastructure changes only when someone means it to." },
    ],
    tradeoff: "A single-server setup without TLS on the dashboards; production would add TLS, sign-in and short-lived credentials.",
    tech: ["Terraform", "Ansible", "Prometheus", "Grafana", "CloudWatch"],
    repo: `${gh}/aws-devops-monitoring-pipeline`,
  },
  {
    slug: "secrets",
    repo: `${gh}/infisical-swarm`,
    title: "Self-hosted secrets platform",
    summary: "Infisical on Docker Swarm behind Traefik, with backups that are proven by restoring them.",
    problem: "Application secrets need one controlled place to live, and a backup nobody has restored is only a hope.",
    broke: ["docker stack read a hyphen inside a required-variable message as a default value, and replaced the encryption key with text from the message."],
    diagram: {
      title: "Traefik terminates TLS in front of Infisical, which stores data in PostgreSQL and Redis. Backups are restore tested.",
      height: 300,
      zones: [{ x: 4, y: 144, w: 332, h: 76, label: "" }],
      nodes: [
        { id: "user", x: 80, y: 8, w: 180, label: "Client", sub: "HTTP or HTTPS" },
        { id: "traefik", x: 80, y: 82, w: 180, label: "Traefik", sub: "TLS, redirect" },
        { id: "redis", x: 10, y: 160, w: 90, label: "Redis", sub: "queue" },
        { id: "app", x: 120, y: 160, w: 100, label: "Infisical", sub: "secrets" },
        { id: "db", x: 240, y: 160, w: 90, label: "Postgres", sub: "data" },
        { id: "backup", x: 180, y: 244, w: 150, label: "Backup", sub: "dump + restore test" },
      ],
      paths: [
        { id: "in", d: "M170 52V80" },
        { id: "toapp", d: "M170 126V158" },
        { id: "toredis", d: "M118 182H102" },
        { id: "todb", d: "M222 182H238" },
        { id: "dump", d: "M285 204V242" },
        { id: "restore", d: "M180 266H172V232H262V206" },
      ],
    },
    scenarios: [
      { id: "read", label: "Fetch a secret", kind: "run", steps: [
        { log: "The client connects over HTTPS.", nodes: { user: "ok", traefik: "active" }, edge: "in" },
        { log: "Traefik forwards to Infisical.", nodes: { traefik: "ok", app: "active" }, edge: "toapp" },
        { log: "Infisical reads the encrypted record from PostgreSQL.", nodes: { app: "ok", db: "ok", redis: "ok" }, edge: "todb" },
      ] },
      { id: "http", label: "Try plain HTTP", kind: "break", steps: [
        { log: "A request arrives on port 80.", nodes: { user: "warn" }, edge: "in" },
        { log: "Traefik answers with a 301 to HTTPS. Nothing reaches the app unencrypted from outside.", nodes: { traefik: "ok", user: "ok" } },
      ] },
      { id: "lose", label: "Lose the database", kind: "break", steps: [
        { log: "backup.sh has been writing dumps of the database.", nodes: { backup: "ok" }, edge: "dump" },
        { log: "The database is lost.", nodes: { db: "fail", app: "fail" } },
        { log: "You restore the newest dump. restore-test.sh has already rehearsed the load on a clean PostgreSQL.", nodes: { db: "active", backup: "ok" }, edge: "restore" },
        { log: "Infisical comes back, as long as the encryption key was kept somewhere else.", nodes: { db: "ok", app: "ok" } },
      ] },
    ],
    decisions: [
      { title: "No Docker socket for Traefik", why: "A proxy gives it a read-only slice of the API." },
      { title: "Data has no route out", why: "PostgreSQL and Redis sit on an internal network." },
      { title: "Restore, then trust", why: "A backup counts only after it has loaded into a clean database." },
    ],
    tradeoff: "One node; production needs the database off the Swarm and backups copied off the host.",
    tech: ["Docker Swarm", "Traefik", "Infisical", "PostgreSQL", "Redis"],
  },
  {
    slug: "hardening",
    title: "Server hardening that checks itself",
    summary: "Ansible applies a security baseline to Debian and Ubuntu, audits it control by control and restores what drifts.",
    problem: "Hand-configured servers differ from each other, and nobody can show which security settings are actually in place.",
    broke: ["The first firewall check could pass with an extra SSH rule in place. It now fails unless every SSH allow rule is limited to the approved source.", "On a fresh server with no admin user the audit broke instead of reporting a failed control."],
    diagram: {
      title: "Ansible applies the baseline to a server, an audit checks it, and remediation runs when a control fails.",
      height: 300,
      nodes: [
        { id: "ansible", x: 80, y: 8, w: 180, label: "Ansible", sub: "site.yml" },
        { id: "server", x: 80, y: 78, w: 180, label: "Server", sub: "SSH, UFW, Fail2Ban, sysctl" },
        { id: "audit", x: 80, y: 148, w: 180, label: "Audit", sub: "up to 22 controls" },
        { id: "report", x: 6, y: 244, w: 150, label: "JSON report", sub: "one per server" },
        { id: "fix", x: 184, y: 244, w: 150, label: "Remediate", sub: "reapply baseline" },
      ],
      paths: [
        { id: "apply", d: "M170 52V76" },
        { id: "check", d: "M170 122V146" },
        { id: "pass", d: "M125 192V218H81V242" },
        { id: "failed", d: "M215 192V218H259V242" },
        { id: "again", d: "M334 266H338V170H262" },
      ],
    },
    scenarios: [
      { id: "run", label: "Harden a server", kind: "run", steps: [
        { log: "site.yml sets the admin user, key-only SSH, UFW, Fail2Ban, kernel settings and time sync.", nodes: { ansible: "active", server: "active" }, edge: "apply" },
        { log: "audit.yml reads the effective settings, control by control.", nodes: { server: "ok", audit: "active" }, edge: "check" },
        { log: "All controls pass. A JSON report is saved for this server.", nodes: { audit: "ok", report: "ok" }, edge: "pass" },
      ] },
      { id: "password", label: "Turn password login back on", kind: "break", steps: [
        { log: "Someone edits the SSH drop-in and allows passwords again.", nodes: { server: "fail" } },
        { log: "SSH-02 FAIL: password authentication is enabled. The audit exits with an error.", nodes: { audit: "fail" }, edge: "check" },
        { log: "remediate.yml reapplies the baseline and validates SSH before reloading it.", nodes: { fix: "active" }, edge: "failed" },
        { log: "The audit runs again. SSH-02 PASS.", nodes: { fix: "ok", server: "ok", audit: "ok" }, edge: "again" },
      ] },
      { id: "rule", label: "Sneak in a firewall rule", kind: "break", steps: [
        { log: "An extra SSH allow rule is added by hand for another address.", nodes: { server: "warn" } },
        { log: "FW-03 FAIL: not every SSH rule is limited to the approved source.", nodes: { audit: "fail" }, edge: "check" },
        { log: "Ansible does not delete rules it did not add, so a person removes it, on purpose.", nodes: { server: "active" } },
        { log: "The audit runs again. FW-03 PASS.", nodes: { server: "ok", audit: "ok" }, edge: "check" },
      ] },
      { id: "nokey", label: "Forget the admin key", kind: "break", steps: [
        { log: "site.yml starts on a server where the admin has no authorized key.", nodes: { ansible: "active" }, edge: "apply" },
        { log: "The run stops before disabling passwords. Nobody is locked out.", nodes: { ansible: "fail", server: "warn" } },
      ] },
    ],
    decisions: [
      { title: "Key first, passwords second", why: "Password login is turned off only after an admin key is confirmed." },
      { title: "One policy file", why: "Configuration and audit read the same values, so they cannot disagree." },
      { title: "Fail closed", why: "With no management network set, the run stops instead of opening SSH to everyone." },
    ],
    tradeoff: "Audits run on demand and reports stay on each server; a fleet would need them collected and alerted on.",
    tech: ["Ansible", "OpenSSH", "UFW", "Fail2Ban", "GitHub Actions"],
    repo: `${gh}/linux-server-hardening`,
  },
];

export const moreCode = [{ title: "Two-tier AWS architecture with Terraform", text: "A VPC with public and private subnets, EC2 in front of RDS for MySQL, and S3 remote state.", repo: `${gh}/terraform-aws-two-tier-app` }];
